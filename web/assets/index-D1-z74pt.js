(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const o of i)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function s(i){const o={};return i.integrity&&(o.integrity=i.integrity),i.referrerPolicy&&(o.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?o.credentials="include":i.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(i){if(i.ep)return;i.ep=!0;const o=s(i);fetch(i.href,o)}})();function St(e){const t=Object.create(null);for(const s of e.split(","))t[s]=1;return s=>s in t}const re={},Ms=[],We=()=>{},Xs=()=>!1,Hs=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&(e.charCodeAt(2)>122||e.charCodeAt(2)<97),vo=e=>e.startsWith("onUpdate:"),ne=Object.assign,Vr=(e,t)=>{const s=e.indexOf(t);s>-1&&e.splice(s,1)},nf=Object.prototype.hasOwnProperty,fe=(e,t)=>nf.call(e,t),W=Array.isArray,ys=e=>js(e)==="[object Map]",Ut=e=>js(e)==="[object Set]",Da=e=>js(e)==="[object Date]",of=e=>js(e)==="[object RegExp]",ee=e=>typeof e=="function",te=e=>typeof e=="string",Xe=e=>typeof e=="symbol",he=e=>e!==null&&typeof e=="object",$r=e=>(he(e)||ee(e))&&ee(e.then)&&ee(e.catch),Zl=Object.prototype.toString,js=e=>Zl.call(e),rf=e=>js(e).slice(8,-1),go=e=>js(e)==="[object Object]",bo=e=>te(e)&&e!=="NaN"&&e[0]!=="-"&&""+parseInt(e,10)===e,is=St(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),af=St("bind,cloak,else-if,else,for,html,if,model,on,once,pre,show,slot,text,memo"),lf=1e4,yo=e=>{let t=Object.create(null),s=0;return(n=>{const i=t[n];return i!==void 0?i:(++s>lf&&(t=Object.create(null),s=1),t[n]=e(n))})},cf=/-\w/g,ye=yo(e=>e.replace(cf,t=>t.slice(1).toUpperCase())),uf=/\B([A-Z])/g,dt=yo(e=>e.replace(uf,"-$1").toLowerCase()),qs=yo(e=>e.charAt(0).toUpperCase()+e.slice(1)),en=yo(e=>e?`on${qs(e)}`:""),Be=(e,t)=>!Object.is(e,t),tn=(e,...t)=>{for(let s=0;s<e.length;s++)e[s](...t)},Ql=(e,t,s,n=!1)=>{Object.defineProperty(e,t,{configurable:!0,enumerable:!1,writable:n,value:s})},ti=e=>{const t=parseFloat(e);return isNaN(t)?e:t},Vi=e=>{const t=te(e)?Number(e):NaN;return isNaN(t)?e:t};let Fa;const _o=()=>Fa||(Fa=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function df(e,t){return e+JSON.stringify(t,(s,n)=>typeof n=="function"?n.toString():n)}const ff="Infinity,undefined,NaN,isFinite,isNaN,parseFloat,parseInt,decodeURI,decodeURIComponent,encodeURI,encodeURIComponent,Math,Number,Date,Array,Object,Boolean,String,RegExp,Map,Set,JSON,Intl,BigInt,console,Error,Symbol",pf=St(ff);function si(e){if(W(e)){const t={};for(let s=0;s<e.length;s++){const n=e[s],i=te(n)?Xl(n):si(n);if(i)for(const o in i)t[o]=i[o]}return t}else if(te(e)||he(e))return e}const hf=/;(?![^(]*\))/g,mf=/:([^]+)/,vf=/"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;function Xl(e){const t={};return e.replace(vf,s=>s.startsWith("/*")?"":s).split(hf).forEach(s=>{if(s){const n=s.split(mf);n.length>1&&(t[n[0].trim()]=n[1].trim())}}),t}function ni(e){let t="";if(te(e))t=e;else if(W(e))for(let s=0;s<e.length;s++){const n=ni(e[s]);n&&(t+=n+" ")}else if(he(e))for(const s in e)e[s]&&(t+=s+" ");return t.trim()}function gf(e){if(!e)return null;let{class:t,style:s}=e;return t&&!te(t)&&(e.class=ni(t)),s&&(e.style=si(s)),e}const bf="html,body,base,head,link,meta,style,title,address,article,aside,footer,header,hgroup,h1,h2,h3,h4,h5,h6,nav,section,div,dd,dl,dt,figcaption,figure,picture,hr,img,li,main,ol,p,pre,ul,a,b,abbr,bdi,bdo,br,cite,code,data,dfn,em,i,kbd,mark,q,rp,rt,ruby,s,samp,small,span,strong,sub,sup,time,u,var,wbr,area,audio,map,track,video,embed,object,param,source,canvas,script,noscript,del,ins,caption,col,colgroup,table,thead,tbody,td,th,tr,button,datalist,fieldset,form,input,label,legend,meter,optgroup,option,output,progress,select,textarea,details,dialog,menu,summary,template,blockquote,iframe,tfoot",yf="svg,animate,animateMotion,animateTransform,circle,clipPath,color-profile,defs,desc,discard,ellipse,feBlend,feColorMatrix,feComponentTransfer,feComposite,feConvolveMatrix,feDiffuseLighting,feDisplacementMap,feDistantLight,feDropShadow,feFlood,feFuncA,feFuncB,feFuncG,feFuncR,feGaussianBlur,feImage,feMerge,feMergeNode,feMorphology,feOffset,fePointLight,feSpecularLighting,feSpotLight,feTile,feTurbulence,filter,foreignObject,g,hatch,hatchpath,image,line,linearGradient,marker,mask,mesh,meshgradient,meshpatch,meshrow,metadata,mpath,path,pattern,polygon,polyline,radialGradient,rect,set,solidcolor,stop,switch,symbol,text,textPath,title,tspan,unknown,use,view",_f="annotation,annotation-xml,maction,maligngroup,malignmark,math,menclose,merror,mfenced,mfrac,mfraction,mglyph,mi,mlabeledtr,mlongdiv,mmultiscripts,mn,mo,mover,mpadded,mphantom,mprescripts,mroot,mrow,ms,mscarries,mscarry,msgroup,msline,mspace,msqrt,msrow,mstack,mstyle,msub,msubsup,msup,mtable,mtd,mtext,mtr,munder,munderover,none,semantics",Sf="area,base,br,col,embed,hr,img,input,link,meta,param,source,track,wbr",Cf=St(bf),Ef=St(yf),Tf=St(_f),Af=St(Sf),kf="itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly",wf=St(kf);function ec(e){return!!e||e===""}function xf(e,t,s){if(e.length!==t.length)return!1;let n=!0;for(let i=0;n&&i<e.length;i++)n=It(e[i],t[i],s);return n}function Va(e,t,s){if(e.size!==t.size)return!1;const n=Array.from(t),i=new Uint8Array(n.length);for(const o of e){let r=-1;for(let a=0;a<n.length;a++)if(!i[a]&&It(o,n[a],s)){r=a;break}if(r<0)return!1;i[r]=1}return!0}function Nf(e,t,s){let n=ys(e),i=ys(t);if(n||i||(n=Ut(e),i=Ut(t),n||i))return n&&i?Va(e,t,s):!1;const o=Object.keys(e).length,r=Object.keys(t).length;if(o!==r)return!1;for(const a in e){const l=fe(e,a),u=fe(t,a);if(l&&!u||!l&&u||!It(e[a],t[a],s))return!1}return za(e)===za(t)}function $a(e,t,s,n){s||(s=[new Map,new Map]);const[i,o]=s;if(i.has(e)||o.has(t))return i.get(e)===t&&o.get(t)===e;i.set(e,t),o.set(t,e);const r=n(e,t,s);return i.delete(e),o.delete(t),r}function It(e,t,s){if(e===t)return!0;let n=Da(e),i=Da(t);return n||i?n&&i?e.getTime()===t.getTime():!1:(n=Xe(e),i=Xe(t),n||i?e===t:(n=W(e),i=W(t),n||i?n&&i?$a(e,t,s,xf):!1:(n=he(e),i=he(t),n||i?!n||!i?!1:$a(e,t,s,Nf):String(e)===String(t))))}function So(e,t){return e.findIndex(s=>It(s,t))}function za(e){return Object.getPrototypeOf(e)===null&&e[Symbol.toPrimitive]==null&&typeof e.toString!="function"&&typeof e.valueOf!="function"?js(e):String(e)}const tc=e=>!!(e&&e.__v_isRef===!0),sc=e=>te(e)?e:e==null?"":W(e)||he(e)&&(e.toString===Zl||!ee(e.toString))?tc(e)?sc(e.value):JSON.stringify(e,nc,2):String(e),nc=(e,t)=>tc(t)?nc(e,t.value):ys(t)?{[`Map(${t.size})`]:[...t.entries()].reduce((s,[n,i],o)=>(s[Uo(n,o)+" =>"]=i,s),{})}:Ut(t)?{[`Set(${t.size})`]:[...t.values()].map(s=>Uo(s))}:Xe(t)?Uo(t):he(t)&&!W(t)&&!go(t)?String(t):t,Uo=(e,t="")=>{var s;return Xe(e)?`Symbol(${(s=e.description)!=null?s:t})`:e};function If(e){return e==null?"initial":typeof e=="string"?e===""?" ":e:String(e)}let Oe;class Co{constructor(t=!1){this.detached=t,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this._warnOnRun=!0,this.__v_skip=!0,!t&&Oe&&(Oe.active?(this.parent=Oe,this.index=(Oe.scopes||(Oe.scopes=[])).push(this)-1):(this._active=!1,this._warnOnRun=!1))}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let t,s;if(this.scopes){const n=this.scopes.slice();for(t=0,s=n.length;t<s;t++)n[t].pause()}for(t=0,s=this.effects.length;t<s;t++)this.effects[t].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let t,s;if(this.scopes){const i=this.scopes.slice();for(t=0,s=i.length;t<s;t++)i[t].resume()}const n=this.effects.slice();for(t=0,s=n.length;t<s;t++)n[t].resume()}}run(t){if(this._active){const s=Oe;try{return Oe=this,t()}finally{Oe=s}}}on(){++this._on===1&&(this.prevScope=Oe,Oe=this)}off(){if(this._on>0&&--this._on===0){if(Oe===this)Oe=this.prevScope;else{let t=Oe;for(;t;){if(t.prevScope===this){t.prevScope=this.prevScope;break}t=t.prevScope}}this.prevScope=void 0}}stop(t){if(this._active){this._active=!1;let s,n;for(s=0,n=this.effects.length;s<n;s++)this.effects[s].stop();for(this.effects.length=0,s=0,n=this.cleanups.length;s<n;s++)this.cleanups[s]();if(this.cleanups.length=0,this.scopes){const i=this.scopes.slice();for(s=0,n=i.length;s<n;s++)i[s].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!t){const i=this.parent.scopes.pop();i&&i!==this&&(this.parent.scopes[this.index]=i,i.index=this.index)}this.parent=void 0}}}function Pf(e){return new Co(e)}function zr(){return Oe}function Eo(e,t=!1){Oe&&(Oe.active?Oe.cleanups.push(e):e())}let _e;const Ko=new WeakSet;class Vn{constructor(t){this.fn=t,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,Oe&&(Oe.active?Oe.effects.push(this):this.flags&=-2)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,Ko.has(this)&&(Ko.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||oc(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,Ba(this),rc(this);const t=_e,s=Rt;_e=this,Rt=!0;try{return this.fn()}finally{ac(this),_e=t,Rt=s,this.flags&=-3}}stop(){if(this.flags&1){for(let t=this.deps;t;t=t.nextDep)jr(t);this.deps=this.depsTail=void 0,Ba(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?Ko.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){cr(this)&&this.run()}get dirty(){return cr(this)}}let ic=0,Mn,On;function oc(e,t=!1){if(e.flags|=8,t){e.next=On,On=e;return}e.next=Mn,Mn=e}function Br(){ic++}function Hr(){if(--ic>0)return;if(On){let t=On;for(On=void 0;t;){const s=t.next;t.next=void 0,t.flags&=-9,t=s}}let e;for(;Mn;){let t=Mn;for(Mn=void 0;t;){const s=t.next;if(t.next=void 0,t.flags&=-9,t.flags&1)try{t.trigger()}catch(n){e||(e=n)}t=s}}if(e)throw e}function rc(e){for(let t=e.deps;t;t=t.nextDep)t.version=-1,t.prevActiveLink=t.dep.activeLink,t.dep.activeLink=t}function ac(e){let t,s=e.depsTail,n=s;for(;n;){const i=n.prevDep;n.version===-1?(n===s&&(s=i),jr(n),Mf(n)):t=n,n.dep.activeLink=n.prevActiveLink,n.prevActiveLink=void 0,n=i}e.deps=t,e.depsTail=s}function cr(e){for(let t=e.deps;t;t=t.nextDep)if(t.dep.version!==t.version||t.dep.computed&&(lc(t.dep.computed)||t.dep.version!==t.version))return!0;return!!e._dirty}function lc(e){if(e.flags&4&&!(e.flags&16)||(e.flags&=-17,e.globalVersion===$n)||(e.globalVersion=$n,!e.isSSR&&e.flags&128&&(!e.deps&&!e._dirty||!cr(e))))return;e.flags|=2;const t=e.dep,s=_e,n=Rt;_e=e,Rt=!0;try{rc(e);const i=e.fn(e._value);(t.version===0||Be(i,e._value))&&(e.flags|=128,e._value=i,t.version++)}catch(i){throw t.version++,i}finally{_e=s,Rt=n,ac(e),e.flags&=-3}}function jr(e,t=!1){const{dep:s,prevSub:n,nextSub:i}=e;if(n&&(n.nextSub=i,e.prevSub=void 0),i&&(i.prevSub=n,e.nextSub=void 0),s.subs===e&&(s.subs=n,!n&&s.computed)){s.computed.flags&=-5;for(let o=s.computed.deps;o;o=o.nextDep)jr(o,!0)}!t&&!--s.sc&&s.map&&s.map.delete(s.key)}function Mf(e){const{prevDep:t,nextDep:s}=e;t&&(t.nextDep=s,e.prevDep=void 0),s&&(s.prevDep=t,e.nextDep=void 0)}function Of(e,t){e.effect instanceof Vn&&(e=e.effect.fn);const s=new Vn(e);t&&ne(s,t);try{s.run()}catch(i){throw s.stop(),i}const n=s.run.bind(s);return n.effect=s,n}function Rf(e){e.effect.stop()}let Rt=!0;const cc=[];function Kt(){cc.push(Rt),Rt=!1}function Wt(){const e=cc.pop();Rt=e===void 0?!0:e}function Ba(e){const{cleanup:t}=e;if(e.cleanup=void 0,t){const s=_e;_e=void 0;try{t()}finally{_e=s}}}let $n=0;class Lf{constructor(t,s){this.sub=t,this.dep=s,this.version=s.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class To{constructor(t){this.computed=t,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(t){if(!_e||!Rt||_e===this.computed)return;let s=this.activeLink;if(s===void 0||s.sub!==_e)s=this.activeLink=new Lf(_e,this),_e.deps?(s.prevDep=_e.depsTail,_e.depsTail.nextDep=s,_e.depsTail=s):_e.deps=_e.depsTail=s,uc(s);else if(s.version===-1&&(s.version=this.version,s.nextDep)){const n=s.nextDep;n.prevDep=s.prevDep,s.prevDep&&(s.prevDep.nextDep=n),s.prevDep=_e.depsTail,s.nextDep=void 0,_e.depsTail.nextDep=s,_e.depsTail=s,_e.deps===s&&(_e.deps=n)}return s}trigger(t){this.version++,$n++,this.notify(t)}notify(t){Br();try{for(let s=this.subs;s;s=s.prevSub)s.sub.notify()&&s.sub.dep.notify()}finally{Hr()}}}function uc(e){if(e.dep.sc++,e.sub.flags&4){const t=e.dep.computed;if(t&&!e.dep.subs){t.flags|=20;for(let n=t.deps;n;n=n.nextDep)uc(n)}const s=e.dep.subs;s!==e&&(e.prevSub=s,s&&(s.nextSub=e)),e.dep.subs=e}}const $i=new WeakMap,Rs=Symbol(""),ur=Symbol(""),ln=Symbol("");function qe(e,t,s){if(Rt&&_e){let n=$i.get(e);n||$i.set(e,n=new Map);let i=n.get(s);i||(n.set(s,i=new To),i.map=n,i.key=s),i.track()}}function ts(e,t,s,n,i,o){const r=$i.get(e);if(!r){$n++;return}const a=l=>{l&&l.trigger()};if(Br(),t==="clear")r.forEach(a);else{const l=W(e),u=l&&bo(s);if(l&&s==="length"){const c=Number(n);r.forEach((d,f)=>{(f==="length"||f===ln||!Xe(f)&&f>=c)&&a(d)})}else switch((s!==void 0||r.has(void 0))&&a(r.get(s)),u&&a(r.get(ln)),t){case"add":l?u&&a(r.get("length")):(a(r.get(Rs)),ys(e)&&a(r.get(ur)));break;case"delete":l||(a(r.get(Rs)),ys(e)&&a(r.get(ur)));break;case"set":ys(e)&&a(r.get(Rs));break}}Hr()}function Df(e,t){const s=$i.get(e);return s&&s.get(t)}function Gs(e){const t=le(e);return t===e||(qe(t,"iterate",ln),nt(e))?t:Pt(e)?Lt(e)?t.map(s=>Es(yt(s))):t.map(Es):t.map(yt)}function Ao(e){return qe(e=le(e),"iterate",ln),e}const Ff=e=>Es(yt(e));function es(e){return Pt(e)?Lt(e)?Ff:Es:yt}const Vf={__proto__:null,[Symbol.iterator](){return Wo(this,Symbol.iterator,es(this))},concat(...e){return Gs(this).concat(...e.map(t=>W(t)?Gs(t):t))},entries(){const e=es(this);return Wo(this,"entries",t=>(t[1]=e(t[1]),t))},every(e,t){return Yt(this,"every",e,t,void 0,arguments)},filter(e,t){return Yt(this,"filter",e,t,s=>s.map(es(this)),arguments)},find(e,t){return Yt(this,"find",e,t,s=>es(this)(s),arguments)},findIndex(e,t){return Yt(this,"findIndex",e,t,void 0,arguments)},findLast(e,t){return Yt(this,"findLast",e,t,s=>es(this)(s),arguments)},findLastIndex(e,t){return Yt(this,"findLastIndex",e,t,void 0,arguments)},forEach(e,t){return Yt(this,"forEach",e,t,void 0,arguments)},includes(...e){return Go(this,"includes",e)},indexOf(...e){return Go(this,"indexOf",e)},join(e){return Gs(this).join(e)},lastIndexOf(...e){return Go(this,"lastIndexOf",e)},map(e,t){return Yt(this,"map",e,t,void 0,arguments)},pop(){return Cn(this,"pop")},push(...e){return Cn(this,"push",e)},reduce(e,...t){return ja(this,"reduce",e,t)},reduceRight(e,...t){return ja(this,"reduceRight",e,t)},shift(){return Cn(this,"shift")},some(e,t){return Yt(this,"some",e,t,void 0,arguments)},splice(...e){return Cn(this,"splice",e)},toReversed(){return Gs(this).toReversed()},toSorted(e){return Gs(this).toSorted(e)},toSpliced(...e){return Gs(this).toSpliced(...e)},unshift(...e){return Cn(this,"unshift",e)},values(){return Wo(this,"values",es(this))}};function Wo(e,t,s){const n=Ao(e),i=n[t],o=i.call(n);if(n!==e&&!nt(e)){if(o[Symbol.toStringTag]==="Array Iterator"){const r=Object.create(Object.getPrototypeOf(o));return r.next=()=>Ha(o.next(),s),i!==dc[t]&&Object.defineProperties(r,{return:{get(){const a=o.return;return typeof a=="function"?a.bind(o):a}},throw:{get(){const a=o.throw;return typeof a=="function"?a.bind(o):a}}}),r}o._next=o.next,o.next=()=>Ha(o._next(),s)}return o}function Ha(e,t){return e.done||(e.value=t(e.value)),e}const dc=Array.prototype;function Yt(e,t,s,n,i,o){const r=Ao(e),a=r!==e&&!nt(e),l=r[t];if(l!==dc[t]){const d=l.apply(e,o);return a?yt(d):d}let u=s;if(r!==e)if(a){const d=es(e);u=function(f,p){return s.call(this,d(f),p,e)}}else s.length>2&&(u=function(d,f){return s.call(this,d,f,e)});const c=l.call(r,u,n);return a&&i?i(c):c}function ja(e,t,s,n){const i=Ao(e),o=i!==e&&!nt(e);let r=s,a=!1;if(i!==e)if(o){const u=es(e);a=n.length===0,r=function(c,d,f){return a&&(a=!1,c=u(c)),s.call(this,c,u(d),f,e)}}else s.length>3&&(r=function(u,c,d){return s.call(this,u,c,d,e)});const l=i[t](r,...n);return a?es(e)(l):l}function Go(e,t,s){const n=le(e);qe(n,"iterate",ln);const i=n[t](...s);return(i===-1||i===!1)&&ii(s[0])?(s[0]=le(s[0]),n[t](...s)):i}function Cn(e,t,s=[]){Kt(),Br();const n=le(e)[t].apply(e,s);return Hr(),Wt(),n}const $f=St("__proto__,__v_isRef,__isVue"),fc=new Set(Object.getOwnPropertyNames(Symbol).filter(e=>e!=="arguments"&&e!=="caller").map(e=>Symbol[e]).filter(Xe));function zf(e){Xe(e)||(e=String(e));const t=le(this);return qe(t,"has",e),t.hasOwnProperty(e)}class pc{constructor(t=!1,s=!1){this._isReadonly=t,this._isShallow=s}get(t,s,n){if(s==="__v_skip")return t.__v_skip;const i=this._isReadonly,o=this._isShallow;if(s==="__v_isReactive")return!i;if(s==="__v_isReadonly")return i;if(s==="__v_isShallow")return o;if(s==="__v_raw")return n===(i?o?yc:bc:o?gc:vc).get(t)||Object.getPrototypeOf(t)===Object.getPrototypeOf(n)?t:void 0;const r=W(t);if(!i){let l;if(r&&(l=Vf[s]))return l;if(s==="hasOwnProperty")return zf}const a=Reflect.get(t,s,Pe(t)?t:n);if((Xe(s)?fc.has(s):$f(s))||(i||qe(t,"get",s),o))return a;if(Pe(a)){const l=r&&bo(s)?a:a.value;return i&&he(l)?zi(l):l}return he(a)?i?zi(a):it(a):a}}class hc extends pc{constructor(t=!1){super(!1,t)}set(t,s,n,i){let o=t[s];const r=W(t)&&bo(s);if(!this._isShallow){const u=Pt(o);if(!nt(n)&&!Pt(n)&&(o=le(o),n=le(n)),!r&&Pe(o)&&!Pe(n))return u||(o.value=n),!0}const a=r?Number(s)<t.length:fe(t,s),l=Reflect.set(t,s,n,Pe(t)?t:i);return t===le(i)&&l&&(a?Be(n,o)&&ts(t,"set",s,n):ts(t,"add",s,n)),l}deleteProperty(t,s){const n=fe(t,s);t[s];const i=Reflect.deleteProperty(t,s);return i&&n&&ts(t,"delete",s,void 0),i}has(t,s){const n=Reflect.has(t,s);return(!Xe(s)||!fc.has(s))&&qe(t,"has",s),n}ownKeys(t){return qe(t,"iterate",W(t)?"length":Rs),Reflect.ownKeys(t)}}class mc extends pc{constructor(t=!1){super(!0,t)}set(t,s){return!0}deleteProperty(t,s){return!0}}const Bf=new hc,Hf=new mc,jf=new hc(!0),qf=new mc(!0),dr=e=>e,vi=e=>Reflect.getPrototypeOf(e);function Uf(e,t,s){return function(...n){const i=this.__v_raw,o=le(i),r=ys(o),a=e==="entries"||e===Symbol.iterator&&r,l=e==="keys"&&r,u=i[e](...n),c=s?dr:t?Es:yt;return!t&&qe(o,"iterate",l?ur:Rs),ne(Object.create(u),{next(){const{value:d,done:f}=u.next();return f?{value:d,done:f}:{value:a?[c(d[0]),c(d[1])]:c(d),done:f}}})}}function gi(e){return function(...t){return e==="delete"?!1:e==="clear"?void 0:this}}function Kf(e,t){const s={get(i){const o=this.__v_raw,r=le(o),a=le(i);e||(Be(i,a)&&qe(r,"get",i),qe(r,"get",a));const{has:l}=vi(r),u=t?dr:e?Es:yt;if(l.call(r,i))return u(o.get(i));if(l.call(r,a))return u(o.get(a));o!==r&&o.get(i)},get size(){const i=this.__v_raw;return!e&&qe(le(i),"iterate",Rs),i.size},has(i){const o=this.__v_raw,r=le(o),a=le(i);return e||(Be(i,a)&&qe(r,"has",i),qe(r,"has",a)),i===a?o.has(i):o.has(i)||o.has(a)},forEach(i,o){const r=this,a=r.__v_raw,l=le(a),u=t?dr:e?Es:yt;return!e&&qe(l,"iterate",Rs),a.forEach((c,d)=>i.call(o,u(c),u(d),r))}};return ne(s,e?{add:gi("add"),set:gi("set"),delete:gi("delete"),clear:gi("clear")}:{add(i){const o=le(this),r=vi(o),a=le(i),l=!t&&!nt(i)&&!Pt(i)?a:i;return r.has.call(o,l)||Be(i,l)&&r.has.call(o,i)||Be(a,l)&&r.has.call(o,a)||(o.add(l),ts(o,"add",l,l)),this},set(i,o){!t&&!nt(o)&&!Pt(o)&&(o=le(o));const r=le(this),{has:a,get:l}=vi(r);let u=a.call(r,i);u||(i=le(i),u=a.call(r,i));const c=l.call(r,i);return r.set(i,o),u?Be(o,c)&&ts(r,"set",i,o):ts(r,"add",i,o),this},delete(i){const o=le(this),{has:r,get:a}=vi(o);let l=r.call(o,i);l||(i=le(i),l=r.call(o,i)),a&&a.call(o,i);const u=o.delete(i);return l&&ts(o,"delete",i,void 0),u},clear(){const i=le(this),o=i.size!==0,r=i.clear();return o&&ts(i,"clear",void 0,void 0),r}}),["keys","values","entries",Symbol.iterator].forEach(i=>{s[i]=Uf(i,e,t)}),s}function ko(e,t){const s=Kf(e,t);return(n,i,o)=>i==="__v_isReactive"?!e:i==="__v_isReadonly"?e:i==="__v_isShallow"?t:i==="__v_raw"?n:Reflect.get(fe(s,i)&&i in n?s:n,i,o)}const Wf={get:ko(!1,!1)},Gf={get:ko(!1,!0)},Jf={get:ko(!0,!1)},Yf={get:ko(!0,!0)},vc=new WeakMap,gc=new WeakMap,bc=new WeakMap,yc=new WeakMap;function Zf(e){switch(e){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function it(e){return Pt(e)?e:wo(e,!1,Bf,Wf,vc)}function _c(e){return wo(e,!1,jf,Gf,gc)}function zi(e){return wo(e,!0,Hf,Jf,bc)}function Qf(e){return wo(e,!0,qf,Yf,yc)}function wo(e,t,s,n,i){if(!he(e)||e.__v_raw&&!(t&&e.__v_isReactive)||e.__v_skip||!Object.isExtensible(e))return e;const o=i.get(e);if(o)return o;const r=Zf(rf(e));if(r===0)return e;const a=new Proxy(e,r===2?n:s);return i.set(e,a),a}function Lt(e){return Pt(e)?Lt(e.__v_raw):!!(e&&e.__v_isReactive)}function Pt(e){return!!(e&&e.__v_isReadonly)}function nt(e){return!!(e&&e.__v_isShallow)}function ii(e){return e?!!e.__v_raw:!1}function le(e){const t=e&&e.__v_raw;return t?le(t):e}function Sc(e){return!fe(e,"__v_skip")&&Object.isExtensible(e)&&Ql(e,"__v_skip",!0),e}const yt=e=>he(e)?it(e):e,Es=e=>he(e)?zi(e):e;function Pe(e){return e?e.__v_isRef===!0:!1}function F(e){return Ec(e,!1)}function Cc(e){return Ec(e,!0)}function Ec(e,t){return Pe(e)?e:new Xf(e,t)}class Xf{constructor(t,s){this.dep=new To,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=s?t:le(t),this._value=s?t:yt(t),this.__v_isShallow=s}get value(){return this.dep.track(),this._value}set value(t){const s=this._rawValue,n=this.__v_isShallow||nt(t)||Pt(t);t=n?t:le(t),Be(t,s)&&(this._rawValue=t,this._value=n?t:yt(t),this.dep.trigger())}}function ep(e){e.dep&&e.dep.trigger()}function oi(e){return Pe(e)?e.value:e}function tp(e){return ee(e)?e():oi(e)}const sp={get:(e,t,s)=>t==="__v_raw"?e:oi(Reflect.get(e,t,s)),set:(e,t,s,n)=>{const i=e[t];return Pe(i)&&!Pe(s)?(i.value=s,!0):Reflect.set(e,t,s,n)}};function qr(e){return Lt(e)?e:new Proxy(e,sp)}class np{constructor(t){this.__v_isRef=!0,this._value=void 0;const s=this.dep=new To,{get:n,set:i}=t(s.track.bind(s),s.trigger.bind(s));this._get=n,this._set=i}get value(){return this._value=this._get()}set value(t){this._set(t)}}function Tc(e){return new np(e)}function ip(e){const t=W(e)?new Array(e.length):{};for(const s in e)t[s]=Ac(e,s);return t}class op{constructor(t,s,n){this._object=t,this._defaultValue=n,this.__v_isRef=!0,this._value=void 0,this._key=Xe(s)?s:String(s),this._raw=le(t);let i=!0,o=t;if(!W(t)||Xe(this._key)||!bo(this._key))do i=!ii(o)||nt(o);while(i&&(o=o.__v_raw));this._shallow=i}get value(){let t=this._object[this._key];return this._shallow&&(t=oi(t)),this._value=t===void 0?this._defaultValue:t}set value(t){if(this._shallow&&Pe(this._raw[this._key])){const s=this._object[this._key];if(Pe(s)){s.value=t;return}}this._object[this._key]=t}get dep(){return Df(this._raw,this._key)}}class rp{constructor(t){this._getter=t,this.__v_isRef=!0,this.__v_isReadonly=!0,this._value=void 0}get value(){return this._value=this._getter()}}function ap(e,t,s){return Pe(e)?e:ee(e)?new rp(e):he(e)&&arguments.length>1?Ac(e,t,s):F(e)}function Ac(e,t,s){return new op(e,t,s)}class lp{constructor(t,s,n){this.fn=t,this.setter=s,this._value=void 0,this.dep=new To(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=$n-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!s,this.isSSR=n}notify(){if(this.flags|=16,!(this.flags&8)&&_e!==this)return oc(this,!0),!0}get value(){const t=this.dep.track();return lc(this),t&&(t.version=this.dep.version),this._value}set value(t){this.setter&&this.setter(t)}}function cp(e,t,s=!1){let n,i;return ee(e)?n=e:(n=e.get,i=e.set),new lp(n,i,s)}const up={GET:"get",HAS:"has",ITERATE:"iterate"},dp={SET:"set",ADD:"add",DELETE:"delete",CLEAR:"clear"},bi={},Bi=new WeakMap;let vs;function fp(){return vs}function kc(e,t=!1,s=vs){if(s){let n=Bi.get(s);n||Bi.set(s,n=[]),n.push(e)}}function pp(e,t,s=re){const{immediate:n,deep:i,once:o,scheduler:r,augmentJob:a,call:l,onStop:u}=s,c=E=>i?E:nt(E)||i===!1||i===0?jt(E,1):jt(E);let d,f,p,y,g=!1,k=!1;if(Pe(e)?(f=()=>e.value,g=nt(e)):Lt(e)?(f=()=>c(e),g=!0):W(e)?(k=!0,g=e.some(E=>Lt(E)||nt(E)),f=()=>e.map(E=>{if(Pe(E))return E.value;if(Lt(E))return c(E);if(ee(E))return l?l(E,2):E()})):ee(e)?t?f=l?()=>l(e,2):e:f=()=>{if(p){Kt();try{p()}finally{Wt()}}const E=vs;vs=d;try{return l?l(e,3,[y]):e(y)}finally{vs=E}}:f=We,t&&i){const E=f,w=i===!0?1/0:i;f=()=>jt(E(),k?w+1:w)}const I=zr(),_=()=>{d.stop(),I&&I.active&&Vr(I.effects,d)};let v=!1;if(o&&t){const E=t;t=(...w)=>{v=!0;try{return E(...w)}finally{_()}}}let S=k?new Array(e.length).fill(bi):bi;const m=E=>{if(!(v||!(d.flags&1)||!d.dirty&&!E))if(t){const w=d.run();if(E||i||g||(k?w.some((C,T)=>Be(C,S[T])):Be(w,S))){const C=vs;Kt();try{p&&p(),vs=d;const T=[w,S===bi?void 0:k&&S[0]===bi?[]:S,y];S=w,l?l(t,3,T):t(...T)}finally{vs=C,Wt()}}}else d.run()};return a&&a(m),d=new Vn(f),d.scheduler=r?()=>r(m,!1):m,y=E=>kc(E,!1,d),p=d.onStop=()=>{const E=Bi.get(d);if(E){if(l)l(E,4);else for(const w of E)w();Bi.delete(d)}},u&&(d.onStop=()=>{p(),u()}),t?n?m(!0):S=d.run():r?r(m.bind(null,!0),!0):d.run(),_.pause=d.pause.bind(d),_.resume=d.resume.bind(d),_.stop=_,_}function jt(e,t=1/0,s){if(t<=0||!he(e)||e.__v_skip||(s=s||new Map,(s.get(e)||0)>=t))return e;if(s.set(e,t),t--,Pe(e))jt(e.value,t,s);else if(W(e))if(Lt(e)&&!Pt(e)&&!nt(e)){const n=le(e);qe(n,"iterate",ln);for(let i=0;i<n.length;i++){const o=n[i];jt(Pe(o)?o:yt(o),t,s)}}else for(let n=0;n<e.length;n++)jt(e[n],t,s);else if(Ut(e)||ys(e))e.forEach(n=>{jt(n,t,s)});else if(go(e)){for(const i in e)jt(e[i],t,s);const n=le(e);for(const i of Object.getOwnPropertySymbols(n))Object.prototype.propertyIsEnumerable.call(n,i)&&jt(e[i],t,s)}return e}const wc=[];function hp(e){wc.push(e)}function mp(){wc.pop()}function vp(e,t){}const gp={SETUP_FUNCTION:0,0:"SETUP_FUNCTION",RENDER_FUNCTION:1,1:"RENDER_FUNCTION",NATIVE_EVENT_HANDLER:5,5:"NATIVE_EVENT_HANDLER",COMPONENT_EVENT_HANDLER:6,6:"COMPONENT_EVENT_HANDLER",VNODE_HOOK:7,7:"VNODE_HOOK",DIRECTIVE_HOOK:8,8:"DIRECTIVE_HOOK",TRANSITION_HOOK:9,9:"TRANSITION_HOOK",APP_ERROR_HANDLER:10,10:"APP_ERROR_HANDLER",APP_WARN_HANDLER:11,11:"APP_WARN_HANDLER",FUNCTION_REF:12,12:"FUNCTION_REF",ASYNC_COMPONENT_LOADER:13,13:"ASYNC_COMPONENT_LOADER",SCHEDULER:14,14:"SCHEDULER",COMPONENT_UPDATE:15,15:"COMPONENT_UPDATE",APP_UNMOUNT_CLEANUP:16,16:"APP_UNMOUNT_CLEANUP"},bp={sp:"serverPrefetch hook",bc:"beforeCreate hook",c:"created hook",bm:"beforeMount hook",m:"mounted hook",bu:"beforeUpdate hook",u:"updated",bum:"beforeUnmount hook",um:"unmounted hook",a:"activated hook",da:"deactivated hook",ec:"errorCaptured hook",rtc:"renderTracked hook",rtg:"renderTriggered hook",0:"setup function",1:"render function",2:"watcher getter",3:"watcher callback",4:"watcher cleanup function",5:"native event handler",6:"component event handler",7:"vnode hook",8:"directive hook",9:"transition hook",10:"app errorHandler",11:"app warnHandler",12:"ref function",13:"async component loader",14:"scheduler flush",15:"component update",16:"app unmount cleanup function"};function gn(e,t,s,n){try{return n?e(...n):e()}catch(i){Us(i,t,s)}}function _t(e,t,s,n){if(ee(e)){const i=gn(e,t,s,n);return i&&$r(i)&&i.catch(o=>{Us(o,t,s,void 0,!0)}),i}if(W(e)){const i=[];for(let o=0;o<e.length;o++)i.push(_t(e[o],t,s,n));return i}}function Us(e,t,s,n=!0,i=!1){const o=t?t.vnode:null,{errorHandler:r,throwUnhandledErrorInProduction:a}=t&&t.appContext.config||re;if(t){let l=t.parent;const u=t.proxy,c=`https://vuejs.org/error-reference/#runtime-${s}`;for(;l;){const d=l.ec;if(d&&!l.isUnmounted&&(!i||l.scope.active)){for(let f=0;f<d.length;f++)if(d[f](e,u,c)===!1)return}l=l.parent}if(r){Kt(),gn(r,null,10,[e,u,c]),Wt();return}}yp(e,s,o,n,a)}function yp(e,t,s,n=!0,i=!1){if(i)throw e;console.error(e)}const tt=[];let Mt=-1;const qt=[];let gs=null,Zs=0;const xc=Promise.resolve();let Hi=null;function Ls(e){const t=Hi||xc;return e?t.then(this?e.bind(this):e):t}function _p(e){let t=Mt+1,s=tt.length;for(;t<s;){const n=t+s>>>1,i=tt[n],o=zn(i);o<e||o===e&&i.flags&2?t=n+1:s=n}return t}function xo(e){if(!(e.flags&1)){const t=zn(e),s=tt[tt.length-1];!s||!(e.flags&2)&&t>=zn(s)?tt.push(e):tt.splice(_p(t),0,e),e.flags|=1,Nc()}}function Nc(){Hi||(Hi=xc.then(Oc))}function ns(e){if(!W(e))gs&&e.id===-1?gs.splice(Zs+1,0,e):e.flags&1||(qt.push(e),e.flags|=1);else for(let t=0;t<e.length;t++)qt.push(e[t]);Nc()}function Ic(e,t,s,n=Mt+1){for(;n<tt.length;n++){const i=tt[n];if(i&&i.flags&2){if(e&&i.id!==e.uid||t!==void 0&&!(i.id>=t))continue;tt.splice(n,1),n=e?n-1:Mt,i.flags&4&&(i.flags&=-2),i(),i.flags&4||(i.flags&=-2)}}}function Pc(e,t,s=0){if(qt.length){let n=qt,i=0;if(t){n=[];for(let r=0;r<qt.length;r++){const a=qt[r];(a.i!==void 0?!a.i||a.i.uid<s:t.has(a))?qt[i++]=a:n.push(a)}}const o=[...new Set(n)].sort((r,a)=>zn(r)-zn(a));if(qt.length=i,gs){for(let r=0;r<o.length;r++)gs.push(o[r]);return}for(gs=o,Zs=0;Zs<gs.length;Zs++){const r=gs[Zs];r.flags&4&&(r.flags&=-2),r.flags&8||r(),r.flags&=-2}gs=null,Zs=0}}let Jo=!1;function Mc(e,t){if(Jo){e();return}const s=t===void 0?void 0:new Set(qt);e(),Jo=!0;try{Ic(void 0,t),Pc(void 0,s,t)}finally{Jo=!1}}const zn=e=>e.id==null?e.flags&2?-1:1/0:e.id;function Oc(e){try{for(Mt=0;Mt<tt.length;Mt++){const t=tt[Mt];t&&!(t.flags&8)&&(t.flags&4&&(t.flags&=-2),gn(t,t.i,t.i?15:14),t.flags&4||(t.flags&=-2))}}finally{for(;Mt<tt.length;Mt++){const t=tt[Mt];t&&(t.flags&=-2)}Mt=-1,tt.length=0,Pc(),Hi=null,(tt.length||qt.length)&&Oc()}}let Qs,yi=[];function Rc(e,t){var s,n;Qs=e,Qs?(Qs.enabled=!0,yi.forEach(({event:i,args:o})=>Qs.emit(i,...o)),yi=[]):typeof window<"u"&&window.HTMLElement&&!((n=(s=window.navigator)==null?void 0:s.userAgent)!=null&&n.includes("jsdom"))?((t.__VUE_DEVTOOLS_HOOK_REPLAY__=t.__VUE_DEVTOOLS_HOOK_REPLAY__||[]).push(o=>{Rc(o,t)}),setTimeout(()=>{Qs||(t.__VUE_DEVTOOLS_HOOK_REPLAY__=null,yi=[])},3e3)):yi=[]}let Ke=null,No=null;function Bn(e){const t=Ke;return Ke=e,No=e&&e.type.__scopeId||null,t}function Sp(e){No=e}function Cp(){No=null}const Ep=e=>Ur;function Ur(e,t=Ke,s){if(!t||e._n)return e;const n=(...i)=>{n._d&&Wn(-1);const o=Bn(t),r=as.length;let a;try{a=e(...i)}finally{for(let l=as.length;l>r;l--)Do();Bn(o),n._d&&Wn(1)}return a};return n._n=!0,n._c=!0,n._d=!0,n}function Tp(e,t){if(Ke===null)return e;const s=li(Ke),n=e.dirs||(e.dirs=[]);for(let i=0;i<t.length;i++){const o=t[i];let r=o[0];const a=o[1],l=o[2],u=o[3]===void 0?re:o[3];r&&(ee(r)&&(r={mounted:r,updated:r}),r.deep&&jt(a),n.push({dir:r,instance:s,value:a,oldValue:void 0,arg:l,modifiers:u}))}return e}function Bt(e,t,s,n){let i=e;if(n==="beforeMount")e._mount=e;else if(n==="beforeUpdate"){const a=t&&t._mount;a&&(a._latest=e,e._mount=a)}else if(n==="mounted"){const a=e._latest;e._mount=e._latest=void 0,a&&(i=a,a._mount=void 0)}const o=i.dirs,r=t&&t.dirs;for(let a=0;a<o.length;a++){let l=o[a];r?l.oldValue=r[a].value:n==="mounted"&&l.oldValue!==void 0&&(l=ne({},l,{oldValue:void 0}));let u=l.dir[n];u&&(Kt(),_t(u,s,8,[e.el,l,i,t]),Wt())}}function Lc(e,t){if(Ue){let s=Ue.provides;const n=Ue.parent&&Ue.parent.provides;n===s&&(s=Ue.provides=Object.create(n)),s[e]=t}}function Rn(e,t,s=!1){const n=ot();if(n||Ds){let i=Ds?Ds._context.provides:n?n.parent==null||n.ce?n.vnode.appContext&&n.vnode.appContext.provides:n.parent.provides:void 0;if(i&&e in i)return i[e];if(arguments.length>1)return s&&ee(t)?t.call(n&&n.proxy):t}}function Ap(){return!!(ot()||Ds)}const Dc=Symbol.for("v-scx"),Fc=()=>Rn(Dc);function kp(e,t){return ri(e,null,t)}function wp(e,t){return ri(e,null,{flush:"post"})}function Vc(e,t){return ri(e,null,{flush:"sync"})}function He(e,t,s){return ri(e,t,s)}function ri(e,t,s=re){const{immediate:n,deep:i,flush:o,once:r}=s,a=ne({},s),l=t&&n||!t&&o!=="post";let u;if(zs){if(o==="sync"){const y=Fc();u=y.__watcherHandles||(y.__watcherHandles=[])}else if(!l){const y=()=>{};return y.stop=We,y.resume=We,y.pause=We,y}}let c=Ue,d;if(c&&zr()!==c.scope)if(c.scope.active){const y=c.scope.run(()=>new Co);y.run(()=>Eo(()=>Promise.resolve().then(()=>{c=null,d&&(d.i=null)}))),a.onStop=()=>y.stop()}else c=null;a.call=(y,g,k)=>_t(y,c,g,k);let f=!1;o==="post"?a.scheduler=y=>{y.i=c,Ie(y,c&&c.suspense)}:o!=="sync"&&(f=!0,a.scheduler=(y,g)=>{g?y():xo(y)}),a.augmentJob=y=>{d=y,t&&(y.flags|=4),f&&(y.flags|=2,c&&(y.id=c.uid,y.i=c))};const p=pp(e,t,a);return zs&&(u?u.push(p):l&&p()),p}function xp(e,t,s){const n=this.proxy,i=te(e)?e.includes(".")?$c(n,e):()=>n[e]:e.bind(n,n);let o;ee(t)?o=t:(o=t.handler,s=t);const r=yn(this),a=ri(i,o.bind(n),s);return r(),a}function $c(e,t){const s=t.split(".");return()=>{let n=e;for(let i=0;i<s.length&&n;i++)n=n[s[i]];return n}}const hs=new WeakMap,zc=Symbol("_vte"),Io=e=>e.__isTeleport,Is=e=>e&&(e.disabled||e.disabled===""),Np=e=>e&&(e.defer||e.defer===""),qa=e=>typeof SVGElement<"u"&&e instanceof SVGElement,Ua=e=>typeof MathMLElement=="function"&&e instanceof MathMLElement,fr=(e,t)=>{const s=e&&e.to;return te(s)?t?t(s):null:s},Ip={name:"Teleport",__isTeleport:!0,process(e,t,s,n,i,o,r,a,l,u){const{mc:c,pc:d,pbc:f,o:{insert:p,querySelector:y,createText:g,createComment:k,parentNode:I}}=u,_=Is(t.props);let{dynamicChildren:v}=t;const S=(w,C,T)=>{w.shapeFlag&16&&c(w.children,C,T,i,o,r,a,l)},m=(w=t)=>{const C=Is(w.props),T=w.target=fr(w.props,y),A=pr(T,w,g,p);T&&(r!=="svg"&&qa(T)?r="svg":r!=="mathml"&&Ua(T)&&(r="mathml"),i&&i.isCE&&(i.ce._teleportTargets||(i.ce._teleportTargets=new Set)).add(T),C||(S(w,T,A),wn(w,!1)))},E=w=>{const C=()=>{if(hs.get(w)===C){if(hs.delete(w),Is(w.props)){const T=I(w.el)||s;S(w,T,w.anchor),wn(w,!0)}m(w)}};hs.set(w,C),Ie(C,o)};if(e==null){const w=t.el=g(""),C=t.anchor=g("");if(p(w,s,n),p(C,s,n),Np(t.props)||o&&o.pendingBranch){E(t);return}_&&(S(t,s,C),wn(t,!0)),m()}else{t.el=e.el;const w=t.anchor=e.anchor,C=hs.get(e);if(C){C.flags|=8,hs.delete(e),E(t);return}t.targetStart=e.targetStart;const T=t.target=e.target,A=t.targetAnchor=e.targetAnchor,L=Is(e.props),x=L?s:T,M=L?w:A;if(r==="svg"||qa(T)?r="svg":(r==="mathml"||Ua(T))&&(r="mathml"),v?(f(e.dynamicChildren,v,x,i,o,r,a),oa(e,t,!0)):l||d(e,t,x,M,i,o,r,a,!1),_)L?t.props&&e.props&&t.props.to!==e.props.to&&(t.props.to=e.props.to):_i(t,s,w,u,1);else if((t.props&&t.props.to)!==(e.props&&e.props.to)){const R=fr(t.props,y);R&&(t.target=R,_i(t,R,null,u,0))}else L&&_i(t,T,A,u,1);wn(t,_)}},remove(e,t,s,{um:n,o:{remove:i}},o){const{shapeFlag:r,children:a,anchor:l,targetStart:u,targetAnchor:c,target:d,props:f}=e,p=Is(f),y=o||!p,g=hs.get(e);if(g&&(g.flags|=8,hs.delete(e)),d&&(i(u),i(c)),o&&i(l),!g&&(p||d)&&r&16)for(let k=0;k<a.length;k++){const I=a[k];n(I,t,s,y,!!I.dynamicChildren)}},move:_i,hydrate:Pp};function _i(e,t,s,{o:{insert:n},m:i},o=2){o===0&&(e.targetStart&&n(e.targetStart,t,s),n(e.targetAnchor,t,s),s=e.targetAnchor);const{el:r,anchor:a,shapeFlag:l,children:u,props:c}=e,d=o===2;if(d&&n(r,t,s),!hs.has(e)&&(!d||Is(c))&&l&16)for(let f=0;f<u.length;f++)i(u[f],t,s,2);d&&n(a,t,s)}function Pp(e,t,s,n,i,o,{o:{nextSibling:r,parentNode:a,querySelector:l,insert:u,createText:c}},d){function f(k,I){let _=I;for(;_;){if(_&&_.nodeType===8){if(_.data==="teleport start anchor")t.targetStart=_;else if(_.data==="teleport anchor"){t.targetAnchor=_,k._lpa=t.targetAnchor&&r(t.targetAnchor);break}}_=r(_)}}function p(k,I){I.anchor=d(r(k),I,a(k),s,n,i,o)}const y=t.target=fr(t.props,l),g=Is(t.props);if(y){const k=y._lpa||y.firstChild;if(t.shapeFlag&16)if(g)f(y,k),p(e,t),t.targetAnchor||pr(y,t,c,u,a(e)===y?e:null);else{t.anchor=r(e),f(y,k);const I=!!t.targetAnchor;I||pr(y,t,c,u),d(I?k&&r(k):null,t,y,s,n,i,o,t.targetAnchor)}wn(t,g)}else g&&t.shapeFlag&16&&(p(e,t),t.targetStart=e,t.targetAnchor=r(e));return t.anchor&&r(t.anchor)}const Mp=Ip;function wn(e,t){const s=e.ctx;s&&s.ut&&(t?s.ut(e.el,e.anchor):s.ut(e.targetStart,e.targetAnchor))}function pr(e,t,s,n,i=null){const o=t.targetStart=s(""),r=t.targetAnchor=s("");return o[zc]=r,e&&(n(o,e,i),n(r,e,i)),r}const mt=Symbol("_leaveCb"),En=Symbol("_enterCb");function Kr(){const e={isMounted:!1,isLeaving:!1,isUnmounting:!1,leavingVNodes:new Map};return Ge(()=>{e.isMounted=!0}),bn(()=>{e.isUnmounting=!0}),e}const kt=[Function,Array],Wr={mode:String,appear:Boolean,persisted:Boolean,onBeforeEnter:kt,onEnter:kt,onAfterEnter:kt,onEnterCancelled:kt,onBeforeLeave:kt,onLeave:kt,onAfterLeave:kt,onLeaveCancelled:kt,onBeforeAppear:kt,onAppear:kt,onAfterAppear:kt,onAppearCancelled:kt},Op={name:"BaseTransition",props:Wr,setup(e,{slots:t}){const s=ot(),n=Kr();return()=>{const i=t.default&&Po(t.default(),!0),o=i&&i.length?Bc(i):s.subTree?Eu():void 0;if(!o)return;const r=le(e),{mode:a}=r;if(n.isLeaving)return Yo(o);const l=ji(o);if(!l)return Yo(o);const u=cn(l,r,n,s);l.type!==xe&&Dt(l,u);let c=s.subTree&&ji(s.subTree);if(c&&c.type!==xe&&!xt(c,l)&&Hn(s.subTree)){let d=cn(c,r,n,s);if(Dt(c,d),a==="out-in"&&l.type!==xe)return n.isLeaving=!0,d.afterLeave=()=>{if(n.isLeaving=!1,!(s.job.flags&8))if(s.effect.flags&2){const f=()=>{s.job.flags&8||s.update()};f.i=s,xo(f)}else s.update();delete d.afterLeave,c=void 0},Yo(o);a==="in-out"&&l.type!==xe?d.delayLeave=(f,p,y)=>{const g=jc(n,c);g[String(c.key)]=c,f[mt]=()=>{p(),f[mt]=void 0,delete u.delayedLeave,delete d.delayLeave,c=void 0},u.delayedLeave=()=>{y(),delete u.delayedLeave,delete d.delayLeave,c=void 0}}:c=void 0}else c&&(c=void 0);return o}}};function Bc(e){let t=e[0];if(e.length>1){for(const s of e)if(s.type!==xe){t=s;break}}return t}const Hc=Op;function jc(e,t){const{leavingVNodes:s}=e;let n=s.get(t.type);return n||(n=Object.create(null),s.set(t.type,n)),n}function cn(e,t,s,n){const{appear:i,mode:o,persisted:r=!1,onBeforeEnter:a,onEnter:l,onAfterEnter:u,onEnterCancelled:c,onBeforeLeave:d,onLeave:f,onAfterLeave:p,onLeaveCancelled:y,onBeforeAppear:g,onAppear:k,onAfterAppear:I,onAppearCancelled:_}=t,v=String(e.key),S=jc(s,e),m=(C,T)=>{C&&_t(C,n,9,T)},E=(C,T)=>{const A=T[1];m(C,T),W(C)?C.every(L=>L.length<=1)&&A():C.length<=1&&A()},w={mode:o,persisted:r,beforeEnter(C){let T=a;if(!s.isMounted)if(i)T=g||a;else return;C[mt]&&C[mt](!0);const A=S[v];if(A&&xt(e,A)){let L=A.el[mt];if(!L){const x=Hn(A);L=x&&x.el[mt]}L&&L()}m(T,[C])},enter(C){if(C[mt]){w.delayedLeave&&w.delayedLeave();return}let T=l,A=u,L=c;if(!s.isMounted)if(i)T=k||l,A=I||u,L=_||c;else return;let x=!1;C[En]=R=>{x||(x=!0,R?m(L,[C]):m(A,[C]),w.delayedLeave&&w.delayedLeave(),C[En]=void 0)};const M=C[En].bind(null,!1);T?E(T,[C,M]):M()},leave(C,T){const A=String(e.key);if(C[En]&&C[En](!0),s.isUnmounting)return T();m(d,[C]);let L=!1;C[mt]=M=>{L||(L=!0,T(),M?m(y,[C]):m(p,[C]),C[mt]=void 0,S[A]===e&&delete S[A])};const x=C[mt].bind(null,!1);S[A]=e,f?E(f,[C,x]):x()},clone(C){const T=cn(C,t,s,n);return T.afterLeave=()=>{w.afterLeave&&w.afterLeave()},T.delayLeave=(A,L,x)=>{w.delayLeave?w.delayLeave(A,L,x):x()},T.delayedLeave=()=>{w.delayedLeave&&w.delayedLeave()},T}};return w}function Yo(e){if(ai(e))return e=Gt(e),e.children=null,e}function ji(e){if(!ai(e))return Io(e.type)&&e.children?Bc(e.children):e;if(e.component)return e.component.subTree;const{shapeFlag:t,children:s}=e;if(s){if(t&16)return s[0];if(t&32&&ee(s.default))return s.default()}}function Dt(e,t){if(e.shapeFlag&6&&e.component){e.transition=t;const s=e.component.subTree;Dt(Io(s.type)&&ji(s)||s,t)}else if(e.shapeFlag&128){const s=e.suspense;if(s){const n=s.isHydrating?s.pendingBranch:s.activeBranch;n&&Dt(n,t.clone(n))}else e.ssContent.transition=t.clone(e.ssContent),e.ssFallback.transition=t.clone(e.ssFallback)}else if(e.transition=t,e.type===Re&&W(e.children)){const s=sa(e.children,!1);s&&Dt(s,t)}}function Po(e,t=!1,s){let n=[],i=0;for(let o=0;o<e.length;o++){let r=e[o];const a=s==null?r.key:String(s)+String(r.key!=null?r.key:o);r.type===Re?(r.patchFlag&128&&i++,n=n.concat(Po(r.children,t,a))):(t||r.type!==xe)&&n.push(a!=null?Gt(r,{key:a}):r)}if(i>1)for(let o=0;o<n.length;o++)n[o].patchFlag=-2;return n}function Hn(e){if(e.component)return Hn(e.component.subTree);if(e.type===Re){const t=W(e.children)&&sa(e.children,!1);return t?Hn(t):void 0}if(e.type!==xe)return e}function Gr(e,t){return ee(e)?ne({name:e.name},t,{setup:e}):e}function Rp(){const e=ot();return e?(e.appContext.config.idPrefix||"v")+"-"+e.ids[0]+e.ids[1]++:""}function Jr(e){e.ids=[e.ids[0]+e.ids[2]+++"-",0,0]}function Lp(e){const t=ot(),s=Cc(null);if(t){const i=t.refs===re?t.refs={}:t.refs;Object.defineProperty(i,e,{enumerable:!0,get:()=>s.value,set:o=>s.value=o})}return s}function Ka(e,t){let s;return!!((s=Object.getOwnPropertyDescriptor(e,t))&&!s.configurable)}const qi=new WeakMap;function sn(e,t,s,n,i=!1){if(W(e)){e.forEach((g,k)=>sn(g,t&&(W(t)?t[k]:t),s,n,i));return}if(os(n)&&!i){n.shapeFlag&512&&n.type.__asyncResolved&&n.component.subTree.component&&sn(e,t,s,n.component.subTree);return}const o=n.shapeFlag&4?li(n.component):n.el,r=i?null:o,{i:a,r:l}=e,u=t&&t.r,c=a.refs===re?a.refs={}:a.refs,d=a.setupState,f=le(d),p=d===re?Xs:g=>Ka(c,g)?!1:fe(f,g),y=(g,k)=>!(k&&Ka(c,k));if(u!=null&&u!==l){if(Wa(t),te(u))c[u]=null,p(u)&&(d[u]=null);else if(Pe(u)){const g=t;y(u,g.k)&&(u.value=null),g.k&&(c[g.k]=null)}}if(ee(l))gn(l,a,12,[r,c]);else{const g=te(l),k=Pe(l);if(g||k){const I=()=>{if(e.f){const _=g?p(l)?d[l]:c[l]:y()||!e.k?l.value:c[e.k];if(i)W(_)&&Vr(_,o);else if(W(_))_.includes(o)||_.push(o);else if(g)c[l]=[o],p(l)&&(d[l]=c[l]);else{const v=[o];y(l,e.k)&&(l.value=v),e.k&&(c[e.k]=v)}}else g?(c[l]=r,p(l)&&(d[l]=r)):k&&(y(l,e.k)&&(l.value=r),e.k&&(c[e.k]=r))};if(r){const _=()=>{I(),qi.delete(e)};_.id=-1,qi.set(e,_),Ie(_,s)}else Wa(e),I()}}}function Wa(e){const t=qi.get(e);t&&(t.flags|=8,qi.delete(e))}let Ga=!1;const Js=()=>{Ga||(console.error("Hydration completed but contains mismatches."),Ga=!0)},Dp=e=>e.namespaceURI.includes("svg")&&e.tagName!=="foreignObject",Fp=e=>e.namespaceURI.includes("MathML"),Si=e=>{if(e.nodeType===1){if(Dp(e))return"svg";if(Fp(e))return"mathml"}},Ps=e=>e.nodeType===8;function Vp(e){const{mt:t,p:s,o:{patchProp:n,createText:i,nextSibling:o,parentNode:r,remove:a,insert:l,createComment:u}}=e,c=(v,S)=>{const m=v.component?v.component.uid:ku();Mc(()=>{S.hasChildNodes()?d(S.firstChild,v,null,null,null):s(null,v,S),S._vnode=v},m)},d=(v,S,m,E,w,C=!1)=>{C=C||!!S.dynamicChildren;const T=Ps(v)&&v.data==="[",A=()=>g(v,S,m,E,w,T),{type:L,ref:x,shapeFlag:M,patchFlag:R}=S;let K=v.nodeType;S.el=v,R===-2&&(C=!1,S.dynamicChildren=null);let z=null;switch(L){case _s:K!==3?S.children===""?(l(S.el=i(""),r(v),v),z=v):z=A():(v.data!==S.children&&(Js(),v.data=S.children),z=o(v));break;case xe:_(v)?(z=o(v),I(S.el=v.content.firstChild,v,m)):K!==8||T?z=A():z=o(v);break;case rs:if(T&&(v=o(v),K=v.nodeType),K===1||K===3){z=v;const G=!S.children.length;for(let Z=0;Z<S.staticCount;Z++)G&&(S.children+=z.nodeType===1?z.outerHTML:z.data),Z===S.staticCount-1&&(S.anchor=z),z=o(z);return T?o(z):z}else z=A();break;case Re:T?z=y(v,S,m,E,w,C):z=A();break;default:if(M&1)(K!==1||S.type.toLowerCase()!==v.tagName.toLowerCase())&&!_(v)?z=A():z=f(v,S,m,E,w,C);else if(M&6){S.slotScopeIds=w;const G=r(v);if(T?z=k(v):Ps(v)&&v.data==="teleport start"?z=k(v,v.data,"teleport end"):z=o(v),t(S,G,null,m,E,Si(G),C),(os(S)||S.component.asyncDep)&&!S.component.subTree){let Z;T?(Z=Ae(rs),Z.anchor=z?z.previousSibling:G.lastChild):Z=v.nodeType===3?aa(""):Ae(v.nodeType===8?xe:"div"),Z.el=v,S.component.subTree=Z}}else M&64?K!==8?z=A():z=S.type.hydrate(v,S,m,E,w,C,e,p):M&128&&(z=S.type.hydrate(v,S,m,E,Si(r(v)),w,C,e,d))}return x!=null&&sn(x,null,E,S),z},f=(v,S,m,E,w,C)=>{C=C||!!S.dynamicChildren;const{type:T,dynamicProps:A,props:L,patchFlag:x,shapeFlag:M,dirs:R,transition:K}=S,z=T==="input"||T==="option",G=!!A;if(z||G||x!==-1||K&&T!=="template"&&_(v)){R&&Bt(S,null,m,"created");let Z=!1;if(_(v)){Z=vu(null,K)&&m&&m.vnode.props&&m.vnode.props.appear;const oe=v.content.firstChild;if(Z){const Ce=oe.getAttribute("class");Ce&&(oe.$cls=Ce),K.beforeEnter(oe)}I(oe,v,m),S.el=v=oe}if(M&16&&!(L&&(L.innerHTML||L.textContent))){let oe=p(v.firstChild,S,v,m,E,w,C);for(oe&&!xn(v,1)&&Js();oe;){const Ce=oe;oe=oe.nextSibling,a(Ce)}}else if(M&8){let oe=S.children;oe[0]===`
`&&(v.tagName==="PRE"||v.tagName==="TEXTAREA")&&(oe=oe.slice(1));const{textContent:Ce}=v;Ce!==oe&&Ce!==oe.replace(/\r\n|\r/g,`
`)&&(xn(v,0)||Js(),v.textContent=S.children)}if(L){if(z||G||!C||x&48){const oe=v.tagName.includes("-"),Ce=v.namespaceURI.includes("svg")?"svg":v.namespaceURI.includes("MathML")?"mathml":void 0;for(const ae in L)if(z&&(ae.endsWith("value")||ae==="indeterminate")||Hs(ae)&&!is(ae)||ae[0]==="."||oe&&!is(ae)||A&&A.includes(ae)){if(zp(v,ae,L[ae])||Bp(v,ae,L[ae]))continue;n(v,ae,null,L[ae],Ce,m)}}else if(L.onClick)n(v,"onClick",null,L.onClick,void 0,m);else if(x&4&&Lt(L.style))for(const oe in L.style)L.style[oe]}let ue;(ue=L&&L.onVnodeBeforeMount)&&ct(ue,m,S),R&&Bt(S,null,m,"beforeMount"),((ue=L&&L.onVnodeMounted)||R||Z)&&Ji(()=>{ue&&ct(ue,m,S),Z&&K.enter(v),R&&Bt(S,null,m,"mounted")},E)}return v.nextSibling},p=(v,S,m,E,w,C,T,A)=>{T=T||!!S.dynamicChildren;const L=S.children,x=L.length,M=S.type===Re;let R=!1;for(let K=0;K<x;K++){const z=L[K]=T?Ot(L[K]):ut(L[K]),G=z.type===_s;M&&v&&Ps(v)&&v.data==="]"&&(A=v),v&&v!==A?(G&&!T&&K+1<x&&ut(L[K+1]).type===_s&&(l(i(v.data.slice(z.children.length)),m,o(v)),v.data=z.children),v=d(v,z,E,w,C,T)):G&&!z.children?l(z.el=i(""),m,A):(R||(R=!0,xn(m,1)||Js()),s(null,z,m,A,E,w,Si(m),C))}return v},y=(v,S,m,E,w,C)=>{const{slotScopeIds:T}=S;T&&(w=w?w.concat(T):T);const A=r(v),L=p(o(v),S,A,m,E,w,C);return L&&Ps(L)&&L.data==="]"?o(S.anchor=L):(xn(A,1)||Js(),l(S.anchor=u("]"),A,L),L)},g=(v,S,m,E,w,C)=>{if(jp(v,S)||Js(),S.el=null,C){const L=k(v);for(;;){const x=o(v);if(x&&x!==L)a(x);else break}}const T=o(v),A=r(v);return a(v),s(null,S,A,T,m,E,Si(A),w),m&&m.vnode.el===v&&(m.vnode.el=S.el,Lo(m,S.el)),T},k=(v,S="[",m="]")=>{let E=0;for(;v;)if(v=o(v),v&&Ps(v)&&(v.data===S&&E++,v.data===m)){if(E===0)return o(v);E--}return v},I=(v,S,m)=>{const E=S.parentNode;E&&E.replaceChild(v,S);let w=m;for(;w;)w.vnode.el===S&&(w.vnode.el=w.subTree.el=v),w=w.parent},_=v=>v.nodeType===1&&v.tagName==="TEMPLATE";return[c,d]}const $p=new Set(["src","srcset","href","poster"]);function zp(e,t,s){return $p.has(t)?e.getAttribute(t)===(s==null?null:`${s}`):!1}function Bp(e,t,s){return(t==="innerHTML"||t==="textContent")&&s!=null&&e[t]===`${s}`}const Ui="data-allow-mismatch",Hp={0:"text",1:"children",2:"class",3:"style",4:"attribute"};function xn(e,t){if(e&&e.nodeType!==1)return!1;if(t===0||t===1)for(;e&&!e.hasAttribute(Ui);)e=e.parentElement;return Yr(e&&e.getAttribute(Ui),t)}function Yr(e,t){if(e==null)return!1;if(e==="")return!0;{const s=e.split(",");return t===0&&s.includes("children")?!0:s.includes(Hp[t])}}function jp(e,t){return xn(e.parentElement,1)||qp(e)||Up(t)}function qp(e){return e.nodeType===1&&Yr(e.getAttribute(Ui),1)}function Up({props:e}){const t=e&&e[Ui];return typeof t=="string"&&Yr(t,1)}const Kp=_o().requestIdleCallback||(e=>setTimeout(e,1)),Wp=_o().cancelIdleCallback||(e=>clearTimeout(e)),Gp=(e=1e4)=>t=>{const s=Kp(t,{timeout:e});return()=>Wp(s)};function Jp(e){const{top:t,left:s,bottom:n,right:i}=e.getBoundingClientRect(),{innerHeight:o,innerWidth:r}=window;return(t>0&&t<o||n>0&&n<o)&&(s>0&&s<r||i>0&&i<r)}const Yp=e=>(t,s)=>{const n=new IntersectionObserver(o=>{for(const r of o)if(r.isIntersecting){n.disconnect(),t();break}},e),i=o=>{if(Jp(o))return t(),n.disconnect(),!1;if(getComputedStyle(o).display==="contents"){for(let r=0;r<o.children.length;r++)if(i(o.children[r])===!1)return!1}n.observe(o)};return s(o=>{if(o instanceof Element)return i(o)}),()=>n.disconnect()},Zp=e=>t=>{if(e){const s=matchMedia(e);if(s.matches)t();else return s.addEventListener("change",t,{once:!0}),()=>s.removeEventListener("change",t)}},Qp=(e=[])=>(t,s)=>{te(e)&&(e=[e]);let n=!1;const i=r=>{n||(n=!0,o(),t(),r.target.dispatchEvent(new r.constructor(r.type,r)))},o=()=>{s(r=>{for(const a of e)r.removeEventListener(a,i)})};return s(r=>{for(const a of e)r.addEventListener(a,i,{once:!0})}),o};function Xp(e,t){if(Ps(e)&&e.data==="["){let s=1,n=e.nextSibling;for(;n;){if(n.nodeType===1){if(t(n)===!1)break}else if(Ps(n))if(n.data==="]"){if(--s===0)break}else n.data==="["&&s++;n=n.nextSibling}}else t(e)}const os=e=>!!e.type.__asyncLoader;function eh(e){ee(e)&&(e={loader:e});const{loader:t,loadingComponent:s,errorComponent:n,delay:i=200,hydrate:o,timeout:r,suspensible:a=!0,onError:l}=e;let u=null,c,d=0;const f=()=>(d++,u=null,p()),p=()=>{let y;return u||(y=u=t().catch(g=>{if(g=g instanceof Error?g:new Error(String(g)),l)return new Promise((k,I)=>{l(g,()=>k(f()),()=>I(g),d+1)});throw g}).then(g=>y!==u&&u?u:(g&&(g.__esModule||g[Symbol.toStringTag]==="Module")&&(g=g.default),c=g,g)))};return Gr({name:"AsyncComponentWrapper",__asyncLoader:p,__asyncHydrate(y,g,k){const I=y.isConnected;let _=!1;(g.bu||(g.bu=[])).push(()=>_=!0);const v=()=>{_||!y.parentNode||I&&!y.isConnected||k()},S=o?()=>{const m=o(v,E=>Xp(y,E));m&&(g.bum||(g.bum=[])).push(m)}:v;c?S():p().then(()=>!g.isUnmounted&&S())},get __asyncResolved(){return c},setup(){const y=Ue;if(Jr(y),c)return()=>Ci(c,y);const g=m=>{u=null,Us(m,y,13,!n,!0)};if(a&&y.suspense||zs)return p().then(m=>()=>Ci(m,y)).catch(m=>(g(m),()=>n?Ae(n,{error:m}):null));const k=F(!1),I=F(),_=F(!!i);let v,S;return Eo(()=>{v!=null&&clearTimeout(v),S!=null&&clearTimeout(S)}),i&&(S=setTimeout(()=>{y.isUnmounted||(_.value=!1)},i)),r!=null&&(v=setTimeout(()=>{if(!y.isUnmounted&&!k.value&&!I.value){const m=new Error(`Async component timed out after ${r}ms.`);g(m),I.value=m}},r)),p().then(()=>{y.isUnmounted||(k.value=!0,y.parent&&ai(y.parent.vnode)&&y.parent.update())}).catch(m=>{if(y.isUnmounted){u=null;return}g(m),I.value=m}),()=>{if(k.value&&c)return Ci(c,y);if(I.value&&n)return Ae(n,{error:I.value});if(s&&!_.value)return Ci(s,y)}}})}function Ci(e,t){const{ref:s,props:n,children:i,ce:o}=t.vnode,r=Ae(e,n,i);return r.ref=s,r.ce=o,delete t.vnode.ce,r}const ai=e=>e.type.__isKeepAlive,th={name:"KeepAlive",__isKeepAlive:!0,props:{include:[String,RegExp,Array],exclude:[String,RegExp,Array],max:[String,Number]},setup(e,{slots:t}){const s=ot(),n=s.ctx;if(!n.renderer)return()=>{const _=t.default&&t.default();return _&&_.length===1?_[0]:_};const i=new Map,o=new Set;let r=null;const a=s.suspense,{renderer:{p:l,m:u,um:c,o:{createElement:d}}}=n,f=d("div");n.activate=(_,v,S,m,E)=>{const w=_.component;u(_,v,S,0,a),l(w.vnode,_,v,S,w,a,m,_.slotScopeIds,E),Ie(()=>{w.isDeactivated=!1,w.a&&tn(w.a);const C=_.props&&_.props.onVnodeMounted;C&&ct(C,w.parent,_)},a)},n.deactivate=_=>{const v=i.get(_.key==null?_.type:_.key);if(!v||v.component!==_.component)return!1;const S=_.component;return Wi(S.m),Wi(S.a),u(_,f,null,1,a),Ie(()=>{S.da&&tn(S.da);const m=_.props&&_.props.onVnodeUnmounted;m&&ct(m,S.parent,_),S.isDeactivated=!0},a),!0};function p(_){Ei(_),c(_,s,a,!0)}function y(_){i.forEach((v,S)=>{const m=Er(os(v)?v.type.__asyncResolved||{}:v.type);m&&!_(m)&&g(S)})}function g(_){const v=i.get(_);v&&(!r||!xt(v,r))?p(v):r&&(r.key==null?r.type:r.key)===_&&(Ei(r),v&&Ei(v)),i.delete(_),o.delete(_)}He(()=>[e.include,e.exclude],([_,v])=>{_&&y(S=>Nn(_,S)),v&&y(S=>!Nn(v,S))},{flush:"post",deep:!0});let k=null;const I=()=>{if(k!=null)if(Gi(s.subTree.type)){const _=()=>{const v=Ti(s.subTree);v.component&&i.set(k,v)};s.subTree.suspense.pendingBranch?Ie(_,s.subTree.suspense):_()}else i.set(k,Ti(s.subTree))};return Ge(I),Mo(I),bn(()=>{i.forEach(_=>{const{subTree:v,suspense:S}=s,m=Ti(v);if(_.type===m.type&&_.key===m.key){Ei(m);const E=m.component.da;E&&Ie(E,S);return}p(_)})}),()=>{if(k=null,!t.default)return r=null;const _=t.default(),v=_[0];if(_.length>1)return r=null,_;if(!cs(v)||!(v.shapeFlag&4)&&!(v.shapeFlag&128))return r=null,v;let S=Ti(v);if(S.type===xe)return r=null,S;const m=S.type,E=Er(os(S)?S.type.__asyncResolved||{}:m),{include:w,exclude:C,max:T}=e;if(w&&(!E||!Nn(w,E))||C&&E&&Nn(C,E))return S.shapeFlag&=-257,r=S,v;const A=S.key==null?m:S.key,L=i.get(A);return S.el&&(S=Gt(S),v.shapeFlag&128&&(v.ssContent=S)),k=A,L?(S.el=L.el,S.component=L.component,S.transition&&Dt(S,S.transition),S.shapeFlag|=512,o.delete(A),o.add(A)):(o.add(A),T&&o.size>parseInt(T,10)&&g(o.values().next().value)),S.shapeFlag|=256,r=S,Gi(v.type)?v:S}}},sh=th;function Nn(e,t){return W(e)?e.some(s=>Nn(s,t)):te(e)?e.split(",").includes(t):of(e)?(e.lastIndex=0,e.test(t)):!1}function qc(e,t){Kc(e,"a",t)}function Uc(e,t){Kc(e,"da",t)}function Kc(e,t,s=Ue){const n=e.__wdc||(e.__wdc=()=>{let i=s;for(;i;){if(i.isDeactivated)return;i=i.parent}return e()});if(jn(t,n,s),s){let i=s.parent;for(;i&&i.parent;)ai(i.parent.vnode)&&nh(n,t,s,i),i=i.parent}}function nh(e,t,s,n){const i=jn(t,e,n,!0),o=jn("um",()=>Vr(n[t],i),s);o.flags=16}function Ei(e){e.shapeFlag&=-257,e.shapeFlag&=-513}function Ti(e){return e.shapeFlag&128?e.ssContent:e}function jn(e,t,s=Ue,n=!1){if(s){const i=s[e]||(s[e]=[]),o=t.__weh||(t.__weh=(...r)=>{Kt();const a=yn(s),l=_t(t,s,e,r);return a(),Wt(),l});return n?i.unshift(o):i.push(o),o}}const us=e=>(t,s=Ue)=>{(!zs||e==="sp")&&jn(e,(...n)=>t(...n),s)},Wc=us("bm"),Ge=us("m"),Zr=us("bu"),Mo=us("u"),bn=us("bum"),Oo=us("um"),Gc=us("sp"),Jc=us("rtg"),Yc=us("rtc");function Zc(e,t=Ue){jn("ec",e,t)}const Qr="components",ih="directives";function oh(e,t){return Xr(Qr,e,!0,t)||e}const Qc=Symbol.for("v-ndc");function rh(e){return te(e)?Xr(Qr,e,!1)||e:e||Qc}function ah(e){return Xr(ih,e)}function Xr(e,t,s=!0,n=!1){const i=Ke||Ue;if(i){const o=i.type;if(e===Qr){const a=Er(o,!1);if(a&&(a===t||a===ye(t)||a===qs(ye(t))))return o}const r=Ja(i[e]||o[e],t)||Ja(i.appContext[e],t);return!r&&n?o:r}}function Ja(e,t){return e&&(e[t]||e[ye(t)]||e[qs(ye(t))])}function lh(e,t,s,n){let i;const o=s&&s[n],r=W(e);if(r||te(e)){const a=r&&Lt(e);let l=!1,u=!1;a&&(l=!nt(e),u=Pt(e),e=Ao(e)),i=new Array(e.length);for(let c=0,d=e.length;c<d;c++)i[c]=t(l?u?Es(yt(e[c])):yt(e[c]):e[c],c,void 0,o&&o[c])}else if(typeof e=="number")if(!Number.isInteger(e)||e<0)i=[];else{i=new Array(e);for(let a=0;a<e;a++)i[a]=t(a+1,a,void 0,o&&o[a])}else if(he(e))if(e[Symbol.iterator])i=Array.from(e,(a,l)=>t(a,l,void 0,o&&o[l]));else{const a=Object.keys(e);i=new Array(a.length);for(let l=0,u=a.length;l<u;l++){const c=a[l];i[l]=t(e[c],c,l,o&&o[l])}}else i=[];return s&&(s[n]=i),i}function ch(e,t){for(let s=0;s<t.length;s++){const n=t[s];if(W(n))for(let i=0;i<n.length;i++)e[n[i].name]=n[i].fn;else n&&(e[n.name]=n.key?(...i)=>{const o=n.fn(...i);return o&&(o.key=n.key),o}:n.fn)}return e}function uh(e,t,s,n,i,o){if(s==null&&(s={}),Ke.ce||Ke.parent&&os(Ke.parent)&&Ke.parent.ce){const u=o!=null&&s.key==null?ne({},s,{key:o}):s,c=Object.keys(u).length>0;return t!=="default"&&(u.name=t),Kn(),Yi(Re,null,[Ae("slot",u,n&&n())],c?-2:64)}let r=e[t];r&&r._c&&(r._d=!1);const a=as.length;Kn();let l;try{const u=r&&ea(r(s)),c=s.key||o||u&&u.key;l=Yi(Re,{key:(c&&!Xe(c)?c:`_${t}`)+(!u&&n?"_fb":"")},u||(n?n():[]),u&&e._===1?64:-2)}catch(u){for(let c=as.length;c>a;c--)Do();throw u}finally{r&&r._c&&(r._d=!0)}return!i&&l.scopeId&&(l.slotScopeIds=[l.scopeId+"-s"]),l}function ea(e){return e.some(t=>cs(t)?!(t.type===xe||t.type===Re&&!ea(t.children)):!0)?e:null}function dh(e,t){const s={};for(const n in e)s[t&&/[A-Z]/.test(n)?`on:${n}`:en(n)]=e[n];return s}const hr=e=>e?xu(e)?li(e):hr(e.parent):null,Ln=ne(Object.create(null),{$:e=>e,$el:e=>e.vnode.el,$data:e=>e.data,$props:e=>e.props,$attrs:e=>e.attrs,$slots:e=>e.slots,$refs:e=>e.refs,$parent:e=>hr(e.parent),$root:e=>hr(e.root),$host:e=>e.ce,$emit:e=>e.emit,$options:e=>ta(e),$forceUpdate:e=>e.f||(e.f=()=>{xo(e.update)}),$nextTick:e=>e.n||(e.n=Ls.bind(e.proxy)),$watch:e=>xp.bind(e)}),Zo=(e,t)=>e!==re&&!e.__isScriptSetup&&fe(e,t),mr={get({_:e},t){if(t==="__v_skip")return!0;const{ctx:s,setupState:n,data:i,props:o,accessCache:r,type:a,appContext:l}=e;if(t[0]!=="$"){const f=r[t];if(f!==void 0)switch(f){case 1:return n[t];case 2:return i[t];case 4:return s[t];case 3:return o[t]}else{if(Zo(n,t))return r[t]=1,n[t];if(i!==re&&fe(i,t))return r[t]=2,i[t];if(fe(o,t))return r[t]=3,o[t];if(s!==re&&fe(s,t))return r[t]=4,s[t];vr&&(r[t]=0)}}const u=Ln[t];let c,d;if(u)return t==="$attrs"&&qe(e.attrs,"get",""),u(e);if((c=a.__cssModules)&&(c=c[t]))return c;if(s!==re&&fe(s,t))return r[t]=4,s[t];if(d=l.config.globalProperties,fe(d,t))return d[t]},set({_:e},t,s){const{data:n,setupState:i,ctx:o}=e;return Zo(i,t)?(i[t]=s,!0):n!==re&&fe(n,t)?(n[t]=s,!0):fe(e.props,t)||t[0]==="$"&&t.slice(1)in e?!1:(o[t]=s,!0)},has({_:{data:e,setupState:t,accessCache:s,ctx:n,appContext:i,props:o,type:r}},a){let l;return!!(s[a]||e!==re&&a[0]!=="$"&&fe(e,a)||Zo(t,a)||fe(o,a)||fe(n,a)||fe(Ln,a)||fe(i.config.globalProperties,a)||(l=r.__cssModules)&&l[a])},defineProperty(e,t,s){return s.get!=null?e._.accessCache[t]=0:fe(s,"value")&&this.set(e,t,s.value,null),Reflect.defineProperty(e,t,s)}},fh=ne({},mr,{get(e,t){if(t!==Symbol.unscopables)return mr.get(e,t,e)},has(e,t){return t[0]!=="_"&&!pf(t)}});function ph(){return null}function hh(){return null}function mh(e){}function vh(e){}function gh(){return null}function bh(){}function yh(e,t){return null}function _h(){return Xc().slots}function Sh(){return Xc().attrs}function Xc(e){const t=ot();return t.setupContext||(t.setupContext=Ou(t))}function qn(e){return W(e)?e.reduce((t,s)=>(t[s]=null,t),{}):e}function Ch(e,t){const s=qn(e);for(const n in t){if(n.startsWith("__skip"))continue;let i=s[n];i?W(i)||ee(i)?i=s[n]={type:i,default:t[n]}:i.default=t[n]:i===null&&(i=s[n]={default:t[n]}),i&&t[`__skip_${n}`]&&(i.skipFactory=!0)}return s}function Eh(e,t){return!e||!t?e||t:W(e)&&W(t)?e.concat(t):ne({},qn(e),qn(t))}function Th(e,t){const s={};for(const n in e)t.includes(n)||Object.defineProperty(s,n,{enumerable:!0,get:()=>e[n]});return s}function Ah(e){const t=ot(),s=zs;let n=e();Gn(),s&&Ss(!1);const i=()=>{yn(t),s&&Ss(!0)},o=()=>{ot()!==t&&t.scope.off(),Gn(),s&&Ss(!1)};return $r(n)&&(n=n.catch(r=>{throw i(),Promise.resolve().then(()=>Promise.resolve().then(o)),r})),[n,()=>{i(),Promise.resolve().then(o)}]}let vr=!0;function kh(e){const t=ta(e),s=e.proxy,n=e.ctx;vr=!1,t.beforeCreate&&Ya(t.beforeCreate,e,"bc");const{data:i,computed:o,methods:r,watch:a,provide:l,inject:u,created:c,beforeMount:d,mounted:f,beforeUpdate:p,updated:y,activated:g,deactivated:k,beforeDestroy:I,beforeUnmount:_,destroyed:v,unmounted:S,render:m,renderTracked:E,renderTriggered:w,errorCaptured:C,serverPrefetch:T,expose:A,inheritAttrs:L,components:x,directives:M,filters:R}=t;if(u&&wh(u,n,null),r)for(const G in r){const Z=r[G];ee(Z)&&(n[G]=Z.bind(s))}if(i){const G=i.call(s,s);he(G)&&(e.data=it(G))}if(vr=!0,o)for(const G in o){const Z=o[G],ue=ee(Z)?Z.bind(s,s):ee(Z.get)?Z.get.bind(s,s):We,oe=!ee(Z)&&ee(Z.set)?Z.set.bind(s):We,Ce=se({get:ue,set:oe});Object.defineProperty(n,G,{enumerable:!0,configurable:!0,get:()=>Ce.value,set:ae=>Ce.value=ae})}if(a)for(const G in a)eu(a[G],n,s,G);if(l){const G=ee(l)?l.call(s):l;Reflect.ownKeys(G).forEach(Z=>{Lc(Z,G[Z])})}c&&Ya(c,e,"c");function z(G,Z){W(Z)?Z.forEach(ue=>G(ue.bind(s))):Z&&G(Z.bind(s))}if(z(Wc,d),z(Ge,f),z(Zr,p),z(Mo,y),z(qc,g),z(Uc,k),z(Zc,C),z(Yc,E),z(Jc,w),z(bn,_),z(Oo,S),z(Gc,T),W(A))if(A.length){const G=e.exposed||(e.exposed={});A.forEach(Z=>{Object.defineProperty(G,Z,{get:()=>s[Z],set:ue=>s[Z]=ue,enumerable:!0})})}else e.exposed||(e.exposed={});m&&e.render===We&&(e.render=m),L!=null&&(e.inheritAttrs=L),x&&(e.components=x),M&&(e.directives=M),T&&Jr(e)}function wh(e,t,s=We){W(e)&&(e=gr(e));for(const n in e){const i=e[n];let o;he(i)?"default"in i?o=Rn(i.from||n,i.default,!0):o=Rn(i.from||n):o=Rn(i),Pe(o)?Object.defineProperty(t,n,{enumerable:!0,configurable:!0,get:()=>o.value,set:r=>o.value=r}):t[n]=o}}function Ya(e,t,s){_t(W(e)?e.map(n=>n.bind(t.proxy)):e.bind(t.proxy),t,s)}function eu(e,t,s,n){let i=n.includes(".")?$c(s,n):()=>s[n];if(te(e)){const o=t[e];ee(o)&&He(i,o)}else if(ee(e))He(i,e.bind(s));else if(he(e))if(W(e))e.forEach(o=>eu(o,t,s,n));else{const o=ee(e.handler)?e.handler.bind(s):t[e.handler];ee(o)&&He(i,o,e)}}function ta(e){const t=e.type,{mixins:s,extends:n}=t,{mixins:i,optionsCache:o,config:{optionMergeStrategies:r}}=e.appContext,a=o.get(t);let l;return a?l=a:!i.length&&!s&&!n?l=t:(l={},i.length&&i.forEach(u=>Ki(l,u,r,!0)),Ki(l,t,r)),he(t)&&o.set(t,l),l}function Ki(e,t,s,n=!1){const{mixins:i,extends:o}=t;o&&Ki(e,o,s,!0),i&&i.forEach(r=>Ki(e,r,s,!0));for(const r in t)if(!(n&&r==="expose")){const a=xh[r]||s&&s[r];e[r]=a?a(e[r],t[r]):t[r]}return e}const xh={data:Za,props:Qa,emits:Qa,methods:In,computed:In,beforeCreate:et,created:et,beforeMount:et,mounted:et,beforeUpdate:et,updated:et,beforeDestroy:et,beforeUnmount:et,destroyed:et,unmounted:et,activated:et,deactivated:et,errorCaptured:et,serverPrefetch:et,components:In,directives:In,watch:Ih,provide:Za,inject:Nh};function Za(e,t){return t?e?function(){return ne(ee(e)?e.call(this,this):e,ee(t)?t.call(this,this):t)}:t:e}function Nh(e,t){return In(gr(e),gr(t))}function gr(e){if(W(e)){const t={};for(let s=0;s<e.length;s++)t[e[s]]=e[s];return t}return e}function et(e,t){return e?[...new Set([].concat(e,t))]:t}function In(e,t){return e?ne(Object.create(null),e,t):t}function Qa(e,t){return e?W(e)&&W(t)?[...new Set([...e,...t])]:ne(Object.create(null),qn(e),qn(t??{})):t}function Ih(e,t){if(!e)return t;if(!t)return e;const s=ne(Object.create(null),e);for(const n in t)s[n]=et(e[n],t[n]);return s}function tu(){return{app:null,config:{isNativeTag:Xs,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let Ph=0;function Mh(e,t){return function(n,i=null){ee(n)||(n=ne({},n)),i!=null&&!he(i)&&(i=null);const o=tu(),r=new WeakSet,a=[];let l=!1;const u=o.app={_uid:Ph++,_component:n,_props:i,_container:null,_context:o,_instance:null,version:Du,get config(){return o.config},set config(c){},use(c,...d){return r.has(c)||(c&&ee(c.install)?(r.add(c),c.install(u,...d)):ee(c)&&(r.add(c),c(u,...d))),u},mixin(c){return o.mixins.includes(c)||o.mixins.push(c),u},component(c,d){return d?(o.components[c]=d,u):o.components[c]},directive(c,d){return d?(o.directives[c]=d,u):o.directives[c]},mount(c,d,f){if(!l){const p=u._ceVNode||Ae(n,i);return p.appContext=o,f===!0?f="svg":f===!1&&(f=void 0),d&&t?t(p,c):e(p,c,f),l=!0,u._container=c,c.__vue_app__=u,li(p.component)}},onUnmount(c){a.push(c)},unmount(){l&&(_t(a,u._instance,16),e(null,u._container),delete u._container.__vue_app__)},provide(c,d){return o.provides[c]=d,u},runWithContext(c){const d=Ds;Ds=u;try{return c()}finally{Ds=d}}};return u}}let Ds=null;function Oh(e,t,s=re){const n=ot(),i=ye(t),o=dt(t),r=su(e,i),a=Tc((l,u)=>{let c,d=re,f;return Vc(()=>{const p=e[i];Be(c,p)&&(c=p,u())}),{get(){return l(),s.get?s.get(c):c},set(p){const y=s.set?s.set(p):p;if(!Be(y,c)&&!(d!==re&&Be(p,d)))return;const g=n.vnode.props,k=!!(g&&(t in g||i in g||o in g)&&(`onUpdate:${t}`in g||`onUpdate:${i}`in g||`onUpdate:${o}`in g));k||(c=p,u()),n.emit(`update:${t}`,y),Be(p,d)&&(Be(p,y)&&!Be(y,f)||k&&d!==re&&!Be(y,c))&&u(),d=p,f=y}}});return a[Symbol.iterator]=()=>{let l=0;return{next(){return l<2?{value:l++?r||re:a,done:!1}:{done:!0}}}},a}const su=(e,t)=>t==="modelValue"||t==="model-value"?e.modelModifiers:e[`${t}Modifiers`]||e[`${ye(t)}Modifiers`]||e[`${dt(t)}Modifiers`];function Rh(e,t,...s){if(e.isUnmounted)return;const n=e.vnode.props||re;let i=s;const o=t.startsWith("update:"),r=o&&su(n,t.slice(7));r&&(r.trim&&(i=s.map(c=>te(c)?c.trim():c)),r.number&&(i=i.map(ti)));let a,l=n[a=en(t)]||n[a=en(ye(t))];!l&&o&&(l=n[a=en(dt(t))]),l&&_t(l,e,6,i);const u=n[a+"Once"];if(u){if(!e.emitted)e.emitted={};else if(e.emitted[a])return;e.emitted[a]=!0,_t(u,e,6,i)}}const Lh=new WeakMap;function nu(e,t,s=!1){const n=s?Lh:t.emitsCache,i=n.get(e);if(i!==void 0)return i;const o=e.emits;let r={},a=!1;if(!ee(e)){const l=u=>{const c=nu(u,t,!0);c&&(a=!0,ne(r,c))};!s&&t.mixins.length&&t.mixins.forEach(l),e.extends&&l(e.extends),e.mixins&&e.mixins.forEach(l)}return!o&&!a?(he(e)&&n.set(e,null),null):(W(o)?o.forEach(l=>r[l]=null):ne(r,o),he(e)&&n.set(e,r),r)}function Ro(e,t){return!e||!Hs(t)?!1:(t=t.slice(2),t=t==="Once"?t:t.replace(/Once$/,""),fe(e,t[0].toLowerCase()+t.slice(1))||fe(e,dt(t))||fe(e,t))}function Pi(e){const{type:t,vnode:s,proxy:n,withProxy:i,propsOptions:[o],slots:r,attrs:a,emit:l,render:u,renderCache:c,props:d,data:f,setupState:p,ctx:y,inheritAttrs:g}=e,k=Bn(e);let I,_;try{if(s.shapeFlag&4){const S=i||n,m=S;I=ut(u.call(m,S,c,d,p,f,y)),_=a}else{const S=t;I=ut(S.length>1?S(d,{attrs:a,slots:r,emit:l}):S(d,null)),_=t.props?a:Dh(a)}}catch(S){as.length=0,Us(S,e,1),I=Ae(xe)}let v=I;if(_&&g!==!1){const S=Object.keys(_),{shapeFlag:m}=v;S.length&&m&7&&(o&&S.some(vo)&&(_=Fh(_,o)),v=Gt(v,_,!1,!0))}if(s.dirs&&(v=Gt(v,null,!1,!0),v.dirs=v.dirs?v.dirs.concat(s.dirs):s.dirs),s.transition){const S=Io(v.type)&&ji(v)||v;Dt(S,s.transition)}return I=v,Bn(k),I}function sa(e,t=!0){let s;for(let n=0;n<e.length;n++){const i=e[n];if(cs(i)){if(i.type!==xe||i.children==="v-if"){if(s)return;s=i}}else return}return s}const Dh=e=>{let t;for(const s in e)(s==="class"||s==="style"||Hs(s))&&((t||(t={}))[s]=e[s]);return t},Fh=(e,t)=>{const s={};for(const n in e)(!vo(n)||!(n.slice(9)in t))&&(s[n]=e[n]);return s};function Vh(e,t,s){const{props:n,children:i,component:o}=e,{props:r,children:a,patchFlag:l}=t,u=o.emitsOptions;if(t.dirs||t.transition)return!0;if(s&&l>=0){if(l&1024)return!0;if(l&16)return n?Xa(n,r,u):!!r;if(l&8){const c=t.dynamicProps;for(let d=0;d<c.length;d++){const f=c[d];if(iu(r,n,f)&&!Ro(u,f))return!0}}}else return(i||a)&&(!a||!a.$stable)?!0:n===r?!1:n?r?Xa(n,r,u):!0:!!r;return!1}function Xa(e,t,s){const n=Object.keys(t);if(n.length!==Object.keys(e).length)return!0;for(let i=0;i<n.length;i++){const o=n[i];if(!fe(e,o)||iu(t,e,o)&&!Ro(s,o))return!0}return!1}function iu(e,t,s){const n=e[s],i=t[s];return s==="style"&&he(n)&&he(i)?!It(n,i):n!==i}function Lo({vnode:e,parent:t,suspense:s},n){for(;t;){const i=t.subTree;if(i.suspense&&i.suspense.activeBranch===e&&(i.suspense.vnode.el=i.el=n,e=i),i===e)(e=t.vnode).el=n,t=t.parent;else break}s&&s.activeBranch===e&&(s.vnode.el=n)}const ou={},ru=()=>Object.create(ou),au=e=>Object.getPrototypeOf(e)===ou;function $h(e,t,s,n=!1){const i={},o=ru();e.propsDefaults=Object.create(null),lu(e,t,i,o);for(const r in e.propsOptions[0])r in i||(i[r]=void 0);s?e.props=n?i:_c(i):e.type.props?e.props=i:e.props=o,e.attrs=o}function zh(e,t,s,n){const{props:i,attrs:o,vnode:{patchFlag:r}}=e,a=le(i),[l]=e.propsOptions;let u=!1;if((n||r>0)&&!(r&16)){if(r&8){const c=e.vnode.dynamicProps;for(let d=0;d<c.length;d++){let f=c[d];if(Ro(e.emitsOptions,f))continue;const p=t[f];if(l)if(fe(o,f))p!==o[f]&&(o[f]=p,u=!0);else{const y=ye(f);i[y]=br(l,a,y,p,e,!1)}else p!==o[f]&&(o[f]=p,u=!0)}}}else{lu(e,t,i,o)&&(u=!0);let c;for(const d in a)(!t||!fe(t,d)&&((c=dt(d))===d||!fe(t,c)))&&(l?s&&(s[d]!==void 0||s[c]!==void 0)&&(i[d]=br(l,a,d,void 0,e,!0)):delete i[d]);if(o!==a)for(const d in o)(!t||!fe(t,d))&&(delete o[d],u=!0)}u&&ts(e.attrs,"set","")}function lu(e,t,s,n){const[i,o]=e.propsOptions;let r=!1,a;if(t)for(let l in t){if(is(l))continue;const u=t[l];let c;i&&fe(i,c=ye(l))?!o||!o.includes(c)?s[c]=u:(a||(a={}))[c]=u:Ro(e.emitsOptions,l)||(!(l in n)||u!==n[l])&&(n[l]=u,r=!0)}if(o){const l=le(s),u=a||re;for(let c=0;c<o.length;c++){const d=o[c];s[d]=br(i,l,d,u[d],e,!fe(u,d))}}return r}function br(e,t,s,n,i,o){const r=e[s];if(r!=null){const a=fe(r,"default");if(a&&n===void 0){const l=r.default;if(r.type!==Function&&!r.skipFactory&&ee(l)){const{propsDefaults:u}=i;if(s in u)n=u[s];else{const c=yn(i);n=u[s]=l.call(null,t),c()}}else n=l;i.ce&&i.ce._setProp(s,n)}r[0]&&(o&&!a?n=!1:r[1]&&(n===""||n===dt(s))&&(n=!0))}return n}const Bh=new WeakMap;function cu(e,t,s=!1){const n=s?Bh:t.propsCache,i=n.get(e);if(i)return i;const o=e.props,r={},a=[];let l=!1;if(!ee(e)){const c=d=>{l=!0;const[f,p]=cu(d,t,!0);ne(r,f),p&&a.push(...p)};!s&&t.mixins.length&&t.mixins.forEach(c),e.extends&&c(e.extends),e.mixins&&e.mixins.forEach(c)}if(!o&&!l)return he(e)&&n.set(e,Ms),Ms;if(W(o))for(let c=0;c<o.length;c++){const d=ye(o[c]);el(d)&&(r[d]=re)}else if(o)for(const c in o){const d=ye(c);if(el(d)){const f=o[c],p=r[d]=W(f)||ee(f)?{type:f}:ne({},f),y=p.type;let g=!1,k=!0;if(W(y))for(let I=0;I<y.length;++I){const _=y[I],v=ee(_)&&_.name;if(v==="Boolean"){g=!0;break}else v==="String"&&(k=!1)}else g=ee(y)&&y.name==="Boolean";p[0]=g,p[1]=k,(g||fe(p,"default"))&&a.push(d)}}const u=[r,a];return he(e)&&n.set(e,u),u}function el(e){return e[0]!=="$"&&!is(e)}const na=e=>e==="_"||e==="_ctx"||e==="$stable",ia=e=>W(e)?e.map(ut):[ut(e)],Hh=(e,t,s)=>{if(t._n)return t;const n=Ur((...i)=>ia(t(...i)),s);return n._c=!1,n},uu=(e,t,s)=>{const n=e._ctx;for(const i in e){if(na(i))continue;const o=e[i];if(ee(o))t[i]=Hh(i,o,n);else if(o!=null){const r=ia(o);t[i]=()=>r}}},du=(e,t)=>{const s=ia(t);e.slots.default=()=>s},fu=(e,t,s)=>{for(const n in t)(s||!na(n))&&(e[n]=t[n])},jh=(e,t,s)=>{const n=e.slots=ru();if(e.vnode.shapeFlag&32){const i=t._;i?(fu(n,t,s),s&&Ql(n,"_",i,!0)):uu(t,n)}else t&&du(e,t)},qh=(e,t,s)=>{const{vnode:n,slots:i}=e;let o=!0,r=re;if(n.shapeFlag&32){const a=t._;a?s&&a===1?o=!1:fu(i,t,s):(o=!t.$stable,uu(t,i)),r=t}else t&&(du(e,t),r={default:1});if(o)for(const a in i)!na(a)&&r[a]==null&&delete i[a]},Ie=Ji;function pu(e){return mu(e)}function hu(e){return mu(e,Vp)}function mu(e,t){const s=_o();s.__VUE__=!0;const{insert:n,remove:i,patchProp:o,createElement:r,createText:a,createComment:l,setText:u,setElementText:c,parentNode:d,nextSibling:f,setScopeId:p=We,insertStaticContent:y}=e,g=(h,b,N,$=null,O=null,D=null,B=void 0,U=null,j=!!b.dynamicChildren)=>{if(h===b)return;h&&!xt(h,b)&&($=Ks(h),ae(h,O,D,!0),h=null),b.patchFlag===-2&&(j=!1,b.dynamicChildren=null),b.dynamicChildren&&h&&h.dynamicChildren&&h.dynamicChildren.hasOnce&&(b.dynamicChildren===Ms&&(b.dynamicChildren=[]),b.dynamicChildren.hasOnce=!0);const{type:P,ref:J,shapeFlag:q}=b;switch(P){case _s:k(h,b,N,$);break;case xe:I(h,b,N,$);break;case rs:h==null&&_(b,N,$,B);break;case Re:x(h,b,N,$,O,D,B,U,j);break;default:q&1?m(h,b,N,$,O,D,B,U,j):q&6?M(h,b,N,$,O,D,B,U,j):(q&64||q&128)&&P.process(h,b,N,$,O,D,B,U,j,ds)}J!=null&&O?sn(J,h&&h.ref,D,b||h,!b):J==null&&h&&h.ref!=null&&sn(h.ref,null,D,h,!0)},k=(h,b,N,$)=>{if(h==null)n(b.el=a(b.children),N,$);else{const O=b.el=h.el;b.children!==h.children&&u(O,b.children)}},I=(h,b,N,$)=>{h==null?n(b.el=l(b.children||""),N,$):b.el=h.el},_=(h,b,N,$)=>{[h.el,h.anchor]=y(h.children,b,N,$,h.el,h.anchor)},v=({el:h,anchor:b},N,$)=>{let O;for(;h&&h!==b;)O=f(h),n(h,N,$),h=O;n(b,N,$)},S=({el:h,anchor:b})=>{let N;for(;h&&h!==b;)N=f(h),i(h),h=N;i(b)},m=(h,b,N,$,O,D,B,U,j)=>{if(b.type==="svg"?B="svg":b.type==="math"&&(B="mathml"),h==null)E(b,N,$,O,D,B,U,j);else{const P=h.el&&h.el._isVueCE?h.el:null;try{P&&P._beginPatch(),T(h,b,O,D,B,U,j)}finally{P&&P._endPatch()}}},E=(h,b,N,$,O,D,B,U)=>{let j,P;const{props:J,shapeFlag:q,transition:Q,dirs:X}=h;if(j=h.el=r(h.type,D,J&&J.is,J),q&8?c(j,h.children):q&16&&C(h.children,j,null,$,O,Qo(h,D),B,U),X&&Bt(h,null,$,"created"),w(j,h,h.scopeId,B,$),J){for(const ge in J)ge!=="value"&&!is(ge)&&o(j,ge,null,J[ge],D,$);"value"in J&&o(j,"value",null,J.value,D),(P=J.onVnodeBeforeMount)&&ct(P,$,h)}X&&Bt(h,null,$,"beforeMount");const ce=vu(O,Q);ce?Q.beforeEnter(j):Q&&!Q.persisted&&(j[yr]=!0),n(j,b,N),((P=J&&J.onVnodeMounted)||ce||X)&&Ie(()=>{P&&ct(P,$,h),ce&&Q.enter(j),X&&Bt(h,null,$,"mounted")},O)},w=(h,b,N,$,O)=>{if(N&&p(h,N),$)for(let D=0;D<$.length;D++)p(h,$[D]);if(O){let D=O.subTree;if(b===D||Gi(D.type)&&(D.ssContent===b||D.ssFallback===b)){const B=O.vnode;w(h,B,B.scopeId,B.slotScopeIds,O.parent)}}},C=(h,b,N,$,O,D,B,U,j=0)=>{for(let P=j;P<h.length;P++){const J=h[P]=U?Ot(h[P]):ut(h[P]);g(null,J,b,N,$,O,D,B,U)}},T=(h,b,N,$,O,D,B)=>{const U=b.el=h.el;let{patchFlag:j,dynamicChildren:P,dirs:J}=b;j|=h.patchFlag&16;const q=h.props||re,Q=b.props||re;let X;if(N&&ws(N,!1),(X=Q.onVnodeBeforeUpdate)&&ct(X,N,b,h),J&&Bt(b,h,N,"beforeUpdate"),N&&ws(N,!0),P&&(!h.dynamicChildren||h.dynamicChildren.length!==P.length)&&(j=0,B=!1,P=null),(q.innerHTML&&Q.innerHTML==null||q.textContent&&Q.textContent==null)&&c(U,""),P?A(h.dynamicChildren,P,U,N,$,Qo(b,O),D):B||Z(h,b,U,null,N,$,Qo(b,O),D,!1),j>0){if(j&16)L(U,q,Q,N,O);else if(j&2&&q.class!==Q.class&&o(U,"class",null,Q.class,O),j&4&&o(U,"style",q.style,Q.style,O),j&8){const ce=b.dynamicProps;for(let ge=0;ge<ce.length;ge++){const ve=ce[ge],ke=q[ve],Ne=Q[ve];(Ne!==ke||ve==="value")&&o(U,ve,ke,Ne,O,N)}}j&1&&h.children!==b.children&&c(U,b.children)}else!B&&P==null&&L(U,q,Q,N,O);((X=Q.onVnodeUpdated)||J)&&Ie(()=>{X&&ct(X,N,b,h),J&&Bt(b,h,N,"updated")},$)},A=(h,b,N,$,O,D,B)=>{for(let U=0;U<b.length;U++){const j=h[U],P=b[U],J=j.el||nn(j),q=J&&(j.type===Re||!xt(j,P)||j.shapeFlag&198)?d(J):N;g(j,P,q,null,$,O,D,B,!0)}},L=(h,b,N,$,O)=>{if(b!==N){if(b!==re)for(const D in b)!is(D)&&!(D in N)&&o(h,D,b[D],null,O,$);for(const D in N){if(is(D))continue;const B=N[D],U=b[D];B!==U&&D!=="value"&&o(h,D,U,B,O,$)}"value"in N&&o(h,"value",b.value,N.value,O)}},x=(h,b,N,$,O,D,B,U,j)=>{const P=b.el=h?h.el:a(""),J=b.anchor=h?h.anchor:a("");let{patchFlag:q,dynamicChildren:Q,slotScopeIds:X}=b;X&&(U=U?U.concat(X):X),h==null?(n(P,N,$),n(J,N,$),C(b.children||[],N,J,O,D,B,U,j)):q>0&&q&64&&Q&&h.dynamicChildren&&h.dynamicChildren.length===Q.length?(A(h.dynamicChildren,Q,N,O,D,B,U),(b.key!=null||O&&b===O.subTree)&&oa(h,b,!0)):Z(h,b,N,J,O,D,B,U,j)},M=(h,b,N,$,O,D,B,U,j)=>{b.slotScopeIds=U,h==null?b.shapeFlag&512?O.ctx.activate(b,N,$,B,j):R(b,N,$,O,D,B,j):K(h,b,j)},R=(h,b,N,$,O,D,B)=>{const U=h.component=wu(h,$,O);if(ai(h)&&(U.ctx.renderer=ds),Nu(U,!1,B),U.asyncDep){if(O&&O.registerDep(U,z,B,D),!h.el){const j=U.subTree=Ae(xe);I(null,j,b,N),h.placeholder=j.el}}else z(U,h,b,N,O,D,B)},K=(h,b,N)=>{const $=b.component=h.component;if(Vh(h,b,N))if($.asyncDep&&!$.asyncResolved){b.el=h.el,b.placeholder=h.placeholder,G($,b,N);return}else $.next=b,$.update();else b.el=h.el,b.placeholder=h.placeholder,$.vnode=b},z=(h,b,N,$,O,D,B)=>{const U=()=>{if(h.isMounted){let{next:q,bu:Q,u:X,parent:ce,vnode:ge}=h;{const De=gu(h);if(De){q&&(q.el=ge.el,G(h,q,B)),De.asyncDep.then(()=>{const at=()=>{h.job.flags&8||(O&&O.pendingBranch?Ie(at,O):P())};at.flags=48,Ie(at,O)});return}}let ve=q,ke;ws(h,!1),q?(q.el=ge.el,G(h,q,B)):q=ge,Q&&tn(Q),(ke=q.props&&q.props.onVnodeBeforeUpdate)&&ct(ke,ce,q,ge),ws(h,!0);const Ne=Pi(h),rt=h.subTree;h.subTree=Ne,g(rt,Ne,d(rt.el||nn(rt)),Ks(rt),h,O,D),q.el=Ne.el,ve===null&&Lo(h,Ne.el),X&&Ie(X,O),(ke=q.props&&q.props.onVnodeUpdated)&&Ie(()=>ct(ke,ce,q,ge),O)}else{let q;const{el:Q,props:X}=b,{bm:ce,m:ge,parent:ve,root:ke,type:Ne}=h,rt=os(b);if(ws(h,!1),ce&&tn(ce),!rt&&(q=X&&X.onVnodeBeforeMount)&&ct(q,ve,b),ws(h,!0),Q&&At){const De=()=>{h.subTree=Pi(h),At(Q,h.subTree,h,O,null)};rt&&Ne.__asyncHydrate?Ne.__asyncHydrate(Q,h,De):De()}else{ke.ce&&ke.ce._hasShadowRoot()&&ke.ce._injectChildStyle(Ne,h.parent?h.parent.type:void 0);const De=h.subTree=Pi(h);g(null,De,N,$,h,O,D),b.el=De.el}if(ge&&Ie(ge,O),!rt&&(q=X&&X.onVnodeMounted)){const De=b;Ie(()=>ct(q,ve,De),O)}(b.shapeFlag&256||ve&&os(ve.vnode)&&ve.vnode.shapeFlag&256)&&h.a&&Ie(h.a,O),h.isMounted=!0,b=N=$=null}};h.scope.on();const j=h.effect=new Vn(U);h.scope.off();const P=h.update=j.run.bind(j),J=h.job=j.runIfDirty.bind(j);J.i=h,J.id=h.uid,j.scheduler=()=>xo(J),ws(h,!0),P()},G=(h,b,N)=>{b.component=h;const $=h.vnode.props;h.vnode=b,h.next=null,zh(h,b.props,$,N),qh(h,b.children,N),Kt(),Ic(h),Wt()},Z=(h,b,N,$,O,D,B,U,j=!1)=>{const P=h&&h.children,J=h?h.shapeFlag:0,q=b.children,{patchFlag:Q,shapeFlag:X}=b;if(Q>0){if(Q&128){oe(P,q,N,$,O,D,B,U,j);return}else if(Q&256){ue(P,q,N,$,O,D,B,U,j);return}}X&8?(J&16&&ks(P,O,D),q!==P&&c(N,q)):J&16?X&16?oe(P,q,N,$,O,D,B,U,j):ks(P,O,D,!0):(J&8&&c(N,""),X&16&&C(q,N,$,O,D,B,U,j))},ue=(h,b,N,$,O,D,B,U,j)=>{h=h||Ms,b=b||Ms;const P=h.length,J=b.length,q=Math.min(P,J);let Q;for(Q=0;Q<q;Q++){const X=b[Q]=j?Ot(b[Q]):ut(b[Q]);g(h[Q],X,N,null,O,D,B,U,j)}P>J?ks(h,O,D,!0,!1,q):C(b,N,$,O,D,B,U,j,q)},oe=(h,b,N,$,O,D,B,U,j)=>{let P=0;const J=b.length;let q=h.length-1,Q=J-1;for(;P<=q&&P<=Q;){const X=h[P],ce=b[P]=j?Ot(b[P]):ut(b[P]);if(xt(X,ce))g(X,ce,N,null,O,D,B,U,j);else break;P++}for(;P<=q&&P<=Q;){const X=h[q],ce=b[Q]=j?Ot(b[Q]):ut(b[Q]);if(xt(X,ce))g(X,ce,N,null,O,D,B,U,j);else break;q--,Q--}if(P>q){if(P<=Q){const X=Q+1,ce=X<J?b[X].el:$;for(;P<=Q;)g(null,b[P]=j?Ot(b[P]):ut(b[P]),N,ce,O,D,B,U,j),P++}}else if(P>Q)for(;P<=q;)ae(h[P],O,D,!0),P++;else{const X=P,ce=P,ge=new Map;for(P=ce;P<=Q;P++){const $e=b[P]=j?Ot(b[P]):ut(b[P]);$e.key!=null&&ge.set($e.key,P)}let ve,ke=0;const Ne=Q-ce+1;let rt=!1,De=0;const at=new Array(Ne);for(P=0;P<Ne;P++)at[P]=0;for(P=X;P<=q;P++){const $e=h[P];if(ke>=Ne){ae($e,O,D,!0);continue}let pt;if($e.key!=null)pt=ge.get($e.key);else for(ve=ce;ve<=Q;ve++)if(at[ve-ce]===0&&xt($e,b[ve])){pt=ve;break}pt===void 0?ae($e,O,D,!0):(at[pt-ce]=P+1,pt>=De?De=pt:rt=!0,g($e,b[pt],N,null,O,D,B,U,j),ke++)}const Ws=rt?Uh(at):Ms;for(ve=Ws.length-1,P=Ne-1;P>=0;P--){const $e=ce+P,pt=b[$e],mi=b[$e+1],Sn=$e+1<J?mi.el||nn(mi):$;at[P]===0?g(null,pt,N,Sn,O,D,B,U,j):rt&&(ve<0||P!==Ws[ve]?Ce(pt,N,Sn,2):ve--)}}},Ce=(h,b,N,$,O=null)=>{const{el:D,type:B,transition:U,children:j,shapeFlag:P}=h;if(P&6){Ce(h.component.subTree,b,N,$);return}if(P&128){h.suspense.move(b,N,$);return}if(P&64){B.move(h,b,N,ds);return}if(B===Re){n(D,b,N);for(let q=0;q<j.length;q++)Ce(j[q],b,N,$);n(h.anchor,b,N);return}if(B===rs){v(h,b,N);return}if($!==2&&P&1&&U)if($===0)U.persisted&&!D[mt]?n(D,b,N):(U.beforeEnter(D),n(D,b,N),Ie(()=>U.enter(D),O));else{const{leave:q,delayLeave:Q,afterLeave:X}=U,ce=()=>{h.ctx.isUnmounted?i(D):n(D,b,N)},ge=()=>{const ve=D._isLeaving||!!D[mt];D._isLeaving&&D[mt](!0),U.persisted&&!ve?ce():q(D,()=>{ce(),X&&X()})};Q?Q(D,ce,ge):ge()}else n(D,b,N)},ae=(h,b,N,$=!1,O=!1)=>{const{type:D,props:B,ref:U,children:j,dynamicChildren:P,shapeFlag:J,patchFlag:q,dirs:Q,cacheIndex:X,memo:ce}=h;if((q===-2||P&&P.hasOnce)&&(O=!1),U!=null&&(Kt(),sn(U,null,N,h,!0),Wt()),X!=null&&(!h.ctx||h.ctx===b)&&(b.renderCache[X]=void 0),J&256&&b.ctx.deactivate(h))return;const ge=J&1&&Q,ve=!os(h);let ke;if(ve&&(ke=B&&B.onVnodeBeforeUnmount)&&ct(ke,b,h),J&6)_n(h.component,N,$);else{if(J&128){h.suspense.unmount(N,$);return}ge&&Bt(h,null,b,"beforeUnmount"),J&64?h.type.remove(h,b,N,ds,$):P&&!P.hasOnce&&(D!==Re||q>0&&q&64)?ks(P,b,N,!1,!0):(D===Re&&q&384||!O&&J&16)&&ks(j,b,N),$&&Tt(h)}const Ne=ce!=null&&X==null;(ve&&(ke=B&&B.onVnodeUnmounted)||ge||Ne)&&Ie(()=>{ke&&ct(ke,b,h),ge&&Bt(h,null,b,"unmounted"),Ne&&(h.el=null)},N)},Tt=h=>{const{type:b,el:N,anchor:$,transition:O}=h,D=b===Re;if(D&&!O){Ve(N,$);return}if(b===rs){S(h),O&&!O.persisted&&O.afterLeave&&O.afterLeave();return}const B=D?Hn(h):h,U=()=>{D?d(N)&&Ve(N,$):i(N),O&&!O.persisted&&O.afterLeave&&O.afterLeave()};if(B&&B.shapeFlag&1&&O&&!O.persisted){const{leave:j,delayLeave:P}=O,J=B.el,q=()=>j(J,U);P?P(J,U,q):q()}else U()},Ve=(h,b)=>{let N;for(;h!==b;)N=f(h),i(h),h=N;i(b)},_n=(h,b,N)=>{const{bum:$,scope:O,job:D,subTree:B,um:U,m:j,a:P}=h;Wi(j),Wi(P),$&&tn($),O.stop(),D?(D.flags|=8,ae(B,h,b,N)):B&&(B.transition=h.vnode.transition,ae(B,h,b,N)),U&&Ie(U,b);const J=()=>{h.isUnmounted=!0};J.flags=16,Ie(J,b)},ks=(h,b,N,$=!1,O=!1,D=0)=>{for(let B=D;B<h.length;B++)ae(h[B],b,N,$,O)},Ks=h=>{if(h.shapeFlag&6)return Ks(h.component.subTree);if(h.shapeFlag&128)return h.suspense.next();const b=f(h.anchor||h.el),N=b&&b[zc];return N?f(N):b},hi=(h,b,N)=>{const $=h&&b._vnode?void 0:h&&h.component?h.component.uid:ku();Mc(()=>{h==null?b._vnode&&ae(b._vnode,null,null,!0):g(b._vnode||null,h,b,null,null,null,N),b._vnode=h},$)},ds={p:g,um:ae,m:Ce,r:Tt,mt:R,mc:C,pc:Z,pbc:A,n:Ks,o:e};let ft,At;return t&&([ft,At]=t(ds)),{render:hi,hydrate:ft,createApp:Mh(hi,ft)}}function Qo({type:e,props:t},s){return s==="svg"&&e==="foreignObject"||s==="mathml"&&e==="annotation-xml"&&t&&t.encoding&&t.encoding.includes("html")?void 0:s}function ws({effect:e,job:t},s){s?(e.flags|=32,t.flags|=4):(e.flags&=-33,t.flags&=-5)}function vu(e,t){return(!e||e&&!e.pendingBranch)&&t&&!t.persisted}function oa(e,t,s=!1){const n=e.children,i=t.children;if(W(n)&&W(i))for(let o=0;o<n.length;o++){const r=n[o];let a=i[o];a.shapeFlag&1&&!a.dynamicChildren&&((a.patchFlag<=0||a.patchFlag===32)&&(a=i[o]=Ot(i[o]),a.el=r.el),!s&&a.patchFlag!==-2&&oa(r,a)),a.type===_s&&(a.patchFlag===-1&&(a=i[o]=Ot(a)),a.el=r.el),a.type===rs&&(a=i[o]=Ot(a),a.el=r.el,a.anchor=r.anchor),a.type===xe&&!a.el&&(a.el=r.el)}}function Uh(e){const t=e.slice(),s=[0];let n,i,o,r,a;const l=e.length;for(n=0;n<l;n++){const u=e[n];if(u!==0){if(i=s[s.length-1],e[i]<u){t[n]=i,s.push(n);continue}for(o=0,r=s.length-1;o<r;)a=o+r>>1,e[s[a]]<u?o=a+1:r=a;u<e[s[o]]&&(o>0&&(t[n]=s[o-1]),s[o]=n)}}for(o=s.length,r=s[o-1];o-- >0;)s[o]=r,r=t[r];return s}function gu(e){const t=e.subTree.component;if(t)return t.asyncDep&&!t.asyncResolved?t:gu(t)}function Wi(e){if(e)for(let t=0;t<e.length;t++)e[t].flags|=8}function nn(e){if(e.placeholder)return e.placeholder;const t=e.component;if(t)return nn(t.subTree);const s=e.suspense;return s&&s.activeBranch?nn(s.activeBranch):null}const Gi=e=>e.__isSuspense;let Mi=0;const yr=Symbol("_deferredEnter"),Kh={name:"Suspense",__isSuspense:!0,process(e,t,s,n,i,o,r,a,l,u){if(e==null)Gh(t,s,n,i,o,r,a,l,u);else{const c=e.suspense;if(o&&o.deps>0&&!o.isHydrating){const d=c.parentComponent;if(!!d&&d.suspense===o&&d.suspenseId!==o.pendingId?o.pendingBranch&&!xt(t.ssContent,c.pendingBranch||c.activeBranch):!c.isInFallback){t.suspense=c,c.vnode=t,t.el=e.el;return}}Jh(e,t,s,n,i,r,a,l,u)}},hydrate:Yh,normalize:Zh},Wh=Kh;function Un(e,t){const s=e.props&&e.props[t];ee(s)&&s()}function tl(e){const t=[];_r(e,t,!0),t.length&&ns(t)}function _r(e,t,s){const{el:n,transition:i,children:o,shapeFlag:r}=e;if(r&6){_r(e.component.subTree,t,s);return}if(!(r&192)&&(r&1&&(!s&&n&&n[yr]&&(n[yr]=void 0,i&&!i.persisted&&(i.beforeEnter(n),t.push(()=>i.enter(n)))),s=!1),r&16))for(let a=0;a<o.length;a++)_r(o[a],t,s)}function Gh(e,t,s,n,i,o,r,a,l){const{p:u,o:{createElement:c}}=l,d=c("div"),f=e.suspense=bu(e,i,n,t,d,s,o,r,a,l);u(null,f.pendingBranch=e.ssContent,d,null,n,f,o,r),f.deps>0?(Un(e,"onPending"),Un(e,"onFallback"),u(null,e.ssFallback,t,s,n,null,o,r),on(f,e.ssFallback)):f.resolve(!1,!0)}function Jh(e,t,s,n,i,o,r,a,{p:l,um:u,o:{createElement:c}}){const d=t.suspense=e.suspense;d.vnode=t,t.el=e.el;const f=t.ssContent,p=t.ssFallback,{activeBranch:y,pendingBranch:g,isInFallback:k,isHydrating:I}=d;if(g)d.pendingBranch=f,xt(g,f)?(d.deps++,l(g,f,I?s:d.hiddenContainer,null,i,d,o,r,a),d.deps--,d.deps<=0?d.resolve():k&&!I&&!d.isFallbackMountPending&&(l(y,p,s,n,i,null,o,r,a),on(d,p))):(d.pendingId=Mi++,I?(d.isHydrating=!1,d.activeBranch=g):u(g,i,d),d.deps=0,yu(d),d.hiddenContainer=c("div"),k?(l(null,f,d.hiddenContainer,null,i,d,o,r,a),d.deps<=0?d.resolve():d.isFallbackMountPending||(l(y,p,s,n,i,null,o,r,a),on(d,p))):y&&xt(y,f)?(l(y,f,s,n,i,d,o,r,a),d.resolve(!0),d.pendingId=Mi++,d.deps=0):(l(null,f,d.hiddenContainer,null,i,d,o,r,a),d.deps<=0&&d.resolve()));else if(y&&xt(y,f))l(y,f,s,n,i,d,o,r,a),on(d,f);else if(Un(t,"onPending"),d.pendingBranch=f,d.pendingId=Mi++,l(null,f,d.hiddenContainer,null,i,d,o,r,a),d.deps<=0)d.resolve();else{const{timeout:_}=d;_>0?d.timeoutTimer=setTimeout(()=>{d.timeoutTimer=void 0,d.fallback(d.vnode.ssFallback)},_):_===0&&d.fallback(p)}}function bu(e,t,s,n,i,o,r,a,l,u,c=!1){const{p:d,m:f,um:p,n:y,o:{parentNode:g,remove:k}}=u;let I;const _=Qh(e);_&&t&&t.pendingBranch&&(I=t.pendingId,t.deps++);const v=e.props?Vi(e.props.timeout):void 0,S=o,m={vnode:e,parent:t,parentComponent:s,namespace:r,container:n,hiddenContainer:i,deps:0,pendingId:Mi++,timeout:typeof v=="number"?v:-1,timeoutTimer:void 0,activeBranch:null,isFallbackMountPending:!1,pendingBranch:null,isInFallback:!c,isHydrating:c,isUnmounted:!1,effects:[],resolve(E=!1,w=!1){const{vnode:C,activeBranch:T,pendingBranch:A,pendingId:L,effects:x,parentComponent:M,container:R,isInFallback:K}=m;let z=m.parent;for(;z&&!z.pendingBranch;)z=z.parent;let G=!1;if(m.isHydrating)m.isHydrating=!1;else if(!E){G=T&&A.transition&&A.transition.mode==="out-in";let ue=!1;if(G){const oe=T.transition,Ce=()=>{if(oe.afterLeave===Ce&&delete oe.afterLeave,L===m.pendingId&&!m.isUnmounted){tl(A),f(A,R,o===S&&!ue?y(T):o,0);let ae=!1;if(z){let Tt=R,Ve;for(;Ve=g(Tt);)Tt=Ve;ae=Tt===z.hiddenContainer}ae||ns(x),K&&C.ssFallback&&(C.ssFallback.el=null)}};oe.afterLeave=Ce}T&&!m.isFallbackMountPending&&(g(T.el||nn(T))===R&&(o=y(T),ue=!0),p(T,M,m,!0),!G&&K&&C.ssFallback&&Ie(()=>C.ssFallback.el=null,m)),G||(tl(A),f(A,R,o,0))}clearTimeout(m.timeoutTimer),m.timeoutTimer=void 0,m.isFallbackMountPending=!1,on(m,A),m.pendingBranch=null,m.isInFallback=!1;let Z=0;for(let ue=0;ue<x.length;ue++){const oe=x[ue];oe.flags&32?ns(oe):x[Z++]=oe}if(x.length=Z,z)for(let ue=0;ue<x.length;ue++)z.effects.push(x[ue]);else G||ns(x);m.effects=[],_&&t&&t.pendingBranch&&I===t.pendingId&&(I=void 0,t.deps--,t.deps===0&&!w&&t.resolve()),Un(C,"onResolve")},fallback(E){if(m.isUnmounted||!m.pendingBranch)return;const{vnode:w,activeBranch:C,parentComponent:T,container:A,namespace:L}=m;Un(w,"onFallback");const x=y(C),M=()=>{if(m.isFallbackMountPending=!1,m.isUnmounted||!m.isInFallback)return;const K=m.vnode.ssFallback;d(null,K,A,x,T,null,L,a,l),on(m,K)},R=E.transition&&E.transition.mode==="out-in";R&&(m.isFallbackMountPending=!0,C.transition.afterLeave=M),m.isInFallback=!0,p(C,T,null,!0),R||M()},move(E,w,C){m.activeBranch&&f(m.activeBranch,E,w,C),m.container=E},next(){return m.activeBranch&&y(m.activeBranch)},registerDep(E,w,C,T){const A=!!m.pendingBranch;A&&m.deps++;const L=E.vnode.el,x=M=>{E.asyncResolved=!0;const{vnode:R}=E;Sr(E,M,!1),L&&(R.el=L);const K=!L&&E.subTree.el;w(E,R,g(L||E.subTree.el),L?null:y(E.subTree),m,T,C),K&&(R.placeholder=null,k(K)),Lo(E,R.el)};E.asyncDep.catch(M=>(E.scope.active&&Us(M,E,0,!1,!0),()=>null)).then(M=>{const R=A&&m.pendingId===E.suspenseId;if(!(m.isUnmounted||E.isUnmounted&&!(R&&m.pendingBranch))){if(Gn(),!E.scope.active){R&&--m.deps===0&&m.resolve();return}if(!R&&m.pendingBranch){const K=()=>{E.isUnmounted||m.isUnmounted||!E.scope.active||(m.pendingBranch?Ji(K,m):x(M))};K.flags=48,Ji(K,m);return}x(M),R&&--m.deps===0&&m.resolve()}})},unmount(E,w){if(m.isUnmounted=!0,clearTimeout(m.timeoutTimer),m.timeoutTimer=void 0,I!==void 0){const C=m.parent,T=I;I=void 0,ns(()=>{C.pendingId===T&&!C.isUnmounted&&--C.deps===0&&C.resolve()})}m.activeBranch&&p(m.activeBranch,s,E,w),m.pendingBranch&&(p(m.pendingBranch,s,m,w),yu(m))}};return m}function Yh(e,t,s,n,i,o,r,a,l){const u=t.suspense=bu(t,n,s,e.parentNode,document.createElement("div"),null,i,o,r,a,!0),c=l(e,u.pendingBranch=t.ssContent,s,u,o,r);return u.deps===0&&u.resolve(!1,!0),c}function Zh(e){const{shapeFlag:t,children:s}=e,n=t&32;e.ssContent=sl(n?s.default:s),e.ssFallback=n?sl(s.fallback):Ae(xe)}function sl(e){let t;if(ee(e)){const s=$s&&e._c;s&&(e._d=!1,Kn()),e=e(),s&&(e._d=!0,t=Ze,Do())}return W(e)&&(e=sa(e)),e=ut(e),t&&!e.dynamicChildren&&(e.dynamicChildren=t.filter(s=>s!==e)),e}function yu(e){const{effects:t}=e;for(let s=0;s<t.length;s++){const n=t[s];n.flags&16&&ns(n)}t.length=0}function Ji(e,t){t&&t.pendingBranch?W(e)?t.effects.push(...e):t.effects.push(e):ns(e)}function on(e,t){e.activeBranch=t;const{vnode:s,parentComponent:n}=e;let i=t.el;for(;!i&&t.component;)t=t.component.subTree,i=t.el;s.el=i,n&&n.subTree===s&&(n.vnode.el=i,Lo(n,i))}function Qh(e){const t=e.props&&e.props.suspensible;return t!=null&&t!==!1}const Re=Symbol.for("v-fgt"),_s=Symbol.for("v-txt"),xe=Symbol.for("v-cmt"),rs=Symbol.for("v-stc"),as=[];let Ze=null;function Kn(e=!1){as.push(Ze=e?null:[])}function Do(){as.pop(),Ze=as[as.length-1]||null}let $s=1;function Wn(e,t=!1){$s+=e,e<0&&Ze&&t&&(Ze.hasOnce=!0)}function _u(e){return e.dynamicChildren=$s>0?Ze||Ms:null,Do(),$s>0&&Ze&&Ze.push(e),e}function Xh(e,t,s,n,i,o){return _u(ra(e,t,s,n,i,o,!0))}function Yi(e,t,s,n,i){return _u(Ae(e,t,s,n,i,!0))}function cs(e){return e?e.__v_isVNode===!0:!1}function xt(e,t){return e.type===t.type&&e.key===t.key}function em(e){}const Su=({key:e})=>e??null,Oi=({ref:e,ref_key:t,ref_for:s})=>(typeof e=="number"&&(e=""+e),e!=null?te(e)||Pe(e)||ee(e)?{i:Ke,r:e,k:t,f:!!s}:e:null);function ra(e,t=null,s=null,n=0,i=null,o=e===Re?0:1,r=!1,a=!1){const l={__v_isVNode:!0,__v_skip:!0,type:e,props:t,key:t&&Su(t),ref:t&&Oi(t),scopeId:No,slotScopeIds:null,children:s,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:o,patchFlag:n,dynamicProps:i,dynamicChildren:null,appContext:null,ctx:Ke};return a?(Zi(l,s),o&128&&e.normalize(l)):s&&(l.shapeFlag|=te(s)?8:16),$s>0&&!r&&Ze&&(l.patchFlag>0||o&6)&&l.patchFlag!==32&&Ze.push(l),l}const Ae=tm;function tm(e,t=null,s=null,n=0,i=null,o=!1){if((!e||e===Qc)&&(e=xe),cs(e)){const a=Gt(e,t,!0);if(s&&Zi(a,s),$s>0&&!o&&Ze){const l=a.shapeFlag&6?Ze.indexOf(e):-1;l>-1?Ze[l]=a:Ze.push(a)}return a.patchFlag=-2,a}if(am(e)&&(e=e.__vccOpts),t){t=Cu(t);let{class:a,style:l}=t;a&&!te(a)&&(t.class=ni(a)),he(l)&&(ii(l)&&!W(l)&&(l=ne({},l)),t.style=si(l))}const r=te(e)?1:Gi(e)?128:Io(e)?64:he(e)?4:ee(e)?2:0;return ra(e,t,s,n,i,r,o,!0)}function Cu(e){return e?ii(e)?ne({},e):au(e)?ne({},e[Mu]||e):e:null}function Gt(e,t,s=!1,n=!1){const{props:i,ref:o,patchFlag:r,children:a,transition:l}=e,u=t?Tu(i||{},t):i,c={__v_isVNode:!0,__v_skip:!0,type:e.type,props:u,key:u&&Su(u),ref:t&&t.ref?s&&o?W(o)?o.concat(Oi(t)):[o,Oi(t)]:Oi(t):o,scopeId:e.scopeId,slotScopeIds:e.slotScopeIds,children:a,target:e.target,targetStart:e.targetStart,targetAnchor:e.targetAnchor,staticCount:e.staticCount,shapeFlag:e.shapeFlag,patchFlag:t&&e.type!==Re?r===-1?16:r|16:r,dynamicProps:e.dynamicProps,dynamicChildren:e.dynamicChildren,appContext:e.appContext,dirs:e.dirs,transition:l,component:e.component,suspense:e.suspense,ssContent:e.ssContent&&Gt(e.ssContent),ssFallback:e.ssFallback&&Gt(e.ssFallback),placeholder:e.placeholder,el:e.el,anchor:e.anchor,ctx:e.ctx,ce:e.ce,cacheIndex:e.cacheIndex};return l&&n&&Dt(c,l.clone(c)),c}function aa(e=" ",t=0){return Ae(_s,null,e,t)}function sm(e,t){const s=Ae(rs,null,e);return s.staticCount=t,s}function Eu(e="",t=!1){return t?(Kn(),Yi(xe,null,e)):Ae(xe,null,e)}function ut(e){return e==null||typeof e=="boolean"?Ae(xe):W(e)?Ae(Re,null,e.slice()):cs(e)?Ot(e):Ae(_s,null,String(e))}function Ot(e){return e.el===null&&e.patchFlag!==-1||e.memo?e:Gt(e)}function Zi(e,t){let s=0;const{shapeFlag:n}=e;if(t==null)t=null;else if(W(t))s=16;else if(typeof t=="object")if(n&65){const i=t.default;i&&(i._c&&(i._d=!1),Zi(e,i()),i._c&&(i._d=!0));return}else{s=32;const i=t._;!i&&!au(t)?t._ctx=Ke:i===3&&Ke&&(Ke.slots._===1?t._=1:(t._=2,e.patchFlag|=1024))}else if(ee(t)){if(n&65){Zi(e,{default:t});return}t={default:t,_ctx:Ke},s=32}else t=String(t),n&64?(s=16,t=[aa(t)]):s=8;e.children=t,e.shapeFlag|=s}function Tu(...e){const t={};for(let s=0;s<e.length;s++){const n=e[s];for(const i in n)if(i==="class")t.class!==n.class&&(t.class=ni([t.class,n.class]));else if(i==="style")t.style=si([t.style,n.style]);else if(Hs(i)){const o=t[i],r=n[i];r&&o!==r&&!(W(o)&&o.includes(r))?t[i]=o?[].concat(o,r):r:r==null&&o==null&&!vo(i)&&(t[i]=r)}else i!==""&&(t[i]=n[i])}return t}function ct(e,t,s,n=null){_t(e,t,7,[s,n])}const nm=tu();let Au=0;function ku(){return Au}function wu(e,t,s){const n=e.type,i=(t?t.appContext:e.appContext)||nm,o={uid:Au++,vnode:e,type:n,parent:t,appContext:i,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new Co(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:t?t.provides:Object.create(i.provides),ids:t?t.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:cu(n,i),emitsOptions:nu(n,i),emit:null,emitted:null,propsDefaults:re,inheritAttrs:n.inheritAttrs,ctx:re,data:re,props:re,attrs:re,slots:re,refs:re,setupState:re,setupContext:null,suspense:s,suspenseId:s?s.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return o.ctx={_:o},o.root=t?t.root:o,o.emit=Rh.bind(null,o),e.ce&&e.ce(o),o}let Ue=null;const ot=()=>Ue||Ke;let Qi,Ss;{const e=_o(),t=(s,n)=>{let i;return(i=e[s])||(i=e[s]=[]),i.push(n),o=>{i.length>1?i.forEach(r=>r(o)):i[0](o)}};Qi=t("__VUE_INSTANCE_SETTERS__",s=>Ue=s),Ss=t("__VUE_SSR_SETTERS__",s=>zs=s)}const yn=e=>{const t=Ue;return Qi(e),e.scope.on(),()=>{e.scope.off(),Qi(t)}},Gn=()=>{Ue&&Ue.scope.off(),Qi(null)};function xu(e){return e.vnode.shapeFlag&4}let zs=!1;function Nu(e,t=!1,s=!1){t&&Ss(t);const{props:n,children:i}=e.vnode,o=xu(e);$h(e,n,o,t),jh(e,i,s||t);const r=o?im(e,t):void 0;return t&&Ss(!1),r}function im(e,t){const s=e.type;e.accessCache=Object.create(null),e.proxy=new Proxy(e.ctx,mr);const{setup:n}=s;if(n){Kt();const i=e.setupContext=n.length>1?Ou(e):null,o=yn(e),r=gn(n,e,0,[e.props,i]),a=$r(r);if(Wt(),o(),(a||e.sp)&&!os(e)&&Jr(e),a){if(r.then(Gn,Gn),t)return r.then(l=>{Ss(!0);try{Sr(e,l,t)}finally{Ss(!1)}}).catch(l=>{Us(l,e,0,void 0,!0),e.ssrRender=(u,c)=>c("<!---->")});e.asyncDep=r}else Sr(e,r,t)}else Pu(e,t)}function Sr(e,t,s){ee(t)?e.type.__ssrInlineRender?e.ssrRender=t:e.render=t:he(t)&&(e.setupState=qr(t)),Pu(e,s)}let Xi,Cr;function Iu(e){Xi=e,Cr=t=>{t.render._rc&&(t.withProxy=new Proxy(t.ctx,fh))}}const om=()=>!Xi;function Pu(e,t,s){const n=e.type;if(!e.render){if(!t&&Xi&&!n.render){const i=n.template||ta(e).template;if(i){const{isCustomElement:o,compilerOptions:r}=e.appContext.config,{delimiters:a,compilerOptions:l}=n,u=ne(ne({isCustomElement:o,delimiters:a},r),l);n.render=Xi(i,u)}}e.render=n.render||We,Cr&&Cr(e)}{const i=yn(e);Kt();try{kh(e)}finally{Wt(),i()}}}const Mu=Symbol(),rm={get(e,t){return qe(e,"get",""),t===Mu?e:e[t]}};function Ou(e){const t=s=>{e.exposed=s||{}};return{attrs:new Proxy(e.attrs,rm),slots:e.slots,emit:e.emit,expose:t}}function li(e){return e.exposed?e.exposeProxy||(e.exposeProxy=new Proxy(qr(Sc(e.exposed)),{get(t,s){if(s in t)return t[s];if(s in Ln)return Ln[s](e)},has(t,s){return s in t||s in Ln}})):e.proxy}function Er(e,t=!0){return ee(e)?e.displayName||e.name:e.name||t&&e.__name}function am(e){return ee(e)&&"__vccOpts"in e}const se=(e,t)=>cp(e,t,zs);function Ru(e,t,s){try{Wn(-1);const n=arguments.length;return n===2?he(t)&&!W(t)?cs(t)?Ae(e,null,[t]):Ae(e,t):Ae(e,null,t):(n>3?s=Array.prototype.slice.call(arguments,2):n===3&&cs(s)&&(s=[s]),Ae(e,t,s))}finally{Wn(1)}}function lm(){}function cm(e,t,s,n){const i=s[n];if(i&&Lu(i,e))return i;const o=t();return o.memo=e.slice(),o.cacheIndex=n,s[n]=o}function Lu(e,t){const s=e.memo;if(s.length!=t.length)return!1;for(let n=0;n<s.length;n++)if(Be(s[n],t[n]))return!1;return $s>0&&Ze&&Ze.push(e),!0}const Du="3.5.48",um=We,dm=bp,fm=Qs,pm=Rc,hm={createComponentInstance:wu,setupComponent:Nu,renderComponentRoot:Pi,setCurrentRenderingInstance:Bn,isVNode:cs,normalizeVNode:ut,getComponentPublicInstance:li,ensureValidVNode:ea,pushWarningContext:hp,popWarningContext:mp},mm=hm,vm=null,gm=null,bm=null;let Tr;const nl=typeof window<"u"&&window.trustedTypes;if(nl)try{Tr=nl.createPolicy("vue",{createHTML:e=>e})}catch{}const Fu=Tr?e=>Tr.createHTML(e):e=>e,ym="http://www.w3.org/2000/svg",_m="http://www.w3.org/1998/Math/MathML",Xt=typeof document<"u"?document:null,il=Xt&&Xt.createElement("template"),Vu={insert:(e,t,s)=>{t.insertBefore(e,s||null)},remove:e=>{const t=e.parentNode;t&&t.removeChild(e)},createElement:(e,t,s,n)=>{const i=t==="svg"?Xt.createElementNS(ym,e):t==="mathml"?Xt.createElementNS(_m,e):s?Xt.createElement(e,{is:s}):Xt.createElement(e);return e==="select"&&n&&n.multiple!=null&&i.setAttribute("multiple",n.multiple),i},createText:e=>Xt.createTextNode(e),createComment:e=>Xt.createComment(e),setText:(e,t)=>{e.nodeValue=t},setElementText:(e,t)=>{e.textContent=t},parentNode:e=>e.parentNode,nextSibling:e=>e.nextSibling,querySelector:e=>Xt.querySelector(e),setScopeId(e,t){e.setAttribute(t,"")},insertStaticContent(e,t,s,n,i,o){const r=s?s.previousSibling:t.lastChild;if(i&&(i===o||i.nextSibling))for(;t.insertBefore(i.cloneNode(!0),s),!(i===o||!(i=i.nextSibling)););else{il.innerHTML=Fu(n==="svg"?`<svg>${e}</svg>`:n==="mathml"?`<math>${e}</math>`:e);const a=il.content;if(n==="svg"||n==="mathml"){const l=a.firstChild;for(;l.firstChild;)a.appendChild(l.firstChild);a.removeChild(l)}t.insertBefore(a,s)}return[r?r.nextSibling:t.firstChild,s?s.previousSibling:t.lastChild]}},fs="transition",Tn="animation",un=Symbol("_vtc"),$u={name:String,type:String,css:{type:Boolean,default:!0},duration:[String,Number,Object],enterFromClass:String,enterActiveClass:String,enterToClass:String,appearFromClass:String,appearActiveClass:String,appearToClass:String,leaveFromClass:String,leaveActiveClass:String,leaveToClass:String},zu=ne({},Wr,$u),Sm=e=>(e.displayName="Transition",e.props=zu,e),Cm=Sm((e,{slots:t})=>Ru(Hc,Bu(e),t)),xs=(e,t=[])=>{W(e)?e.forEach(s=>s(...t)):e&&e(...t)},ol=e=>e?W(e)?e.some(t=>t.length>1):e.length>1:!1;function Bu(e){const t={};for(const x in e)x in $u||(t[x]=e[x]);if(e.css===!1)return t;const{name:s="v",type:n,duration:i,enterFromClass:o=`${s}-enter-from`,enterActiveClass:r=`${s}-enter-active`,enterToClass:a=`${s}-enter-to`,appearFromClass:l=o,appearActiveClass:u=r,appearToClass:c=a,leaveFromClass:d=`${s}-leave-from`,leaveActiveClass:f=`${s}-leave-active`,leaveToClass:p=`${s}-leave-to`}=e,y=Em(i),g=y&&y[0],k=y&&y[1],{onBeforeEnter:I,onEnter:_,onEnterCancelled:v,onLeave:S,onLeaveCancelled:m,onBeforeAppear:E=I,onAppear:w=_,onAppearCancelled:C=v}=t,T=(x,M,R,K)=>{x._enterResolve=void 0,x._enterCancelled=K,ms(x,M?c:a),ms(x,M?u:r),R&&R()},A=(x,M)=>{x._leaveResolve=void 0,x._isLeaving=!1,ms(x,d),ms(x,p),ms(x,f),M&&M()},L=x=>(M,R)=>{const K=x?w:_,z=()=>{M._enterResolve===z&&T(M,x,R)};M._enterResolve=z,xs(K,[M,z]),rl(()=>{ms(M,x?l:o),M._enterResolve===z&&($t(M,x?c:a),ol(K)||al(M,n,g,z))})};return ne(t,{onBeforeEnter(x){xs(I,[x]),$t(x,o),$t(x,r)},onBeforeAppear(x){xs(E,[x]),$t(x,l),$t(x,u)},onEnter:L(!1),onAppear:L(!0),onLeave(x,M){x._isLeaving=!0;const R=()=>{x._leaveResolve===R&&A(x,M)};x._leaveResolve=R,$t(x,d),x._enterCancelled?($t(x,f),Ar(x)):(Ar(x),$t(x,f)),rl(()=>{x._leaveResolve===R&&(ms(x,d),$t(x,p),ol(S)||al(x,n,k,R))}),xs(S,[x,R])},onEnterCancelled(x){T(x,!1,void 0,!0),xs(v,[x])},onAppearCancelled(x){T(x,!0,void 0,!0),xs(C,[x])},onLeaveCancelled(x){A(x),xs(m,[x])}})}function Em(e){if(e==null)return null;if(he(e))return[Xo(e.enter),Xo(e.leave)];{const t=Xo(e);return[t,t]}}function Xo(e){return Vi(e)}function $t(e,t){t.split(/\s+/).forEach(s=>s&&e.classList.add(s)),(e[un]||(e[un]=new Set)).add(t)}function ms(e,t){t.split(/\s+/).forEach(n=>n&&e.classList.remove(n));const s=e[un];s&&(s.delete(t),s.size||(e[un]=void 0))}function rl(e){requestAnimationFrame(()=>{requestAnimationFrame(e)})}let Tm=0;function al(e,t,s,n){const i=e._endId=++Tm,o=()=>{i===e._endId&&n()};if(s!=null)return setTimeout(o,s);const{type:r,timeout:a,propCount:l}=Hu(e,t);if(!r)return n();const u=r+"end";let c=0;const d=()=>{e.removeEventListener(u,f),o()},f=p=>{p.target===e&&++c>=l&&d()};setTimeout(()=>{c<l&&d()},a+1),e.addEventListener(u,f)}function Hu(e,t){const s=window.getComputedStyle(e),n=y=>(s[y]||"").split(", "),i=n(`${fs}Delay`),o=n(`${fs}Duration`),r=ll(i,o),a=n(`${Tn}Delay`),l=n(`${Tn}Duration`),u=ll(a,l);let c=null,d=0,f=0;t===fs?r>0&&(c=fs,d=r,f=o.length):t===Tn?u>0&&(c=Tn,d=u,f=l.length):(d=Math.max(r,u),c=d>0?r>u?fs:Tn:null,f=c?c===fs?o.length:l.length:0);const p=c===fs&&/\b(?:transform|all)(?:,|$)/.test(n(`${fs}Property`).toString());return{type:c,timeout:d,propCount:f,hasTransform:p}}function ll(e,t){for(;e.length<t.length;)e=e.concat(e);return Math.max(...t.map((s,n)=>cl(s)+cl(e[n])))}function cl(e){return e==="auto"?0:Number(e.slice(0,-1).replace(",","."))*1e3}function Ar(e){return(e?e.ownerDocument:document).body.offsetHeight}function Am(e,t,s){const n=e[un];n&&(t=(t?[t,...n]:[...n]).join(" ")),t==null?e.removeAttribute("class"):s?e.setAttribute("class",t):e.className=t}const eo=Symbol("_vod"),la=Symbol("_vsh"),ju={name:"show",beforeMount(e,{value:t},s){e[eo]=km(e,s);const{transition:n}=s;n&&t?n.beforeEnter(e):An(e,t)},mounted(e,{value:t},{transition:s}){s&&t&&s.enter(e)},updated(e,{value:t,oldValue:s},{transition:n}){!t!=!s&&(n?t?(n.beforeEnter(e),An(e,!0),n.enter(e)):n.leave(e,()=>{An(e,!1)}):An(e,t))},beforeUnmount(e,{value:t}){An(e,t)}};function An(e,t){e.style.display=t?e[eo]:"none",e[la]=!t}let Ai;function km(e,{props:t}){let s=e.style.display;const n=t&&t.style;return s==="none"&&n&&(Ku(Ai||(Ai=document.createElement("div")),null,n),s=Ai.style.display,Ai.style.cssText=""),s==="none"?"":s}function wm(){ju.getSSRProps=({value:e})=>{if(!e)return{style:{display:"none"}}}}const qu=Symbol("");function xm(e){const t=ot();if(!t)return;const s=(o=e(t.proxy))=>{Array.from(document.querySelectorAll(`[data-v-owner="${t.uid}"]`)).forEach(r=>to(r,o))},n={uid:String(t.uid),update:s};Eo(()=>n.update=void 0),t.ut=(o,r)=>{o&&(o[dn]=[r,n],Uu(o),kr(o)),s()};const i=()=>{const o=e(t.proxy);t.ce?to(t.ce,o):wr(t.subTree,o),s(o)};Zr(()=>{ns(i)}),Ge(()=>{He(i,We,{flush:"post"});const o=new MutationObserver(i);o.observe(t.subTree.el.parentNode,{childList:!0}),Oo(()=>o.disconnect())})}const dn=Symbol("");function kr(e,t){const[s,n]=e[dn];let i;if(n.update)for(let o=e;o&&o!==s;o=o.nextSibling)o.nodeType===1&&(!t||(t===!0||t.has(o))&&(o.getAttribute("data-v-owner")||n.uid)===n.uid)&&(o.setAttribute("data-v-owner",n.uid),i=n.update);return i}function Uu(e){const t=e.parentNode;if(t){let s=t[dn];s||(s=t[dn]=new Set,new MutationObserver(Nm).observe(t,{childList:!0})),s.add(e)}}function Nm(e,t){const s=e[0].target,n=s[dn],i=new Set;for(const{addedNodes:r}of e)r.forEach(a=>i.add(a));const o=new Set;n.forEach(r=>{r.parentNode!==s?(n.delete(r),Uu(r),o.add(kr(r,!0))):i.size&&o.add(kr(r,i))}),o.forEach(r=>r&&r()),n.size||(t.disconnect(),s[dn]=void 0)}function wr(e,t){if(e.shapeFlag&128){const s=e.suspense;e=s.activeBranch,s.pendingBranch&&!s.isHydrating&&s.effects.push(()=>{wr(s.activeBranch,t)})}for(;e.component;)e=e.component.subTree;if(e.shapeFlag&1&&e.el)to(e.el,t);else if(e.type===Re)e.children.forEach(s=>wr(s,t));else if(e.type===rs){let{el:s,anchor:n}=e;for(;s&&(to(s,t),s!==n);)s=s.nextSibling}}function to(e,t){if(e.nodeType===1){const s=e.style;let n="";for(const i in t){const o=If(t[i]);s.setProperty(`--${i}`,o),n+=`--${i}: ${o};`}s[qu]=n}}const Im=/(?:^|;)\s*display\s*:/;function Ku(e,t,s){const n=e.style,i=te(s);let o=!1;if(s&&!i){if(t)if(te(t))for(const r of t.split(";")){const a=r.slice(0,r.indexOf(":")).trim();s[a]==null&&Pn(n,a,"")}else for(const r in t)s[r]==null&&Pn(n,r,"");for(const r in s){r==="display"&&(o=!0);const a=s[r];a!=null?Mm(e,r,!te(t)&&t?t[r]:void 0,a)||Pn(n,r,a):Pn(n,r,"")}}else if(i){if(t!==s){const r=n[qu];r&&(s+=";"+r),n.cssText=s,o=Im.test(s)}}else t&&e.removeAttribute("style");eo in e&&((!i||t!==s)&&(e[eo]=o?n.display:""),e[la]&&(n.display="none"))}const ki=/\s*!important$/;function Pn(e,t,s){if(W(s))s.forEach(n=>Pn(e,t,n));else if(s==null&&(s=""),t.startsWith("--"))ki.test(s)?e.setProperty(t,s.replace(ki,""),"important"):e.setProperty(t,s);else{const n=Pm(e,t);ki.test(s)?e.setProperty(dt(n),s.replace(ki,""),"important"):e[n]=s}}const ul=["Webkit","Moz","ms"],er={};function Pm(e,t){const s=er[t];if(s)return s;let n=ye(t);if(n!=="filter"&&n in e)return er[t]=n;n=qs(n);for(let i=0;i<ul.length;i++){const o=ul[i]+n;if(o in e)return er[t]=o}return t}function Mm(e,t,s,n){return e.tagName==="TEXTAREA"&&(t==="width"||t==="height")&&te(n)&&s===n}const dl="http://www.w3.org/1999/xlink";function fl(e,t,s,n,i,o=wf(t)){n&&t.startsWith("xlink:")?s==null?e.removeAttributeNS(dl,t.slice(6,t.length)):e.setAttributeNS(dl,t,s):s==null||o&&!ec(s)?e.removeAttribute(t):e.setAttribute(t,o?"":Xe(s)?String(s):s)}function pl(e,t,s,n,i){if(t==="innerHTML"||t==="textContent"){s!=null&&(e[t]=t==="innerHTML"?Fu(s):s);return}const o=e.tagName;if(t==="value"&&o!=="PROGRESS"&&!o.includes("-")){const a=o==="OPTION"?e.getAttribute("value")||"":e.value,l=s==null?e.type==="checkbox"?"on":"":String(s);(a!==l||!("_value"in e))&&(e.value=l),s==null&&e.removeAttribute(t),e._value=s;return}let r=!1;if(s===""||s==null){const a=typeof e[t];a==="boolean"?s=ec(s):s==null&&a==="string"?(s="",r=!0):a==="number"&&(s=0,r=!0)}try{e[t]=s}catch{}r&&e.removeAttribute(i||t)}function ss(e,t,s,n){e.addEventListener(t,s,n)}function Om(e,t,s,n){e.removeEventListener(t,s,n)}const hl=Symbol("_vei");function Rm(e,t,s,n,i=null){const o=e[hl]||(e[hl]={}),r=o[t];if(n&&r)r.value=n;else{const[a,l]=Fm(t);if(n){const u=o[t]=zm(n,i);ss(e,a,u,l)}else r&&(Om(e,a,r,l),o[t]=void 0)}}const Lm=/(Once|Passive|Capture)$/,Dm=/^on:?(?:Once|Passive|Capture)$/;function Fm(e){let t,s;for(;(s=e.match(Lm))&&!Dm.test(e);)t||(t={}),e=e.slice(0,e.length-s[1].length),t[s[1].toLowerCase()]=!0;return[e[2]===":"?e.slice(3):dt(e.slice(2)),t]}let tr=0;const Vm=Promise.resolve(),$m=()=>tr||(Vm.then(()=>tr=0),tr=Date.now());function zm(e,t){const s=n=>{if(!n._vts)n._vts=Date.now();else if(n._vts<=s.attached)return;const i=s.value;if(W(i)){const o=n.stopImmediatePropagation;n.stopImmediatePropagation=()=>{o.call(n),n._stopped=!0};const r=i.slice(),a=[n];for(let l=0;l<r.length&&!n._stopped;l++){const u=r[l];u&&_t(u,t,5,a)}}else _t(i,t,5,[n])};return s.value=e,s.attached=$m(),s}const ml=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&e.charCodeAt(2)>96&&e.charCodeAt(2)<123,Wu=(e,t,s,n,i,o)=>{const r=i==="svg";t==="class"?Am(e,n,r):t==="style"?Ku(e,s,n):Hs(t)?vo(t)||Rm(e,t,s,n,o):(t[0]==="."?(t=t.slice(1),!0):t[0]==="^"?(t=t.slice(1),!1):Bm(e,t,n,r))?(pl(e,t,n),!e.tagName.includes("-")&&(t==="value"||t==="checked"||t==="selected")&&fl(e,t,n,r,o,t!=="value")):e._isVueCE&&(Hm(e,t)||e._def.__asyncLoader&&(/[A-Z]/.test(t)||!te(n)))?pl(e,ye(t),n,o,t):(t==="true-value"?e._trueValue=n:t==="false-value"&&(e._falseValue=n),fl(e,t,n,r))};function Bm(e,t,s,n){if(n)return!!(t==="innerHTML"||t==="textContent"||t in e&&ml(t)&&ee(s));if(t==="spellcheck"||t==="draggable"||t==="translate"||t==="autocorrect"||t==="sandbox"&&e.tagName==="IFRAME"||t==="form"||t==="list"&&e.tagName==="INPUT"||t==="type"&&e.tagName==="TEXTAREA")return!1;if(t==="width"||t==="height"){const i=e.tagName;if(i==="IMG"||i==="VIDEO"||i==="CANVAS"||i==="SOURCE")return!1}return ml(t)&&te(s)?!1:t in e}function Hm(e,t){const s=e._def.props;if(!s)return!1;const n=ye(t);return Array.isArray(s)?s.some(i=>ye(i)===n):Object.keys(s).some(i=>ye(i)===n)}const vl={};function Gu(e,t,s){let n=Gr(e,t);go(n)&&(n=ne({},n,t));class i extends Fo{constructor(r){super(n,r,s)}}return i.def=n,i}const jm=((e,t)=>Gu(e,t,rd)),qm=typeof HTMLElement<"u"?HTMLElement:class{};class Fo extends qm{constructor(t,s={},n=io){super(),this._def=t,this._props=s,this._createApp=n,this._isVueCE=!0,this._instance=null,this._app=null,this._nonce=this._def.nonce,this._connected=!1,this._resolved=!1,this._patching=!1,this._dirty=!1,this._numberProps=null,this._styleChildren=new WeakSet,this._styleAnchors=new WeakMap,this._ob=null,this.shadowRoot&&n!==io?this._root=this.shadowRoot:t.shadowRoot!==!1?(this.attachShadow(ne({},t.shadowRootOptions,{mode:"open"})),this._root=this.shadowRoot):this._root=this}connectedCallback(){if(!this.isConnected)return;!this.shadowRoot&&!this._resolved&&this._parseSlots(),this._connected=!0;let t=this;for(;t=t&&(t.assignedSlot||t.parentNode||t.host);)if(t instanceof Fo){this._parent=t;break}this._instance||(this._resolved?this._mount(this._def):t&&t._pendingResolve?this._pendingResolve=t._pendingResolve.then(()=>{if(this._pendingResolve=void 0,this.isConnected)return this._resolveDef()}):this._resolveDef())}_setParent(t=this._parent){t&&(this._instance.parent=t._instance,this._inheritParentContext(t))}_inheritParentContext(t=this._parent){t&&this._app&&Object.setPrototypeOf(this._app._context.provides,t._instance.provides)}disconnectedCallback(){this._connected=!1,Ls(()=>{this._connected||(this._ob&&(this._ob.disconnect(),this._ob=null),this._app&&this._app.unmount(),this._instance&&(this._instance.ce=void 0),this._app=this._instance=null,this._teleportTargets&&(this._teleportTargets.clear(),this._teleportTargets=void 0))})}_processMutations(t){for(const s of t)this._setAttr(s.attributeName)}_resolveDef(){if(this._pendingResolve)return this._pendingResolve;for(let n=0;n<this.attributes.length;n++)this._setAttr(this.attributes[n].name);this._ob=new MutationObserver(this._processMutations.bind(this)),this._ob.observe(this,{attributes:!0});const t=(n,i=!1)=>{this._resolved=!0,this._pendingResolve=void 0;const{props:o,styles:r}=n;let a;if(o&&!W(o))for(const l in o){const u=o[l];(u===Number||u&&u.type===Number)&&(l in this._props&&(this._props[l]=Vi(this._props[l])),(a||(a=Object.create(null)))[ye(l)]=!0)}this._numberProps=a,this._resolveProps(n),this.shadowRoot&&this._applyStyles(r),this._connected&&this._mount(n)},s=this._def.__asyncLoader;if(s)return this._pendingResolve=s().then(n=>{n.configureApp=this._def.configureApp,t(this._def=n,!0)}),this._pendingResolve;t(this._def)}_mount(t){this._app=this._createApp(t),this._inheritParentContext(),t.configureApp&&t.configureApp(this._app),this._app._ceVNode=this._createVNode(),this._app.mount(this._root);const s=this._instance&&this._instance.exposed;if(s)for(const n in s)fe(this,n)||Object.defineProperty(this,n,{get:()=>oi(s[n])})}_resolveProps(t){const{props:s}=t,n=W(s)?s:Object.keys(s||{});for(const i of Object.keys(this))i[0]!=="_"&&n.includes(i)&&this._setProp(i,this[i]);for(const i of n.map(ye))Object.defineProperty(this,i,{get(){return this._getProp(i)},set(o){this._setProp(i,o,!0,!this._patching)}})}_setAttr(t){if(t.startsWith("data-v-"))return;const s=this.hasAttribute(t);let n=s?this.getAttribute(t):vl;const i=ye(t);s&&this._numberProps&&this._numberProps[i]&&(n=Vi(n)),this._setProp(i,n,!1,!0)}_getProp(t){return this._props[t]}_setProp(t,s,n=!0,i=!1){if(s!==this._props[t]&&(this._dirty=!0,s===vl?delete this._props[t]:(this._props[t]=s,t==="key"&&this._app&&(this._app._ceVNode.key=s)),i&&this._instance&&this._update(),n)){const o=this._ob;o&&(this._processMutations(o.takeRecords()),o.disconnect()),s===!0?this.setAttribute(dt(t),""):typeof s=="string"||typeof s=="number"?this.setAttribute(dt(t),s+""):s||this.removeAttribute(dt(t)),o&&o.observe(this,{attributes:!0})}}_update(){const t=this._createVNode();this._app&&(t.appContext=this._app._context),od(t,this._root)}_createVNode(){const t={};this.shadowRoot||(t.onVnodeMounted=t.onVnodeUpdated=this._renderSlots.bind(this));const s=Ae(this._def,ne(t,this._props));return this._instance||(s.ce=n=>{this._instance=n,n.ce=this,n.isCE=!0;const i=(o,r)=>{this.dispatchEvent(new CustomEvent(o,go(r[0])?ne({detail:r},r[0]):{detail:r}))};n.emit=(o,...r)=>{i(o,r),dt(o)!==o&&i(dt(o),r)},this._setParent()}),s}_applyStyles(t,s,n){if(!t)return;if(s){if(s===this._def||this._styleChildren.has(s))return;this._styleChildren.add(s)}const i=this._nonce,o=this.shadowRoot,r=n?this._getStyleAnchor(n)||this._getStyleAnchor(this._def):this._getRootStyleInsertionAnchor(o);let a=null;for(let l=t.length-1;l>=0;l--){const u=document.createElement("style");i&&u.setAttribute("nonce",i),u.textContent=t[l],o.insertBefore(u,a||r),a=u,l===0&&(n||this._styleAnchors.set(this._def,u),s&&this._styleAnchors.set(s,u))}}_getStyleAnchor(t){if(!t)return null;const s=this._styleAnchors.get(t);return s&&s.parentNode===this.shadowRoot?s:(s&&this._styleAnchors.delete(t),null)}_getRootStyleInsertionAnchor(t){for(let s=0;s<t.childNodes.length;s++){const n=t.childNodes[s];if(!(n instanceof HTMLStyleElement))return n}return null}_parseSlots(){const t=this._slots={};let s;for(;s=this.firstChild;){const n=s.nodeType===1&&s.getAttribute("slot")||"default";(t[n]||(t[n]=[])).push(s),this.removeChild(s)}}_renderSlots(){const t=this._getSlots(),s=this._instance.type.__scopeId;for(let n=0;n<t.length;n++){const i=t[n],o=i.getAttribute("name")||"default",r=this._slots[o],a=i.parentNode;if(r)for(const l of r){if(s&&l.nodeType===1){const u=s+"-s",c=document.createTreeWalker(l,1);l.setAttribute(u,"");let d;for(;d=c.nextNode();)d.setAttribute(u,"")}a.insertBefore(l,i)}else for(;i.firstChild;)a.insertBefore(i.firstChild,i);a.removeChild(i)}}_getSlots(){const t=[this];this._teleportTargets&&t.push(...this._teleportTargets);const s=new Set;for(const n of t){const i=n.querySelectorAll("slot");for(let o=0;o<i.length;o++)s.add(i[o])}return Array.from(s)}_injectChildStyle(t,s){this._applyStyles(t.styles,t,s)}_beginPatch(){this._patching=!0,this._dirty=!1}_endPatch(){this._patching=!1,this._dirty&&this._instance&&this._update()}_hasShadowRoot(){return this._def.shadowRoot!==!1}_removeChildStyle(t){}}function Ju(e){const t=ot(),s=t&&t.ce;return s||null}function Um(){const e=Ju();return e&&e.shadowRoot}function Km(e="$style"){{const t=ot();if(!t)return re;const s=t.type.__cssModules;if(!s)return re;const n=s[e];return n||re}}const Yu=new WeakMap,Zu=new WeakMap,so=Symbol("_moveCb"),gl=Symbol("_enterCb"),xr=new WeakMap,Wm=e=>(delete e.props.mode,e),Gm=Wm({name:"TransitionGroup",props:ne({},zu,{tag:String,moveClass:String}),setup(e,{slots:t}){const s=ot(),n=Kr();let i,o,r,a;const l=()=>(a===void 0&&(a=i.length>0&&sv(i[0].el,s.vnode.el,bl(e))),a);return Mo(()=>{if(xr.delete(s),!l()){i=[],r=void 0;return}const u=bl(e);i.forEach(Ym);const c=r&&tv(r,s.vnode.el);r=void 0,i.forEach(f=>Zm(f,c));const d=i.filter(Qm);Ar(s.vnode.el),d.forEach(f=>{const p=f.el,y=p.style;$t(p,u),y.transform=y.webkitTransform=y.transitionDuration="";const g=p[so]=k=>{k&&k.target!==p||(!k||k.propertyName.endsWith("transform"))&&(p.removeEventListener("transitionend",g),p[so]=null,ms(p,u))};p.addEventListener("transitionend",g)}),i=[]}),()=>{const u=le(e),c=Bu(u);let d=u.tag||Re;if(i=[],a=void 0,o)for(let f=0;f<o.length;f++){const p=o[f];p.el&&p.el instanceof Element&&!p.el[la]&&(i.push(p),Dt(p,cn(p,c,n,s)),Yu.set(p,Vo(p.el)))}o=t.default?Po(t.default()):[];for(let f=0;f<o.length;f++){const p=o[f];p.key!=null&&Dt(p,cn(p,c,n,s))}return i.length&&(r=Xm(s),xr.set(s,l)),Ae(d,null,o)}}}),Jm=Gm;function Ym(e){const t=e.el;t[so]&&t[so](),t[gl]&&t[gl]()}function bl(e){return e.moveClass||`${e.name||"v"}-move`}function Zm(e,t){Zu.set(e,Vo(e.el,t))}function Qm(e){const t=Yu.get(e),s=Zu.get(e),n=t.left-s.left,i=t.top-s.top;if(n||i){const o=e.el,r=o.style,a=o.getBoundingClientRect();let l=1,u=1;return o.offsetWidth&&(l=a.width/o.offsetWidth),o.offsetHeight&&(u=a.height/o.offsetHeight),(!Number.isFinite(l)||l===0)&&(l=1),(!Number.isFinite(u)||u===0)&&(u=1),Math.abs(l-1)<.01&&(l=1),Math.abs(u-1)<.01&&(u=1),r.transform=r.webkitTransform=`translate(${n/l}px,${i/u}px)`,r.transitionDuration="0s",e}}function Vo(e,t){const s=e.getBoundingClientRect();return{left:s.left-(t?t.left:0),top:s.top-(t?t.top:0)}}function Xm(e){let t;for(let s=e.parent;s;s=s.parent){const n=xr.get(s);if(n){const i=ev(s.vnode.el,e.vnode.el);i&&(t||(t=[])).push(ne(Vo(i),{item:i,willMove:n}))}}return t}function ev(e,t){const s=e.nodeType===1?e:e.parentNode;for(;t&&t.parentNode!==s;)t=t.parentNode;if(t&&t.nodeType===1)return t}function tv(e,t){const s=e.find(n=>n.willMove()&&n.item.contains(t));return s&&Vo(s.item,s)}function sv(e,t,s){const n=e.cloneNode(),i=e[un];i&&i.forEach(a=>{a.split(/\s+/).forEach(l=>l&&n.classList.remove(l))}),s.split(/\s+/).forEach(a=>a&&n.classList.add(a)),n.style.display="none";const o=t.nodeType===1?t:t.parentNode;o.appendChild(n);const{hasTransform:r}=Hu(n);return o.removeChild(n),r}const Ts=e=>{const t=e.props["onUpdate:modelValue"]||!1;return W(t)?s=>tn(t,s):t};function nv(e){e.target.composing=!0}function yl(e){const t=e.target;t.composing&&(t.composing=!1,t.dispatchEvent(new Event("input")))}const gt=Symbol("_assign"),wi=Symbol("_initialValue");function sr(e,t,s){return t&&(e=e.trim()),s&&(e=ti(e)),e}const no={created(e,{modifiers:{lazy:t,trim:s,number:n}},i){e.parentNode&&(e.type==="text"?e[wi]=e.defaultValue.replace(/[\r\n]/g,""):e.type==="textarea"&&(e[wi]=e.defaultValue.replace(/\r\n?/g,`
`))),e[gt]=Ts(i);const o=n||i.props&&i.props.type==="number";ss(e,t?"change":"input",r=>{r.target.composing||e[gt](sr(e.value,s,o))}),(s||o)&&ss(e,"change",()=>{e.value=sr(e.value,s,o)}),t||(ss(e,"compositionstart",nv),ss(e,"compositionend",yl),ss(e,"change",yl))},mounted(e,{value:t,modifiers:{trim:s,number:n}}){const i=t??"",o=e[wi];delete e[wi],o!==void 0&&(e.type==="text"||e.type==="textarea")&&e.value!==o?e[gt](sr(e.value,s,n)):e.value=i},beforeUpdate(e,{value:t,oldValue:s,modifiers:{lazy:n,trim:i,number:o}},r){if(e[gt]=Ts(r),e.composing)return;const a=(o||e.type==="number")&&!/^0\d/.test(e.value)?ti(e.value):e.value,l=t??"";if(a===l)return;const u=e.getRootNode();(u instanceof Document||u instanceof ShadowRoot)&&u.activeElement===e&&e.type!=="range"&&(n&&t===s||i&&e.value.trim()===l)||(e.value=l)}},ca={deep:!0,created(e,t,s){e[gt]=Ts(s),ss(e,"change",()=>{const n=e._modelValue,i=fn(e),o=e.checked,r=e[gt];if(W(n)){const a=So(n,i),l=a!==-1;if(o&&!l)r(n.concat(i));else if(!o&&l){const u=[...n];u.splice(a,1),r(u)}}else if(Ut(n)){const a=new Set(n);o?a.add(i):a.delete(i),r(a)}else r(Xu(e,o))})},mounted:_l,beforeUpdate(e,t,s){e[gt]=Ts(s),_l(e,t,s)}};function _l(e,{value:t,oldValue:s},n){e._modelValue=t;let i;if(W(t))i=So(t,n.props.value)>-1;else if(Ut(t))i=t.has(n.props.value);else{if(t===s)return;i=It(t,Xu(e,!0))}e.checked!==i&&(e.checked=i)}const ua={created(e,{value:t},s){e.checked=It(t,s.props.value),e[gt]=Ts(s),ss(e,"change",()=>{e[gt](fn(e))})},beforeUpdate(e,{value:t,oldValue:s},n){e[gt]=Ts(n),t!==s&&(e.checked=It(t,n.props.value))}},Qu={deep:!0,created(e,{value:t,modifiers:{number:s}},n){e._modelValue=t,ss(e,"change",()=>{const i=Array.prototype.filter.call(e.options,l=>l.selected).map(l=>s?ti(fn(l)):fn(l)),o=e.multiple,r=o?Ut(e._modelValue)?new Set(i):i:i[0],a=e._pendingValue=[o,o?W(r)?i.slice():i:r];try{e[gt](r)}finally{Ls(()=>{e._pendingValue===a&&(e._pendingValue=void 0)})}}),e[gt]=Ts(n)},mounted(e,{value:t,modifiers:{number:s}}){Sl(e,t,s)},beforeUpdate(e,{value:t},s){e._modelValue=t,e[gt]=Ts(s)},updated(e,{value:t,modifiers:{number:s}}){const n=e._pendingValue;e._pendingValue=void 0,(!n||n[0]!==e.multiple||!iv(t,n[1],n[0]))&&Sl(e,t,s)}};function iv(e,t,s){if(!s||W(e))return It(e,t);if(Ut(e)){if(e.size!==t.length)return!1;for(const n of t)if(!e.has(n))return!1;return!0}return!1}function Sl(e,t,s=!1){const n=e.multiple,i=W(t);if(!(n&&!i&&!Ut(t))){for(let o=0,r=e.options.length;o<r;o++){const a=e.options[o],l=fn(a);if(n)if(i){const u=typeof l;u==="string"||u==="number"?a.selected=t.some(c=>String(c)===String(l)):a.selected=So(t,l)>-1}else a.selected=t.has(l)||s&&typeof l=="string"&&t.has(ti(l));else if(It(fn(a),t)){e.selectedIndex!==o&&(e.selectedIndex=o);return}}!n&&e.selectedIndex!==-1&&(e.selectedIndex=-1)}}function fn(e){return"_value"in e?e._value:e.value}function Xu(e,t){const s=t?"_trueValue":"_falseValue";return s in e?e[s]:t}const ed={created(e,t,s){xi(e,t,s,null,"created")},mounted(e,t,s){xi(e,t,s,null,"mounted")},beforeUpdate(e,t,s,n){xi(e,t,s,n,"beforeUpdate")},updated(e,t,s,n){xi(e,t,s,n,"updated")}};function td(e,t){switch(e){case"SELECT":return Qu;case"TEXTAREA":return no;default:switch(t){case"checkbox":return ca;case"radio":return ua;default:return no}}}function xi(e,t,s,n,i){const r=td(e.tagName,s.props&&s.props.type)[i];r&&r(e,t,s,n)}function ov(){no.getSSRProps=({value:e})=>({value:e}),ua.getSSRProps=({value:e},t)=>{if(t.props&&It(t.props.value,e))return{checked:!0}},ca.getSSRProps=({value:e},t)=>{if(W(e)){if(t.props&&So(e,t.props.value)>-1)return{checked:!0}}else if(Ut(e)){if(t.props&&e.has(t.props.value))return{checked:!0}}else if(e)return{checked:!0}},ed.getSSRProps=(e,t)=>{if(typeof t.type!="string")return;const s=td(t.type.toUpperCase(),t.props&&t.props.type);if(s.getSSRProps)return s.getSSRProps(e,t)}}const rv=["ctrl","shift","alt","meta"],av={stop:e=>e.stopPropagation(),prevent:e=>e.preventDefault(),self:e=>e.target!==e.currentTarget,ctrl:e=>!e.ctrlKey,shift:e=>!e.shiftKey,alt:e=>!e.altKey,meta:e=>!e.metaKey,left:e=>"button"in e&&e.button!==0,middle:e=>"button"in e&&e.button!==1,right:e=>"button"in e&&e.button!==2,exact:(e,t)=>rv.some(s=>e[`${s}Key`]&&!t.includes(s))},lv=(e,t)=>{if(!e)return e;const s=e._withMods||(e._withMods={}),n=t.join(".");return s[n]||(s[n]=((i,...o)=>{for(let r=0;r<t.length;r++){const a=av[t[r]];if(a&&a(i,t))return}return e(i,...o)}))},cv={esc:"escape",space:" ",up:"arrow-up",left:"arrow-left",right:"arrow-right",down:"arrow-down",delete:"backspace"},uv=(e,t)=>{const s=e._withKeys||(e._withKeys={}),n=t.join("."),i=s[n];if(i)return i;const o=t.some(r=>r==="left"||r==="right");return s[n]=(r=>{if(!("key"in r))return o?e(r):void 0;const a=dt(r.key);if(t.some(l=>l===a||cv[l]===a))return e(r)})},sd=ne({patchProp:Wu},Vu);let Dn,Cl=!1;function nd(){return Dn||(Dn=pu(sd))}function id(){return Dn=Cl?Dn:hu(sd),Cl=!0,Dn}const od=((...e)=>{nd().render(...e)}),dv=((...e)=>{id().hydrate(...e)}),io=((...e)=>{const t=nd().createApp(...e),{mount:s}=t;return t.mount=n=>{const i=ld(n);if(!i)return;const o=t._component;!ee(o)&&!o.render&&!o.template&&(o.template=i.innerHTML),i.nodeType===1&&(i.textContent="");const r=s(i,!1,ad(i));return i instanceof Element&&(i.removeAttribute("v-cloak"),i.setAttribute("data-v-app","")),r},t}),rd=((...e)=>{const t=id().createApp(...e),{mount:s}=t;return t.mount=n=>{const i=ld(n);if(i)return s(i,!0,ad(i))},t});function ad(e){if(e instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&e instanceof MathMLElement)return"mathml"}function ld(e){return te(e)?document.querySelector(e):e}let El=!1;const fv=()=>{El||(El=!0,ov(),wm())},pv=Object.freeze(Object.defineProperty({__proto__:null,BaseTransition:Hc,BaseTransitionPropsValidators:Wr,Comment:xe,DeprecationTypes:bm,EffectScope:Co,ErrorCodes:gp,ErrorTypeStrings:dm,Fragment:Re,KeepAlive:sh,ReactiveEffect:Vn,Static:rs,Suspense:Wh,Teleport:Mp,Text:_s,TrackOpTypes:up,Transition:Cm,TransitionGroup:Jm,TriggerOpTypes:dp,VueElement:Fo,assertNumber:vp,callWithAsyncErrorHandling:_t,callWithErrorHandling:gn,camelize:ye,capitalize:qs,cloneVNode:Gt,compatUtils:gm,computed:se,createApp:io,createBlock:Yi,createCommentVNode:Eu,createElementBlock:Xh,createElementVNode:ra,createHydrationRenderer:hu,createPropsRestProxy:Th,createRenderer:pu,createSSRApp:rd,createSlots:ch,createStaticVNode:sm,createTextVNode:aa,createVNode:Ae,customRef:Tc,defineAsyncComponent:eh,defineComponent:Gr,defineCustomElement:Gu,defineEmits:hh,defineExpose:mh,defineModel:bh,defineOptions:vh,defineProps:ph,defineSSRCustomElement:jm,defineSlots:gh,devtools:fm,effect:Of,effectScope:Pf,getCurrentInstance:ot,getCurrentScope:zr,getCurrentWatcher:fp,getTransitionRawChildren:Po,guardReactiveProps:Cu,h:Ru,handleError:Us,hasInjectionContext:Ap,hydrate:dv,hydrateOnIdle:Gp,hydrateOnInteraction:Qp,hydrateOnMediaQuery:Zp,hydrateOnVisible:Yp,initCustomFormatter:lm,initDirectivesForSSR:fv,inject:Rn,isMemoSame:Lu,isProxy:ii,isReactive:Lt,isReadonly:Pt,isRef:Pe,isRuntimeOnly:om,isShallow:nt,isVNode:cs,markRaw:Sc,mergeDefaults:Ch,mergeModels:Eh,mergeProps:Tu,nextTick:Ls,nodeOps:Vu,normalizeClass:ni,normalizeProps:gf,normalizeStyle:si,onActivated:qc,onBeforeMount:Wc,onBeforeUnmount:bn,onBeforeUpdate:Zr,onDeactivated:Uc,onErrorCaptured:Zc,onMounted:Ge,onRenderTracked:Yc,onRenderTriggered:Jc,onScopeDispose:Eo,onServerPrefetch:Gc,onUnmounted:Oo,onUpdated:Mo,onWatcherCleanup:kc,openBlock:Kn,patchProp:Wu,popScopeId:Cp,provide:Lc,proxyRefs:qr,pushScopeId:Sp,queuePostFlushCb:ns,reactive:it,readonly:zi,ref:F,registerRuntimeCompiler:Iu,render:od,renderList:lh,renderSlot:uh,resolveComponent:oh,resolveDirective:ah,resolveDynamicComponent:rh,resolveFilter:vm,resolveTransitionHooks:cn,setBlockTracking:Wn,setDevtoolsHook:pm,setTransitionHooks:Dt,shallowReactive:_c,shallowReadonly:Qf,shallowRef:Cc,ssrContextKey:Dc,ssrUtils:mm,stop:Rf,toDisplayString:sc,toHandlerKey:en,toHandlers:dh,toRaw:le,toRef:ap,toRefs:ip,toValue:tp,transformVNodeArgs:em,triggerRef:ep,unref:oi,useAttrs:Sh,useCssModule:Km,useCssVars:xm,useHost:Ju,useId:Rp,useModel:Oh,useSSRContext:Fc,useShadowRoot:Um,useSlots:_h,useTemplateRef:Lp,useTransitionState:Kr,vModelCheckbox:ca,vModelDynamic:ed,vModelRadio:ua,vModelSelect:Qu,vModelText:no,vShow:ju,version:Du,warn:um,watch:He,watchEffect:kp,watchPostEffect:wp,watchSyncEffect:Vc,withAsyncContext:Ah,withCtx:Ur,withDefaults:yh,withDirectives:Tp,withKeys:uv,withMemo:cm,withModifiers:lv,withScopeId:Ep},Symbol.toStringTag,{value:"Module"}));const Jn=Symbol(""),Fn=Symbol(""),da=Symbol(""),oo=Symbol(""),cd=Symbol(""),Bs=Symbol(""),ud=Symbol(""),dd=Symbol(""),fa=Symbol(""),pa=Symbol(""),ci=Symbol(""),ha=Symbol(""),fd=Symbol(""),ma=Symbol(""),va=Symbol(""),ga=Symbol(""),ba=Symbol(""),ya=Symbol(""),_a=Symbol(""),pd=Symbol(""),hd=Symbol(""),$o=Symbol(""),ro=Symbol(""),Sa=Symbol(""),Ca=Symbol(""),Yn=Symbol(""),ui=Symbol(""),Ea=Symbol(""),Nr=Symbol(""),hv=Symbol(""),Ir=Symbol(""),ao=Symbol(""),mv=Symbol(""),vv=Symbol(""),Ta=Symbol(""),gv=Symbol(""),bv=Symbol(""),Aa=Symbol(""),md=Symbol(""),pn={[Jn]:"Fragment",[Fn]:"Teleport",[da]:"Suspense",[oo]:"KeepAlive",[cd]:"BaseTransition",[Bs]:"openBlock",[ud]:"createBlock",[dd]:"createElementBlock",[fa]:"createVNode",[pa]:"createElementVNode",[ci]:"createCommentVNode",[ha]:"createTextVNode",[fd]:"createStaticVNode",[ma]:"resolveComponent",[va]:"resolveDynamicComponent",[ga]:"resolveDirective",[ba]:"resolveFilter",[ya]:"withDirectives",[_a]:"renderList",[pd]:"renderSlot",[hd]:"createSlots",[$o]:"toDisplayString",[ro]:"mergeProps",[Sa]:"normalizeClass",[Ca]:"normalizeStyle",[Yn]:"normalizeProps",[ui]:"guardReactiveProps",[Ea]:"toHandlers",[Nr]:"camelize",[hv]:"capitalize",[Ir]:"toHandlerKey",[ao]:"setBlockTracking",[mv]:"pushScopeId",[vv]:"popScopeId",[Ta]:"withCtx",[gv]:"unref",[bv]:"isRef",[Aa]:"withMemo",[md]:"isMemoSame"};function yv(e){Object.getOwnPropertySymbols(e).forEach(t=>{pn[t]=e[t]})}const Ct={start:{line:1,column:1,offset:0},end:{line:1,column:1,offset:0},source:""};function _v(e,t=""){return{type:0,source:t,children:e,helpers:new Set,components:[],directives:[],hoists:[],imports:[],cached:[],temps:0,codegenNode:void 0,loc:Ct}}function Zn(e,t,s,n,i,o,r,a=!1,l=!1,u=!1,c=Ct){return e&&(a?(e.helper(Bs),e.helper(vn(e.inSSR,u))):e.helper(mn(e.inSSR,u)),r&&e.helper(ya)),{type:13,tag:t,props:s,children:n,patchFlag:i,dynamicProps:o,directives:r,isBlock:a,disableTracking:l,isComponent:u,loc:c}}function Fs(e,t=Ct){return{type:17,loc:t,elements:e}}function Nt(e,t=Ct){return{type:15,loc:t,properties:e}}function Le(e,t){return{type:16,loc:Ct,key:te(e)?ie(e,!0):e,value:t}}function ie(e,t=!1,s=Ct,n=0){return{type:4,loc:s,content:e,isStatic:t,constType:t?3:n}}function Ft(e,t=Ct){return{type:8,loc:t,children:e}}function Fe(e,t=[],s=Ct){return{type:14,loc:s,callee:e,arguments:t}}function hn(e,t=void 0,s=!1,n=!1,i=Ct){return{type:18,params:e,returns:t,newline:s,isSlot:n,loc:i}}function Pr(e,t,s,n=!0){return{type:19,test:e,consequent:t,alternate:s,newline:n,loc:Ct}}function Sv(e,t,s=!1,n=!1){return{type:20,index:e,value:t,needPauseTracking:s,inVOnce:n,needArraySpread:!1,loc:Ct}}function Cv(e){return{type:21,body:e,loc:Ct}}function mn(e,t){return e||t?fa:pa}function vn(e,t){return e||t?ud:dd}function ka(e,{helper:t,removeHelper:s,inSSR:n}){e.isBlock||(e.isBlock=!0,s(mn(n,e.isComponent)),t(Bs),t(vn(n,e.isComponent)))}const Tl=new Uint8Array([123,123]),Al=new Uint8Array([125,125]);function kl(e){return e>=97&&e<=122||e>=65&&e<=90}function vt(e){return e===32||e===10||e===9||e===12||e===13}function ps(e){return e===47||e===62||vt(e)}function lo(e){const t=new Uint8Array(e.length);for(let s=0;s<e.length;s++)t[s]=e.charCodeAt(s);return t}const Je={Cdata:new Uint8Array([67,68,65,84,65,91]),CdataEnd:new Uint8Array([93,93,62]),CommentEnd:new Uint8Array([45,45,62]),ScriptEnd:new Uint8Array([60,47,115,99,114,105,112,116]),StyleEnd:new Uint8Array([60,47,115,116,121,108,101]),TitleEnd:new Uint8Array([60,47,116,105,116,108,101]),TextareaEnd:new Uint8Array([60,47,116,101,120,116,97,114,101,97])};class Ev{constructor(t,s){this.stack=t,this.cbs=s,this.state=1,this.buffer="",this.sectionStart=0,this.index=0,this.entityStart=0,this.baseState=1,this.inRCDATA=!1,this.inXML=!1,this.inVPre=!1,this.newlines=[],this.mode=0,this.delimiterOpen=Tl,this.delimiterClose=Al,this.delimiterIndex=-1,this.currentSequence=void 0,this.sequenceIndex=0}get inSFCRoot(){return this.mode===2&&this.stack.length===0}reset(){this.state=1,this.mode=0,this.buffer="",this.sectionStart=0,this.index=0,this.baseState=1,this.inRCDATA=!1,this.inVPre=!1,this.currentSequence=void 0,this.newlines.length=0,this.delimiterOpen=Tl,this.delimiterClose=Al}getPos(t){let s=1,n=t+1;const i=this.newlines.length;let o=-1;if(i>100){let r=-1,a=i;for(;r+1<a;){const l=r+a>>>1;this.newlines[l]<t?r=l:a=l}o=r}else for(let r=i-1;r>=0;r--)if(t>this.newlines[r]){o=r;break}return o>=0&&(s=o+2,n=t-this.newlines[o]),{column:n,line:s,offset:t}}peek(){return this.buffer.charCodeAt(this.index+1)}stateText(t){t===60?(this.index>this.sectionStart&&this.cbs.ontext(this.sectionStart,this.index),this.state=5,this.sectionStart=this.index):!this.inVPre&&t===this.delimiterOpen[0]&&(this.state=2,this.delimiterIndex=0,this.stateInterpolationOpen(t))}stateInterpolationOpen(t){if(t===this.delimiterOpen[this.delimiterIndex])if(this.delimiterIndex===this.delimiterOpen.length-1){const s=this.index+1-this.delimiterOpen.length;s>this.sectionStart&&this.cbs.ontext(this.sectionStart,s),this.state=3,this.sectionStart=s}else this.delimiterIndex++;else this.inRCDATA?(this.state=32,this.stateInRCDATA(t)):(this.state=1,this.stateText(t))}stateInterpolation(t){t===this.delimiterClose[0]&&(this.state=4,this.delimiterIndex=0,this.stateInterpolationClose(t))}stateInterpolationClose(t){t===this.delimiterClose[this.delimiterIndex]?this.delimiterIndex===this.delimiterClose.length-1?(this.cbs.oninterpolation(this.sectionStart,this.index+1),this.inRCDATA?this.state=32:this.state=1,this.sectionStart=this.index+1):this.delimiterIndex++:(this.state=3,this.stateInterpolation(t))}stateSpecialStartSequence(t){const s=this.sequenceIndex===this.currentSequence.length;if(!(s?ps(t):(t|32)===this.currentSequence[this.sequenceIndex]))this.inRCDATA=!1;else if(!s){this.sequenceIndex++;return}this.sequenceIndex=0,this.state=6,this.stateInTagName(t)}stateInRCDATA(t){if(this.sequenceIndex===this.currentSequence.length){if(t===62||vt(t)){const s=this.index-this.currentSequence.length;if(this.sectionStart<s){const n=this.index;this.index=s,this.cbs.ontext(this.sectionStart,s),this.index=n}this.sectionStart=s+2,this.stateInClosingTagName(t),this.inRCDATA=!1;return}this.sequenceIndex=0}(t|32)===this.currentSequence[this.sequenceIndex]?this.sequenceIndex+=1:this.sequenceIndex===0?this.currentSequence===Je.TitleEnd||this.currentSequence===Je.TextareaEnd&&!this.inSFCRoot?!this.inVPre&&t===this.delimiterOpen[0]&&(this.state=2,this.delimiterIndex=0,this.stateInterpolationOpen(t)):this.fastForwardTo(60)&&(this.sequenceIndex=1):this.sequenceIndex=+(t===60)}stateCDATASequence(t){t===Je.Cdata[this.sequenceIndex]?++this.sequenceIndex===Je.Cdata.length&&(this.state=28,this.currentSequence=Je.CdataEnd,this.sequenceIndex=0,this.sectionStart=this.index+1):(this.sequenceIndex=0,this.state=23,this.stateInDeclaration(t))}fastForwardTo(t){for(;++this.index<this.buffer.length;){const s=this.buffer.charCodeAt(this.index);if(s===10&&this.newlines.push(this.index),s===t)return!0}return this.index=this.buffer.length-1,!1}stateInCommentLike(t){t===this.currentSequence[this.sequenceIndex]?++this.sequenceIndex===this.currentSequence.length&&(this.currentSequence===Je.CdataEnd?this.cbs.oncdata(this.sectionStart,this.index-2):this.cbs.oncomment(this.sectionStart,this.index-2),this.sequenceIndex=0,this.sectionStart=this.index+1,this.state=1):this.sequenceIndex===0?this.fastForwardTo(this.currentSequence[0])&&(this.sequenceIndex=1):t!==this.currentSequence[this.sequenceIndex-1]&&(this.sequenceIndex=0)}startSpecial(t,s){this.enterRCDATA(t,s),this.state=31}enterRCDATA(t,s){this.inRCDATA=!0,this.currentSequence=t,this.sequenceIndex=s}stateBeforeTagName(t){t===33?(this.state=22,this.sectionStart=this.index+1):t===63?(this.state=24,this.sectionStart=this.index+1):kl(t)?(this.sectionStart=this.index,this.mode===0?this.state=6:this.inSFCRoot?this.state=34:this.inXML?this.state=6:t===116?this.state=30:this.state=t===115?29:6):t===47?this.state=8:(this.state=1,this.stateText(t))}stateInTagName(t){ps(t)&&this.handleTagName(t)}stateInSFCRootTagName(t){if(ps(t)){const s=this.buffer.slice(this.sectionStart,this.index);s!=="template"&&this.enterRCDATA(lo("</"+s),0),this.handleTagName(t)}}handleTagName(t){this.cbs.onopentagname(this.sectionStart,this.index),this.sectionStart=-1,this.state=11,this.stateBeforeAttrName(t)}stateBeforeClosingTagName(t){vt(t)||(t===62?(this.state=1,this.sectionStart=this.index+1):(this.state=kl(t)?9:27,this.sectionStart=this.index))}stateInClosingTagName(t){(t===62||vt(t))&&(this.cbs.onclosetag(this.sectionStart,this.index),this.sectionStart=-1,this.state=10,this.stateAfterClosingTagName(t))}stateAfterClosingTagName(t){t===62&&(this.state=1,this.sectionStart=this.index+1)}stateBeforeAttrName(t){t===62?(this.cbs.onopentagend(this.index),this.inRCDATA?this.state=32:this.state=1,this.sectionStart=this.index+1):t===47?this.state=7:t===60&&this.peek()===47?(this.cbs.onopentagend(this.index),this.state=5,this.sectionStart=this.index):vt(t)||this.handleAttrStart(t)}handleAttrStart(t){t===118&&this.peek()===45?(this.state=13,this.sectionStart=this.index):t===46||t===58||t===64||t===35?(this.cbs.ondirname(this.index,this.index+1),this.state=14,this.sectionStart=this.index+1):(this.state=12,this.sectionStart=this.index)}stateInSelfClosingTag(t){t===62?(this.cbs.onselfclosingtag(this.index),this.state=1,this.sectionStart=this.index+1,this.inRCDATA=!1):vt(t)||(this.state=11,this.stateBeforeAttrName(t))}stateInAttrName(t){(t===61||ps(t))&&(this.cbs.onattribname(this.sectionStart,this.index),this.handleAttrNameEnd(t))}stateInDirName(t){t===61||ps(t)?(this.cbs.ondirname(this.sectionStart,this.index),this.handleAttrNameEnd(t)):t===58?(this.cbs.ondirname(this.sectionStart,this.index),this.state=14,this.sectionStart=this.index+1):t===46&&(this.cbs.ondirname(this.sectionStart,this.index),this.state=16,this.sectionStart=this.index+1)}stateInDirArg(t){t===61||ps(t)?(this.cbs.ondirarg(this.sectionStart,this.index),this.handleAttrNameEnd(t)):t===91?this.state=15:t===46&&(this.cbs.ondirarg(this.sectionStart,this.index),this.state=16,this.sectionStart=this.index+1)}stateInDynamicDirArg(t){t===93?this.state=14:(t===61||ps(t))&&(this.cbs.ondirarg(this.sectionStart,this.index+1),this.handleAttrNameEnd(t))}stateInDirModifier(t){t===61||ps(t)?(this.cbs.ondirmodifier(this.sectionStart,this.index),this.handleAttrNameEnd(t)):t===46&&(this.cbs.ondirmodifier(this.sectionStart,this.index),this.sectionStart=this.index+1)}handleAttrNameEnd(t){this.sectionStart=this.index,this.state=17,this.cbs.onattribnameend(this.index),this.stateAfterAttrName(t)}stateAfterAttrName(t){t===61?this.state=18:t===47||t===62?(this.cbs.onattribend(0,this.sectionStart),this.sectionStart=-1,this.state=11,this.stateBeforeAttrName(t)):vt(t)||(this.cbs.onattribend(0,this.sectionStart),this.handleAttrStart(t))}stateBeforeAttrValue(t){t===34?(this.state=19,this.sectionStart=this.index+1):t===39?(this.state=20,this.sectionStart=this.index+1):vt(t)||(this.sectionStart=this.index,this.state=21,this.stateInAttrValueNoQuotes(t))}handleInAttrValue(t,s){(t===s||this.fastForwardTo(s))&&(this.cbs.onattribdata(this.sectionStart,this.index),this.sectionStart=-1,this.cbs.onattribend(s===34?3:2,this.index+1),this.state=11)}stateInAttrValueDoubleQuotes(t){this.handleInAttrValue(t,34)}stateInAttrValueSingleQuotes(t){this.handleInAttrValue(t,39)}stateInAttrValueNoQuotes(t){vt(t)||t===62?(this.cbs.onattribdata(this.sectionStart,this.index),this.sectionStart=-1,this.cbs.onattribend(1,this.index),this.state=11,this.stateBeforeAttrName(t)):(t===39||t===60||t===61||t===96)&&this.cbs.onerr(18,this.index)}stateBeforeDeclaration(t){t===91?(this.state=26,this.sequenceIndex=0):this.state=t===45?25:23}stateInDeclaration(t){(t===62||this.fastForwardTo(62))&&(this.state=1,this.sectionStart=this.index+1)}stateInProcessingInstruction(t){(t===62||this.fastForwardTo(62))&&(this.cbs.onprocessinginstruction(this.sectionStart,this.index),this.state=1,this.sectionStart=this.index+1)}stateBeforeComment(t){t===45?(this.state=28,this.currentSequence=Je.CommentEnd,this.sequenceIndex=2,this.sectionStart=this.index+1):this.state=23}stateInSpecialComment(t){(t===62||this.fastForwardTo(62))&&(this.cbs.oncomment(this.sectionStart,this.index),this.state=1,this.sectionStart=this.index+1)}stateBeforeSpecialS(t){t===Je.ScriptEnd[3]?this.startSpecial(Je.ScriptEnd,4):t===Je.StyleEnd[3]?this.startSpecial(Je.StyleEnd,4):(this.state=6,this.stateInTagName(t))}stateBeforeSpecialT(t){t===Je.TitleEnd[3]?this.startSpecial(Je.TitleEnd,4):t===Je.TextareaEnd[3]?this.startSpecial(Je.TextareaEnd,4):(this.state=6,this.stateInTagName(t))}startEntity(){}stateInEntity(){}parse(t){for(this.buffer=t;this.index<this.buffer.length;){const s=this.buffer.charCodeAt(this.index);switch(s===10&&this.state!==33&&this.newlines.push(this.index),this.state){case 1:{this.stateText(s);break}case 2:{this.stateInterpolationOpen(s);break}case 3:{this.stateInterpolation(s);break}case 4:{this.stateInterpolationClose(s);break}case 31:{this.stateSpecialStartSequence(s);break}case 32:{this.stateInRCDATA(s);break}case 26:{this.stateCDATASequence(s);break}case 19:{this.stateInAttrValueDoubleQuotes(s);break}case 12:{this.stateInAttrName(s);break}case 13:{this.stateInDirName(s);break}case 14:{this.stateInDirArg(s);break}case 15:{this.stateInDynamicDirArg(s);break}case 16:{this.stateInDirModifier(s);break}case 28:{this.stateInCommentLike(s);break}case 27:{this.stateInSpecialComment(s);break}case 11:{this.stateBeforeAttrName(s);break}case 6:{this.stateInTagName(s);break}case 34:{this.stateInSFCRootTagName(s);break}case 9:{this.stateInClosingTagName(s);break}case 5:{this.stateBeforeTagName(s);break}case 17:{this.stateAfterAttrName(s);break}case 20:{this.stateInAttrValueSingleQuotes(s);break}case 18:{this.stateBeforeAttrValue(s);break}case 8:{this.stateBeforeClosingTagName(s);break}case 10:{this.stateAfterClosingTagName(s);break}case 29:{this.stateBeforeSpecialS(s);break}case 30:{this.stateBeforeSpecialT(s);break}case 21:{this.stateInAttrValueNoQuotes(s);break}case 7:{this.stateInSelfClosingTag(s);break}case 23:{this.stateInDeclaration(s);break}case 22:{this.stateBeforeDeclaration(s);break}case 25:{this.stateBeforeComment(s);break}case 24:{this.stateInProcessingInstruction(s);break}case 33:{this.stateInEntity();break}}this.index++}this.cleanup(),this.finish()}cleanup(){this.sectionStart!==this.index&&(this.state===1||this.state===32&&this.sequenceIndex===0?(this.cbs.ontext(this.sectionStart,this.index),this.sectionStart=this.index):(this.state===19||this.state===20||this.state===21)&&(this.cbs.onattribdata(this.sectionStart,this.index),this.sectionStart=this.index))}finish(){this.handleTrailingData(),this.cbs.onend()}handleTrailingData(){const t=this.buffer.length;this.sectionStart>=t||(this.state===28?this.currentSequence===Je.CdataEnd?this.cbs.oncdata(this.sectionStart,t):this.cbs.oncomment(this.sectionStart,t):this.state===6||this.state===11||this.state===18||this.state===17||this.state===12||this.state===13||this.state===14||this.state===15||this.state===16||this.state===20||this.state===19||this.state===21||this.state===9||this.cbs.ontext(this.sectionStart,t))}emitCodePoint(t,s){}}function wl(e,{compatConfig:t}){const s=t&&t[e];return e==="MODE"?s||3:s}function Vs(e,t){const s=wl("MODE",t),n=wl(e,t);return s===3?n===!0:n!==!1}function Qn(e,t,s,...n){return Vs(e,t)}function wa(e){throw e}function vd(e){}function Te(e,t,s,n){const i=`https://vuejs.org/error-reference/#compiler-${e}`,o=new SyntaxError(String(i));return o.code=e,o.loc=t,o}const st=e=>e.type===4&&e.isStatic;function gd(e){switch(e){case"Teleport":case"teleport":return Fn;case"Suspense":case"suspense":return da;case"KeepAlive":case"keep-alive":return oo;case"BaseTransition":case"base-transition":return cd}}const Tv=/^$|^\d|[^\$\w\xA0-\uFFFF]/,xa=e=>!Tv.test(e),bd=/[A-Za-z_$\xA0-\uFFFF]/,Av=/[\.\?\w$\xA0-\uFFFF]/,kv=/\s+[.[]\s*|\s*[.[]\s+/g,yd=e=>e.type===4?e.content:e.loc.source,wv=e=>{const t=yd(e).trim().replace(kv,a=>a.trim());let s=0,n=[],i=0,o=0,r=null;for(let a=0;a<t.length;a++){const l=t.charAt(a);switch(s){case 0:if(l==="[")n.push(s),s=1,i++;else if(l==="(")n.push(s),s=2,o++;else if(!(a===0?bd:Av).test(l))return!1;break;case 1:l==="'"||l==='"'||l==="`"?(n.push(s),s=3,r=l):l==="["?i++:l==="]"&&(--i||(s=n.pop()));break;case 2:if(l==="'"||l==='"'||l==="`")n.push(s),s=3,r=l;else if(l==="(")o++;else if(l===")"){if(a===t.length-1)return!1;--o||(s=n.pop())}break;case 3:l===r&&(s=n.pop(),r=null);break}}return!i&&!o},_d=wv,xv=/^\s*(?:async\s*)?(?:\([^)]*?\)|[\w$_]+)\s*(?::[^=]+)?=>|^\s*(?:async\s+)?function(?:\s+[\w$]+)?\s*\(/,Nv=e=>xv.test(yd(e)),Iv=Nv;function wt(e,t,s=!1){for(let n=0;n<e.props.length;n++){const i=e.props[n];if(i.type===7&&(s||i.exp)&&(te(t)?i.name===t:t.test(i.name)))return i}}function zo(e,t,s=!1,n=!1){for(let i=0;i<e.props.length;i++){const o=e.props[i];if(o.type===6){if(s)continue;if(o.name===t&&(o.value||n))return o}else if(o.name==="bind"&&(o.exp||n)&&rn(o.arg,t))return o}}function rn(e,t){return!!(e&&st(e)&&e.content===t)}function Pv(e){return e.props.some(t=>t.type===7&&t.name==="bind"&&(!t.arg||t.arg.type!==4||!t.arg.isStatic))}function nr(e){return e.type===5||e.type===2}function xl(e){return e.type===7&&e.name==="pre"}function Mv(e){return e.type===7&&e.name==="slot"}function co(e){return e.type===1&&e.tagType===3}function uo(e){return e.type===1&&e.tagType===2}const Ov=new Set([Yn,ui]);function Na(e,t=[]){if(e&&!te(e)&&e.type===14){const s=e.callee;if(!te(s)&&Ov.has(s))return Na(e.arguments[0],t.concat(e))}return[e,t]}function fo(e,t,s){if(e.type!==13&&Rv(e,t))return;let n,i=e.type===13?e.props:e.arguments[2],o=[],r;if(i&&!te(i)&&i.type===14){const a=Na(i);i=a[0],o=a[1],r=o[o.length-1]}if(i==null||te(i))n=Nt([t]);else if(i.type===14){const a=i.arguments[0];!te(a)&&a.type===15?Mr(t,a)||a.properties.unshift(t):i.callee===Ea?n=Fe(s.helper(ro),[Nt([t]),i]):i.arguments.unshift(Nt([t])),!n&&(n=i)}else i.type===15?(Mr(t,i)||i.properties.unshift(t),n=i):(n=Fe(s.helper(ro),[Nt([t]),i]),r&&r.callee===ui&&(r=o[o.length-2]));e.type===13?r?r.arguments[0]=n:e.props=n:r?r.arguments[0]=n:e.arguments[2]=n}function Rv(e,t){var s,n,i;if(t.key.type!==4||t.key.content!=="key")return!1;const o=e.arguments[2];if(o&&!te(o)){const[r]=Na(o);if(r&&!te(r)&&r.type===15&&Mr(t,r))return!0}return(s=e.arguments)[2]||(s[2]="{}"),(n=e.arguments)[3]||(n[3]="undefined"),(i=e.arguments)[4]||(i[4]="undefined"),e.arguments[5]=t.value,!0}function Mr(e,t){let s=!1;if(e.key.type===4){const n=e.key.content;s=t.properties.some(i=>i.key.type===4&&i.key.content===n)}return s}function Xn(e,t){return`_${t}_${e.replace(/[^\w]/g,(s,n)=>s==="-"?"_":e.charCodeAt(n).toString())}`}function Lv(e){return e.type===14&&e.callee===Aa?e.arguments[1].returns:e}const Dv=/([\s\S]*?)\s+(?:in|of)\s+(\S[\s\S]*)/;function Sd(e){for(let t=0;t<e.length;t++)if(!vt(e.charCodeAt(t)))return!1;return!0}function Ia(e){return e.type===2&&Sd(e.content)||e.type===12&&Ia(e.content)}function Pa(e){return e.type===3||Ia(e)}const Cd={parseMode:"base",ns:0,delimiters:["{{","}}"],getNamespace:()=>0,isVoidTag:Xs,isPreTag:Xs,isIgnoreNewlineTag:Xs,isCustomElement:Xs,onError:wa,onWarn:vd,comments:!1,prefixIdentifiers:!1};let pe=Cd,ei=null,ls="",Ye=null,de=null,lt="",Qt=-1,Ns=-1,Bo=0,Ht=!1,po=null;const Ee=[],we=new Ev(Ee,{onerr:Zt,ontext(e,t){Ni(je(e,t),e,t)},ontextentity(e,t,s){Ni(e,t,s)},oninterpolation(e,t){if(Ht)return Ni(je(e,t),e,t);let s=e+we.delimiterOpen.length,n=t-we.delimiterClose.length;for(;vt(ls.charCodeAt(s));)s++;for(;vt(ls.charCodeAt(n-1));)n--;let i=je(s,n);i.includes("&")&&(i=pe.decodeEntities(i,!1)),Or({type:5,content:Li(i,!1,Me(s,n)),loc:Me(e,t)})},onopentagname(e,t){const s=je(e,t);Ye={type:1,tag:s,ns:pe.getNamespace(s,Ee[0],pe.ns),tagType:0,props:[],children:[],loc:Me(e-1,t),codegenNode:void 0}},onopentagend(e){Il(e)},onclosetag(e,t){const s=je(e,t);if(!pe.isVoidTag(s)){let n=!1;const i=s.toLowerCase();for(let o=0;o<Ee.length;o++)if(Ee[o].tag.toLowerCase()===i){n=!0,o>0&&Zt(24,Ee[0].loc.start.offset);for(let a=0;a<=o;a++){const l=Ee.shift();Ri(l,t,a<o)}break}n||Zt(23,Ed(e,60))}},onselfclosingtag(e){const t=Ye.tag;Ye.isSelfClosing=!0,Il(e),Ee[0]&&Ee[0].tag===t&&Ri(Ee.shift(),e)},onattribname(e,t){de={type:6,name:je(e,t),nameLoc:Me(e,t),value:void 0,loc:Me(e)}},ondirname(e,t){const s=je(e,t),n=s==="."||s===":"?"bind":s==="@"?"on":s==="#"?"slot":s.slice(2);if(!Ht&&n===""&&Zt(26,e),Ht||n==="")de={type:6,name:s,nameLoc:Me(e,t),value:void 0,loc:Me(e)};else if(de={type:7,name:n,rawName:s,exp:void 0,arg:void 0,modifiers:s==="."?[ie("prop")]:[],loc:Me(e)},n==="pre"){Ht=we.inVPre=!0,po=Ye;const i=Ye.props;for(let o=0;o<i.length;o++)i[o].type===7&&(i[o]=Kv(i[o]))}},ondirarg(e,t){if(e===t||Ht&&!xl(de))return;const s=je(e,t),n=s[0]!=="[";de.arg=Li(n?s:s.slice(1,-1),n,Me(e,t),n?3:0)},ondirmodifier(e,t){if(Ht&&!xl(de))return;const s=je(e,t);if(de.name==="slot"){const n=de.arg;n&&(n.content+="."+s,an(n.loc,t))}else{const n=ie(s,!0,Me(e,t));de.modifiers.push(n)}},onattribdata(e,t){lt+=je(e,t),Qt<0&&(Qt=e),Ns=t},onattribentity(e,t,s){lt+=e,Qt<0&&(Qt=t),Ns=s},onattribnameend(e){const t=de.loc.start.offset,s=je(t,e);de.type===7?de.rawName=s:Ht&&(de.name=s,an(de.nameLoc,e)),Ye.props.some(n=>(n.type===7?n.rawName:n.name)===s)&&Zt(2,t)},onattribend(e,t){if(Ye&&de){if(an(de.loc,t),e!==0)if(lt.includes("&")&&(lt=pe.decodeEntities(lt,!0)),de.type===6)de.name==="class"&&(lt=Ad(lt).trim()),e===1&&!lt&&Zt(13,t),de.value={type:2,content:lt,loc:e===1?Me(Qt,Ns):Me(Qt-1,Ns+1)},we.inSFCRoot&&Ye.tag==="template"&&de.name==="lang"&&lt&&lt!=="html"&&we.enterRCDATA(lo("</template"),0);else{let s=0;de.exp=Li(lt,!1,Me(Qt,Ns),0,s),de.name==="for"&&(de.forParseResult=Vv(de.exp));let n=-1;de.name==="bind"&&(n=de.modifiers.findIndex(i=>i.content==="sync"))>-1&&Qn("COMPILER_V_BIND_SYNC",pe,de.loc,de.arg.loc.source)&&(de.name="model",de.modifiers.splice(n,1))}(de.type!==7||de.name!=="pre")&&Ye.props.push(de)}lt="",Qt=Ns=-1},oncomment(e,t){pe.comments&&Or({type:3,content:je(e,t),loc:Me(e-4,t+3)})},onend(){const e=ls.length;for(let t=0;t<Ee.length;t++)Ri(Ee[t],e-1),Zt(24,Ee[t].loc.start.offset)},oncdata(e,t){(Ee[0]?Ee[0].ns:pe.ns)!==0?Ni(je(e,t),e,t):Zt(1,e-9)},onprocessinginstruction(e){(Ee[0]?Ee[0].ns:pe.ns)===0&&Zt(21,e-1)}}),Nl=/,([^,}\]]*)(?:,([^,}\]]*))?$/,Fv=/^\(|\)$/g;function Vv(e){const t=e.loc,s=e.content,n=s.match(Dv);if(!n)return;const[,i,o]=n,r=(d,f,p=!1)=>{const y=t.start.offset+f,g=y+d.length;return Li(d,!1,Me(y,g),0,p?1:0)},a={source:r(o.trim(),s.indexOf(o,i.length)),value:void 0,key:void 0,index:void 0,finalized:!1};let l=i.trim().replace(Fv,"").trim();const u=i.indexOf(l),c=l.match(Nl);if(c){l=l.replace(Nl,"").trim();const d=c[1].trim();let f;if(d&&(f=s.indexOf(d,u+l.length),a.key=r(d,f,!0)),c[2]){const p=c[2].trim();p&&(a.index=r(p,s.indexOf(p,a.key?f+d.length:u+l.length),!0))}}return l&&(a.value=r(l,u,!0)),a}function je(e,t){return ls.slice(e,t)}function Il(e){we.inSFCRoot&&(Ye.innerLoc=Me(e+1,e+1)),Or(Ye);const{tag:t,ns:s}=Ye;s===0&&pe.isPreTag(t)&&Bo++,pe.isVoidTag(t)?Ri(Ye,e):(Ee.unshift(Ye),(s===1||s===2)&&(we.inXML=!0)),Ye=null}function Ni(e,t,s){{const o=Ee[0]&&Ee[0].tag;o!=="script"&&o!=="style"&&e.includes("&")&&(e=pe.decodeEntities(e,!1))}const n=Ee[0]||ei,i=n.children[n.children.length-1];i&&i.type===2?(i.content+=e,an(i.loc,s)):n.children.push({type:2,content:e,loc:Me(t,s)})}function Ri(e,t,s=!1){s?an(e.loc,Ed(t,60)):an(e.loc,$v(t,62)+1),we.inSFCRoot&&(e.children.length?e.innerLoc.end=ne({},e.children[e.children.length-1].loc.end):e.innerLoc.end=ne({},e.innerLoc.start),e.innerLoc.source=je(e.innerLoc.start.offset,e.innerLoc.end.offset));const{tag:n,ns:i,children:o}=e;if(Ht||(n==="slot"?e.tagType=2:Pl(e)?e.tagType=3:Bv(e)&&(e.tagType=1)),we.inRCDATA||(e.children=Td(o)),i===0&&pe.isIgnoreNewlineTag(n)){const r=o[0];r&&r.type===2&&(r.content=r.content.replace(/^\r?\n/,""))}i===0&&pe.isPreTag(n)&&Bo--,po===e&&(Ht=we.inVPre=!1,po=null),we.inXML&&(Ee[0]?Ee[0].ns:pe.ns)===0&&(we.inXML=!1);{const r=e.props;if(!we.inSFCRoot&&Vs("COMPILER_NATIVE_TEMPLATE",pe)&&e.tag==="template"&&!Pl(e)){const l=Ee[0]||ei,u=l.children.indexOf(e);l.children.splice(u,1,...e.children)}const a=r.find(l=>l.type===6&&l.name==="inline-template");a&&Qn("COMPILER_INLINE_TEMPLATE",pe,a.loc)&&e.children.length&&(a.value={type:2,content:je(e.children[0].loc.start.offset,e.children[e.children.length-1].loc.end.offset),loc:a.loc})}}function $v(e,t){let s=e;for(;ls.charCodeAt(s)!==t&&s<ls.length-1;)s++;return s}function Ed(e,t){let s=e;for(;ls.charCodeAt(s)!==t&&s>=0;)s--;return s}const zv=new Set(["if","else","else-if","for","slot"]);function Pl({tag:e,props:t}){if(e==="template"){for(let s=0;s<t.length;s++)if(t[s].type===7&&zv.has(t[s].name))return!0}return!1}function Bv({tag:e,props:t}){if(pe.isCustomElement(e))return!1;if(e==="component"||Hv(e.charCodeAt(0))||gd(e)||pe.isBuiltInComponent&&pe.isBuiltInComponent(e)||pe.isNativeTag&&!pe.isNativeTag(e))return!0;for(let s=0;s<t.length;s++){const n=t[s];if(n.type===6){if(n.name==="is"&&n.value){if(n.value.content.startsWith("vue:"))return!0;if(Qn("COMPILER_IS_ON_ELEMENT",pe,n.loc))return!0}}else if(n.name==="bind"&&rn(n.arg,"is")&&Qn("COMPILER_IS_ON_ELEMENT",pe,n.loc))return!0}return!1}function Hv(e){return e>64&&e<91}const jv=/\r\n/g;function Td(e){const t=pe.whitespace!=="preserve";let s=!1;for(let n=0;n<e.length;n++){const i=e[n];if(i.type===2)if(Bo)i.content=i.content.replace(jv,`
`);else if(Sd(i.content)){const o=e[n-1]&&e[n-1].type,r=e[n+1]&&e[n+1].type;!o||!r||t&&(o===3&&(r===3||r===1)||o===1&&(r===3||r===1&&qv(i.content)))?(s=!0,e[n]=null):i.content=" "}else t&&(i.content=Ad(i.content))}return s?e.filter(Boolean):e}function qv(e){for(let t=0;t<e.length;t++){const s=e.charCodeAt(t);if(s===10||s===13)return!0}return!1}function Ad(e){let t="",s=!1;for(let n=0;n<e.length;n++)vt(e.charCodeAt(n))?s||(t+=" ",s=!0):(t+=e[n],s=!1);return t}function Or(e){(Ee[0]||ei).children.push(e)}function Me(e,t){return{start:we.getPos(e),end:t==null?t:we.getPos(t),source:t==null?t:je(e,t)}}function Uv(e){return{start:ne({},e.start),end:ne({},e.end),source:e.source}}function an(e,t){e.end=we.getPos(t),e.source=je(e.start.offset,t)}function Kv(e){const t={type:6,name:e.rawName,nameLoc:Me(e.loc.start.offset,e.loc.start.offset+e.rawName.length),value:void 0,loc:e.loc};if(e.exp){const s=e.exp.loc;s.end.offset<e.loc.end.offset&&(s.start.offset--,s.start.column--,s.end.offset++,s.end.column++),t.value={type:2,content:e.exp.content,loc:s}}return t}function Li(e,t=!1,s,n=0,i=0){return ie(e,t,s,n)}function Zt(e,t,s){pe.onError(Te(e,Me(t,t)))}function Wv(){we.reset(),Ye=null,de=null,lt="",Qt=-1,Ns=-1,Bo=0,Ht=!1,po=null,Ee.length=0}function Gv(e,t){if(Wv(),ls=e,pe=ne({},Cd),t){let i;for(i in t)t[i]!=null&&(pe[i]=t[i])}we.mode=pe.parseMode==="html"?1:pe.parseMode==="sfc"?2:0,we.inXML=pe.ns===1||pe.ns===2;const s=t&&t.delimiters;s&&(we.delimiterOpen=lo(s[0]),we.delimiterClose=lo(s[1]));const n=ei=_v([],e);return we.parse(ls),n.loc=Me(0,e.length),n.children=Td(n.children),ei=null,n}function Jv(e,t){Di(e,void 0,t,!!kd(e))}function kd(e){const t=e.children.filter(s=>s.type!==3);return t.length===1&&t[0].type===1&&!uo(t[0])?t[0]:null}function Di(e,t,s,n=!1,i=!1){const{children:o}=e,r=[];for(let c=0;c<o.length;c++){const d=o[c];if(d.type===1&&d.tagType===0){const f=n?0:bt(d,s);if(f>0){if(f>=2){d.codegenNode.patchFlag=-1,r.push(d);continue}}else{const p=d.codegenNode;if(p.type===13){const y=p.patchFlag;if((y===void 0||y===512||y===1)&&xd(d,s)>=2){const g=Nd(d);g&&(p.props=s.hoist(g))}p.dynamicProps&&(p.dynamicProps=s.hoist(p.dynamicProps))}}}else if(d.type===12&&(n?0:bt(d,s))>=2){d.codegenNode.type===14&&(d.codegenNode.arguments.length===0&&d.codegenNode.arguments.push(d.content),d.codegenNode.arguments.push("-1")),r.push(d);continue}if(d.type===1){const f=d.tagType===1;f&&s.scopes.vSlot++,Di(d,e,s,!1,i),f&&s.scopes.vSlot--}else if(d.type===11)Di(d,e,s,d.children.length===1,!0);else if(d.type===9)for(let f=0;f<d.branches.length;f++)Di(d.branches[f],e,s,d.branches[f].children.length===1,i)}let a=!1;if(r.length===o.length&&e.type===1){if(e.tagType===0&&e.codegenNode&&e.codegenNode.type===13&&W(e.codegenNode.children))e.codegenNode.children=l(Fs(e.codegenNode.children)),a=!0;else if(e.tagType===1&&e.codegenNode&&e.codegenNode.type===13&&e.codegenNode.children&&!W(e.codegenNode.children)&&e.codegenNode.children.type===15){const c=u(e.codegenNode,"default");c&&(c.returns=l(Fs(c.returns)),a=!0)}else if(e.tagType===3&&t&&t.type===1&&t.tagType===1&&t.codegenNode&&t.codegenNode.type===13&&t.codegenNode.children&&!W(t.codegenNode.children)&&t.codegenNode.children.type===15){const c=wt(e,"slot",!0),d=c&&c.arg&&u(t.codegenNode,c.arg);d&&(d.returns=l(Fs(d.returns)),a=!0)}}if(!a)for(const c of r)c.codegenNode=s.cache(c.codegenNode);function l(c){const d=s.cache(c);return d.needArraySpread=!0,d}function u(c,d){if(c.children&&!W(c.children)&&c.children.type===15){const f=c.children.properties.find(p=>p.key===d||p.key.content===d);return f&&f.value}}r.length&&s.transformHoist&&s.transformHoist(o,s,e)}function bt(e,t){const{constantCache:s}=t;switch(e.type){case 1:if(e.tagType!==0)return 0;const n=s.get(e);if(n!==void 0)return n;const i=e.codegenNode;if(i.type!==13||i.isBlock&&e.tag!=="svg"&&e.tag!=="foreignObject"&&e.tag!=="math")return 0;if(i.patchFlag===void 0){let r=3;const a=xd(e,t);if(a===0)return s.set(e,0),0;a<r&&(r=a);for(let l=0;l<e.children.length;l++){const u=bt(e.children[l],t);if(u===0)return s.set(e,0),0;u<r&&(r=u)}if(r>1)for(let l=0;l<e.props.length;l++){const u=e.props[l];if(u.type===7&&u.name==="bind"&&u.exp){const c=bt(u.exp,t);if(c===0)return s.set(e,0),0;c<r&&(r=c)}}if(i.isBlock){for(let l=0;l<e.props.length;l++)if(e.props[l].type===7)return s.set(e,0),0;t.removeHelper(Bs),t.removeHelper(vn(t.inSSR,i.isComponent)),i.isBlock=!1,t.helper(mn(t.inSSR,i.isComponent))}return s.set(e,r),r}else return s.set(e,0),0;case 2:case 3:return 3;case 9:case 11:case 10:return 0;case 5:case 12:return bt(e.content,t);case 4:return e.constType;case 8:let o=3;for(let r=0;r<e.children.length;r++){const a=e.children[r];if(te(a)||Xe(a))continue;const l=bt(a,t);if(l===0)return 0;l<o&&(o=l)}return o;case 20:return 2;default:return 0}}const Yv=new Set([Sa,Ca,Yn,ui]);function wd(e,t){if(e.type===14&&!te(e.callee)&&Yv.has(e.callee)){const s=e.arguments[0];if(s.type===4)return bt(s,t);if(s.type===14)return wd(s,t)}return 0}function xd(e,t){let s=3;const n=Nd(e);if(n&&n.type===15){const{properties:i}=n;for(let o=0;o<i.length;o++){const{key:r,value:a}=i[o],l=bt(r,t);if(l===0)return l;l<s&&(s=l);let u;if(a.type===4?u=bt(a,t):a.type===14?u=wd(a,t):u=0,u===0)return u;u<s&&(s=u)}}return s}function Nd(e){const t=e.codegenNode;if(t.type===13)return t.props}function Zv(e,{filename:t="",prefixIdentifiers:s=!1,hoistStatic:n=!1,hmr:i=!1,cacheHandlers:o=!1,nodeTransforms:r=[],directiveTransforms:a={},transformHoist:l=null,isBuiltInComponent:u=We,isCustomElement:c=We,expressionPlugins:d=[],scopeId:f=null,slotted:p=!0,ssr:y=!1,inSSR:g=!1,ssrCssVars:k="",bindingMetadata:I=re,inline:_=!1,isTS:v=!1,onError:S=wa,onWarn:m=vd,compatConfig:E}){const w=t.replace(/\?.*$/,"").match(/([^/\\]+)\.\w+$/),C={filename:t,selfName:w&&qs(ye(w[1])),prefixIdentifiers:s,hoistStatic:n,hmr:i,cacheHandlers:o,nodeTransforms:r,directiveTransforms:a,transformHoist:l,isBuiltInComponent:u,isCustomElement:c,expressionPlugins:d,scopeId:f,slotted:p,ssr:y,inSSR:g,ssrCssVars:k,bindingMetadata:I,inline:_,isTS:v,onError:S,onWarn:m,compatConfig:E,root:e,helpers:new Map,components:new Set,directives:new Set,hoists:[],imports:[],cached:[],constantCache:new WeakMap,vForMemoKeyedNodes:new WeakSet,temps:0,identifiers:Object.create(null),scopes:{vFor:0,vSlot:0,vPre:0,vOnce:0},parent:null,grandParent:null,currentNode:e,childIndex:0,inVOnce:!1,helper(T){const A=C.helpers.get(T)||0;return C.helpers.set(T,A+1),T},removeHelper(T){const A=C.helpers.get(T);if(A){const L=A-1;L?C.helpers.set(T,L):C.helpers.delete(T)}},helperString(T){return`_${pn[C.helper(T)]}`},replaceNode(T){C.parent.children[C.childIndex]=C.currentNode=T},removeNode(T){const A=C.parent.children,L=T?A.indexOf(T):C.currentNode?C.childIndex:-1;!T||T===C.currentNode?(C.currentNode=null,C.onNodeRemoved()):C.childIndex>L&&(C.childIndex--,C.onNodeRemoved()),C.parent.children.splice(L,1)},onNodeRemoved:We,addIdentifiers(T){},removeIdentifiers(T){},hoist(T){te(T)&&(T=ie(T)),C.hoists.push(T);const A=ie(`_hoisted_${C.hoists.length}`,!1,T.loc,2);return A.hoisted=T,A},cache(T,A=!1,L=!1){const x=Sv(C.cached.length,T,A,L);return C.cached.push(x),x}};return C.filters=new Set,C}function Qv(e,t){const s=Zv(e,t);Ho(e,s),t.hoistStatic&&Jv(e,s),t.ssr||Xv(e,s),e.helpers=new Set([...s.helpers.keys()]),e.components=[...s.components],e.directives=[...s.directives],e.imports=s.imports,e.hoists=s.hoists,e.temps=s.temps,e.cached=s.cached,e.transformed=!0,e.filters=[...s.filters]}function Xv(e,t){const{helper:s}=t,{children:n}=e;if(n.length===1){const i=kd(e);if(i&&i.codegenNode){const o=i.codegenNode;o.type===13&&ka(o,t),e.codegenNode=o}else e.codegenNode=n[0]}else if(n.length>1){let i=64;e.codegenNode=Zn(t,s(Jn),void 0,e.children,i,void 0,void 0,!0,void 0,!1)}}function eg(e,t){let s=0;const n=()=>{s--};for(;s<e.children.length;s++){const i=e.children[s];te(i)||(t.grandParent=t.parent,t.parent=e,t.childIndex=s,t.onNodeRemoved=n,Ho(i,t))}}function Ho(e,t){t.currentNode=e;const{nodeTransforms:s}=t,n=[];for(let o=0;o<s.length;o++){const r=s[o](e,t);if(r&&(W(r)?n.push(...r):n.push(r)),t.currentNode)e=t.currentNode;else return}switch(e.type){case 3:t.ssr||t.helper(ci);break;case 5:t.ssr||t.helper($o);break;case 9:for(let o=0;o<e.branches.length;o++)Ho(e.branches[o],t);break;case 10:case 11:case 1:case 0:eg(e,t);break}t.currentNode=e;let i=n.length;for(;i--;)n[i]()}function Id(e,t){const s=te(e)?n=>n===e:n=>e.test(n);return(n,i)=>{if(n.type===1){const{props:o}=n;if(n.tagType===3&&o.some(Mv))return;const r=[];for(let a=0;a<o.length;a++){const l=o[a];if(l.type===7&&s(l.name)){o.splice(a,1),a--;const u=t(n,l,i);u&&r.push(u)}}return r}}}const jo="/*@__PURE__*/",Pd=e=>`${pn[e]}: _${pn[e]}`;function tg(e,{mode:t="function",prefixIdentifiers:s=t==="module",sourceMap:n=!1,filename:i="template.vue.html",scopeId:o=null,optimizeImports:r=!1,runtimeGlobalName:a="Vue",runtimeModuleName:l="vue",ssrRuntimeModuleName:u="vue/server-renderer",ssr:c=!1,isTS:d=!1,inSSR:f=!1}){const p={mode:t,prefixIdentifiers:s,sourceMap:n,filename:i,scopeId:o,optimizeImports:r,runtimeGlobalName:a,runtimeModuleName:l,ssrRuntimeModuleName:u,ssr:c,isTS:d,inSSR:f,source:e.source,code:"",column:1,line:1,offset:0,indentLevel:0,pure:!1,map:void 0,helper(g){return`_${pn[g]}`},push(g,k=-2,I){p.code+=g},indent(){y(++p.indentLevel)},deindent(g=!1){g?--p.indentLevel:y(--p.indentLevel)},newline(){y(p.indentLevel)}};function y(g){p.push(`
`+"  ".repeat(g),0)}return p}function sg(e,t={}){const s=tg(e,t);t.onContextCreated&&t.onContextCreated(s);const{mode:n,push:i,prefixIdentifiers:o,indent:r,deindent:a,newline:l,scopeId:u,ssr:c}=s,d=Array.from(e.helpers),f=d.length>0,p=!o&&n!=="module";ng(e,s);const g=c?"ssrRender":"render",I=(c?["_ctx","_push","_parent","_attrs"]:["_ctx","_cache"]).join(", ");if(i(`function ${g}(${I}) {`),r(),p&&(i("with (_ctx) {"),r(),f&&(i(`const { ${d.map(Pd).join(", ")} } = _Vue
`,-1),l())),e.components.length&&(ir(e.components,"component",s),(e.directives.length||e.temps>0)&&l()),e.directives.length&&(ir(e.directives,"directive",s),e.temps>0&&l()),e.filters&&e.filters.length&&(l(),ir(e.filters,"filter",s),l()),e.temps>0){i("let ");for(let _=0;_<e.temps;_++)i(`${_>0?", ":""}_temp${_}`)}return(e.components.length||e.directives.length||e.temps)&&(i(`
`,0),l()),c||i("return "),e.codegenNode?Qe(e.codegenNode,s):i("null"),p&&(a(),i("}")),a(),i("}"),{ast:e,code:s.code,preamble:"",map:s.map?s.map.toJSON():void 0}}function ng(e,t){const{ssr:s,prefixIdentifiers:n,push:i,newline:o,runtimeModuleName:r,runtimeGlobalName:a,ssrRuntimeModuleName:l}=t,u=a,c=Array.from(e.helpers);if(c.length>0&&(i(`const _Vue = ${u}
`,-1),e.hoists.length)){const d=[fa,pa,ci,ha,fd].filter(f=>c.includes(f)).map(Pd).join(", ");i(`const { ${d} } = _Vue
`,-1)}ig(e.hoists,t),o(),i("return ")}function ir(e,t,{helper:s,push:n,newline:i,isTS:o}){const r=s(t==="filter"?ba:t==="component"?ma:ga);for(let a=0;a<e.length;a++){let l=e[a];const u=l.endsWith("__self");u&&(l=l.slice(0,-6)),n(`const ${Xn(l,t)} = ${r}(${JSON.stringify(l)}${u?", true":""})${o?"!":""}`),a<e.length-1&&i()}}function ig(e,t){if(!e.length)return;t.pure=!0;const{push:s,newline:n}=t;n();for(let i=0;i<e.length;i++){const o=e[i];o&&(s(`const _hoisted_${i+1} = `),Qe(o,t),n())}t.pure=!1}function Ma(e,t){const s=e.length>3||!1;t.push("["),s&&t.indent(),di(e,t,s),s&&t.deindent(),t.push("]")}function di(e,t,s=!1,n=!0){const{push:i,newline:o}=t;for(let r=0;r<e.length;r++){const a=e[r];te(a)?i(a,-3):W(a)?Ma(a,t):Qe(a,t),r<e.length-1&&(s?(n&&i(","),o()):n&&i(", "))}}function Qe(e,t){if(te(e)){t.push(e,-3);return}if(Xe(e)){t.push(t.helper(e));return}switch(e.type){case 1:case 9:case 11:Qe(e.codegenNode,t);break;case 2:og(e,t);break;case 4:Md(e,t);break;case 5:rg(e,t);break;case 12:Qe(e.codegenNode,t);break;case 8:Od(e,t);break;case 3:lg(e,t);break;case 13:cg(e,t);break;case 14:dg(e,t);break;case 15:fg(e,t);break;case 17:pg(e,t);break;case 18:hg(e,t);break;case 19:mg(e,t);break;case 20:vg(e,t);break;case 21:di(e.body,t,!0,!1);break}}function og(e,t){t.push(JSON.stringify(e.content),-3,e)}function Md(e,t){const{content:s,isStatic:n}=e;t.push(n?JSON.stringify(s):s,-3,e)}function rg(e,t){const{push:s,helper:n,pure:i}=t;i&&s(jo),s(`${n($o)}(`),Qe(e.content,t),s(")")}function Od(e,t){for(let s=0;s<e.children.length;s++){const n=e.children[s];te(n)?t.push(n,-3):Qe(n,t)}}function ag(e,t){const{push:s}=t;if(e.type===8)s("["),Od(e,t),s("]");else if(e.isStatic){const n=xa(e.content)?e.content:JSON.stringify(e.content);s(n,-2,e)}else s(`[${e.content}]`,-3,e)}function lg(e,t){const{push:s,helper:n,pure:i}=t;i&&s(jo),s(`${n(ci)}(${JSON.stringify(e.content)})`,-3,e)}function cg(e,t){const{push:s,helper:n,pure:i}=t,{tag:o,props:r,children:a,patchFlag:l,dynamicProps:u,directives:c,isBlock:d,disableTracking:f,isComponent:p}=e;let y;l&&(y=String(l)),c&&s(n(ya)+"("),d&&s(`(${n(Bs)}(${f?"true":""}), `),i&&s(jo);const g=d?vn(t.inSSR,p):mn(t.inSSR,p);s(n(g)+"(",-2,e),di(ug([o,r,a,y,u]),t),s(")"),d&&s(")"),c&&(s(", "),Qe(c,t),s(")"))}function ug(e){let t=e.length;for(;t--&&e[t]==null;);return e.slice(0,t+1).map(s=>s||"null")}function dg(e,t){const{push:s,helper:n,pure:i}=t,o=te(e.callee)?e.callee:n(e.callee);i&&s(jo),s(o+"(",-2,e),di(e.arguments,t),s(")")}function fg(e,t){const{push:s,indent:n,deindent:i,newline:o}=t,{properties:r}=e;if(!r.length){s("{}",-2,e);return}const a=r.length>1||!1;s(a?"{":"{ "),a&&n();for(let l=0;l<r.length;l++){const{key:u,value:c}=r[l];ag(u,t),s(": "),Qe(c,t),l<r.length-1&&(s(","),o())}a&&i(),s(a?"}":" }")}function pg(e,t){Ma(e.elements,t)}function hg(e,t){const{push:s,indent:n,deindent:i}=t,{params:o,returns:r,body:a,newline:l,isSlot:u}=e;u&&s(`_${pn[Ta]}(`),s("(",-2,e),W(o)?di(o,t):o&&Qe(o,t),s(") => "),(l||a)&&(s("{"),n()),r?(l&&s("return "),W(r)?Ma(r,t):Qe(r,t)):a&&Qe(a,t),(l||a)&&(i(),s("}")),u&&(e.isNonScopedSlot&&s(", undefined, true"),s(")"))}function mg(e,t){const{test:s,consequent:n,alternate:i,newline:o}=e,{push:r,indent:a,deindent:l,newline:u}=t;if(s.type===4){const d=!xa(s.content);d&&r("("),Md(s,t),d&&r(")")}else r("("),Qe(s,t),r(")");o&&a(),t.indentLevel++,o||r(" "),r("? "),Qe(n,t),t.indentLevel--,o&&u(),o||r(" "),r(": ");const c=i.type===19;c||t.indentLevel++,Qe(i,t),c||t.indentLevel--,o&&l(!0)}function vg(e,t){const{push:s,helper:n,indent:i,deindent:o,newline:r}=t,{needPauseTracking:a,needArraySpread:l}=e;l&&s("[...("),s(`_cache[${e.index}] || (`),a&&(i(),s(`${n(ao)}(-1`),e.inVOnce&&s(", true"),s("),"),r(),s("(")),s(`_cache[${e.index}] = `),Qe(e.value,t),a&&(s(`).cacheIndex = ${e.index},`),r(),s(`${n(ao)}(1),`),r(),s(`_cache[${e.index}]`),o()),s(")"),l&&s(")]")}new RegExp("\\b"+"arguments,await,break,case,catch,class,const,continue,debugger,default,delete,do,else,export,extends,finally,for,function,if,import,let,new,return,super,switch,throw,try,var,void,while,with,yield".split(",").join("\\b|\\b")+"\\b");const gg=Id(/^(?:if|else|else-if)$/,(e,t,s)=>bg(e,t,s,(n,i,o)=>{const r=s.parent.children;let a=r.indexOf(n),l=0;for(;a-->=0;){const u=r[a];u&&u.type===9&&(l+=u.branches.length)}return()=>{if(o)n.codegenNode=Ol(i,l,s);else{const u=yg(n.codegenNode);u.alternate=Ol(i,l+n.branches.length-1,s)}}}));function bg(e,t,s,n){if(t.name!=="else"&&(!t.exp||!t.exp.content.trim())){const i=t.exp?t.exp.loc:e.loc;s.onError(Te(28,t.loc)),t.exp=ie("true",!1,i)}if(t.name==="if"){const i=Ml(e,t),o={type:9,loc:Uv(e.loc),branches:[i]};if(s.replaceNode(o),n)return n(o,i,!0)}else{const i=s.parent.children;let o=i.indexOf(e);for(;o-->=-1;){const r=i[o];if(r&&Pa(r)){s.removeNode(r);continue}if(r&&r.type===9){(t.name==="else-if"||t.name==="else")&&r.branches[r.branches.length-1].condition===void 0&&s.onError(Te(30,e.loc)),s.removeNode();const a=Ml(e,t);r.branches.push(a);const l=n&&n(r,a,!1);Ho(a,s),l&&l(),s.currentNode=null}else s.onError(Te(30,e.loc));break}}}function Ml(e,t){const s=e.tagType===3;return{type:10,loc:e.loc,condition:t.name==="else"?void 0:t.exp,children:s&&!wt(e,"for")?e.children:[e],userKey:zo(e,"key"),isTemplateIf:s}}function Ol(e,t,s){return e.condition?Pr(e.condition,Rl(e,t,s),Fe(s.helper(ci),['""',"true"])):Rl(e,t,s)}function Rl(e,t,s){const{helper:n}=s,i=Le("key",ie(`${t}`,!1,Ct,2)),{children:o}=e,r=o[0];if(o.length!==1||r.type!==1)if(o.length===1&&r.type===11){const l=r.codegenNode;return fo(l,i,s),l}else return Zn(s,n(Jn),Nt([i]),o,64,void 0,void 0,!0,!1,!1,e.loc);else{const l=r.codegenNode,u=Lv(l);return u.type===13&&ka(u,s),fo(u,i,s),l}}function yg(e){for(;;)if(e.type===19)if(e.alternate.type===19)e=e.alternate;else return e;else e.type===20&&(e=e.value)}const _g=Id("for",(e,t,s)=>{const{helper:n,removeHelper:i}=s;return Sg(e,t,s,o=>{const r=Fe(n(_a),[o.source]),a=co(e),l=wt(e,"memo"),u=zo(e,"key",!1,!0);u&&u.type;let c=u&&(u.type===6?u.value?ie(u.value.content,!0):void 0:u.exp);const d=c?Le("key",c):null,f=o.source.type===4&&o.source.constType>0,p=f?64:u?128:256;return o.codegenNode=Zn(s,n(Jn),void 0,r,p,void 0,void 0,!0,!f,!1,e.loc),()=>{var y;let g;const{children:k}=o,I=k.length!==1||k[0].type!==1,_=uo(e)?e:a&&e.children.length===1&&uo(e.children[0])?e.children[0]:null;if(_)g=_.codegenNode,a&&d&&fo(g,d,s);else if(I)g=Zn(s,n(Jn),d?Nt([d]):void 0,e.children,64,void 0,void 0,!0,void 0,!1);else{g=k[0].codegenNode,a&&d&&fo(g,d,s);const v=!f||g.isBlockRequired===!0;g.isBlock!==v&&(g.isBlock?(i(Bs),i(vn(s.inSSR,g.isComponent))):i(mn(s.inSSR,g.isComponent))),g.isBlock=v,g.isBlock?(n(Bs),n(vn(s.inSSR,g.isComponent))):(n(mn(s.inSSR,g.isComponent)),g.needsPatch&&(g.patchFlag=((y=g.patchFlag)!=null?y:0)|512))}if(l){const v=hn(Rr(o.parseResult,[ie("_cached")]));v.body=Cv([Ft(["const _memo = (",l.exp,")"]),Ft(["if (_cached && _cached.el",...c?[" && _cached.key === (",c,")"]:[],` && ${s.helperString(md)}(_cached, _memo)) return _cached`]),Ft(["const _item = ",g]),ie("_item.memo = _memo"),ie("return _item")]),r.arguments.push(v,ie("_cache"),ie(String(s.cached.length))),s.cached.push(null)}else r.arguments.push(hn(Rr(o.parseResult),g,!0))}})});function Sg(e,t,s,n){if(!t.exp){s.onError(Te(31,t.loc));return}const i=t.forParseResult;if(!i){s.onError(Te(32,t.loc));return}Rd(i);const{addIdentifiers:o,removeIdentifiers:r,scopes:a}=s,{source:l,value:u,key:c,index:d}=i,f={type:11,loc:t.loc,source:l,valueAlias:u,keyAlias:c,objectIndexAlias:d,parseResult:i,children:co(e)?e.children:[e]};s.replaceNode(f),a.vFor++;const p=n&&n(f);return()=>{a.vFor--,p&&p()}}function Rd(e,t){e.finalized||(e.finalized=!0)}function Rr({value:e,key:t,index:s},n=[]){return Cg([e,t,s,...n])}function Cg(e){let t=e.length;for(;t--&&!e[t];);return e.slice(0,t+1).map((s,n)=>s||ie("_".repeat(n+1),!1))}const Ll=ie("undefined",!1),Eg=(e,t)=>{if(e.type===1&&(e.tagType===1||e.tagType===3)){const s=wt(e,"slot");if(s)return s.exp,t.scopes.vSlot++,()=>{t.scopes.vSlot--}}},Tg=(e,t,s,n)=>hn(e,s,!1,!0,s.length?s[0].loc:n);function Ag(e,t,s=Tg){t.helper(Ta);const{children:n,loc:i}=e,o=[],r=[];let a=t.scopes.vSlot>0||t.scopes.vFor>0;const l=wt(e,"slot",!0);if(l){const{arg:k,exp:I}=l;k&&!st(k)&&(a=!0),o.push(Le(k||ie("default",!0),s(I,void 0,n,i)))}let u=!1,c=!1;const d=[],f=new Set;let p=0;for(let k=0;k<n.length;k++){const I=n[k];let _;if(!co(I)||!(_=wt(I,"slot",!0))){I.type!==3&&d.push(I);continue}if(l){t.onError(Te(37,_.loc));break}u=!0;const{children:v,loc:S}=I,{arg:m=ie("default",!0),exp:E,loc:w}=_;let C;st(m)?C=m?m.content:"default":a=!0;const T=wt(I,"for"),A=s(E,T,v,S);let L,x;if(L=wt(I,"if"))a=!0,r.push(Pr(L.exp,Ii(m,A,p++),Ll));else if(x=wt(I,/^else(?:-if)?$/,!0)){let M=k,R;for(;M--&&(R=n[M],!!Pa(R)););if(R&&co(R)&&wt(R,/^(?:else-)?if$/)){let K=r[r.length-1];for(;K.alternate.type===19;)K=K.alternate;K.alternate=x.exp?Pr(x.exp,Ii(m,A,p++),Ll):Ii(m,A,p++)}else t.onError(Te(30,x.loc))}else if(T){a=!0;const M=T.forParseResult;M?(Rd(M),r.push(Fe(t.helper(_a),[M.source,hn(Rr(M),Ii(m,A),!0)]))):t.onError(Te(32,T.loc))}else{if(C){if(f.has(C)){t.onError(Te(38,w));continue}f.add(C),C==="default"&&(c=!0)}o.push(Le(m,A))}}if(!l){const k=(I,_)=>{const v=s(I,void 0,_,i);return t.compatConfig&&(v.isNonScopedSlot=!0),Le("default",v)};u?d.length&&!d.every(Ia)&&(c?t.onError(Te(39,d[0].loc)):o.push(k(void 0,d))):o.push(k(void 0,n))}const y=a?2:Fi(e.children)?3:1;let g=Nt(o.concat(Le("_",ie(y+"",!1))),i);return r.length&&(g=Fe(t.helper(hd),[g,Fs(r)])),{slots:g,hasDynamicSlots:a}}function Ii(e,t,s){const n=[Le("name",e),Le("fn",t)];return s!=null&&n.push(Le("key",ie(String(s),!0))),Nt(n)}function Fi(e){for(let t=0;t<e.length;t++){const s=e[t];switch(s.type){case 1:if(s.tagType===2||Fi(s.children))return!0;break;case 9:if(Fi(s.branches))return!0;break;case 10:case 11:if(Fi(s.children))return!0;break}}return!1}const Ld=new WeakMap,kg=(e,t)=>function(){if(e=t.currentNode,!(e.type===1&&(e.tagType===0||e.tagType===1)))return;const{tag:n,props:i}=e,o=e.tagType===1;let r=o?wg(e,t):`"${n}"`;const a=he(r)&&r.callee===va;let l,u,c=0,d,f,p,y=!1,g=!o&&(n==="svg"||n==="foreignObject"||n==="math"),k=a||r===Fn||r===da||g;if(i.length>0){const _=Dd(e,t,void 0,o,a);l=_.props,c=_.patchFlag,f=_.dynamicPropNames,y=_.needsPatch,_.isBlockRequired&&(g=!0);const v=_.directives;p=v&&v.length?Fs(v.map(S=>Ng(S,t))):void 0,_.shouldUseBlock&&(k=!0)}if(e.children.length>0)if(r===oo&&(k=!0,c|=1024),o&&r!==Fn&&r!==oo){const{slots:v,hasDynamicSlots:S}=Ag(e,t);u=v,S&&(c|=1024)}else if(e.children.length===1&&r!==Fn){const v=e.children[0],S=v.type,m=S===5||S===8;m&&bt(v,t)===0&&(c|=1),m||S===2?u=v:u=e.children}else u=e.children;f&&f.length&&(d=Ig(f));const I=e.codegenNode=Zn(t,r,l,u,c===0?void 0:c,d,p,!!k,!1,o,e.loc);y=y&&(c===0||c===32),y&&(I.needsPatch=!0),g&&(I.isBlockRequired=!0)};function wg(e,t,s=!1){let{tag:n}=e;const i=Lr(n),o=zo(e,"is",!1,!0);if(o)if(i||Vs("COMPILER_IS_ON_ELEMENT",t)){let a;if(o.type===6?a=o.value&&ie(o.value.content,!0):(a=o.exp,a||(a=ie("is",!1,o.arg.loc))),a)return Fe(t.helper(va),[a])}else o.type===6&&o.value.content.startsWith("vue:")&&(n=o.value.content.slice(4));const r=gd(n)||t.isBuiltInComponent(n);return r?(s||t.helper(r),r):(t.helper(ma),t.components.add(n),Xn(n,"component"))}function Dd(e,t,s=e.props,n,i,o=!1){const{tag:r,loc:a,children:l}=e;let u=[];const c=[],d=[],f=l.length>0;let p=!1,y=!1,g=0,k=!1,I=!1,_=!1,v=!1,S=!1,m=!1;const E=[],w=x=>{u.length&&(c.push(Nt(Dl(u),a)),u=[]),x&&c.push(x)},C=()=>{t.scopes.vFor>0&&u.push(Le(ie("ref_for",!0),ie("true")))},T=({key:x,value:M})=>{if(st(x)){const R=x.content,K=Hs(R);if(K&&(!n||i)&&R.toLowerCase()!=="onclick"&&R!=="onUpdate:modelValue"&&!is(R)&&(v=!0),K&&is(R)&&(m=!0),R==="ref"&&(k=!0),K&&M.type===14&&(M=M.arguments[0]),M.type===20||(M.type===4||M.type===8)&&bt(M,t)>0)return;R==="class"?I=!0:R==="style"?_=!0:R!=="ref"&&R!=="key"&&!E.includes(R)&&E.push(R),n&&(R==="class"||R==="style")&&!E.includes(R)&&E.push(R)}else S=!0};for(let x=0;x<s.length;x++){const M=s[x];if(M.type===6){const{loc:R,name:K,nameLoc:z,value:G}=M;let Z=!0;if(K==="ref"&&(k=!0,C()),K==="is"&&(Lr(r)||G&&G.content.startsWith("vue:")||Vs("COMPILER_IS_ON_ELEMENT",t)))continue;u.push(Le(ie(K,!0,z),ie(G?G.content:"",Z,G?G.loc:R)))}else{const{name:R,arg:K,exp:z,loc:G,modifiers:Z}=M,ue=R==="bind",oe=R==="on";if(R==="slot"){n||t.onError(Te(40,G));continue}if(R==="once"||R==="memo"||R==="is"||ue&&rn(K,"is")&&(Lr(r)||Vs("COMPILER_IS_ON_ELEMENT",t))||oe&&o)continue;if(ue&&rn(K,"key")&&(p=!0),oe&&f&&K&&st(K)&&ye(K.content)==="vue:beforeUpdate"&&(p=!0,y=!0),ue&&rn(K,"ref")&&C(),!K&&(ue||oe)){if(S=!0,z)if(ue){if(w(),Vs("COMPILER_V_BIND_OBJECT_ORDER",t)){c.unshift(z);continue}C(),w(),c.push(z)}else w({type:14,loc:G,callee:t.helper(Ea),arguments:n?[z]:[z,"true"]});else t.onError(Te(ue?34:35,G));continue}ue&&Z.some(ae=>ae.content==="prop")&&(g|=32);const Ce=t.directiveTransforms[R];if(Ce){const{props:ae,needRuntime:Tt}=Ce(M,e,t);!o&&ae.forEach(T),oe&&K&&!st(K)?w(Nt(ae,a)):u.push(...ae),Tt&&(d.push(M),Xe(Tt)&&Ld.set(M,Tt))}else af(R)||(d.push(M),f&&(p=!0,y=!0))}}let A;c.length?(w(),c.length>1?A=Fe(t.helper(ro),c,a):A=c[0]):u.length&&(A=Nt(Dl(u),a)),S?g|=16:(I&&!n&&(g|=2),_&&!n&&(g|=4),E.length&&(g|=8),v&&(g|=32));const L=(g===0||g===32)&&(k||m||d.length>0);if(!p&&L&&(g|=512),!t.inSSR&&A)switch(A.type){case 15:let x=-1,M=-1,R=!1;for(let G=0;G<A.properties.length;G++){const Z=A.properties[G].key;st(Z)?Z.content==="class"?x=G:Z.content==="style"&&(M=G):Z.isHandlerKey||(R=!0)}const K=A.properties[x],z=A.properties[M];R?A=Fe(t.helper(Yn),[A]):(K&&!st(K.value)&&(K.value=Fe(t.helper(Sa),[K.value])),z&&(_||z.value.type===4&&z.value.content.trim()[0]==="["||z.value.type===17)&&(z.value=Fe(t.helper(Ca),[z.value])));break;case 14:break;default:A=Fe(t.helper(Yn),[Fe(t.helper(ui),[A])]);break}return{props:A,directives:d,patchFlag:g,dynamicPropNames:E,shouldUseBlock:p,needsPatch:L,isBlockRequired:y}}function Dl(e){const t=new Map,s=[];for(let n=0;n<e.length;n++){const i=e[n];if(i.key.type===8||!i.key.isStatic){s.push(i);continue}const o=i.key.content,r=t.get(o);r?(o==="style"||o==="class"||Hs(o))&&xg(r,i):(t.set(o,i),s.push(i))}return s}function xg(e,t){e.value.type===17?e.value.elements.push(t.value):e.value=Fs([e.value,t.value],e.loc)}function Ng(e,t){const s=[],n=Ld.get(e);n?s.push(t.helperString(n)):(t.helper(ga),t.directives.add(e.name),s.push(Xn(e.name,"directive")));const{loc:i}=e;if(e.exp&&s.push(e.exp),e.arg&&(e.exp||s.push("void 0"),s.push(e.arg)),Object.keys(e.modifiers).length){e.arg||(e.exp||s.push("void 0"),s.push("void 0"));const o=ie("true",!1,i);s.push(Nt(e.modifiers.map(r=>Le(r,o)),i))}return Fs(s,e.loc)}function Ig(e){let t="[";for(let s=0,n=e.length;s<n;s++)t+=JSON.stringify(e[s]),s<n-1&&(t+=", ");return t+"]"}function Lr(e){return e==="component"||e==="Component"}const Pg=(e,t)=>{if(uo(e)){const{children:s,loc:n}=e,{slotName:i,slotProps:o}=Mg(e,t),r=[t.prefixIdentifiers?"_ctx.$slots":"$slots",i,"{}","undefined","true"];let a=2;o&&(r[2]=o,a=3),s.length&&(r[3]=hn([],s,!1,!1,n),a=4),t.scopeId&&!t.slotted&&(a=5),r.splice(a),e.codegenNode=Fe(t.helper(pd),r,n)}};function Mg(e,t){let s='"default"',n;const i=[];for(let o=0;o<e.props.length;o++){const r=e.props[o];if(r.type===6)r.value&&(r.name==="name"?s=JSON.stringify(r.value.content):(r.name=ye(r.name),i.push(r)));else if(r.name==="bind"&&rn(r.arg,"name")){if(r.exp)s=r.exp;else if(r.arg&&r.arg.type===4){const a=ye(r.arg.content);s=r.exp=ie(a,!1,r.arg.loc)}}else r.name==="bind"&&r.arg&&st(r.arg)&&(r.arg.content=ye(r.arg.content)),i.push(r)}if(i.length>0){const{props:o,directives:r}=Dd(e,t,i,!1,!1);n=o,r.length&&t.onError(Te(36,r[0].loc))}return{slotName:s,slotProps:n}}const Fd=(e,t,s,n)=>{const{loc:i,modifiers:o,arg:r}=e;!e.exp&&!o.length&&s.onError(Te(35,i));let a;if(r.type===4)if(r.isStatic){let d=r.content;d.startsWith("vue:")&&(d=`vnode-${d.slice(4)}`);const f=t.tagType!==0||d.startsWith("vnode")||!/[A-Z]/.test(d)?en(ye(d)):`on:${d}`;a=ie(f,!0,r.loc)}else a=Ft([`${s.helperString(Ir)}(`,r,")"]);else a=r,a.children.unshift(`${s.helperString(Ir)}(`),a.children.push(")");let l=e.exp;l&&!l.content.trim()&&(l=void 0);let u=s.cacheHandlers&&!l&&!s.inVOnce;if(l){const d=_d(l),f=!(d||Iv(l)),p=l.content.includes(";");(f||u&&d)&&(l=Ft([`${f?"$event":"(...args)"} => ${p?"{":"("}`,l,p?"}":")"]))}let c={props:[Le(a,l||ie("() => {}",!1,i))]};return n&&(c=n(c)),u&&(c.props[0].value=s.cache(c.props[0].value)),c.props.forEach(d=>d.key.isHandlerKey=!0),c},Og=(e,t,s)=>{const{modifiers:n,loc:i}=e,o=e.arg;let{exp:r}=e;return r&&r.type===4&&!r.content.trim()&&(r=void 0),o.type!==4?(o.children.unshift("("),o.children.push(') || ""')):o.isStatic||(o.content=o.content?`${o.content} || ""`:'""'),n.some(a=>a.content==="camel")&&(o.type===4?o.isStatic?o.content=ye(o.content):o.content=`${s.helperString(Nr)}(${o.content})`:(o.children.unshift(`${s.helperString(Nr)}(`),o.children.push(")"))),s.inSSR||(n.some(a=>a.content==="prop")&&Fl(o,"."),n.some(a=>a.content==="attr")&&Fl(o,"^")),{props:[Le(o,r)]}},Fl=(e,t)=>{e.type===4?e.isStatic?e.content=t+e.content:e.content=`\`${t}\${${e.content}}\``:(e.children.unshift(`'${t}' + (`),e.children.push(")"))},Rg=(e,t)=>{if(e.type===0||e.type===1||e.type===11||e.type===10)return()=>{const s=e.children;let n,i=!1;for(let o=0;o<s.length;o++){const r=s[o];if(nr(r)){i=!0;for(let a=o+1;a<s.length;a++){const l=s[a];if(nr(l))n||(n=s[o]=Ft([r],r.loc)),n.children.push(" + ",l),s.splice(a,1),a--;else{n=void 0;break}}}}if(!(!i||s.length===1&&(e.type===0||e.type===1&&e.tagType===0&&!e.props.find(o=>o.type===7&&!t.directiveTransforms[o.name])&&e.tag!=="template")))for(let o=0;o<s.length;o++){const r=s[o];if(nr(r)||r.type===8){const a=[];(r.type!==2||r.content!==" ")&&a.push(r),!t.ssr&&bt(r,t)===0&&a.push("1"),s[o]={type:12,content:r,loc:r.loc,codegenNode:Fe(t.helper(ha),a)}}}}},Vl=new WeakSet,Lg=(e,t)=>{if(e.type===1&&wt(e,"once",!0))return Vl.has(e)||t.inVOnce||t.inSSR?void 0:(Vl.add(e),t.inVOnce=!0,t.helper(ao),()=>{t.inVOnce=!1;const s=t.currentNode;s.codegenNode&&(s.codegenNode=t.cache(s.codegenNode,!0,!0))})},Vd=(e,t,s)=>{const{exp:n,arg:i}=e;if(!n)return s.onError(Te(41,e.loc)),kn();const o=n.loc.source.trim(),r=n.type===4?n.content:o,a=s.bindingMetadata[o];if(a==="props"||a==="props-aliased")return s.onError(Te(44,n.loc)),kn();if(a==="literal-const"||a==="setup-const")return s.onError(Te(45,n.loc)),kn();if(!r.trim()||!_d(n))return s.onError(Te(42,n.loc)),kn();const l=i||ie("modelValue",!0),u=i?st(i)?`onUpdate:${ye(i.content)}`:Ft(['"onUpdate:" + ',i]):"onUpdate:modelValue";let c;const d=s.isTS?"($event: any)":"$event";c=Ft([`${d} => ((`,n,") = $event)"]);const f=[Le(l,e.exp),Le(u,c)];if(e.modifiers.length&&t.tagType===1){const p=e.modifiers.map(g=>g.content).map(g=>(xa(g)?g:JSON.stringify(g))+": true").join(", "),y=i?st(i)?`${i.content}Modifiers`:Ft([i,' + "Modifiers"']):"modelModifiers";f.push(Le(y,ie(`{ ${p} }`,!1,e.loc,2)))}return kn(f)};function kn(e=[]){return{props:e}}const Dg=/[\w).+\-_$\]]/,Fg=(e,t)=>{Vs("COMPILER_FILTERS",t)&&(e.type===5?ho(e.content,t):e.type===1&&e.props.forEach(s=>{s.type===7&&s.name!=="for"&&s.exp&&ho(s.exp,t)}))};function ho(e,t){if(e.type===4)$l(e,t);else for(let s=0;s<e.children.length;s++){const n=e.children[s];typeof n=="object"&&(n.type===4?$l(n,t):n.type===8?ho(n,t):n.type===5&&ho(n.content,t))}}function $l(e,t){const s=e.content;let n=!1,i=!1,o=!1,r=!1,a=0,l=0,u=0,c=0,d,f,p,y,g=[];for(p=0;p<s.length;p++)if(f=d,d=s.charCodeAt(p),n)d===39&&f!==92&&(n=!1);else if(i)d===34&&f!==92&&(i=!1);else if(o)d===96&&f!==92&&(o=!1);else if(r)d===47&&f!==92&&(r=!1);else if(d===124&&s.charCodeAt(p+1)!==124&&s.charCodeAt(p-1)!==124&&!a&&!l&&!u)y===void 0?(c=p+1,y=s.slice(0,p).trim()):k();else{switch(d){case 34:i=!0;break;case 39:n=!0;break;case 96:o=!0;break;case 40:u++;break;case 41:u--;break;case 91:l++;break;case 93:l--;break;case 123:a++;break;case 125:a--;break}if(d===47){let I=p-1,_;for(;I>=0&&(_=s.charAt(I),_===" ");I--);(!_||!Dg.test(_))&&(r=!0)}}y===void 0?y=s.slice(0,p).trim():c!==0&&k();function k(){g.push(s.slice(c,p).trim()),c=p+1}if(g.length){for(p=0;p<g.length;p++)y=Vg(y,g[p],t);e.content=y,e.ast=void 0}}function Vg(e,t,s){s.helper(ba);const n=t.indexOf("(");if(n<0)return s.filters.add(t),`${Xn(t,"filter")}(${e})`;{const i=t.slice(0,n),o=t.slice(n+1);return s.filters.add(i),`${Xn(i,"filter")}(${e}${o!==")"?","+o:o}`}}const zl=new WeakSet,$g=(e,t)=>{if(e.type===1){const s=wt(e,"memo");return!s||zl.has(e)||t.inSSR?void 0:(zl.add(e),()=>{const n=e.codegenNode||t.currentNode.codegenNode;n&&n.type===13&&(e.tagType!==1&&ka(n,t),e.codegenNode=Fe(t.helper(Aa),[s.exp,hn(void 0,n),"_cache",String(t.cached.length)]),t.cached.push(null))})}},zg=(e,t)=>{if(e.type===1){for(const s of e.props)if(s.type===7&&s.name==="bind"&&(!s.exp||s.exp.type===4&&!s.exp.content.trim())&&s.arg){const n=s.arg;if(n.type!==4||!n.isStatic)t.onError(Te(53,n.loc)),s.exp=ie("",!0,n.loc);else{const i=ye(n.content);(bd.test(i[0])||i[0]==="-")&&(s.exp=ie(i,!1,n.loc))}}}};function Bg(e){return[[zg,Lg,gg,$g,_g,Fg,Pg,kg,Eg,Rg],{on:Fd,bind:Og,model:Vd}]}function Hg(e,t={}){const s=t.onError||wa,n=t.mode==="module";t.prefixIdentifiers===!0?s(Te(48)):n&&s(Te(49));const i=!1;t.cacheHandlers&&s(Te(50)),t.scopeId&&!n&&s(Te(51));const o=ne({},t,{prefixIdentifiers:i}),r=te(e)?Gv(e,o):e,[a,l]=Bg();return Qv(r,ne({},o,{nodeTransforms:[...a,...t.nodeTransforms||[]],directiveTransforms:ne({},l,t.directiveTransforms||{})})),sg(r,o)}const jg=()=>({props:[]});const $d=Symbol(""),zd=Symbol(""),Bd=Symbol(""),Hd=Symbol(""),Dr=Symbol(""),jd=Symbol(""),qd=Symbol(""),Ud=Symbol(""),Oa=Symbol(""),Kd=Symbol("");yv({[$d]:"vModelRadio",[zd]:"vModelCheckbox",[Bd]:"vModelText",[Hd]:"vModelSelect",[Dr]:"vModelDynamic",[jd]:"withModifiers",[qd]:"withKeys",[Ud]:"vShow",[Oa]:"Transition",[Kd]:"TransitionGroup"});let Ys;function qg(e,t=!1){return Ys||(Ys=document.createElement("div")),t?(Ys.innerHTML=`<div foo="${e.replace(/"/g,"&quot;")}">`,Ys.children[0].getAttribute("foo")):(Ys.innerHTML=e,Ys.textContent)}const Ug={parseMode:"html",isVoidTag:Af,isNativeTag:e=>Cf(e)||Ef(e)||Tf(e),isPreTag:e=>e==="pre",isIgnoreNewlineTag:e=>e==="pre"||e==="textarea",decodeEntities:qg,isBuiltInComponent:e=>{if(e==="Transition"||e==="transition")return Oa;if(e==="TransitionGroup"||e==="transition-group")return Kd},getNamespace(e,t,s){let n=t?t.ns:s;if(t&&n===2)if(t.tag==="annotation-xml"){if(e==="svg")return 1;t.props.some(i=>i.type===6&&i.name==="encoding"&&i.value!=null&&(i.value.content==="text/html"||i.value.content==="application/xhtml+xml"))&&(n=0)}else/^m(?:[ions]|text)$/.test(t.tag)&&e!=="mglyph"&&e!=="malignmark"&&(n=0);else t&&n===1&&(t.tag==="foreignObject"||t.tag==="desc"||t.tag==="title")&&(n=0);if(n===0){if(e==="svg")return 1;if(e==="math")return 2}return n}},Kg=e=>{e.type===1&&e.props.forEach((t,s)=>{t.type===6&&t.name==="style"&&t.value&&(e.props[s]={type:7,name:"bind",arg:ie("style",!0,t.loc),exp:Wg(t.value.content,t.loc),modifiers:[],loc:t.loc})})},Wg=(e,t)=>{const s=Xl(e);return ie(JSON.stringify(s),!1,t,3)};function Cs(e,t){return Te(e,t)}const Gg=(e,t,s)=>{const{exp:n,loc:i}=e;return n||s.onError(Cs(54,i)),t.children.length&&(s.onError(Cs(55,i)),t.children.length=0),{props:[Le(ie("innerHTML",!0,i),n||ie("",!0))]}},Jg=(e,t,s)=>{const{exp:n,loc:i}=e;return n||s.onError(Cs(56,i)),t.children.length&&(s.onError(Cs(57,i)),t.children.length=0),{props:[Le(ie("textContent",!0),n?bt(n,s)>0?n:Fe(s.helperString($o),[n],i):ie("",!0))]}},Yg=(e,t,s)=>{const n=Vd(e,t,s);if(!n.props.length||t.tagType===1)return n;e.arg&&s.onError(Cs(59,e.arg.loc));const{tag:i}=t,o=s.isCustomElement(i);if(i==="input"||i==="textarea"||i==="select"||o){let r=Bd,a=!1;if(i==="input"||o){const l=zo(t,"type");if(l){if(l.type===7)r=Dr;else if(l.value)switch(l.value.content){case"radio":r=$d;break;case"checkbox":r=zd;break;case"file":a=!0,s.onError(Cs(60,e.loc));break}}else Pv(t)&&(r=Dr)}else i==="select"&&(r=Hd);a||(n.needRuntime=s.helper(r))}else s.onError(Cs(58,e.loc));return n.props=n.props.filter(r=>!(r.key.type===4&&r.key.content==="modelValue")),n},Zg=St("passive,once,capture"),Qg=St("stop,prevent,self,ctrl,shift,alt,meta,exact,middle"),Xg=St("left,right"),Wd=St("onkeyup,onkeydown,onkeypress"),eb=(e,t,s,n)=>{const i=[],o=[],r=[];for(let a=0;a<t.length;a++){const l=t[a].content;l==="native"&&Qn("COMPILER_V_ON_NATIVE",s)||Zg(l)?r.push(l):Xg(l)?st(e)?Wd(e.content.toLowerCase())?i.push(l):o.push(l):(i.push(l),o.push(l)):Qg(l)?o.push(l):i.push(l)}return{keyModifiers:i,nonKeyModifiers:o,eventOptionModifiers:r}},Bl=(e,t)=>st(e)&&e.content.toLowerCase()==="onclick"?ie(t,!0):e.type!==4?Ft(["(",e,`) === "onClick" ? "${t}" : (`,e,")"]):e,tb=(e,t,s)=>Fd(e,t,s,n=>{const{modifiers:i}=e;if(!i.length)return n;let{key:o,value:r}=n.props[0];const{keyModifiers:a,nonKeyModifiers:l,eventOptionModifiers:u}=eb(o,i,s,e.loc);if(l.includes("right")&&(o=Bl(o,"onContextmenu")),l.includes("middle")&&(o=Bl(o,"onMouseup")),l.length&&(r=Fe(s.helper(jd),[r,JSON.stringify(l)])),a.length&&(!st(o)||Wd(o.content.toLowerCase()))&&(r=Fe(s.helper(qd),[r,JSON.stringify(a)])),u.length){const c=u.map(qs).join("");o=st(o)?ie(`${o.content}${c}`,!0):Ft(["(",o,`) + "${c}"`])}return{props:[Le(o,r)]}}),sb=(e,t,s)=>{const{exp:n,loc:i}=e;return n||s.onError(Cs(62,i)),{props:[],needRuntime:s.helper(Ud)}},nb=(e,t)=>{if(e.type===1&&e.tagType===1&&t.isBuiltInComponent(e.tag)===Oa)return()=>{if(!e.children.length)return;Gd(e);const n=e.children[0];if(n.type===1)for(const i of n.props)i.type===7&&i.name==="show"&&e.props.push({type:6,name:"persisted",nameLoc:e.loc,value:void 0,loc:e.loc})}};function Gd(e){const t=e.children=e.children.filter(n=>!Pa(n)),s=t[0];return t.length!==1||s.type===11||s.type===9&&s.branches.some(Gd)}const ib=(e,t)=>{e.type===1&&e.tagType===0&&(e.tag==="script"||e.tag==="style")&&t.removeNode()},ob=[Kg,nb],rb={cloak:jg,html:Gg,text:Jg,model:Yg,on:tb,show:sb};function ab(e,t={}){return Hg(e,ne({},Ug,t,{nodeTransforms:[ib,...ob,...t.nodeTransforms||[]],directiveTransforms:ne({},rb,t.directiveTransforms||{}),transformHoist:null}))}const Hl=Object.create(null);function lb(e,t){if(!te(e))if(e.nodeType)e=e.innerHTML;else return We;const s=df(e,t),n=Hl[s];if(n)return n;if(e[0]==="#"){const a=document.querySelector(e);e=a?a.innerHTML:""}const i=ne({hoistStatic:!0,onError:void 0,onWarn:We},t);!i.isCustomElement&&typeof customElements<"u"&&(i.isCustomElement=a=>!!customElements.get(a));const{code:o}=ab(e,i),r=new Function("Vue",o)(pv);return r._rc=!0,Hl[s]=r}Iu(lb);async function me(e,{method:t="GET",body:s}={}){const n={};s!==void 0&&(n["Content-Type"]="application/json"),Y.token&&(n.Authorization="Bearer "+Y.token);let i;try{i=await fetch("/api"+e,{method:t,headers:n,body:s!==void 0?JSON.stringify(s):void 0})}catch{throw new Error("No se pudo conectar con el servidor. Verifique su conexión.")}let o=null;try{o=await i.json()}catch{}if(i.status===401&&Y.token)throw Y.cerrarSesion(),new Error(o?.error||"La sesión expiró, vuelva a iniciar sesión");if(!i.ok)throw new Error(o?.error||`Error del servidor (${i.status})`);return o}function Jd(){return(location.hash||"").replace(/^#/,"")||"/inicio"}const jl=localStorage.getItem("falco_token");let mo=null;try{mo=JSON.parse(localStorage.getItem("falco_usuario")||"null")}catch{mo=null}const Y=it({token:jl||null,usuario:jl&&mo?mo:null,ruta:Jd(),sucursales:[],familias:[],toasts:[],sidebarAbierto:!1,setSesion(e,t){this.token=e,this.usuario=t,localStorage.setItem("falco_token",e),localStorage.setItem("falco_usuario",JSON.stringify(t))},cerrarSesion(){this.token=null,this.usuario=null,this.sucursales=[],this.familias=[],this.ruta="/inicio",localStorage.removeItem("falco_token"),localStorage.removeItem("falco_usuario"),location.hash&&location.hash!=="#/inicio"&&(location.hash="#/inicio")},async cargarCatalogos(){const[e,t]=await Promise.all([me("/sucursales"),me("/familias")]);this.sucursales=e,this.familias=t},toast(e,t="ok"){const s=Date.now()+Math.random();this.toasts.push({id:s,mensaje:e,tipo:t}),setTimeout(()=>{const n=this.toasts.findIndex(i=>i.id===s);n>=0&&this.toasts.splice(n,1)},3800)}});function As(e){Y.sidebarAbierto=!1,Y.ruta=e,location.hash!=="#"+e&&(location.hash="#"+e)}const ql={home:'<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M9 21v-7h6v7"/>',users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',truck:'<rect x="1" y="4" width="14" height="12" rx="1"/><path d="M15 8h4l3 3v5h-7"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/>',building:'<rect x="4" y="3" width="16" height="18" rx="1.5"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2"/><path d="M10 21v-3h4v3"/>',box:'<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5"/><path d="M12 13v8"/>',swap:'<path d="M8 3 4 7l4 4"/><path d="M4 7h16"/><path d="m16 21 4-4-4-4"/><path d="M20 17H4"/>',cart:'<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.6 12.4a1.5 1.5 0 0 0 1.5 1.2h8.8a1.5 1.5 0 0 0 1.5-1.2L21 7H6"/>',file:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h8"/>',receipt:'<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1z"/><path d="M8 7h8M8 11h8M8 15h5"/>',plus:'<path d="M12 5v14M5 12h14"/>',search:'<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',trash:'<path d="M3 6h18"/><path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/>',x:'<path d="M18 6 6 18M6 6l12 12"/>',check:'<path d="M20 6 9 17l-5-5"/>',printer:'<path d="M6 9V3h12v6"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',send:'<path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>',bot:'<rect x="4" y="8" width="16" height="12" rx="3"/><path d="M12 8V4M9 4h6"/><path d="M9 14h.01M15 14h.01"/><path d="M9 17.5h6"/>',logout:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/>',"chevron-down":'<path d="m6 9 6 6 6-6"/>',"chevron-right":'<path d="m9 6 6 6-6 6"/>',alert:'<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',pin:'<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',filter:'<path d="M22 3H2l8 9.5V19l4 2v-8.5z"/>',refresh:'<path d="M21 12a9 9 0 1 1-2.6-6.4L21 8"/><path d="M21 3v5h-5"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',"user-plus":'<path d="M15 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><path d="M19 8v6M22 11h-6"/>',menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',chart:'<path d="M3 3v18h18"/><path d="m7 15 4-5 3 3 5-7"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',history:'<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l3 2"/>',sparkles:'<path d="m12 3 1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/><path d="m19 15 .9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9z"/>',wallet:'<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 12h.01M18 12h.01"/>',"arrow-right":'<path d="M5 12h14M13 6l6 6-6 6"/>',minimize:'<path d="M5 12h14"/>',eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>',layers:'<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 12 10 5 10-5"/><path d="m2 17 10 5 10-5"/>'},Et={name:"Icon",props:{name:{type:String,required:!0},size:{type:[Number,String],default:18}},computed:{inner(){return ql[this.name]||ql.info}},template:'<svg class="icon" :width="size" :height="size" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" v-html="inner"></svg>'},cb={name:"Login",components:{Icon:Et},setup(){const e=F(""),t=F(""),s=F(""),n=F(!1);async function i(){if(s.value="",!e.value.trim()||!t.value){s.value="Ingrese su usuario y contraseña.";return}n.value=!0;try{const o=await me("/auth/login",{method:"POST",body:{usuario:e.value.trim(),password:t.value}});Y.setSesion(o.token,o.usuario),await Y.cargarCatalogos(),As("/inicio")}catch(o){s.value=o.message}finally{n.value=!1}}return{usuario:e,password:t,error:s,cargando:n,entrar:i}},template:`
  <div class="login-page">
    <section class="login-brand">
      <div class="login-brand-top">
        <div class="brand-mark brand-mark-lg">RF</div>
        <div>
          <h1>RepuestosFAlco</h1>
          <div class="brand-sub">Inventario y Gestión Comercial</div>
        </div>
      </div>

      <div class="login-hero">
        <div class="eyebrow">Sistema integral de gestión</div>
        <h2>Control total de su inventario en las tres sucursales.</h2>
        <p>Una plataforma diseñada para tiendas, talleres y distribuidores de repuestos: stock en tiempo real, ventas, preventas, cotizaciones y traspasos con impresión térmica de 80&nbsp;mm.</p>
        <ul class="login-features">
          <li class="login-feature">
            <span class="tick"><icon name="building" :size="14" /></span>
            <div>Stock independiente por sucursal<small>La Paz · Santa Cruz · El Alto</small></div>
          </li>
          <li class="login-feature">
            <span class="tick"><icon name="receipt" :size="14" /></span>
            <div>Ventas, preventas y cotizaciones<small>Pagos combinados, descuentos y ticket de 80 mm</small></div>
          </li>
          <li class="login-feature">
            <span class="tick"><icon name="bot" :size="14" /></span>
            <div>Asistente con inteligencia artificial local<small>Privacidad total: los datos no salen de su empresa</small></div>
          </li>
        </ul>
      </div>

      <div class="login-brand-foot">
        <span>© {{ new Date().getFullYear() }} RepuestosFAlco</span>
        <span>La Paz · Santa Cruz · El Alto</span>
      </div>
    </section>

    <section class="login-side">
      <form class="login-card" @submit.prevent="entrar" autocomplete="off">
        <div class="form-badge"><icon name="box" :size="24" /></div>
        <h2>Iniciar sesión</h2>
        <p class="lead">Acceda con las credenciales asignadas a su sucursal para comenzar a operar.</p>

        <div class="alert alert-error form-error" v-if="error" style="margin-bottom: 14px">
          <icon name="alert" :size="16" /><span>{{ error }}</span>
        </div>

        <div class="field">
          <label for="login-usuario">Usuario</label>
          <input id="login-usuario" class="input" v-model="usuario" type="text" placeholder="Ej. vendedor.lp" autocomplete="username" autofocus />
        </div>
        <div class="field">
          <label for="login-password">Contraseña</label>
          <input id="login-password" class="input" v-model="password" type="password" placeholder="Ingrese su contraseña" autocomplete="current-password" />
        </div>

        <button class="btn btn-primary btn-block" type="submit" :disabled="cargando">
          <icon v-if="!cargando" name="logout" :size="17" />
          <icon v-else name="clock" :size="17" />
          {{ cargando ? 'Verificando credenciales…' : 'Ingresar al sistema' }}
        </button>

        <div class="login-demo">
          <b>Acceso de demostración:</b> usuario <code>admin</code> · contraseña <code>falco123</code><br />
          También puede ingresar con <code>vendedor.lp</code>, <code>vendedor.sc</code> o <code>vendedor.ea</code>.
        </div>
        <div class="login-branches">
          <span>LA PAZ</span><span>SANTA CRUZ</span><span>EL ALTO</span>
        </div>
      </form>
    </section>
  </div>
  `},Yd=new Intl.NumberFormat("es-BO",{minimumFractionDigits:2,maximumFractionDigits:2}),Se=e=>Math.round((Number(e)+Number.EPSILON)*100)/100;function ze(e){return"Bs "+Yd.format(Number(e)||0)}function ub(e,t=0){const s=Array.isArray(e)?e:[],n=s.map(c=>Math.max(0,Math.floor(Number(c.cantidad)||0))),i=s.map((c,d)=>Math.round((Number(c.precio_unitario)||0)*100)*n[d]),o=i.reduce((c,d)=>c+d,0);let r=Math.round((Number(t)||0)*100);(!Number.isFinite(r)||r<0)&&(r=0);const a=Math.min(r,o),l=new Array(s.length).fill(0);if(a>0&&o>0){const c=BigInt(o),d=BigInt(a),f=[];let p=0;i.forEach((g,k)=>{const I=BigInt(g)*d,_=Number(I/c);l[k]=_,p+=_,f.push({idx:k,resto:I%c})}),f.sort((g,k)=>g.resto===k.resto?g.idx-k.idx:g.resto>k.resto?-1:1);let y=a-p;for(let g=0;g<f.length&&y>0;g++)l[f[g].idx]+=1,y-=1}const u=s.map((c,d)=>{const f=i[d],p=l[d],y=n[d],g=(f-p)/100;return{descuento:p/100,descuento_pct:f>0?Se(p/f*100):0,precio_final:y>0?Se(g/y):Se(Number(c.precio_unitario)||0),subtotal:g}});return{subtotal:o/100,descuento:a/100,total:(o-a)/100,lineas:u}}function zt(e){return Yd.format(Number(e)||0)}function db(e){if(!e)return"—";const t=new Date(e),s=String(t.getDate()).padStart(2,"0"),n=String(t.getMonth()+1).padStart(2,"0");return`${s}/${n}/${t.getFullYear()}`}function fi(e){if(!e)return"—";const t=new Date(e),s=String(t.getHours()).padStart(2,"0"),n=String(t.getMinutes()).padStart(2,"0");return`${db(t)} ${s}:${n}`}function fb(){const e=new Date().toLocaleDateString("es-BO",{weekday:"long",day:"numeric",month:"long",year:"numeric"});return e.charAt(0).toUpperCase()+e.slice(1)}function Ra(e){return String(e||"").split(/\s+/).filter(Boolean).map(t=>t[0]).join("").slice(0,2).toUpperCase()}function pb(e){const t=String(e||"").trim().split(/\s+/).filter(Boolean);return t.length?t.length===1?t[0].slice(0,2).toUpperCase():(t[0][0]+t[t.length-1][0]).toUpperCase():"?"}function bs(e,t){const s=(e?.stock||[]).find(n=>n.sucursal_id===t);return s?Number(s.cantidad):0}function qo(e,t=!1){const s=Number(e)||0;let n=s<=0?"zero":s<5?"low":"";return t&&(n+=" current"),n.trim()}function Ul(e){return String(e??"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"")}function Os(e,t){const s=Ul(t).trim();return s?Ul(e).includes(s):!0}function ht(e){return String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}const Kl={VENTA:"Venta",PREVENTA:"Preventa",COTIZACION:"Cotización"},Zd={PAGADA:"Pagada",PENDIENTE:"Pendiente",COTIZADA:"Cotizada",ANULADA:"Anulada"},Qd={PAGADA:"badge-ok",PENDIENTE:"badge-warn",COTIZADA:"badge-info",ANULADA:"badge-danger"},hb={STOCK_INICIAL:"Stock inicial",VENTA:"Venta",PREVENTA:"Preventa",TRASPASO_SALIDA:"Traspaso · salida",TRASPASO_ENTRADA:"Traspaso · entrada",TRASPASO_CANCELACION:"Traspaso · cancelación",AJUSTE:"Ajuste de stock",ANULACION:"Anulación"},mb={STOCK_INICIAL:"badge-neutral",VENTA:"badge-info",PREVENTA:"badge-warn",TRASPASO_SALIDA:"badge-warn",TRASPASO_ENTRADA:"badge-ok",TRASPASO_CANCELACION:"badge-neutral",AJUSTE:"badge-neutral",ANULACION:"badge-danger"},vb={TIENDA:"badge-info",CLIENTE:"badge-neutral",TALLER:"badge-gold"},Wl={"/inicio":{titulo:"Panel principal",grupo:"Inicio"},"/clientes":{titulo:"Clientes",grupo:"Mantenimiento"},"/proveedores":{titulo:"Proveedores",grupo:"Mantenimiento"},"/sucursales":{titulo:"Sucursales asociadas",grupo:"Mantenimiento"},"/productos/nuevo":{titulo:"Nuevo producto",grupo:"Mantenimiento · Productos"},"/productos/consultas":{titulo:"Consultas de producto",grupo:"Mantenimiento · Productos"},"/productos/individual":{titulo:"Búsqueda individual",grupo:"Mantenimiento · Productos"},"/traspasos":{titulo:"Traspasos entre sucursales",grupo:"Mantenimiento"},"/ventas/nueva":{titulo:"Nueva venta",grupo:"Procesos · Ventas"},"/ventas/preventa":{titulo:"Preventa",grupo:"Procesos · Ventas"},"/ventas/cotizacion":{titulo:"Cotización",grupo:"Procesos · Ventas"},"/documentos/ventas":{titulo:"Historial de ventas",grupo:"Procesos"},"/documentos/preventas":{titulo:"Historial de preventas",grupo:"Procesos"},"/documentos/cotizaciones":{titulo:"Historial de cotizaciones",grupo:"Procesos"}},gb={name:"Layout",components:{Icon:Et},setup(){const e=F(Y.ruta.startsWith("/productos")),t=F(!1),s=se(()=>Wl[Y.ruta]||Wl["/inicio"]),n=se(()=>Y.ruta.startsWith("/productos")),i=fb(),o=se(()=>pb(Y.usuario?.nombre));He(()=>Y.ruta,c=>{c.startsWith("/productos")&&(e.value=!0),t.value=!1});function r(c){t.value=!1,As(c)}function a(){e.value=!e.value}function l(){t.value=!t.value}function u(){Y.cerrarSesion()}return Ge(()=>{Y.usuario&&!Y.sucursales.length&&Y.cargarCatalogos().catch(()=>{})}),{store:Y,meta:s,productosAbierto:e,productosActivo:n,ventasAbierto:t,fecha:i,inicialesUsuario:o,ir:r,toggleProductos:a,toggleVentas:l,salir:u}},template:`
  <div class="shell">
    <div class="sidebar-overlay" v-if="store.sidebarAbierto" @click="store.sidebarAbierto = false"></div>

    <aside class="sidebar" :class="{ open: store.sidebarAbierto }">
      <div class="sidebar-brand">
        <div class="brand-mark">RF</div>
        <div class="brand-text">
          <div class="brand-name">Repuestos<span>FAlco</span></div>
          <div class="brand-sub">Inventario y Ventas</div>
        </div>
        <button class="icon-btn sidebar-close" type="button" aria-label="Cerrar menú" @click="store.sidebarAbierto = false">
          <icon name="x" :size="18" />
        </button>
      </div>

      <nav class="nav">
        <div class="nav-section">General</div>
        <button class="nav-item" :class="{ active: store.ruta === '/inicio' }" type="button" @click="ir('/inicio')">
          <icon name="home" :size="17" /> Panel principal
        </button>

        <div class="nav-section">Mantenimiento</div>
        <button class="nav-item" :class="{ active: store.ruta === '/clientes' }" type="button" @click="ir('/clientes')">
          <icon name="users" :size="17" /> Clientes
        </button>
        <button class="nav-item" :class="{ active: store.ruta === '/proveedores' }" type="button" @click="ir('/proveedores')">
          <icon name="truck" :size="17" /> Proveedores
        </button>
        <button class="nav-item" :class="{ active: store.ruta === '/sucursales' }" type="button" @click="ir('/sucursales')">
          <icon name="building" :size="17" /> Sucursales asociadas
        </button>

        <button class="nav-item" :class="{ open: productosAbierto, active: productosActivo }" type="button" @click="toggleProductos">
          <icon name="box" :size="17" /> Productos
          <icon class="chev" name="chevron-down" :size="15" />
        </button>
        <div class="nav-sub" v-show="productosAbierto">
          <div class="nav-subitem" :class="{ active: store.ruta === '/productos/nuevo' }" @click="ir('/productos/nuevo')">Nuevo producto</div>
          <div class="nav-subitem" :class="{ active: store.ruta === '/productos/consultas' }" @click="ir('/productos/consultas')">Consultas de producto</div>
          <div class="nav-subitem" :class="{ active: store.ruta === '/productos/individual' }" @click="ir('/productos/individual')">Búsqueda individual</div>
        </div>

        <button class="nav-item" :class="{ active: store.ruta === '/traspasos' }" type="button" @click="ir('/traspasos')">
          <icon name="swap" :size="17" /> Traspasos
        </button>

        <div class="nav-section">Procesos</div>
        <div class="nav-flyout-wrap" @mouseenter="ventasAbierto = true" @mouseleave="ventasAbierto = false">
          <button class="nav-item" :class="{ open: ventasAbierto, active: store.ruta.startsWith('/ventas/') }" type="button" @click="toggleVentas">
            <icon name="cart" :size="17" /> Ventas
            <icon class="chev" name="chevron-right" :size="15" />
          </button>
          <div class="nav-flyout" v-show="ventasAbierto">
            <div class="nav-flyout-title">Procesos · Ventas</div>
            <button class="nav-flyout-item" type="button" @click="ir('/ventas/nueva')">
              <span class="fly-icon gold"><icon name="cart" :size="17" /></span>
              <span><strong>Nueva venta</strong><small>Pago combinado, control de stock y ticket de 80 mm</small></span>
            </button>
            <button class="nav-flyout-item" type="button" @click="ir('/ventas/preventa')">
              <span class="fly-icon"><icon name="clock" :size="17" /></span>
              <span><strong>Preventa</strong><small>Reserva con adelanto y descuento de stock</small></span>
            </button>
            <button class="nav-flyout-item" type="button" @click="ir('/ventas/cotizacion')">
              <span class="fly-icon green"><icon name="file" :size="17" /></span>
              <span><strong>Cotización</strong><small>Presupuesto sin afectar el stock</small></span>
            </button>
          </div>
        </div>
        <button class="nav-item" :class="{ active: store.ruta.startsWith('/documentos/') }" type="button" @click="ir('/documentos/ventas')">
          <icon name="receipt" :size="17" /> Historial de documentos
        </button>
      </nav>

      <div class="sidebar-foot">
        <b>RepuestosFAlco · Sistema v1.0</b>
        La Paz · Santa Cruz · El Alto
      </div>
    </aside>

    <div class="content">
      <header class="topbar">
        <div class="topbar-left">
          <button class="icon-btn hamburger" type="button" aria-label="Abrir menú" @click="store.sidebarAbierto = true">
            <icon name="menu" :size="20" />
          </button>
          <div style="min-width: 0">
            <div class="page-title">{{ meta.titulo }}</div>
            <div class="breadcrumb"><b>RepuestosFAlco</b> &nbsp;/&nbsp; {{ meta.grupo }} &nbsp;/&nbsp; {{ meta.titulo }}</div>
          </div>
        </div>
        <div class="topbar-right">
          <span class="chip-sucursal"><icon name="pin" :size="13" /> {{ store.usuario.sucursal_nombre }}</span>
          <span class="topbar-date">{{ fecha }}</span>
          <div class="user-block">
            <div class="avatar">{{ inicialesUsuario }}</div>
            <div class="user-meta">
              <div class="user-name">{{ store.usuario.nombre }}</div>
              <div class="user-role">{{ store.usuario.rol === 'ADMIN' ? 'Administrador' : 'Vendedor' }} · {{ store.usuario.usuario }}</div>
            </div>
            <button class="icon-btn" type="button" title="Cerrar sesión" aria-label="Cerrar sesión" @click="salir">
              <icon name="logout" :size="18" />
            </button>
          </div>
        </div>
      </header>

      <main class="main"><slot /></main>
    </div>

    <teleport to="body">
      <div class="toasts" aria-live="polite">
        <div v-for="t in store.toasts" :key="t.id" class="toast" :class="{ error: t.tipo === 'error' }">
          <icon :name="t.tipo === 'error' ? 'alert' : 'check'" :size="16" />
          <span>{{ t.mensaje }}</span>
        </div>
      </div>
    </teleport>
  </div>
  `},bb={name:"Inicio",components:{Icon:Et},setup(){const e=F(null),t=F(!0),s=F(""),n=se(()=>{const o=new Date().getHours();return o<12?"Buenos días":o<19?"Buenas tardes":"Buenas noches"});async function i(){t.value=!0,s.value="";try{e.value=await me("/dashboard")}catch(o){s.value=o.message}finally{t.value=!1}}return Ge(i),{store:Y,datos:e,cargando:t,error:s,saludo:n,navegar:As,fechaHora:fi,money:ze,ESTADO_CLASE:Qd,ESTADO_LABEL:Zd,cargar:i}},template:`
  <div>
    <div class="welcome">
      <div>
        <h2>{{ saludo }}, {{ store.usuario.nombre }}</h2>
        <p>Este es el resumen operativo de la sucursal <b>{{ store.usuario.sucursal_nombre }}</b> al día de hoy.</p>
      </div>
      <div class="head-actions">
        <button class="btn btn-outline" type="button" @click="navegar('/traspasos')"><icon name="swap" :size="16" /> Registrar traspaso</button>
        <button class="btn btn-gold" type="button" @click="navegar('/ventas/nueva')"><icon name="cart" :size="16" /> Nueva venta</button>
      </div>
    </div>

    <div class="alert alert-error" v-if="error" style="margin-bottom: 18px">
      <icon name="alert" :size="16" /><span>{{ error }}</span>
      <button class="btn btn-sm btn-outline" style="margin-left: auto" @click="cargar">Reintentar</button>
    </div>

    <template v-if="datos">
      <div class="stats">
        <div class="stat">
          <div class="stat-icon tint-navy"><icon name="chart" :size="22" /></div>
          <div style="min-width: 0">
            <div class="stat-label">Ventas de hoy</div>
            <div class="stat-value">{{ money(datos.ventasHoy.monto) }}</div>
            <div class="stat-sub">{{ datos.ventasHoy.cantidad }} operación(es) en {{ store.usuario.sucursal_nombre }}</div>
          </div>
        </div>
        <div class="stat">
          <div class="stat-icon tint-blue"><icon name="box" :size="22" /></div>
          <div style="min-width: 0">
            <div class="stat-label">Productos activos</div>
            <div class="stat-value">{{ datos.conteos.productos }}</div>
            <div class="stat-sub">{{ datos.stockBajo.length }} con stock bajo en su sucursal</div>
          </div>
        </div>
        <div class="stat">
          <div class="stat-icon tint-gold"><icon name="users" :size="22" /></div>
          <div style="min-width: 0">
            <div class="stat-label">Clientes registrados</div>
            <div class="stat-value">{{ datos.conteos.clientes }}</div>
            <div class="stat-sub">{{ datos.conteos.proveedores }} proveedores activos</div>
          </div>
        </div>
        <div class="stat">
          <div class="stat-icon tint-green"><icon name="swap" :size="22" /></div>
          <div style="min-width: 0">
            <div class="stat-label">Traspasos en tránsito</div>
            <div class="stat-value">{{ datos.conteos.traspasos_transito }}</div>
            <div class="stat-sub">{{ datos.conteos.preventas_pendientes }} preventa(s) por cobrar</div>
          </div>
        </div>
      </div>

      <div class="grid-2">
        <section class="card">
          <div class="card-head">
            <div>
              <div class="card-title">Stock bajo en {{ store.usuario.sucursal_nombre }}</div>
              <div class="card-sub">Productos con menos de 5 unidades disponibles. Se recomienda reponer o solicitar un traspaso.</div>
            </div>
            <button class="btn btn-sm btn-outline" type="button" @click="navegar('/productos/consultas')"><icon name="search" :size="14" /> Consultar stock</button>
          </div>
          <div class="table-wrap" v-if="datos.stockBajo.length">
            <table class="table compact">
              <thead>
                <tr><th>Código</th><th>Producto</th><th>Familia</th><th class="num">Stock</th></tr>
              </thead>
              <tbody>
                <tr v-for="p in datos.stockBajo" :key="p.id">
                  <td class="mono strong">{{ p.codigo }}</td>
                  <td>{{ p.descripcion }}</td>
                  <td><span class="badge badge-neutral">{{ p.familia }}</span></td>
                  <td class="num">
                    <span class="badge" :class="p.cantidad === 0 ? 'badge-danger' : 'badge-warn'">{{ p.cantidad }} unid.</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div v-else class="empty">
            <icon name="check" :size="30" />
            <h4>Inventario saludable</h4>
            <p>No hay productos con stock bajo en su sucursal.</p>
          </div>
        </section>

        <section class="card">
          <div class="card-head">
            <div>
              <div class="card-title">Últimas ventas de la sucursal</div>
              <div class="card-sub">Movimientos más recientes registrados en {{ store.usuario.sucursal_nombre }}.</div>
            </div>
            <button class="btn btn-sm btn-outline" type="button" @click="navegar('/documentos/ventas')"><icon name="receipt" :size="14" /> Ver historial</button>
          </div>
          <div class="table-wrap" v-if="datos.ultimasVentas.length">
            <table class="table compact">
              <thead>
                <tr><th>N°</th><th>Fecha</th><th>Cliente</th><th class="num">Total</th><th>Estado</th></tr>
              </thead>
              <tbody>
                <tr v-for="v in datos.ultimasVentas" :key="v.id">
                  <td class="mono strong">{{ v.numero }}</td>
                  <td class="nowrap">{{ fechaHora(v.creado_en) }}</td>
                  <td>{{ v.cliente }}</td>
                  <td class="num strong">{{ money(v.total) }}</td>
                  <td><span class="badge" :class="ESTADO_CLASE[v.estado]">{{ ESTADO_LABEL[v.estado] }}</span></td>
                </tr>
              </tbody>
            </table>
          </div>
          <div v-else class="empty">
            <icon name="receipt" :size="30" />
            <h4>Aún no hay ventas registradas</h4>
            <p>Registre la primera venta del día desde el botón "Nueva venta".</p>
            <button class="btn btn-primary btn-sm" type="button" @click="navegar('/ventas/nueva')"><icon name="plus" :size="14" /> Nueva venta</button>
          </div>
        </section>
      </div>
    </template>

    <div v-else-if="cargando" class="card"><div class="empty"><icon name="clock" :size="30" /><p>Cargando resumen operativo…</p></div></div>
  </div>
  `},pi={name:"Modal",components:{Icon:Et},props:{titulo:{type:String,default:""},subtitulo:{type:String,default:""},tamano:{type:String,default:""},bloqueado:{type:Boolean,default:!1}},emits:["cerrar"],mounted(){this._onKey=e=>{e.key==="Escape"&&!this.bloqueado&&this.$emit("cerrar")},window.addEventListener("keydown",this._onKey)},beforeUnmount(){window.removeEventListener("keydown",this._onKey)},template:`
    <teleport to="body">
      <div class="modal-backdrop" @mousedown.self="!bloqueado && $emit('cerrar')">
        <div class="modal" :class="tamano" role="dialog" aria-modal="true">
          <div class="modal-head">
            <div>
              <h3>{{ titulo }}</h3>
              <p v-if="subtitulo">{{ subtitulo }}</p>
            </div>
            <button type="button" class="icon-btn" aria-label="Cerrar" :disabled="bloqueado" @click="$emit('cerrar')">
              <icon name="x" :size="19" />
            </button>
          </div>
          <div class="modal-body"><slot /></div>
          <div class="modal-foot" v-if="$slots.footer"><slot name="footer" /></div>
        </div>
      </div>
    </teleport>
  `},Gl={name:"Entidades",components:{Icon:Et,Modal:pi},props:{tipo:{type:String,default:"cliente"}},setup(e){const t=se(()=>e.tipo==="cliente"),s=se(()=>t.value?"/clientes":"/proveedores"),n=se(()=>t.value?"tipo_cliente":"tipo_proveedor"),i=se(()=>t.value?"nombre":"nombre_proveedor"),o=se(()=>t.value?"Clientes":"Proveedores"),r=se(()=>t.value?"cliente":"proveedor"),a=se(()=>t.value?"Tipo de cliente":"Tipo de proveedor"),l=se(()=>t.value?"Nombre del cliente":"Nombre del proveedor"),u=F([]),c=F(!0),d=F(""),f=F(""),p=F(!1),y=F(null),g=F(!1),k=F(""),I=it({tipo_cliente:"CLIENTE",tipo_proveedor:"CLIENTE",tipo_documento:"CI",nro_documento:"",nombre:"",nombre_proveedor:"",nombre_tienda:"",telefono:"",limite_credito:0}),_=F(null),v=F(!1),S=se(()=>{const A=f.value.trim();return A?u.value.filter(L=>Os(L[i.value],A)||Os(L.nro_documento,A)||Os(L.nombre_tienda,A)||Os(L.telefono,A)):u.value});async function m(){c.value=!0,d.value="";try{u.value=await me(s.value)}catch(A){d.value=A.message}finally{c.value=!1}}function E(){y.value=null,Object.assign(I,{tipo_cliente:"CLIENTE",tipo_proveedor:"CLIENTE",tipo_documento:"CI",nro_documento:"",nombre:"",nombre_proveedor:"",nombre_tienda:"",telefono:"",limite_credito:0}),k.value="",p.value=!0}function w(A){y.value=A,Object.assign(I,{tipo_cliente:A.tipo_cliente||"CLIENTE",tipo_proveedor:A.tipo_proveedor||"CLIENTE",tipo_documento:A.tipo_documento||"CI",nro_documento:A.nro_documento||"",nombre:A.nombre||"",nombre_proveedor:A.nombre_proveedor||"",nombre_tienda:A.nombre_tienda||"",telefono:A.telefono||"",limite_credito:Number(A.limite_credito)||0}),k.value="",p.value=!0}async function C(){k.value="";const A=String(I[i.value]||"").trim();if(!A){k.value=`${l.value} es obligatorio.`;return}if(!String(I.nro_documento||"").trim()){k.value="El N° de documento es obligatorio.";return}const L=Number(I.limite_credito);if(!Number.isFinite(L)||L<0){k.value="El límite de crédito debe ser un número mayor o igual a 0.";return}const x={[n.value]:I[n.value],tipo_documento:I.tipo_documento,nro_documento:String(I.nro_documento).trim(),[i.value]:A,nombre_tienda:I.nombre_tienda,telefono:I.telefono,limite_credito:L};g.value=!0;try{y.value?(await me(`${s.value}/${y.value.id}`,{method:"PUT",body:x}),Y.toast(`${o.value.slice(0,-1)} actualizado correctamente.`)):(await me(s.value,{method:"POST",body:x}),Y.toast(`${o.value.slice(0,-1)} registrado correctamente.`)),p.value=!1,await m()}catch(M){k.value=M.message}finally{g.value=!1}}async function T(){if(_.value){v.value=!0;try{await me(`${s.value}/${_.value.id}`,{method:"DELETE"}),Y.toast(`${o.value.slice(0,-1)} eliminado del listado.`),_.value=null,await m()}catch(A){Y.toast(A.message,"error")}finally{v.value=!1}}}return Ge(m),{esCliente:t,titulo:o,singular:r,etiquetaTipo:a,etiquetaNombre:l,colTipo:n,colNombre:i,lista:u,cargando:c,errorCarga:d,busqueda:f,filtrados:S,modalAbierto:p,editando:y,guardando:g,errorForm:k,form:I,eliminarObj:_,eliminando:v,cargar:m,abrirNuevo:E,abrirEditar:w,guardar:C,confirmarEliminar:T,money:ze,num:zt,TIPO_ENTIDAD_CLASE:vb}},template:`
  <div>
    <div class="page-head">
      <div>
        <h2>{{ titulo }}</h2>
        <p v-if="esCliente">Administre tiendas, clientes y talleres: datos de contacto, documento (NIT o CI) y límite de crédito.</p>
        <p v-else>Administre los proveedores de la empresa con los mismos datos que un cliente: tipo, documento, contacto y límite de crédito.</p>
      </div>
      <div class="head-actions">
        <button class="btn btn-primary" type="button" @click="abrirNuevo">
          <icon name="plus" :size="16" /> Nuevo {{ singular }}
        </button>
      </div>
    </div>

    <div class="card">
      <div class="card-head">
        <div class="search-wrap">
          <icon name="search" :size="16" />
          <input class="input" type="search" v-model="busqueda" :placeholder="'Buscar ' + singular + ' por nombre, documento, tienda o teléfono…'" />
        </div>
        <span class="badge badge-neutral badge-lg">{{ filtrados.length }} de {{ lista.length }} registros</span>
      </div>

      <div class="alert alert-error" v-if="errorCarga" style="margin: 14px 20px">
        <icon name="alert" :size="16" /><span>{{ errorCarga }}</span>
      </div>

      <div class="table-wrap" v-if="filtrados.length">
        <table class="table">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Tipo</th>
              <th>Documento</th>
              <th>Tienda / taller</th>
              <th>Teléfono</th>
              <th class="num">Límite de crédito</th>
              <th class="num">Acciones</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in filtrados" :key="item.id">
              <td class="cell-main">{{ item[colNombre] }}</td>
              <td><span class="badge" :class="TIPO_ENTIDAD_CLASE[item[colTipo]]">{{ item[colTipo] }}</span></td>
              <td class="nowrap"><span class="mono">{{ item.tipo_documento }}</span> {{ item.nro_documento }}</td>
              <td>{{ item.nombre_tienda || '—' }}</td>
              <td class="nowrap">{{ item.telefono || '—' }}</td>
              <td class="num">{{ money(item.limite_credito) }}</td>
              <td>
                <div class="actions">
                  <button class="btn btn-sm btn-outline" type="button" @click="abrirEditar(item)"><icon name="edit" :size="14" /> Editar</button>
                  <button class="icon-btn danger" type="button" title="Eliminar" aria-label="Eliminar" @click="eliminarObj = item"><icon name="trash" :size="16" /></button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div v-else-if="!cargando" class="empty">
        <icon name="users" :size="34" />
        <h4>{{ busqueda ? 'Sin resultados para la búsqueda' : 'Aún no hay ' + titulo.toLowerCase() + ' registrados' }}</h4>
        <p>{{ busqueda ? 'Pruebe con otro término o limpie el buscador.' : 'Registre el primer ' + singular + ' con el botón superior.' }}</p>
        <button v-if="!busqueda" class="btn btn-primary btn-sm" type="button" @click="abrirNuevo"><icon name="plus" :size="14" /> Nuevo {{ singular }}</button>
      </div>
    </div>

    <!-- Formulario de alta / edición -->
    <Modal v-if="modalAbierto" :titulo="(editando ? 'Editar ' : 'Nuevo ') + singular" :subtitulo="'Complete los datos ' + (esCliente ? 'del cliente.' : 'del proveedor.')" :bloqueado="guardando" @cerrar="modalAbierto = false">
      <form @submit.prevent="guardar" autocomplete="off">
        <div class="alert alert-error form-error" v-if="errorForm" style="margin-bottom: 14px">
          <icon name="alert" :size="16" /><span>{{ errorForm }}</span>
        </div>
        <div class="form-grid cols-2">
          <div class="field">
            <label>{{ etiquetaTipo }} <span class="req">*</span></label>
            <select class="select" v-model="form[colTipo]">
              <option value="TIENDA">Tienda</option>
              <option value="CLIENTE">Cliente</option>
              <option value="TALLER">Taller</option>
            </select>
          </div>
          <div class="field">
            <label>Tipo de documento <span class="req">*</span></label>
            <select class="select" v-model="form.tipo_documento">
              <option value="NIT">NIT</option>
              <option value="CI">CI</option>
            </select>
          </div>
          <div class="field">
            <label>N° de documento <span class="req">*</span></label>
            <input class="input" v-model="form.nro_documento" type="text" maxlength="30" placeholder="Ej. 1020304050" />
          </div>
          <div class="field">
            <label>{{ etiquetaNombre }} <span class="req">*</span></label>
            <input class="input" v-model="form[colNombre]" type="text" maxlength="150" :placeholder="esCliente ? 'Ej. Juan Pérez' : 'Ej. Importadora Diesel S.R.L.'" />
          </div>
          <div class="field">
            <label>Nombre de tienda o taller</label>
            <input class="input" v-model="form.nombre_tienda" type="text" maxlength="150" placeholder="Opcional" />
          </div>
          <div class="field">
            <label>N° de teléfono</label>
            <input class="input" v-model="form.telefono" type="tel" maxlength="30" placeholder="Ej. 71234567" />
          </div>
          <div class="field">
            <label>Límite de crédito (Bs)</label>
            <input class="input" v-model.number="form.limite_credito" type="number" min="0" step="0.01" placeholder="0.00" />
            <span class="hint">Monto máximo de crédito que se puede otorgar. Use 0 si no aplica.</span>
          </div>
        </div>
        <button type="submit" style="display: none"></button>
      </form>
      <template #footer>
        <button class="btn btn-outline" type="button" :disabled="guardando" @click="modalAbierto = false">Cancelar</button>
        <button class="btn btn-primary" type="button" :disabled="guardando" @click="guardar">
          <icon name="check" :size="16" /> {{ guardando ? 'Guardando…' : (editando ? 'Guardar cambios' : 'Registrar ' + singular) }}
        </button>
      </template>
    </Modal>

    <!-- Confirmación de eliminación -->
    <Modal v-if="eliminarObj" tamano="modal-sm" titulo="" :bloqueado="eliminando" @cerrar="eliminarObj = null">
      <div class="modal-center">
        <div class="modal-icon danger"><icon name="trash" :size="24" /></div>
        <h3 style="font-size: 17px; font-weight: 700">¿Eliminar {{ singular }}?</h3>
        <p class="muted" style="margin-top: 6px; font-size: 13px">
          Se quitará del listado a <b>{{ eliminarObj[colNombre] }}</b>. Los documentos históricos que lo mencionan se conservarán.
        </p>
      </div>
      <template #footer>
        <button class="btn btn-outline" type="button" :disabled="eliminando" @click="eliminarObj = null">Cancelar</button>
        <button class="btn btn-danger-solid" type="button" :disabled="eliminando" @click="confirmarEliminar">
          <icon name="trash" :size="15" /> {{ eliminando ? 'Eliminando…' : 'Sí, eliminar' }}
        </button>
      </template>
    </Modal>
  </div>
  `},yb={name:"Sucursales",components:{Icon:Et},setup(){const e=se(()=>Y.sucursales.filter(u=>u.id!==Y.usuario.sucursal_id)),t=F(null),s=F([]),n=F(!1),i=F(""),o=F("");let r=null;async function a(){if(t.value){n.value=!0,i.value="";try{const u=await me(`/sucursales/${t.value.id}/productos?q=${encodeURIComponent(o.value.trim())}`);s.value=u.productos}catch(u){i.value=u.message}finally{n.value=!1}}}function l(u){t.value=u,o.value="",s.value=[],a()}return He(o,()=>{clearTimeout(r),r=setTimeout(a,260)}),Ge(()=>{e.value.length&&l(e.value[0])}),{store:Y,otras:e,seleccionada:t,productos:s,cargando:n,error:i,q:o,seleccionar:l,money:ze}},template:`
  <div>
    <div class="page-head">
      <div>
        <h2>Sucursales asociadas</h2>
        <p>Seleccione otra sucursal para consultar la disponibilidad de sus productos por código o descripción. Su sucursal asignada no aparece en la lista.</p>
      </div>
    </div>

    <div class="alert alert-info" style="margin-bottom: 18px">
      <icon name="info" :size="16" />
      <span>
        Su sucursal asignada es <b>{{ store.usuario.sucursal_nombre }}</b>; por eso no se muestra aquí. Esta consulta es solo de lectura: el stock se modifica desde <b>Productos › Consultas de producto</b> o mediante traspasos.
      </span>
    </div>

    <section class="card">
      <div class="card-head">
        <div>
          <div class="card-title">Seleccione la sucursal a consultar</div>
          <div class="card-sub">Solo se listan las sucursales asociadas disponibles.</div>
        </div>
      </div>
      <div class="card-body">
        <div class="branch-cards">
          <button v-for="s in otras" :key="s.id" type="button" class="branch-card" :class="{ active: seleccionada && seleccionada.id === s.id }" @click="seleccionar(s)">
            <span class="branch-icon"><icon name="building" :size="20" /></span>
            <span style="min-width: 0; text-align: left">
              <strong>{{ s.nombre }}</strong>
              <small>{{ s.direccion || 'Sucursal asociada' }}</small>
              <small v-if="s.telefono">Tel. {{ s.telefono }}</small>
            </span>
            <span class="branch-check" v-if="seleccionada && seleccionada.id === s.id"><icon name="check" :size="19" /></span>
          </button>
        </div>
        <div v-if="!otras.length" class="empty">
          <icon name="building" :size="30" />
          <p>No hay otras sucursales configuradas para consultar.</p>
        </div>
      </div>
    </section>

    <section class="card" v-if="seleccionada">
      <div class="card-head">
        <div>
          <div class="card-title">Productos disponibles en {{ seleccionada.nombre }}</div>
          <div class="card-sub">Stock y descripción actualizados de la sucursal seleccionada.</div>
        </div>
        <div class="search-wrap">
          <icon name="search" :size="16" />
          <input class="input" type="search" v-model="q" placeholder="Buscar por código o descripción…" />
        </div>
      </div>

      <div class="alert alert-error" v-if="error" style="margin: 14px 20px">
        <icon name="alert" :size="16" /><span>{{ error }}</span>
      </div>

      <div class="table-wrap" v-if="productos.length">
        <table class="table">
          <thead>
            <tr>
              <th>Código</th>
              <th>Descripción del producto</th>
              <th>Familia</th>
              <th class="num">Precio</th>
              <th class="num">Stock disponible</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="p in productos" :key="p.id">
              <td class="mono strong nowrap">{{ p.codigo }}</td>
              <td>
                <div class="cell-main">{{ p.descripcion }}</div>
                <div class="cell-sub" v-if="p.grupo">{{ p.grupo }}</div>
              </td>
              <td><span class="badge badge-neutral">{{ p.familia }}</span></td>
              <td class="num">{{ money(p.precio) }}</td>
              <td class="num">
                <span class="badge badge-lg" :class="p.cantidad === 0 ? 'badge-danger' : p.cantidad < 5 ? 'badge-warn' : 'badge-ok'">{{ p.cantidad }} unid.</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div v-else-if="!cargando" class="empty">
        <icon name="box" :size="32" />
        <h4>{{ q ? 'No se encontraron productos' : 'Esta sucursal no tiene productos activos' }}</h4>
        <p>{{ q ? 'Verifique el código ingresado o pruebe con parte de la descripción.' : 'Registre productos desde el módulo correspondiente.' }}</p>
      </div>
      <div v-else class="empty"><icon name="clock" :size="28" /><p>Cargando productos de {{ seleccionada.nombre }}…</p></div>
    </section>
  </div>
  `},_b={name:"ProductoNuevo",components:{Icon:Et},setup(){const e=it({codigo:"",descripcion:"",familia_id:"",grupo:"",precio:""}),t=it({}),s=F([]),n=F(!1),i=F("");async function o(){try{const l=await me("/productos");s.value=[...new Set(l.map(u=>u.grupo).filter(Boolean))].sort((u,c)=>u.localeCompare(c))}catch{s.value=[]}}function r(){e.codigo="",e.descripcion="",e.familia_id="",e.grupo="",e.precio="";for(const l of Y.sucursales)t[l.id]=0;i.value=""}async function a(){if(i.value="",!e.codigo.trim())return i.value="El código de producto es obligatorio.";if(!e.descripcion.trim())return i.value="La descripción del producto es obligatoria.";if(!e.familia_id)return i.value="Seleccione una familia de producto.";const l=Number(e.precio);if(!Number.isFinite(l)||l<0||e.precio==="")return i.value="Ingrese un precio válido (mayor o igual a 0).";const u={};for(const c of Y.sucursales){const d=Number(t[c.id]||0);if(!Number.isInteger(d)||d<0)return i.value=`El stock inicial de ${c.nombre} debe ser un número entero mayor o igual a 0.`;u[c.id]=d}n.value=!0;try{const c=await me("/productos",{method:"POST",body:{codigo:e.codigo.trim(),descripcion:e.descripcion.trim(),familia_id:Number(e.familia_id),grupo:e.grupo.trim(),precio:l,stock_inicial:u}});Y.toast(`Producto ${c.codigo} registrado correctamente.`),r(),await o()}catch(c){i.value=c.message}finally{n.value=!1}}return Ge(()=>{for(const l of Y.sucursales)t[l.id]=0;o()}),{store:Y,form:e,stock:t,grupos:s,guardando:n,error:i,guardar:a,limpiar:r,navegar:As}},template:`
  <div>
    <div class="page-head">
      <div>
        <h2>Nuevo producto</h2>
        <p>Registre un producto con su código, descripción, familia y precio. Puede cargar de una vez el stock inicial en cada sucursal.</p>
      </div>
      <div class="head-actions">
        <button class="btn btn-outline" type="button" @click="navegar('/productos/consultas')"><icon name="search" :size="16" /> Ir a consultas</button>
      </div>
    </div>

    <div class="form-layout">
      <form class="card" @submit.prevent="guardar" autocomplete="off">
        <div class="card-head">
          <div>
            <div class="card-title">Información del producto</div>
            <div class="card-sub">Los campos marcados con asterisco son obligatorios.</div>
          </div>
        </div>
        <div class="card-body">
          <div class="alert alert-error form-error" v-if="error" style="margin-bottom: 14px">
            <icon name="alert" :size="16" /><span>{{ error }}</span>
          </div>

          <div class="form-section-title">Identificación</div>
          <div class="form-grid cols-2" style="margin-top: 8px">
            <div class="field">
              <label>Código de producto <span class="req">*</span></label>
              <input class="input mono" v-model="form.codigo" type="text" maxlength="40" placeholder="Ej. DIS-005" style="text-transform: uppercase" />
              <span class="hint">Debe ser único. Se guarda en mayúsculas.</span>
            </div>
            <div class="field">
              <label>Familia <span class="req">*</span></label>
              <select class="select" v-model="form.familia_id">
                <option value="">Seleccione una familia…</option>
                <option v-for="f in store.familias" :key="f.id" :value="f.id">{{ f.nombre }}</option>
              </select>
            </div>
            <div class="field span-2">
              <label>Descripción del producto <span class="req">*</span></label>
              <input class="input" v-model="form.descripcion" type="text" maxlength="200" placeholder="Ej. Disco de freno delantero ventilado 280 mm" />
            </div>
            <div class="field">
              <label>Grupo o medida</label>
              <input class="input" v-model="form.grupo" type="text" maxlength="60" list="falco-grupos" placeholder="Ej. Frenos, Embrague, Suspensión" />
              <datalist id="falco-grupos">
                <option v-for="g in grupos" :key="g" :value="g"></option>
              </datalist>
              <span class="hint">Se usa en el segundo cuadro de búsqueda de ventas.</span>
            </div>
            <div class="field">
              <label>Precio de venta (Bs) <span class="req">*</span></label>
              <input class="input" v-model="form.precio" type="number" min="0" step="0.01" placeholder="0.00" />
              <span class="hint">Precio final de venta al público.</span>
            </div>
          </div>

          <div class="form-section-title" style="margin-top: 22px">Stock inicial por sucursal</div>
          <div class="form-grid" style="margin-top: 6px">
            <div class="stock-inicial-row" v-for="s in store.sucursales" :key="s.id">
              <div>
                <div class="suc-name">{{ s.nombre }}</div>
                <div class="suc-addr">{{ s.direccion || 'Sucursal' }}</div>
              </div>
              <input class="input" type="number" min="0" step="1" v-model.number="stock[s.id]" :aria-label="'Stock inicial en ' + s.nombre" />
            </div>
          </div>
          <p class="hint" style="margin-top: 8px">Las unidades ingresadas quedan registradas como "Stock inicial" en el historial del producto. Puede dejarlas en 0 y ajustarlas después.</p>
        </div>
        <div class="card-foot">
          <button class="btn btn-ghost" type="button" :disabled="guardando" @click="limpiar">Limpiar formulario</button>
          <button class="btn btn-primary" type="submit" :disabled="guardando">
            <icon name="check" :size="16" /> {{ guardando ? 'Registrando…' : 'Guardar producto' }}
          </button>
        </div>
      </form>

      <aside class="card">
        <div class="card-head">
          <div class="card-title">Familias disponibles</div>
        </div>
        <div class="card-body">
          <div class="family-list" style="margin-top: 0">
            <span v-for="f in store.familias" :key="f.id">{{ f.nombre }}</span>
          </div>
          <div class="divider-label">Buenas prácticas</div>
          <ul class="info-list">
            <li><icon name="check" :size="16" /><span><b>Código único:</b> use el formato FAMILIA-NNN (por ejemplo DIS-005, PRE-005) para facilitar la búsqueda.</span></li>
            <li><icon name="check" :size="16" /><span><b>Descripción clara:</b> incluya medida o posición (delantero, trasero, 215 mm) para distinguir productos similares.</span></li>
            <li><icon name="check" :size="16" /><span><b>Stock independiente:</b> cada sucursal maneja su propio stock; los traspasos y ventas lo actualizan automáticamente.</span></li>
            <li><icon name="check" :size="16" /><span><b>Ajustes posteriores:</b> cualquier corrección de stock se realiza en <b>Consultas de producto</b> y queda registrada en el historial.</span></li>
          </ul>
        </div>
      </aside>
    </div>
  </div>
  `},Sb={name:"ProductoConsultas",components:{Icon:Et,Modal:pi},setup(){const t=F([]),s=F(!0),n=F(!1),i=F(0),o=F(0),r=F(""),a=F("");let l=null,u=0;const c=it({abierto:!1,producto:null,sucursal_id:null,nueva_cantidad:0,motivo:""}),d=F(!1),f=F("");async function p({append:m=!1}={}){if(m&&(s.value||n.value||t.value.length>=i.value))return;const E=m?u:++u,w=m?o.value+1:1;m?n.value=!0:(s.value=!0,n.value=!1,t.value=[],o.value=0,i.value=0,r.value="");try{const C=new URLSearchParams;C.set("pagina",String(w)),C.set("limite",String(40)),a.value.trim()&&C.set("q",a.value.trim());const T=await me("/productos/catalogo?"+C.toString());if(E!==u)return;t.value=m?t.value.concat(T.items||[]):T.items||[],o.value=T.pagina,i.value=T.total}catch(C){E===u&&(r.value=C.message)}finally{E===u&&(s.value=!1,n.value=!1)}}function y(){clearTimeout(l),l=setTimeout(()=>p(),280)}He(a,y);function g(){if(s.value||n.value||t.value.length>=i.value)return;const m=document.documentElement;window.innerHeight+window.scrollY>=m.scrollHeight-220&&p({append:!0})}function k(m){c.producto=m,c.abierto=!0,c.sucursal_id=Y.usuario.sucursal_id,c.nueva_cantidad=bs(m,Y.usuario.sucursal_id),c.motivo="",f.value=""}const I=se(()=>c.producto?bs(c.producto,c.sucursal_id):0),_=se(()=>Number(c.nueva_cantidad||0)-I.value),v=se(()=>{const m=_.value;return!Number.isFinite(m)||m===0?"Sin cambios respecto al stock actual.":m>0?`Ingreso de +${m} unidad(es) por ajuste.`:`Salida de ${Math.abs(m)} unidad(es) por ajuste.`});He(()=>c.sucursal_id,m=>{c.abierto&&c.producto&&(c.nueva_cantidad=bs(c.producto,m),f.value="")});async function S(){f.value="";const m=Number(c.nueva_cantidad);if(!Number.isInteger(m)||m<0){f.value="Ingrese una cantidad entera mayor o igual a 0.";return}if(m===I.value){f.value="El stock ya tiene esa cantidad. Modifique el valor para realizar el ajuste.";return}d.value=!0;try{const E=await me(`/productos/${c.producto.id}/ajuste`,{method:"POST",body:{sucursal_id:c.sucursal_id,nueva_cantidad:m,motivo:c.motivo}}),w=t.value.findIndex(C=>C.id===E.id);w>=0&&(t.value[w]=E),Y.toast(`Stock de ${c.producto.codigo} actualizado a ${m} unidad(es).`),c.abierto=!1}catch(E){f.value=E.message}finally{d.value=!1}}return Ge(()=>{p(),window.addEventListener("scroll",g,{passive:!0})}),bn(()=>{clearTimeout(l),window.removeEventListener("scroll",g)}),{store:Y,productos:t,cargando:s,totalProductos:i,error:r,q:a,ajuste:c,guardando:d,errorAjuste:f,stockActual:I,diferencia:_,textoDiferencia:v,abrirAjuste:k,guardarAjuste:S,money:ze,siglas:Ra,stockDe:bs,claseStock:qo,navegar:As}},template:`
  <div>
    <div class="page-head">
      <div>
        <h2>Consultas de producto</h2>
        <p>Busque un producto por código o descripción, consulte su stock en las tres sucursales y realice ajustes manuales cuando sea necesario.</p>
      </div>
      <div class="head-actions">
        <button class="btn btn-outline" type="button" @click="navegar('/productos/individual')"><icon name="history" :size="16" /> Ver historial individual</button>
      </div>
    </div>

    <section class="card">
      <div class="card-head">
        <div class="search-wrap">
          <icon name="search" :size="16" />
          <input class="input" type="search" v-model="q" placeholder="Buscar por código (Ej. DIS-001) o descripción…" />
        </div>
        <div class="toolbar">
          <span class="badge badge-neutral badge-lg">{{ totalProductos }} producto(s)</span>
          <button class="btn btn-sm btn-outline" type="button" @click="cargar" title="Actualizar listado"><icon name="refresh" :size="14" /> Actualizar</button>
        </div>
      </div>

      <div class="alert alert-error" v-if="error" style="margin: 14px 20px">
        <icon name="alert" :size="16" /><span>{{ error }}</span>
      </div>

      <div class="table-wrap" v-if="productos.length">
        <table class="table">
          <thead>
            <tr>
              <th>Código</th>
              <th>Descripción</th>
              <th>Familia</th>
              <th class="num">Precio</th>
              <th>Stock por sucursal</th>
              <th class="num">Acción</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="p in productos" :key="p.id">
              <td class="mono strong nowrap">{{ p.codigo }}</td>
              <td>
                <div class="cell-main">{{ p.descripcion }}</div>
                <div class="cell-sub" v-if="p.grupo">{{ p.grupo }}</div>
              </td>
              <td><span class="badge badge-neutral">{{ p.familia }}</span></td>
              <td class="num">{{ money(p.precio) }}</td>
              <td>
                <div class="stock-inline">
                  <span v-for="s in p.stock" :key="s.sucursal_id" class="stock-chip" :class="claseStock(s.cantidad, s.sucursal_id === store.usuario.sucursal_id)" :title="s.sucursal">
                    {{ siglas(s.sucursal) }} <b>{{ s.cantidad }}</b>
                  </span>
                </div>
              </td>
              <td>
                <div class="actions">
                  <button class="btn btn-sm btn-outline" type="button" @click="abrirAjuste(p)"><icon name="edit" :size="14" /> Ajustar stock</button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div v-else-if="!cargando" class="empty">
        <icon name="box" :size="32" />
        <h4>No se encontraron productos</h4>
        <p>No hay coincidencias para "{{ q }}". Verifique el código o pruebe con otra descripción.</p>
      </div>
      <div v-else class="empty"><icon name="clock" :size="28" /><p>Cargando productos…</p></div>
    </section>

    <!-- Ajuste de stock -->
    <Modal v-if="ajuste.abierto && ajuste.producto" titulo="Ajustar stock" :subtitulo="ajuste.producto.codigo + ' · ' + ajuste.producto.descripcion" :bloqueado="guardando" @cerrar="ajuste.abierto = false">
      <div class="alert alert-error form-error" v-if="errorAjuste" style="margin-bottom: 14px">
        <icon name="alert" :size="16" /><span>{{ errorAjuste }}</span>
      </div>

      <div class="mini-label">Stock actual por sucursal</div>
      <div class="stock-inline" style="margin-bottom: 16px">
        <span v-for="s in ajuste.producto.stock" :key="s.sucursal_id" class="stock-chip" :class="claseStock(s.cantidad, s.sucursal_id === ajuste.sucursal_id)">
          {{ s.sucursal }} <b>{{ s.cantidad }}</b>
        </span>
      </div>

      <div class="form-grid cols-2">
        <div class="field">
          <label>Sucursal a ajustar <span class="req">*</span></label>
          <select class="select" v-model="ajuste.sucursal_id" :disabled="guardando">
            <option v-for="s in store.sucursales" :key="s.id" :value="s.id">{{ s.nombre }} ({{ stockDe(ajuste.producto, s.id) }} unid.)</option>
          </select>
        </div>
        <div class="field">
          <label>Nuevo stock <span class="req">*</span></label>
          <input class="input" type="number" min="0" step="1" v-model.number="ajuste.nueva_cantidad" :disabled="guardando" />
          <span class="hint">Cantidad final que debe quedar en la sucursal.</span>
        </div>
        <div class="field span-2">
          <label>Motivo del ajuste</label>
          <input class="input" type="text" maxlength="160" v-model="ajuste.motivo" placeholder="Ej. Conteo físico, producto dañado, corrección de carga…" :disabled="guardando" />
        </div>
      </div>

      <div class="alert" :class="diferencia === 0 ? 'alert-info' : 'alert-warn'" style="margin-top: 14px">
        <icon name="info" :size="16" />
        <span>Stock actual en la sucursal: <b>{{ stockActual }}</b> · Nuevo stock: <b>{{ Number(ajuste.nueva_cantidad) || 0 }}</b>.<br />{{ textoDiferencia }}</span>
      </div>

      <template #footer>
        <button class="btn btn-outline" type="button" :disabled="guardando" @click="ajuste.abierto = false">Cancelar</button>
        <button class="btn btn-primary" type="button" :disabled="guardando" @click="guardarAjuste">
          <icon name="check" :size="16" /> {{ guardando ? 'Aplicando…' : 'Aplicar ajuste' }}
        </button>
      </template>
    </Modal>
  </div>
  `},Cb={name:"ProductoHistorial",components:{Icon:Et},setup(){const e=F(""),t=F([]),s=F(!1),n=F(!1),i=F(""),o=F(null),r=F([]),a=F(!1),l=F("");async function u(f){s.value=!1,o.value=f,r.value=[],a.value=!0,l.value="";try{const p=await me(`/productos/${f.id}/historial`);o.value=p.producto,r.value=p.movimientos}catch(p){l.value=p.message}finally{a.value=!1}}async function c(){const f=e.value.trim();if(!f){i.value="Ingrese un código o parte de la descripción del producto.";return}i.value="",n.value=!0;try{const p=await me("/productos?q="+encodeURIComponent(f));t.value=p;const y=p.find(g=>g.codigo.toLowerCase()===f.toLowerCase());y?await u(y):p.length===1?await u(p[0]):(s.value=!0,p.length||(i.value=`No se encontró ningún producto para "${f}".`))}catch(p){i.value=p.message}finally{n.value=!1}}function d(){e.value="",t.value=[],s.value=!1,o.value=null,r.value=[],i.value="",l.value=""}return Ge(()=>{}),{store:Y,q:e,resultados:t,mostrandoResultados:s,buscando:n,errorBusqueda:i,producto:o,movimientos:r,cargandoHistorial:a,errorHistorial:l,buscar:c,seleccionar:u,limpiar:d,navegar:As,fechaHora:fi,money:ze,claseStock:qo,TIPO_MOV_CLASE:mb,TIPO_MOV_LABEL:hb}},template:`
  <div>
    <div class="page-head">
      <div>
        <h2>Búsqueda individual de producto</h2>
        <p>Consulte el historial completo de un producto: fechas de venta, traspasos, ajustes, cuánto stock había en cada momento y cuánto hay actualmente.</p>
      </div>
      <div class="head-actions">
        <button class="btn btn-outline" type="button" @click="navegar('/productos/consultas')"><icon name="search" :size="16" /> Consultas de producto</button>
      </div>
    </div>

    <section class="card">
      <div class="card-body">
        <form class="toolbar" @submit.prevent="buscar">
          <div class="search-wrap" style="max-width: none">
            <icon name="search" :size="16" />
            <input class="input" type="search" v-model="q" placeholder="Ingrese el código del producto (Ej. DIS-001) o parte de su descripción…" />
          </div>
          <button class="btn btn-primary" type="submit" :disabled="buscando">
            <icon name="search" :size="16" /> {{ buscando ? 'Buscando…' : 'Buscar producto' }}
          </button>
          <button class="btn btn-ghost" type="button" v-if="producto || mostrandoResultados" @click="limpiar">Limpiar</button>
        </form>
        <div class="alert alert-error" v-if="errorBusqueda" style="margin-top: 12px">
          <icon name="alert" :size="16" /><span>{{ errorBusqueda }}</span>
        </div>
      </div>
    </section>

    <!-- Resultados múltiples para elegir -->
    <section class="card" v-if="mostrandoResultados && resultados.length > 1">
      <div class="card-head">
        <div>
          <div class="card-title">Seleccione el producto</div>
          <div class="card-sub">Se encontraron {{ resultados.length }} coincidencias. Elija el producto cuyo historial desea consultar.</div>
        </div>
      </div>
      <div class="table-wrap">
        <table class="table">
          <thead>
            <tr><th>Código</th><th>Descripción</th><th>Familia</th><th class="num">Precio</th><th class="num">Stock total</th><th class="num">Acción</th></tr>
          </thead>
          <tbody>
            <tr v-for="p in resultados" :key="p.id">
              <td class="mono strong">{{ p.codigo }}</td>
              <td>{{ p.descripcion }}</td>
              <td><span class="badge badge-neutral">{{ p.familia }}</span></td>
              <td class="num">{{ money(p.precio) }}</td>
              <td class="num strong">{{ p.stock.reduce((a, s) => a + Number(s.cantidad), 0) }} unid.</td>
              <td>
                <div class="actions">
                  <button class="btn btn-sm btn-primary" type="button" @click="seleccionar(p)"><icon name="history" :size="14" /> Ver historial</button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <div class="alert alert-error" v-if="errorHistorial" style="margin-top: 18px">
      <icon name="alert" :size="16" /><span>{{ errorHistorial }}</span>
    </div>

    <template v-if="producto">
      <section class="card" style="margin-top: 18px">
        <div class="card-body">
          <div class="product-hero">
            <div style="min-width: 0">
              <span class="badge badge-navy mono" style="letter-spacing: 0.06em">{{ producto.codigo }}</span>
              <h3>{{ producto.descripcion }}</h3>
              <div class="hero-meta">
                <span>Familia: <b>{{ producto.familia }}</b></span>
                <span v-if="producto.grupo">Grupo: <b>{{ producto.grupo }}</b></span>
                <span>Precio actual: <b>{{ money(producto.precio) }}</b></span>
              </div>
            </div>
            <div class="hero-stock">
              <div class="mini-label" style="margin-bottom: 0">Stock actual por sucursal</div>
              <div class="hs-row" v-for="s in producto.stock" :key="s.sucursal_id" :class="claseStock(s.cantidad)">
                <span><icon name="building" :size="14" style="vertical-align: -2px; margin-right: 5px" />{{ s.sucursal }}</span>
                <b>{{ s.cantidad }} <small style="font-weight: 600; font-size: 11px">unid.</small></b>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="card">
        <div class="card-head">
          <div>
            <div class="card-title">Historial de movimientos</div>
            <div class="card-sub">Ventas, preventas, traspasos, ajustes y anulaciones que afectaron el stock de este producto, del más reciente al más antiguo.</div>
          </div>
          <span class="badge badge-neutral badge-lg">{{ movimientos.length }} movimiento(s)</span>
        </div>

        <div class="table-wrap" v-if="movimientos.length">
          <table class="table">
            <thead>
              <tr>
                <th>Fecha y hora</th>
                <th>Tipo</th>
                <th>Sucursal</th>
                <th class="num">Movimiento</th>
                <th class="num">Stock antes</th>
                <th class="num">Stock después</th>
                <th>Detalle</th>
                <th>Usuario</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="m in movimientos" :key="m.id">
                <td class="nowrap">{{ fechaHora(m.fecha) }}</td>
                <td><span class="badge" :class="TIPO_MOV_CLASE[m.tipo] || 'badge-neutral'">{{ TIPO_MOV_LABEL[m.tipo] || m.tipo }}</span></td>
                <td class="nowrap">{{ m.sucursal }}</td>
                <td class="num strong" :class="m.cantidad > 0 ? 'text-ok' : 'text-danger'">{{ m.cantidad > 0 ? '+' : '' }}{{ m.cantidad }}</td>
                <td class="num">{{ m.stock_antes }}</td>
                <td class="num strong">{{ m.stock_despues }}</td>
                <td>{{ m.referencia || '—' }}</td>
                <td class="nowrap">{{ m.usuario || 'Sistema' }}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div v-else-if="cargandoHistorial" class="empty"><icon name="clock" :size="28" /><p>Cargando historial…</p></div>
        <div v-else class="empty">
          <icon name="history" :size="32" />
          <h4>Sin movimientos registrados</h4>
          <p>Este producto todavía no tiene ventas, traspasos, ajustes ni stock inicial. Su stock actual es {{ producto.stock.reduce((a, s) => a + Number(s.cantidad), 0) }} unidad(es).</p>
        </div>
      </section>
    </template>

    <div class="card" v-else-if="!mostrandoResultados" style="margin-top: 18px">
      <div class="empty" style="padding: 46px 22px">
        <icon name="history" :size="36" />
        <h4>Consulta el historial de un producto</h4>
        <p>Escriba el código (por ejemplo <b>DIS-001</b>) o parte de la descripción y presione "Buscar producto". Verá las fechas de venta y el stock que había en ese entonces frente al stock actual.</p>
      </div>
    </div>
  </div>
  `},or=e=>"T-"+String(e.id).padStart(4,"0"),Eb={name:"Traspasos",components:{Icon:Et,Modal:pi},setup(){const e=F([]),t=F(!0),s=F(""),n=it({producto:null,busqueda:"",cantidad:1,origen_id:Y.usuario.sucursal_id,destino_id:null,enviado_por:Y.usuario.nombre,recibido_por:""}),i=F([]),o=F(!1),r=F(!1),a=F(!1),l=F("");let u=null;const c=it({abierto:!1,accion:null,traspaso:null,procesando:!1}),d=se(()=>Y.sucursales.find(m=>m.id!==n.origen_id)||null),f=se(()=>n.producto?bs(n.producto,n.origen_id):0),p=se(()=>!!n.producto&&Number.isInteger(Number(n.cantidad))&&Number(n.cantidad)>0&&n.origen_id!==n.destino_id&&String(n.enviado_por||"").trim()!==""&&String(n.recibido_por||"").trim()!==""&&!a.value);He(()=>n.origen_id,m=>{if(n.destino_id===m){const E=Y.sucursales.find(w=>w.id!==m);n.destino_id=E?E.id:null}}),He(()=>n.busqueda,m=>{clearTimeout(u);const E=String(m||"").trim();if(E.length<2){i.value=[],o.value=!1;return}u=setTimeout(async()=>{r.value=!0;try{const w=await me("/productos?q="+encodeURIComponent(E));i.value=w.slice(0,8),o.value=!0}catch{i.value=[]}finally{r.value=!1}},260)});function y(m){n.producto=m,n.busqueda="",n.cantidad=1,i.value=[],o.value=!1,l.value=""}function g(){n.producto=null,n.busqueda=""}async function k(){t.value=!0,s.value="";try{e.value=await me("/traspasos")}catch(m){s.value=m.message}finally{t.value=!1}}function I(){n.producto&&me("/productos?codigo="+encodeURIComponent(n.producto.codigo)).then(m=>{const E=m.find(w=>w.id===n.producto.id);E&&(n.producto=E)}).catch(()=>{})}async function _(){if(l.value="",!n.producto)return l.value="Seleccione el producto que desea traspasar.";const m=Number(n.cantidad);if(!Number.isInteger(m)||m<=0)return l.value="La cantidad debe ser un número entero mayor a 0.";if(n.origen_id===n.destino_id)return l.value="La sucursal de origen y destino deben ser diferentes.";if(!String(n.enviado_por||"").trim())return l.value="Indique quién envía el traspaso.";if(!String(n.recibido_por||"").trim())return l.value="Indique quién recibirá el traspaso.";if(m>f.value)return l.value=`Stock insuficiente en la sucursal de origen: disponible ${f.value}, solicitado ${m}.`;a.value=!0;try{const E=await me("/traspasos",{method:"POST",body:{producto_id:n.producto.id,cantidad:m,sucursal_origen_id:n.origen_id,sucursal_destino_id:n.destino_id,enviado_por:n.enviado_por.trim(),recibido_por:n.recibido_por.trim()}});Y.toast(`Traspaso ${or(E)} registrado. El stock quedó en tránsito.`),n.producto=null,n.busqueda="",n.cantidad=1,n.recibido_por="",await k()}catch(E){l.value=E.message}finally{a.value=!1}}function v(m,E){c.accion=m,c.traspaso=E,c.abierto=!0}async function S(){if(c.traspaso){c.procesando=!0;try{const m=await me(`/traspasos/${c.traspaso.id}/${c.accion}`,{method:"POST"});Y.toast(c.accion==="recibir"?`Recepción confirmada: ${m.cantidad} unidad(es) ingresaron a ${m.destino}.`:`Traspaso ${or(m)} cancelado. El stock volvió a ${m.origen}.`),c.abierto=!1,c.traspaso=null,await k(),I()}catch(m){Y.toast(m.message,"error")}finally{c.procesando=!1}}}return Ge(()=>{!n.destino_id&&d.value&&(n.destino_id=d.value.id),k()}),{store:Y,lista:e,cargandoLista:t,errorLista:s,form:n,resultados:i,dropdown:o,buscandoProd:r,guardando:a,error:l,confirmar:c,stockOrigen:f,puedeRegistrar:p,seleccionarProducto:y,quitarProducto:g,cargarLista:k,registrar:_,pedirConfirmacion:v,ejecutarConfirmacion:S,codigoTraspaso:or,fechaHora:fi,money:ze,siglas:Ra,claseStock:qo,stockDe:bs}},template:`
  <div>
    <div class="page-head">
      <div>
        <h2>Traspasos entre sucursales</h2>
        <p>Transfiera stock entre La Paz, Santa Cruz y El Alto. Al registrar el traspaso el stock sale de la sucursal de origen y queda en tránsito hasta que se confirme su recepción.</p>
      </div>
      <div class="head-actions">
        <button class="btn btn-outline" type="button" @click="cargarLista"><icon name="refresh" :size="16" /> Actualizar listado</button>
      </div>
    </div>

    <!-- Formulario de nuevo traspaso -->
    <section class="card">
      <div class="card-head">
        <div>
          <div class="card-title">Nuevo traspaso</div>
          <div class="card-sub">Seleccione el producto, la ruta y las personas responsables del envío y la recepción.</div>
        </div>
      </div>
      <div class="card-body">
        <div class="alert alert-error form-error" v-if="error" style="margin-bottom: 14px">
          <icon name="alert" :size="16" /><span>{{ error }}</span>
        </div>

        <div class="form-grid" style="margin-bottom: 14px">
          <div class="field product-picker">
            <label>Producto a traspasar <span class="req">*</span></label>

            <template v-if="!form.producto">
              <div class="search-wrap" style="max-width: none">
                <icon name="search" :size="16" />
                <input class="input" type="text" v-model="form.busqueda" placeholder="Buscar por código o descripción (Ej. DIS-002)…" autocomplete="off" />
              </div>
              <div v-if="dropdown" style="position: fixed; inset: 0; z-index: 25" @click="dropdown = false"></div>
              <div class="picker-dropdown" v-if="dropdown">
                <button v-for="p in resultados" :key="p.id" type="button" class="picker-option" @click="seleccionarProducto(p)">
                  <span style="min-width: 0">
                    <strong><span class="mono">{{ p.codigo }}</span> · {{ p.descripcion }}</strong>
                    <small>{{ p.familia }} · {{ money(p.precio) }}</small>
                  </span>
                  <span class="stock-inline">
                    <span v-for="s in p.stock" :key="s.sucursal_id" class="stock-chip" :class="claseStock(s.cantidad)" :title="s.sucursal">{{ siglas(s.sucursal) }} <b>{{ s.cantidad }}</b></span>
                  </span>
                </button>
                <div v-if="!resultados.length" class="picker-empty">{{ buscandoProd ? 'Buscando…' : 'No se encontraron productos con ese criterio.' }}</div>
              </div>
              <span class="hint">Escriba al menos 2 caracteres. Se muestran hasta 8 coincidencias con su stock por sucursal.</span>
            </template>

            <div v-else class="selected-product">
              <div style="min-width: 0">
                <div class="sp-code">{{ form.producto.codigo }}</div>
                <div class="sp-name">{{ form.producto.descripcion }}</div>
                <div class="sp-meta">{{ form.producto.familia }} · {{ money(form.producto.precio) }}</div>
                <div class="stock-inline" style="margin-top: 8px">
                  <span v-for="s in form.producto.stock" :key="s.sucursal_id" class="stock-chip" :class="claseStock(s.cantidad, s.sucursal_id === form.origen_id)">
                    {{ s.sucursal }} <b>{{ s.cantidad }}</b>
                  </span>
                </div>
              </div>
              <button class="btn btn-sm btn-outline" type="button" @click="quitarProducto"><icon name="x" :size="14" /> Cambiar producto</button>
            </div>
          </div>
        </div>

        <div class="form-grid cols-4">
          <div class="field">
            <label>Cantidad <span class="req">*</span></label>
            <input class="input" type="number" min="1" step="1" v-model.number="form.cantidad" />
            <span class="hint" v-if="form.producto">Disponible en origen: <b>{{ stockOrigen }}</b></span>
          </div>
          <div class="field">
            <label>Sucursal de origen <span class="req">*</span></label>
            <select class="select" v-model.number="form.origen_id">
              <option v-for="s in store.sucursales" :key="s.id" :value="s.id">{{ s.nombre }}</option>
            </select>
          </div>
          <div class="field">
            <label>Sucursal de destino <span class="req">*</span></label>
            <select class="select" v-model.number="form.destino_id">
              <option v-for="s in store.sucursales" :key="s.id" :value="s.id" :disabled="s.id === form.origen_id">{{ s.nombre }}{{ s.id === form.origen_id ? ' (misma sucursal)' : '' }}</option>
            </select>
          </div>
          <div class="field">
            <label>Quién envía el traspaso <span class="req">*</span></label>
            <input class="input" type="text" maxlength="120" v-model="form.enviado_por" placeholder="Nombre de quien envía" />
          </div>
          <div class="field">
            <label>Quién recibe el traspaso <span class="req">*</span></label>
            <input class="input" type="text" maxlength="120" v-model="form.recibido_por" placeholder="Nombre de quien recibe" />
          </div>
        </div>
      </div>
      <div class="card-foot">
        <button class="btn btn-ghost" type="button" :disabled="guardando" @click="quitarProducto(); form.recibido_por = ''; error = ''">Limpiar</button>
        <button class="btn btn-primary" type="button" :disabled="!puedeRegistrar" @click="registrar">
          <icon name="swap" :size="16" /> {{ guardando ? 'Registrando…' : 'Registrar traspaso' }}
        </button>
      </div>
    </section>

    <!-- Listado de traspasos -->
    <section class="card">
      <div class="card-head">
        <div>
          <div class="card-title">Traspasos registrados</div>
          <div class="card-sub">Estados: <b>En tránsito</b> (stock descontado de origen), <b>Recibido</b> (stock sumado a destino) y <b>Cancelado</b> (stock devuelto a origen).</div>
        </div>
        <span class="badge badge-neutral badge-lg">{{ lista.length }} traspaso(s)</span>
      </div>

      <div class="alert alert-error" v-if="errorLista" style="margin: 14px 20px">
        <icon name="alert" :size="16" /><span>{{ errorLista }}</span>
      </div>

      <div class="table-wrap" v-if="lista.length">
        <table class="table">
          <thead>
            <tr>
              <th>N°</th>
              <th>Fecha</th>
              <th>Producto</th>
              <th class="num">Cant.</th>
              <th>Recorrido</th>
              <th>Envía</th>
              <th>Recibe</th>
              <th>Estado</th>
              <th class="num">Acciones</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="t in lista" :key="t.id">
              <td class="mono strong nowrap">{{ codigoTraspaso(t) }}</td>
              <td class="nowrap">{{ fechaHora(t.creado_en) }}</td>
              <td>
                <div class="cell-main"><span class="mono" style="font-size: 12px">{{ t.producto_codigo }}</span> · {{ t.producto_descripcion }}</div>
              </td>
              <td class="num strong">{{ t.cantidad }}</td>
              <td class="nowrap">
                {{ t.origen }} <icon name="arrow-right" :size="13" style="vertical-align: -2px; color: var(--text-3)" /> {{ t.destino }}
              </td>
              <td class="nowrap">{{ t.enviado_por }}</td>
              <td class="nowrap">{{ t.recibido_por }}</td>
              <td>
                <span class="badge" :class="t.estado === 'RECIBIDO' ? 'badge-ok' : t.estado === 'EN_TRANSITO' ? 'badge-warn' : 'badge-danger'">
                  {{ t.estado === 'EN_TRANSITO' ? 'En tránsito' : t.estado === 'RECIBIDO' ? 'Recibido' : 'Cancelado' }}
                </span>
              </td>
              <td>
                <div class="actions" v-if="t.estado === 'EN_TRANSITO'">
                  <button class="btn btn-sm btn-primary" type="button" @click="pedirConfirmacion('recibir', t)"><icon name="check" :size="14" /> Recibir</button>
                  <button class="btn btn-sm btn-danger" type="button" @click="pedirConfirmacion('cancelar', t)">Cancelar</button>
                </div>
                <span v-else class="muted" style="font-size: 12px; display: block; text-align: right">—</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div v-else-if="!cargandoLista" class="empty">
        <icon name="swap" :size="34" />
        <h4>Aún no hay traspasos registrados</h4>
        <p>Use el formulario superior para enviar stock de una sucursal a otra.</p>
      </div>
      <div v-else class="empty"><icon name="clock" :size="28" /><p>Cargando traspasos…</p></div>
    </section>

    <!-- Confirmación de recibir / cancelar -->
    <Modal v-if="confirmar.abierto && confirmar.traspaso" tamano="modal-sm" titulo="" :bloqueado="confirmar.procesando" @cerrar="confirmar.abierto = false">
      <div class="modal-center">
        <div class="modal-icon" :class="confirmar.accion === 'recibir' ? 'ok' : 'danger'">
          <icon :name="confirmar.accion === 'recibir' ? 'check' : 'x'" :size="24" />
        </div>
        <h3 style="font-size: 17px; font-weight: 700">{{ confirmar.accion === 'recibir' ? '¿Confirmar recepción?' : '¿Cancelar el traspaso?' }}</h3>
        <p class="muted" style="margin-top: 6px; font-size: 13px">
          Traspaso <b>{{ codigoTraspaso(confirmar.traspaso) }}</b> · {{ confirmar.traspaso.cantidad }} unidad(es) de
          <b>{{ confirmar.traspaso.producto_codigo }}</b>.
          <template v-if="confirmar.accion === 'recibir'">El stock ingresará a <b>{{ confirmar.traspaso.destino }}</b>.</template>
          <template v-else>El stock será devuelto a <b>{{ confirmar.traspaso.origen }}</b> y el traspaso quedará cancelado.</template>
        </p>
      </div>
      <template #footer>
        <button class="btn btn-outline" type="button" :disabled="confirmar.procesando" @click="confirmar.abierto = false">Volver</button>
        <button class="btn" :class="confirmar.accion === 'recibir' ? 'btn-primary' : 'btn-danger-solid'" type="button" :disabled="confirmar.procesando" @click="ejecutarConfirmacion">
          {{ confirmar.procesando ? 'Procesando…' : (confirmar.accion === 'recibir' ? 'Sí, recibir' : 'Sí, cancelar traspaso') }}
        </button>
      </template>
    </Modal>
  </div>
  `};function Tb(e){const t=e.tipo==="COTIZACION",s={VENTA:"VENTA",PREVENTA:"PREVENTA",COTIZACION:"COTIZACIÓN"}[e.tipo]||e.tipo,n=e.cliente_nombre||"Consumidor Final",i=e.cliente_documento?`${e.cliente_tipo_documento||""} ${e.cliente_documento}`.trim():"",o=Number(e.total)||0,r=e.pagos||[],a=e.pagado??Se(r.reduce((f,p)=>f+Number(p.monto||0),0)),l=Se(Math.max(0,o-a)),u=(e.items||[]).map(f=>{const p=Number(f.descuento_pct)>0?`<br><span class="mini">Dto. ${zt(f.descuento_pct)}% s/ Bs ${zt(f.precio_unitario)}</span>`:"";return`<tr>
        <td class="c">${f.cantidad}</td>
        <td>${ht(f.codigo)}<br>${ht(f.descripcion)}${p}</td>
        <td class="r">${zt(f.precio_final)}</td>
        <td class="r">${zt(f.subtotal)}</td>
      </tr>`}).join(""),c=r.map(f=>`<div class="row"><span>${ht(f.metodo)}</span><span>Bs ${zt(f.monto)}</span></div>`).join(""),d=t?"":`<div class="line"></div>
       ${c||'<div class="row"><span>Sin pagos registrados</span><span>Bs 0.00</span></div>'}
       ${l>.009?`<div class="row b"><span>SALDO PENDIENTE</span><span>Bs ${zt(l)}</span></div>`:""}`;return`<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<title>${ht(e.numero)} · RepuestosFAlco</title>
<style>
  @page { size: 80mm auto; margin: 3mm; }
  * { box-sizing: border-box; }
  html, body { margin: 0; padding: 0; }
  body {
    width: 74mm; margin: 0 auto; color: #000; background: #fff;
    font-family: "Courier New", Courier, monospace; font-size: 10.5px; line-height: 1.32;
    -webkit-print-color-adjust: exact; print-color-adjust: exact;
  }
  .center { text-align: center; }
  .right { text-align: right; }
  .b { font-weight: bold; }
  .brand { font-size: 16px; font-weight: bold; letter-spacing: 1.5px; }
  .tag { font-size: 9px; letter-spacing: 0.4px; margin-top: 1px; }
  .doc { font-size: 12px; font-weight: bold; letter-spacing: 0.5px; margin-top: 5px; }
  .small { font-size: 9px; }
  .mini { font-size: 8.6px; }
  .line { border-top: 1px dashed #000; margin: 5px 0; height: 0; }
  .row { display: flex; justify-content: space-between; gap: 8px; padding: 0.6px 0; }
  .row span:last-child { text-align: right; white-space: nowrap; }
  table { width: 100%; border-collapse: collapse; table-layout: fixed; }
  th, td { padding: 1.6px 0; vertical-align: top; text-align: left; word-break: break-word; overflow-wrap: anywhere; }
  th { font-size: 9px; border-bottom: 1px solid #000; padding-bottom: 2.5px; text-transform: uppercase; }
  td.c, th.c { text-align: center; }
  td.r, th.r { text-align: right; white-space: nowrap; }
  th:nth-child(1), td:nth-child(1) { width: 9mm; }
  th:nth-child(3), td:nth-child(3) { width: 15mm; }
  th:nth-child(4), td:nth-child(4) { width: 17mm; }
  .totals { margin-top: 3px; }
  .totals .row span:first-child { color: #000; }
  .total { display: flex; justify-content: space-between; font-size: 14px; font-weight: bold; margin-top: 3px; padding-top: 3px; border-top: 1px solid #000; }
  .foot { margin-top: 7px; font-size: 9.5px; line-height: 1.45; }
  .legal { margin-top: 4px; font-size: 8px; color: #222; }
</style>
</head>
<body>
  <div class="center">
    <div class="brand">REPUESTOS FALCO</div>
    <div class="tag">REPUESTOS AUTOMOTRICES</div>
    <div class="small" style="margin-top:4px">Sucursal ${ht(e.sucursal||"")}</div>
    ${e.sucursal_direccion?`<div class="small">${ht(e.sucursal_direccion)}</div>`:""}
    ${e.sucursal_telefono?`<div class="small">Tel.: ${ht(e.sucursal_telefono)}</div>`:""}
    <div class="doc">${s} N° ${ht(e.numero)}</div>
  </div>
  <div class="line"></div>
  <div class="row"><span>Fecha:</span><span>${ht(fi(e.creado_en))}</span></div>
  <div class="row"><span>Cliente:</span><span>${ht(n)}</span></div>
  ${i?`<div class="row"><span>Documento:</span><span>${ht(i)}</span></div>`:""}
  ${e.credito?'<div class="row"><span>Condición:</span><span>CRÉDITO</span></div>':""}
  <div class="row"><span>Atendido por:</span><span>${ht(e.usuario_nombre||"")}</span></div>
  <div class="line"></div>
  <table>
    <thead>
      <tr><th class="c">Cant</th><th>Descripción</th><th class="r">P.Unit</th><th class="r">Importe</th></tr>
    </thead>
    <tbody>${u}</tbody>
  </table>
  <div class="line"></div>
  <div class="totals">
    <div class="row"><span>Subtotal</span><span>Bs ${zt(e.subtotal)}</span></div>
    ${Number(e.descuento)>0?`<div class="row"><span>Descuento</span><span>- Bs ${zt(e.descuento)}</span></div>`:""}
    <div class="total"><span>TOTAL</span><span>Bs ${zt(o)}</span></div>
  </div>
  ${d}
  ${e.observaciones?`<div class="line"></div><div class="small"><span class="b">Obs.:</span> ${ht(e.observaciones)}</div>`:""}
  <div class="line"></div>
  <div class="center foot">
    <div class="b">${t?"Cotización válida por 7 días":"¡Gracias por su compra!"}</div>
    <div>${t?"Los precios están sujetos a variación sin previo aviso.":"Conserve este comprobante para cualquier reclamo."}</div>
    <div class="legal">RepuestosFAlco · Sistema de Inventario<br>La Paz · Santa Cruz · El Alto</div>
  </div>
</body>
</html>`}function Fr(e){if(!e)return;const t=document.getElementById("falco-print-frame");t&&t.remove();const s=document.createElement("iframe");s.id="falco-print-frame",s.setAttribute("aria-hidden","true"),s.style.cssText="position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden;",s.srcdoc=Tb(e),s.onload=()=>{try{s.contentWindow.focus(),s.contentWindow.print()}catch(n){console.error("No se pudo abrir la impresión:",n)}},document.body.appendChild(s)}const Jl={venta:{tipo:"VENTA",titulo:"Nueva venta",subtitulo:"Busque los productos, aplique el descuento sobre el total, elija la forma de pago y emita el ticket de 80 mm. La venta descuenta stock de su sucursal.",boton:"Registrar venta",icono:"cart",exito:"¡Venta registrada correctamente!",rutaHistorial:"/documentos/ventas"},preventa:{tipo:"PREVENTA",titulo:"Preventa",subtitulo:"Reserve productos para un cliente con adelanto opcional. El descuento se aplica sobre el total y la preventa descuenta el stock de su sucursal hasta el cobro del saldo.",boton:"Registrar preventa",icono:"clock",exito:"¡Preventa registrada correctamente!",rutaHistorial:"/documentos/preventas"},cotizacion:{tipo:"COTIZACION",titulo:"Cotización",subtitulo:"Elabore un presupuesto para su cliente sin afectar el stock ni exigir pago. El descuento se aplica sobre el total y podrá cobrarla más adelante desde el historial.",boton:"Emitir cotización",icono:"file",exito:"¡Cotización emitida correctamente!",rutaHistorial:"/documentos/cotizaciones"}},rr={name:"Ventas",components:{Icon:Et,Modal:pi},props:{modo:{type:String,default:"venta"}},setup(e){const t=se(()=>Jl[e.modo]||Jl.venta),s=se(()=>t.value.tipo),n=se(()=>s.value!=="COTIZACION"),i=se(()=>s.value!=="COTIZACION"),o=se(()=>s.value==="VENTA"),r=se(()=>s.value==="PREVENTA"),a=se(()=>s.value==="COTIZACION"?"cotización":s.value==="PREVENTA"?"preventa":"venta"),l=40,u=F([]),c=F(!0),d=F(!1),f=F([]),p=F(0),y=F(0),g=F(0),k=F(null),I=F("codigo"),_=it({familia_id:"",grupo:"",descripcion:"",codigo:""});let v=0,S=null;function m(V){const H=new URLSearchParams;return H.set("pagina",String(V)),H.set("limite",String(l)),_.familia_id&&H.set("familia_id",String(_.familia_id)),_.grupo&&H.set("grupo",_.grupo),_.descripcion.trim()&&H.set("descripcion",_.descripcion.trim()),_.codigo.trim()&&H.set("codigo",_.codigo.trim()),H}async function E({append:V=!1}={}){if(V&&(c.value||d.value||u.value.length>=p.value))return;const H=V?v:++v,be=V?g.value+1:1;V?d.value=!0:(c.value=!0,d.value=!1,u.value=[],g.value=0,p.value=0);try{const Jt=m(be),Vt=await me("/productos/catalogo?"+Jt.toString());if(H!==v)return;u.value=V?u.value.concat(Vt.items||[]):Vt.items||[],g.value=Vt.pagina,p.value=Vt.total,y.value=Vt.totalActivos,f.value=Vt.grupos||[]}catch(Jt){H===v&&Y.toast(Jt.message,"error")}finally{H===v&&(c.value=!1,d.value=!1)}}He(f,V=>{_.grupo&&!V.includes(_.grupo)&&(_.grupo="")}),He([()=>_.familia_id,()=>_.grupo,()=>_.descripcion,()=>_.codigo],()=>{clearTimeout(S),S=setTimeout(()=>E(),240)}),bn(()=>clearTimeout(S));const w=se(()=>u.value);function C(V){const H=V?.target;H&&H.scrollTop+H.clientHeight>=H.scrollHeight-90&&E({append:!0})}function T(V){return bs(V,Y.usuario.sucursal_id)}const A=F(null),L=F(!1),x=F([]),M=F(""),R=F(!1),K=F(!1),z=F(!1),G=F(""),Z=it({tipo_cliente:"CLIENTE",tipo_documento:"CI",nro_documento:"",nombre:"",nombre_tienda:"",telefono:"",limite_credito:0}),ue=se(()=>{const V=M.value.trim();return V?x.value.filter(H=>Os(H.nombre,V)||Os(H.nro_documento,V)||Os(H.nombre_tienda,V)):x.value});async function oe(){L.value=!0,M.value="",K.value=!1,G.value="",R.value=!0;try{x.value=await me("/clientes")}catch(V){G.value=V.message}finally{R.value=!1}}function Ce(V){A.value=V,L.value=!1}function ae(){Object.assign(Z,{tipo_cliente:"CLIENTE",tipo_documento:"CI",nro_documento:"",nombre:"",nombre_tienda:"",telefono:"",limite_credito:0}),G.value="",K.value=!0}async function Tt(){if(G.value="",!Z.nombre.trim())return G.value="Ingrese el nombre del cliente.";if(!Z.nro_documento.trim())return G.value="Ingrese el N° de documento (NIT o CI).";z.value=!0;try{const V=await me("/clientes",{method:"POST",body:{tipo_cliente:Z.tipo_cliente,tipo_documento:Z.tipo_documento,nro_documento:Z.nro_documento.trim(),nombre:Z.nombre.trim(),nombre_tienda:Z.nombre_tienda,telefono:Z.telefono,limite_credito:Number(Z.limite_credito)||0}});x.value.unshift(V),A.value=V,L.value=!1,Y.toast(`Cliente ${V.nombre} registrado y seleccionado.`)}catch(V){G.value=V.message}finally{z.value=!1}}const Ve=F([]),_n=F("");function ks(V){const H=T(V);if(n.value&&H<=0){Y.toast(`Sin stock de ${V.codigo} en ${Y.usuario.sucursal_nombre}.`,"error");return}const be=Ve.value.find(Jt=>Jt.producto_id===V.id);if(be){if(n.value&&be.cantidad>=be.stockMax){Y.toast(`Solo hay ${be.stockMax} unidad(es) de ${V.codigo} en ${Y.usuario.sucursal_nombre}.`,"error");return}be.cantidad+=1;return}Ve.value.push({producto_id:V.id,codigo:V.codigo,descripcion:V.descripcion,precio_unitario:Se(Number(V.precio)),cantidad:1,stockMax:H})}function Ks(V,H){let be=parseInt(H.target.value,10);(!Number.isInteger(be)||be<1)&&(be=1),n.value&&be>V.stockMax&&(be=V.stockMax,Y.toast(`Stock máximo disponible de ${V.codigo}: ${V.stockMax} unidad(es).`,"error")),V.cantidad=be,H.target.value=be}function hi(V,H){let be=Se(Number(H.target.value));(!Number.isFinite(be)||be<0)&&(be=0),V.precio_unitario=be,H.target.value=be}function ds(V){Ve.value.splice(V,1)}const ft=F(0),At=F(0),h=F("monto"),b=se(()=>Ve.value.reduce((H,be)=>H+Math.round(be.precio_unitario*100)*be.cantidad,0)/100);function N(){const V=b.value;if(V<=0){ft.value=0,At.value=0,h.value="monto";return}if(h.value==="pct"){const H=Math.min(100,Math.max(0,Number(At.value)||0));At.value=H,ft.value=Se(V*H/100)}else{const H=Math.min(V,Math.max(0,Se(Number(ft.value)||0)));ft.value=H,At.value=Se(H/V*100)}}He(b,N);function $(V){let H=Se(Number(V.target.value));(!Number.isFinite(H)||H<0)&&(H=0),H>b.value&&(H=b.value,Y.toast("El descuento no puede superar el subtotal.","error")),h.value="monto",ft.value=H,At.value=b.value>0?Se(H/b.value*100):0,V.target.value=H}function O(V){let H=Number(V.target.value);(!Number.isFinite(H)||H<0)&&(H=0),H>100&&(H=100,Y.toast("El descuento máximo es 100 %.","error")),H=Se(H),h.value="pct",At.value=H,ft.value=Se(b.value*H/100),V.target.value=H}function D(){ft.value=0,At.value=0,h.value="monto"}const B=se(()=>{const V=ub(Ve.value,ft.value),H=new Map;Ve.value.forEach((Jt,Vt)=>H.set(Jt.producto_id,V.lineas[Vt]));const be=Ve.value.reduce((Jt,Vt)=>Jt+Vt.cantidad,0);return{subtotal:V.subtotal,descuento:V.descuento,total:V.total,unidades:be,lineas:H}});function U(V){return B.value.lineas.get(V.producto_id)||{descuento_pct:0,precio_final:V.precio_unitario,subtotal:Se(V.precio_unitario*V.cantidad)}}const j=se(()=>{const V=new Map;for(const H of Ve.value)V.set(H.producto_id,H.cantidad);return V}),P=F([{metodo:"EFECTIVO",monto:0}]),J=F(!0),q=F(!1),Q=se(()=>Se(P.value.reduce((V,H)=>V+(Number(H.monto)||0),0))),X=se(()=>Se(B.value.total-Q.value));He(()=>B.value.total,V=>{J.value&&P.value.length===1&&(P.value[0].monto=V)},{immediate:!0});function ce(){J.value=!1}function ge(V){r.value&&(q.value=!!V,q.value?(J.value=!1,P.value=[]):(J.value=!0,P.value=[{metodo:"EFECTIVO",monto:B.value.total}]))}function ve(){q.value||(J.value=!1,P.value.push({metodo:"EFECTIVO",monto:0}))}function ke(V){P.value.length>1&&P.value.splice(V,1),P.value.length===1&&(J.value=!0,P.value[0].monto=B.value.total)}function Ne(V){X.value<=0||(J.value=!1,P.value[V].monto=Se((Number(P.value[V].monto)||0)+X.value))}const rt=se(()=>{const V=B.value.total,H=Q.value;if(o.value)return H<V-.009?{clase:"warn",texto:`Falta por cubrir: ${ze(V-H)}`}:H>V+.009?{clase:"error",texto:`Los pagos exceden el total en ${ze(H-V)}`}:{clase:"ok",texto:"Pago completo: el total está cubierto."};if(q.value)return{clase:"warn",texto:`Preventa a crédito: sin adelanto · Saldo pendiente: ${ze(V)}`};if(H>V+.009)return{clase:"error",texto:`El adelanto excede el total en ${ze(H-V)}`};const be=Se(V-H);return be>.009?{clase:H>0?"ok":"warn",texto:H>0?`Adelanto de ${ze(H)} · Saldo pendiente: ${ze(be)}`:`Sin adelanto · Saldo pendiente: ${ze(V)}`}:{clase:"ok",texto:"Adelanto completo: la preventa no quedará con saldo pendiente."}}),De=F(!1),at=F(""),Ws=F(!1),$e=F(null),pt=se(()=>De.value||!Ve.value.length?!1:o.value?Math.abs(Q.value-B.value.total)<.01:r.value?Q.value<=B.value.total+.001:!0),mi=se(()=>De.value?"Procesando…":t.value.boton);function Sn(){Ve.value=[],A.value=null,_n.value="",D(),q.value=!1,J.value=!0,P.value=[{metodo:"EFECTIVO",monto:0}],at.value="",_.familia_id="",_.grupo="",_.descripcion="",_.codigo=""}async function ef(){if(pt.value){at.value="",De.value=!0;try{const V=await me("/documentos",{method:"POST",body:{tipo:s.value,cliente_id:A.value?A.value.id:null,items:Ve.value.map(H=>({producto_id:H.producto_id,cantidad:H.cantidad,precio_unitario:H.precio_unitario})),descuento_total:B.value.descuento,credito:r.value&&q.value,pagos:i.value&&!q.value?P.value.filter(H=>Number(H.monto)>0).map(H=>({metodo:H.metodo,monto:Se(Number(H.monto))})):[],observaciones:_n.value.trim()}});$e.value=V,Ws.value=!0,Sn(),await E()}catch(V){at.value=V.message,Y.toast(V.message,"error")}finally{De.value=!1}}}function La(){Ws.value=!1,$e.value=null}function tf(){Fr($e.value)}function sf(){const V=t.value.rutaHistorial;La(),As(V)}return Ge(()=>E()),{store:Y,cfg:t,tipo:s,controlaStock:n,conPagos:i,esVenta:o,esPreventa:r,etiquetaComprobante:a,productos:u,cargandoProductos:c,cargandoMas:d,busquedaTipo:I,filtros:_,grupos:f,productosVisibles:w,totalCoincidencias:p,totalActivos:y,resultadosRef:k,alDesplazarResultados:C,stockSucursal:T,agregarProducto:ks,resumenCarrito:j,cliente:A,clientesModal:L,clientes:x,clienteQ:M,cargandoClientes:R,clientesFiltrados:ue,mostrarNuevoCliente:K,guardandoCliente:z,errorCliente:G,nuevoCliente:Z,abrirClientes:oe,elegirCliente:Ce,nuevoClienteRapido:ae,guardarNuevoCliente:Tt,carrito:Ve,observaciones:_n,limpiar:Sn,totales:B,setCantidad:Ks,setPrecio:hi,quitarItem:ds,lineaDe:U,descuentoMonto:ft,descuentoPct:At,setDescuentoMonto:$,setDescuentoPct:O,pagos:P,pagoAuto:J,credito:q,setCredito:ge,sumPagos:Q,falta:X,pagoEditado:ce,agregarPago:ve,quitarPago:ke,completarPago:Ne,estadoPago:rt,guardando:De,errorGuardar:at,modalExito:Ws,docGuardado:$e,puedeGuardar:pt,textoBoton:mi,guardar:ef,cerrarExito:La,imprimirDoc:tf,irHistorial:sf,cargarProductos:E,money:ze,siglas:Ra,claseStock:qo,stockDe:bs}},template:`
  <div>
    <div class="page-head">
      <div>
        <h2>{{ cfg.titulo }}</h2>
        <p>{{ cfg.subtitulo }}</p>
      </div>
      <div class="head-actions">
        <span class="badge badge-navy badge-lg"><icon name="pin" :size="13" /> {{ store.usuario.sucursal_nombre }}</span>
        <button class="btn btn-outline btn-sm" type="button" @click="irHistorial"><icon name="receipt" :size="15" /> Ver historial</button>
      </div>
    </div>

    <!-- Busqueda de productos -->
    <section class="card">
      <div class="card-head">
        <div>
          <div class="card-title">Buscar producto</div>
          <div class="card-sub">Elija el tipo de búsqueda y filtre con los cuatro cuadros hasta encontrar el producto exacto. El stock se muestra por sucursal.</div>
        </div>
        <div class="seg" role="tablist" aria-label="Tipo de búsqueda">
          <button type="button" :class="{ active: busquedaTipo === 'familia' }" @click="busquedaTipo = 'familia'">Por familia</button>
          <button type="button" :class="{ active: busquedaTipo === 'codigo' }" @click="busquedaTipo = 'codigo'">Por código</button>
        </div>
      </div>
      <div class="card-body">
        <div class="filters-4">
          <div class="filter-box" :class="{ enfasis: busquedaTipo === 'familia' }">
            <label><span class="step">1</span> Familia</label>
            <select class="select" v-model="filtros.familia_id" aria-label="Filtrar por familia">
              <option value="">Todas las familias</option>
              <option v-for="f in store.familias" :key="f.id" :value="f.id">{{ f.nombre }}</option>
            </select>
          </div>
          <div class="filter-box">
            <label><span class="step">2</span> Grupo / medida</label>
            <select class="select" v-model="filtros.grupo" aria-label="Filtrar por grupo o medida">
              <option value="">Todos los grupos</option>
              <option v-for="g in grupos" :key="g" :value="g">{{ g }}</option>
            </select>
          </div>
          <div class="filter-box">
            <label><span class="step">3</span> Descripción</label>
            <input class="input" type="text" v-model="filtros.descripcion" placeholder="Ej. delantero, 215 mm…" aria-label="Filtrar por descripción" />
          </div>
          <div class="filter-box" :class="{ enfasis: busquedaTipo === 'codigo' }">
            <label><span class="step">4</span> Código</label>
            <input class="input mono" type="text" v-model="filtros.codigo" placeholder="Ej. DIS-001" aria-label="Filtrar por código" />
          </div>
        </div>

        <div class="results-scroll" ref="resultadosRef" @scroll.passive="alDesplazarResultados">
          <table class="table compact">
            <thead>
              <tr>
                <th>Código</th>
                <th>Descripción</th>
                <th>Familia</th>
                <th class="num">Precio</th>
                <th>Stock por sucursal</th>
                <th class="num">Acción</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="p in productosVisibles" :key="p.id">
                <td class="mono strong nowrap">{{ p.codigo }}</td>
                <td>
                  <div class="cell-main">{{ p.descripcion }}</div>
                  <div class="cell-sub" v-if="p.grupo">{{ p.grupo }}</div>
                </td>
                <td><span class="badge badge-neutral">{{ p.familia }}</span></td>
                <td class="num nowrap">{{ money(p.precio) }}</td>
                <td>
                  <div class="stock-inline">
                    <span v-for="s in p.stock" :key="s.sucursal_id" class="stock-chip" :class="claseStock(s.cantidad, s.sucursal_id === store.usuario.sucursal_id)" :title="s.sucursal">
                      {{ siglas(s.sucursal) }} <b>{{ s.cantidad }}</b>
                    </span>
                  </div>
                </td>
                <td>
                  <div class="actions">
                    <button class="btn btn-sm btn-primary" type="button" :disabled="controlaStock && stockSucursal(p) <= 0" :title="controlaStock && stockSucursal(p) <= 0 ? 'Sin stock en su sucursal' : 'Agregar al documento'" @click="agregarProducto(p)">
                      <icon name="plus" :size="14" /> {{ controlaStock && stockSucursal(p) <= 0 ? 'Sin stock' : 'Agregar' }}<span v-if="resumenCarrito.get(p.id)"> ({{ resumenCarrito.get(p.id) }})</span>
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
          <div v-if="!productosVisibles.length" class="empty" style="padding: 26px 16px">
            <icon name="search" :size="28" />
            <h4>Sin coincidencias</h4>
            <p>Pruebe limpiando algún filtro o buscando solo por código.</p>
          </div>
        </div>
        <div class="results-foot">
          <span>Mostrando <b>{{ productosVisibles.length }}</b> de <b>{{ totalCoincidencias }}</b> coincidencia(s) · <b>{{ totalActivos }}</b> productos activos.</span>
          <span v-if="cargandoProductos">Actualizando catálogo…</span>
          <span v-else-if="cargandoMas">Cargando más productos…</span>
          <span v-else>Stock de referencia: <b>{{ store.usuario.sucursal_nombre }}</b> (resaltado).</span>
        </div>
      </div>
    </section>

    <!-- Cliente -->
    <section class="card">
      <div class="card-body doc-client">
        <div style="min-width: 0">
          <div class="mini-label">Cliente del documento</div>
          <div class="client-line" v-if="cliente">
            <strong>{{ cliente.nombre }}</strong>
            <span class="muted">{{ cliente.tipo_documento }} {{ cliente.nro_documento }} · {{ cliente.tipo_cliente }}<template v-if="cliente.nombre_tienda"> · {{ cliente.nombre_tienda }}</template></span>
          </div>
          <div class="client-line" v-else>
            <strong>Consumidor Final</strong>
            <span class="muted">Sin registro · puede añadir un cliente si lo requiere</span>
          </div>
        </div>
        <div class="doc-client-actions">
          <button class="btn btn-outline btn-sm" type="button" @click="abrirClientes"><icon name="user-plus" :size="15" /> Añadir cliente</button>
          <button class="btn btn-ghost btn-sm" type="button" v-if="cliente" @click="cliente = null">Quitar cliente</button>
        </div>
      </div>
    </section>

    <!-- Detalle del documento -->
    <section class="card">
      <div class="card-head">
        <div>
          <div class="card-title">Detalle de la {{ etiquetaComprobante }}</div>
          <div class="card-sub">Edite la cantidad y el precio unitario de cada producto. El descuento se aplica una sola vez sobre el total y se reparte automáticamente entre todos los productos.</div>
        </div>
        <span class="badge badge-neutral badge-lg">{{ totales.unidades }} unidad(es)</span>
      </div>

      <div class="table-wrap" v-if="carrito.length">
        <table class="table cart-table">
          <thead>
            <tr>
              <th>Código</th>
              <th>Descripción</th>
              <th>Stock {{ siglas(store.usuario.sucursal_nombre) }}</th>
              <th class="num">Cantidad</th>
              <th class="num">Precio unitario (Bs)</th>
              <th class="num">Desc. asignado</th>
              <th class="num">P. final (Bs)</th>
              <th class="num">Subtotal</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(item, idx) in carrito" :key="item.producto_id">
              <td class="mono strong nowrap">{{ item.codigo }}</td>
              <td class="cell-desc">
                <strong>{{ item.descripcion }}</strong>
                <small v-if="controlaStock">Stock máximo en {{ store.usuario.sucursal_nombre }}: {{ item.stockMax }}</small>
                <small v-else>La cotización no descuenta stock</small>
              </td>
              <td>
                <span v-if="controlaStock" class="stock-chip" :class="claseStock(item.stockMax, true)">{{ siglas(store.usuario.sucursal_nombre) }} <b>{{ item.stockMax }}</b></span>
                <span v-else class="badge badge-neutral">Sin control</span>
              </td>
              <td class="num">
                <input class="cell-input" type="number" min="1" step="1" :max="controlaStock ? item.stockMax : null" :value="item.cantidad" aria-label="Cantidad" @change="setCantidad(item, $event)" />
              </td>
              <td class="num">
                <input class="cell-input" type="number" min="0" step="0.01" :value="item.precio_unitario" aria-label="Precio unitario" @change="setPrecio(item, $event)" />
              </td>
              <td class="num nowrap">
                <span class="line-discount" :class="{ zero: !lineaDe(item).descuento_pct }">{{ lineaDe(item).descuento_pct ? lineaDe(item).descuento_pct + ' %' : '—' }}</span>
              </td>
              <td class="num nowrap strong">{{ money(lineaDe(item).precio_final) }}</td>
              <td class="num cell-subtotal">{{ money(lineaDe(item).subtotal) }}</td>
              <td>
                <button class="icon-btn danger" type="button" title="Quitar producto" aria-label="Quitar producto" @click="quitarItem(idx)"><icon name="trash" :size="16" /></button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div v-else class="empty">
        <icon name="cart" :size="34" />
        <h4>El detalle está vacío</h4>
        <p>Busque un producto en la parte superior y presione "Agregar" para incluirlo en la {{ etiquetaComprobante }}.</p>
      </div>
    </section>

    <!-- Cobro y totales -->
    <div class="checkout">
      <div>
        <section class="card" v-if="conPagos">
          <div class="card-head">
            <div>
              <div class="card-title">Formas de pago</div>
              <div class="card-sub">{{ esVenta ? 'El monto ya está completo con el total del documento: solo elija el método de pago (QR, efectivo o cheque). Para pagos combinados añada otra forma de pago.' : credito ? 'Preventa a crédito: no se exige adelanto. El total queda como saldo pendiente para cobrarlo después desde el historial.' : 'El monto se completa con el total: elija el método de pago. Si el cliente entrega solo una parte, reduzca el monto como adelanto; puede combinar formas de pago.' }}</div>
            </div>
            <div class="toolbar">
              <div class="seg" v-if="esPreventa" role="group" aria-label="Condición de la preventa">
                <button type="button" :class="{ active: !credito }" @click="setCredito(false)">Con adelanto</button>
                <button type="button" :class="{ active: credito }" @click="setCredito(true)">Crédito</button>
              </div>
              <button v-if="!credito" class="btn btn-outline btn-sm" type="button" @click="agregarPago"><icon name="plus" :size="14" /> Añadir forma de pago</button>
            </div>
          </div>
          <div class="card-body">
            <div class="pay-status warn" v-if="credito">
              <icon name="info" :size="15" />
              <span>Preventa a crédito: sin adelanto. Saldo pendiente de <b>{{ money(totales.total) }}</b>; se cobra desde Procesos > Historial > Preventas.</span>
            </div>
            <template v-else>
              <div class="pay-row" v-for="(p, i) in pagos" :key="i">
                <select class="select" v-model="p.metodo" aria-label="Método de pago">
                  <option value="QR">QR</option>
                  <option value="EFECTIVO">Efectivo</option>
                  <option value="CHEQUE">Cheque</option>
                </select>
                <input class="input" type="number" min="0" step="0.01" v-model.number="p.monto" placeholder="Monto en Bs" aria-label="Monto" @input="pagoEditado" />
                <button class="btn btn-outline btn-sm" type="button" :disabled="falta <= 0" title="Completar el monto restante" @click="completarPago(i)">Resto</button>
                <button class="icon-btn danger" type="button" :disabled="pagos.length === 1" title="Quitar forma de pago" aria-label="Quitar forma de pago" @click="quitarPago(i)"><icon name="trash" :size="15" /></button>
              </div>
              <div class="pay-status" :class="estadoPago.clase">
                <icon name="info" :size="15" /> <span>{{ estadoPago.texto }}</span>
              </div>
            </template>
          </div>
        </section>

        <section class="card">
          <div class="card-body">
            <div class="field">
              <label>Observaciones (opcional)</label>
              <textarea class="textarea" rows="2" maxlength="300" v-model="observaciones" placeholder="Notas que se imprimirán en el comprobante…"></textarea>
            </div>
          </div>
        </section>
      </div>

      <aside class="card summary-card">
        <div class="card-body">
          <div class="mini-label">Resumen de la {{ etiquetaComprobante }}</div>
          <div class="summary-row"><span>Subtotal</span><span>{{ money(totales.subtotal) }}</span></div>
          <div class="summary-row summary-discount">
            <span>Descuento total</span>
            <div class="discount-editor">
              <div class="input-suffix">
                <input class="cell-input pct" type="number" min="0" max="100" step="0.01" :value="descuentoPct" aria-label="Descuento total en porcentaje" @change="setDescuentoPct($event)" />
                <span>%</span>
              </div>
              <div class="input-suffix">
                <input class="cell-input" type="number" min="0" :max="totales.subtotal" step="0.01" :value="descuentoMonto" aria-label="Descuento total en bolivianos" @change="setDescuentoMonto($event)" />
                <span>Bs</span>
              </div>
            </div>
          </div>
          <div class="summary-total"><span>TOTAL</span><span>{{ money(totales.total) }}</span></div>
          <p class="summary-hint" v-if="totales.descuento > 0"><icon name="info" :size="13" /> <span>El descuento de <b>{{ money(totales.descuento) }}</b> ya está repartido entre los {{ carrito.length }} producto(s).</span></p>

          <template v-if="esPreventa">
            <div class="summary-row"><span>Condición</span><span>{{ credito ? 'Crédito' : 'Con adelanto' }}</span></div>
            <div class="summary-row"><span>Adelanto recibido</span><span>{{ money(sumPagos) }}</span></div>
            <div class="summary-row"><span>Saldo pendiente</span><span>{{ money(Math.max(0, totales.total - sumPagos)) }}</span></div>
          </template>

          <div class="alert alert-error" v-if="errorGuardar">
            <icon name="alert" :size="16" /><span>{{ errorGuardar }}</span>
          </div>

          <button class="btn btn-primary btn-block btn-lg" type="button" :disabled="!puedeGuardar" @click="guardar">
            <icon :name="cfg.icono" :size="17" /> {{ textoBoton }}
          </button>
          <button class="btn btn-ghost btn-block" type="button" :disabled="guardando || (!carrito.length && !cliente)" @click="limpiar">Cancelar / limpiar</button>

          <p class="summary-note" v-if="esVenta"><icon name="info" :size="13" /> <span>La venta descuenta el stock de <b>{{ store.usuario.sucursal_nombre }}</b> y permite imprimir el ticket de 80 mm al guardar.</span></p>
          <p class="summary-note" v-if="esPreventa"><icon name="info" :size="13" /> <span>{{ credito ? 'Preventa a crédito: descuenta y reserva el stock; el saldo total se cobra luego desde el historial.' : 'La preventa descuenta y reserva el stock. El saldo se cobra luego desde el historial.' }}</span></p>
          <p class="summary-note" v-if="!conPagos"><icon name="info" :size="13" /> <span>La cotización no descuenta stock ni registra pagos. Podrá cobrarla desde el historial de cotizaciones.</span></p>
        </div>
      </aside>
    </div>

    <!-- Modal: seleccionar / crear cliente -->
    <Modal v-if="clientesModal" titulo="Seleccionar cliente" subtitulo="Busque un cliente registrado o cree uno nuevo sin salir de la venta." tamano="modal-lg" :bloqueado="guardandoCliente" @cerrar="clientesModal = false">
      <div class="alert alert-error form-error" v-if="errorCliente" style="margin-bottom: 12px">
        <icon name="alert" :size="16" /><span>{{ errorCliente }}</span>
      </div>

      <template v-if="!mostrarNuevoCliente">
        <div class="toolbar">
          <div class="search-wrap" style="max-width: none">
            <icon name="search" :size="16" />
            <input class="input" type="search" v-model="clienteQ" placeholder="Buscar por nombre, documento o tienda…" />
          </div>
          <button class="btn btn-primary" type="button" @click="nuevoClienteRapido"><icon name="user-plus" :size="16" /> Nuevo cliente</button>
        </div>

        <div class="client-list" v-if="clientesFiltrados.length">
          <button class="client-option" type="button" v-for="c in clientesFiltrados" :key="c.id" @click="elegirCliente(c)">
            <span style="min-width: 0">
              <strong>{{ c.nombre }} <span class="badge badge-neutral" style="margin-left: 6px; vertical-align: 1px">{{ c.tipo_cliente }}</span></strong>
              <small>{{ c.tipo_documento }} {{ c.nro_documento }}<template v-if="c.nombre_tienda"> · {{ c.nombre_tienda }}</template><template v-if="c.telefono"> · Tel. {{ c.telefono }}</template> · Crédito {{ money(c.limite_credito) }}</small>
            </span>
            <icon name="chevron-right" :size="16" style="color: var(--text-3)" />
          </button>
        </div>
        <div v-else class="empty" style="padding: 24px 10px">
          <icon name="users" :size="28" />
          <p>{{ cargandoClientes ? 'Cargando clientes…' : 'No se encontraron clientes con ese criterio.' }}</p>
        </div>

        <div class="card-foot" style="margin: 16px -22px -20px; border-radius: 0 0 15px 15px">
          <button class="btn btn-outline" type="button" @click="cerrarClientesYFinal">Usar Consumidor Final</button>
        </div>
      </template>

      <form v-else @submit.prevent="guardarNuevoCliente" autocomplete="off">
        <div class="form-grid cols-2">
          <div class="field">
            <label>Tipo de cliente <span class="req">*</span></label>
            <select class="select" v-model="nuevoCliente.tipo_cliente">
              <option value="TIENDA">Tienda</option>
              <option value="CLIENTE">Cliente</option>
              <option value="TALLER">Taller</option>
            </select>
          </div>
          <div class="field">
            <label>Tipo de documento <span class="req">*</span></label>
            <select class="select" v-model="nuevoCliente.tipo_documento">
              <option value="NIT">NIT</option>
              <option value="CI">CI</option>
            </select>
          </div>
          <div class="field">
            <label>N° de documento <span class="req">*</span></label>
            <input class="input" type="text" maxlength="30" v-model="nuevoCliente.nro_documento" placeholder="Ej. 1020304050" />
          </div>
          <div class="field">
            <label>Nombre del cliente <span class="req">*</span></label>
            <input class="input" type="text" maxlength="150" v-model="nuevoCliente.nombre" placeholder="Ej. Juan Pérez" />
          </div>
          <div class="field">
            <label>Nombre de tienda o taller</label>
            <input class="input" type="text" maxlength="150" v-model="nuevoCliente.nombre_tienda" placeholder="Opcional" />
          </div>
          <div class="field">
            <label>N° de teléfono</label>
            <input class="input" type="tel" maxlength="30" v-model="nuevoCliente.telefono" placeholder="Ej. 71234567" />
          </div>
          <div class="field">
            <label>Límite de crédito (Bs)</label>
            <input class="input" type="number" min="0" step="0.01" v-model.number="nuevoCliente.limite_credito" placeholder="0.00" />
          </div>
        </div>
        <div style="display: flex; justify-content: flex-end; gap: 10px; margin-top: 18px">
          <button class="btn btn-outline" type="button" :disabled="guardandoCliente" @click="mostrarNuevoCliente = false">Volver al listado</button>
          <button class="btn btn-primary" type="submit" :disabled="guardandoCliente">
            <icon name="check" :size="16" /> {{ guardandoCliente ? 'Guardando…' : 'Guardar y seleccionar' }}
          </button>
        </div>
      </form>
    </Modal>

    <!-- Modal: documento registrado -->
    <Modal v-if="modalExito && docGuardado" tamano="modal-sm" titulo="" :bloqueado="false" @cerrar="cerrarExito">
      <div class="modal-center">
        <div class="modal-icon ok"><icon name="check" :size="26" /></div>
        <h3 style="font-size: 18px; font-weight: 750">{{ cfg.exito }}</h3>
        <p class="muted" style="margin-top: 6px; font-size: 13px">
          Documento <b class="mono">{{ docGuardado.numero }}</b> · Total <b>{{ money(docGuardado.total) }}</b>
          <template v-if="docGuardado.tipo !== 'COTIZACION' && docGuardado.saldo > 0"><br /><span v-if="docGuardado.credito">Preventa a crédito · </span>Saldo pendiente: <b>{{ money(docGuardado.saldo) }}</b></template>
        </p>
        <div class="detail-head" style="justify-content: center; margin-top: 16px; margin-bottom: 0; font-size: 12.5px">
          <span><icon name="pin" :size="14" style="vertical-align: -2px" /> {{ docGuardado.sucursal }}</span>
          <span>·</span>
          <span>{{ docGuardado.items.length }} ítem(s)</span>
        </div>
      </div>
      <template #footer>
        <button class="btn btn-outline" type="button" @click="irHistorial">Ver historial</button>
        <button class="btn btn-primary" type="button" @click="imprimirDoc"><icon name="printer" :size="16" /> Imprimir ticket 80 mm</button>
        <button class="btn btn-ghost" type="button" @click="cerrarExito">Cerrar</button>
      </template>
    </Modal>
  </div>
  `,methods:{cerrarClientesYFinal(){this.cliente=null,this.clientesModal=!1}}},Yl={ventas:{tipoDoc:"VENTA",ruta:"/documentos/ventas",label:"Ventas",titulo:"Historial de ventas",singular:"venta",subtitulo:"Consulte las ventas registradas, reimprima el ticket de 80 mm o anule una operación devolviendo el stock."},preventas:{tipoDoc:"PREVENTA",ruta:"/documentos/preventas",label:"Preventas",titulo:"Historial de preventas",singular:"preventa",subtitulo:"Las preventas descuentan stock al registrarse. Desde aquí puede cobrar el saldo pendiente o anular la preventa."},cotizaciones:{tipoDoc:"COTIZACION",ruta:"/documentos/cotizaciones",label:"Cotizaciones",titulo:"Historial de cotizaciones",singular:"cotización",subtitulo:"Las cotizaciones no afectan el stock. Al cobrarlas se descuenta el stock, se registran los pagos y se emite el ticket."}},Ab=[{tipo:"ventas",label:"Ventas",ruta:"/documentos/ventas",icono:"cart"},{tipo:"preventas",label:"Preventas",ruta:"/documentos/preventas",icono:"clock"},{tipo:"cotizaciones",label:"Cotizaciones",ruta:"/documentos/cotizaciones",icono:"file"}],ar={name:"Documentos",components:{Icon:Et,Modal:pi},props:{tipo:{type:String,default:"ventas"}},setup(e){const t=se(()=>Yl[e.tipo]||Yl.ventas),s=F([]),n=F(!0),i=F(""),o=F("");let r=null;const a=F(null),l=F(!1),u=F(null),c=F(!1),d=it({abierto:!1,doc:null,pagos:[{metodo:"EFECTIVO",monto:""}],procesando:!1,error:""}),f=F(null);async function p(){n.value=!0,i.value="";try{s.value=await me(`/documentos?tipo=${t.value.tipoDoc}&q=${encodeURIComponent(o.value.trim())}`)}catch(M){i.value=M.message}finally{n.value=!1}}He(o,()=>{clearTimeout(r),r=setTimeout(p,280)}),He(()=>e.tipo,()=>{o.value="",a.value=null,u.value=null,d.abierto=!1,p()});const y=M=>M.estado==="PENDIENTE"||M.estado==="COTIZADA";async function g(M){l.value=!0;try{a.value=await me(`/documentos/${M.id}`),a.value._cargando=!1}catch(R){Y.toast(R.message,"error")}finally{l.value=!1}}function k(M){Fr(M)}async function I(){if(u.value){c.value=!0;try{const M=await me(`/documentos/${u.value.id}/anular`,{method:"POST"});Y.toast(M.tipo==="COTIZACION"?`Cotización ${M.numero} anulada.`:`${Kl[M.tipo]} ${M.numero} anulada. El stock fue devuelto a ${M.sucursal}.`),u.value=null,a.value=null,await p()}catch(M){Y.toast(M.message,"error")}finally{c.value=!1}}}const _=se(()=>d.doc?Se(Math.max(0,Number(d.doc.total)-Number(d.doc.pagado||0))):0),v=se(()=>Se(d.pagos.reduce((M,R)=>M+(Number(R.monto)||0),0))),S=se(()=>Se(_.value-v.value)),m=se(()=>{const M=_.value,R=v.value;return R<M-.009?{clase:"warn",texto:`Falta por cubrir: ${ze(M-R)}`}:R>M+.009?{clase:"error",texto:`Los pagos exceden el saldo en ${ze(R-M)}`}:{clase:"ok",texto:"Monto completo: el saldo está cubierto."}});async function E(M){try{const R=await me(`/documentos/${M.id}`);d.doc=R;const K=Se(Math.max(0,Number(R.total)-Number(R.pagado||0)));d.pagos=[{metodo:"EFECTIVO",monto:K}],d.error="",d.abierto=!0}catch(R){Y.toast(R.message,"error")}}function w(){d.pagos.push({metodo:"EFECTIVO",monto:""})}function C(M){d.pagos.length>1&&d.pagos.splice(M,1)}function T(M){S.value<=0||(d.pagos[M].monto=Se((Number(d.pagos[M].monto)||0)+S.value))}async function A(){if(d.doc){if(d.error="",Math.abs(v.value-_.value)>.009){d.error=`Los pagos deben sumar exactamente ${ze(_.value)}.`;return}d.procesando=!0;try{const M=await me(`/documentos/${d.doc.id}/confirmar`,{method:"POST",body:{pagos:d.pagos.filter(R=>Number(R.monto)>0).map(R=>({metodo:R.metodo,monto:Se(Number(R.monto))}))}});d.abierto=!1,d.doc=null,a.value=null,f.value=M,await p()}catch(M){d.error=M.message}finally{d.procesando=!1}}}function L(){f.value=null}function x(){Fr(f.value)}return Ge(p),{store:Y,cfg:t,tabs:Ab,lista:s,cargando:n,error:i,q:o,detalle:a,cargandoDetalle:l,docAnular:u,anulando:c,cobro:d,exito:f,saldoCobro:_,sumCobro:v,faltaCobro:S,estadoCobro:m,puedeCobrar:y,cargar:p,verDetalle:g,imprimir:k,confirmarAnulacion:I,abrirCobro:E,agregarPagoCobro:w,quitarPagoCobro:C,completarPagoCobro:T,ejecutarCobro:A,cerrarExito:L,imprimirExito:x,navegar:As,fechaHora:fi,money:ze,TIPO_DOC_LABEL:Kl,ESTADO_LABEL:Zd,ESTADO_CLASE:Qd}},template:`
  <div>
    <div class="page-head">
      <div>
        <h2>{{ cfg.titulo }}</h2>
        <p>{{ cfg.subtitulo }}</p>
      </div>
      <div class="head-actions">
        <button class="btn btn-outline" type="button" @click="navegar('/ventas/nueva')"><icon name="plus" :size="16" /> Nueva venta</button>
      </div>
    </div>

    <div class="tabs">
      <button v-for="t in tabs" :key="t.tipo" type="button" class="tab" :class="{ active: cfg.tipoDoc === (t.tipo === 'ventas' ? 'VENTA' : t.tipo === 'preventas' ? 'PREVENTA' : 'COTIZACION') }" @click="navegar(t.ruta)">
        <icon :name="t.icono" :size="15" /> {{ t.label }}
      </button>
    </div>

    <section class="card">
      <div class="card-head">
        <div class="search-wrap">
          <icon name="search" :size="16" />
          <input class="input" type="search" v-model="q" placeholder="Buscar por número (Ej. V-000001) o cliente…" />
        </div>
        <div class="toolbar">
          <span class="badge badge-neutral badge-lg">{{ lista.length }} documento(s)</span>
          <button class="btn btn-sm btn-outline" type="button" @click="cargar"><icon name="refresh" :size="14" /> Actualizar</button>
        </div>
      </div>

      <div class="alert alert-error" v-if="error" style="margin: 14px 20px">
        <icon name="alert" :size="16" /><span>{{ error }}</span>
      </div>

      <div class="table-wrap" v-if="lista.length">
        <table class="table">
          <thead>
            <tr>
              <th>Número</th>
              <th>Fecha</th>
              <th>Cliente</th>
              <th>Sucursal</th>
              <th class="num">Total</th>
              <th class="num">Pagado</th>
              <th>Estado</th>
              <th class="num">Acciones</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="doc in lista" :key="doc.id" :class="{ 'row-muted': doc.estado === 'ANULADA' }">
              <td class="mono strong nowrap">{{ doc.numero }}<div class="cell-sub" style="font-family: var(--font)">{{ doc.items }} ítem(s)</div></td>
              <td class="nowrap">{{ fechaHora(doc.creado_en) }}</td>
              <td>
                <div class="cell-main">{{ doc.cliente }}</div>
                <div class="cell-sub" v-if="doc.cliente_documento">{{ doc.cliente_tipo_documento }} {{ doc.cliente_documento }}</div>
              </td>
              <td class="nowrap">{{ doc.sucursal }}</td>
              <td class="num strong">{{ money(doc.total) }}</td>
              <td class="num">{{ money(doc.pagado) }}</td>
              <td>
                <span class="badge" :class="ESTADO_CLASE[doc.estado]">{{ ESTADO_LABEL[doc.estado] }}</span>
                <span v-if="doc.credito" class="badge badge-gold" style="margin-left: 4px">Crédito</span>
              </td>
              <td>
                <div class="actions">
                  <button class="btn btn-sm btn-outline" type="button" @click="verDetalle(doc)"><icon name="eye" :size="14" /> Ver</button>
                  <button v-if="puedeCobrar(doc)" class="btn btn-sm btn-gold" type="button" @click="abrirCobro(doc)"><icon name="wallet" :size="14" /> Cobrar</button>
                  <button class="icon-btn" type="button" title="Imprimir ticket 80 mm" aria-label="Imprimir" @click="imprimir(doc)"><icon name="printer" :size="16" /></button>
                  <button v-if="doc.estado !== 'ANULADA'" class="icon-btn danger" type="button" title="Anular documento" aria-label="Anular" @click="docAnular = doc"><icon name="trash" :size="16" /></button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div v-else-if="!cargando" class="empty">
        <icon name="receipt" :size="34" />
        <h4>No hay {{ cfg.label.toLowerCase() }} para mostrar</h4>
        <p>{{ q ? 'No hay documentos que coincidan con la búsqueda.' : 'Cuando registre ' + cfg.label.toLowerCase() + ' aparecerán en este historial.' }}</p>
      </div>
      <div v-else class="empty"><icon name="clock" :size="28" /><p>Cargando historial…</p></div>
    </section>

    <!-- Detalle del documento -->
    <Modal v-if="detalle" tamano="modal-lg" :titulo="TIPO_DOC_LABEL[detalle.tipo] + ' ' + detalle.numero" :subtitulo="'Registrado el ' + fechaHora(detalle.creado_en) + ' en ' + detalle.sucursal" @cerrar="detalle = null">
      <div class="detail-head">
        <div>
          <div class="mini-label">Comprobante</div>
          <div class="detail-num">{{ detalle.numero }}</div>
        </div>
        <div class="toolbar">
          <span v-if="detalle.credito" class="badge badge-gold badge-lg">Crédito</span>
          <span class="badge badge-lg" :class="ESTADO_CLASE[detalle.estado]">{{ ESTADO_LABEL[detalle.estado] }}</span>
        </div>
      </div>

      <div class="detail-meta">
        <div>
          <div class="mini-label">Cliente</div>
          <b>{{ detalle.cliente_nombre || 'Consumidor Final' }}</b>
          <span class="muted" v-if="detalle.cliente_documento"> · {{ detalle.cliente_tipo_documento }} {{ detalle.cliente_documento }}</span>
        </div>
        <div>
          <div class="mini-label">Atendido por</div>
          {{ detalle.usuario_nombre }} <span class="muted">· Sucursal {{ detalle.sucursal }}</span>
        </div>
        <div v-if="detalle.observaciones" style="grid-column: 1 / -1">
          <div class="mini-label">Observaciones</div>
          {{ detalle.observaciones }}
        </div>
      </div>

      <div class="table-wrap" style="border: 1px solid var(--border); border-radius: 10px">
        <table class="table compact">
          <thead>
            <tr><th class="num">Cant.</th><th>Producto</th><th class="num">P. unitario</th><th class="num">Desc. %</th><th class="num">P. final</th><th class="num">Importe</th></tr>
          </thead>
          <tbody>
            <tr v-for="it in detalle.items" :key="it.id">
              <td class="num">{{ it.cantidad }}</td>
              <td><span class="mono strong">{{ it.codigo }}</span> · {{ it.descripcion }}</td>
              <td class="num">{{ money(it.precio_unitario) }}</td>
              <td class="num">{{ Number(it.descuento_pct) > 0 ? it.descuento_pct + ' %' : '—' }}</td>
              <td class="num">{{ money(it.precio_final) }}</td>
              <td class="num strong">{{ money(it.subtotal) }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="totals-mini">
        <div class="summary-row"><span>Subtotal</span><span>{{ money(detalle.subtotal) }}</span></div>
        <div class="summary-row"><span>Descuento</span><span class="discount">− {{ money(detalle.descuento) }}</span></div>
        <div v-if="detalle.credito" class="summary-row"><span>Condición</span><span>Crédito</span></div>
        <div class="summary-total"><span>TOTAL</span><span>{{ money(detalle.total) }}</span></div>
        <template v-if="detalle.tipo !== 'COTIZACION'">
          <div class="summary-row"><span>Pagado</span><span>{{ money(detalle.pagado) }}</span></div>
          <div class="summary-row" v-if="detalle.saldo > 0"><span>Saldo pendiente</span><span class="text-danger">{{ money(detalle.saldo) }}</span></div>
        </template>
      </div>

      <template v-if="detalle.pagos.length">
        <div class="mini-label" style="margin-top: 14px">Formas de pago registradas</div>
        <div class="pay-list">
          <span class="pay-pill" v-for="p in detalle.pagos" :key="p.id">{{ p.metodo }} <b>{{ money(p.monto) }}</b></span>
        </div>
      </template>

      <template #footer>
        <button v-if="detalle.estado !== 'ANULADA'" class="btn btn-danger" type="button" @click="docAnular = detalle"><icon name="trash" :size="15" /> Anular</button>
        <button class="btn btn-outline" type="button" @click="imprimir(detalle)"><icon name="printer" :size="16" /> Imprimir 80 mm</button>
        <button v-if="puedeCobrar(detalle)" class="btn btn-gold" type="button" @click="abrirCobro(detalle)"><icon name="wallet" :size="16" /> {{ detalle.tipo === 'PREVENTA' ? 'Cobrar saldo' : 'Cobrar cotización' }}</button>
        <button class="btn btn-ghost" type="button" @click="detalle = null">Cerrar</button>
      </template>
    </Modal>

    <!-- Confirmar anulacion -->
    <Modal v-if="docAnular" tamano="modal-sm" titulo="" :bloqueado="anulando" @cerrar="docAnular = null">
      <div class="modal-center">
        <div class="modal-icon danger"><icon name="alert" :size="24" /></div>
        <h3 style="font-size: 17px; font-weight: 700">¿Anular {{ TIPO_DOC_LABEL[docAnular.tipo].toLowerCase() }} {{ docAnular.numero }}?</h3>
        <p class="muted" style="margin-top: 6px; font-size: 13px">
          <template v-if="docAnular.tipo === 'COTIZACION'">La cotización quedará marcada como anulada. No se modifica el stock.</template>
          <template v-else>El documento quedará anulado y las unidades vendidas serán devueltas al stock de <b>{{ docAnular.sucursal }}</b>.</template>
          Esta acción no se puede deshacer.
        </p>
      </div>
      <template #footer>
        <button class="btn btn-outline" type="button" :disabled="anulando" @click="docAnular = null">Volver</button>
        <button class="btn btn-danger-solid" type="button" :disabled="anulando" @click="confirmarAnulacion">
          <icon name="trash" :size="15" /> {{ anulando ? 'Anulando…' : 'Sí, anular' }}
        </button>
      </template>
    </Modal>

    <!-- Cobrar preventa / cotizacion -->
    <Modal v-if="cobro.abierto && cobro.doc" :titulo="cobro.doc.tipo === 'PREVENTA' ? 'Cobrar saldo de la preventa' : 'Cobrar cotización'" :subtitulo="cobro.doc.numero + ' · ' + (cobro.doc.cliente_nombre || 'Consumidor Final')" :bloqueado="cobro.procesando" @cerrar="cobro.abierto = false">
      <div class="alert alert-error form-error" v-if="cobro.error" style="margin-bottom: 14px">
        <icon name="alert" :size="16" /><span>{{ cobro.error }}</span>
      </div>

      <div class="detail-head" style="margin-bottom: 14px">
        <div>
          <div class="mini-label">Total del documento</div>
          <b style="font-size: 16px">{{ money(cobro.doc.total) }}</b>
        </div>
        <div>
          <div class="mini-label">Ya pagado</div>
          <b style="font-size: 14px">{{ money(cobro.doc.pagado) }}</b>
        </div>
        <div>
          <div class="mini-label">Saldo a cobrar</div>
          <b style="font-size: 16px; color: var(--navy-800)">{{ money(saldoCobro) }}</b>
        </div>
      </div>

      <div class="alert alert-warn" v-if="cobro.doc.tipo === 'COTIZACION'" style="margin-bottom: 14px">
        <icon name="info" :size="16" />
        <span>Al cobrar la cotización se validará y descontará el stock de <b>{{ cobro.doc.sucursal }}</b> por {{ cobro.doc.items.length }} producto(s). Si no hay stock suficiente, el cobro no se realizará.</span>
      </div>

      <div class="mini-label">Formas de pago</div>
      <p class="summary-hint" style="margin: 0 0 10px"><icon name="info" :size="13" /> <span>El monto ya está completo con el saldo. Solo elija el método de pago; para pagos combinados añada otra forma de pago.</span></p>
      <div class="pay-row" v-for="(p, i) in cobro.pagos" :key="i">
        <select class="select" v-model="p.metodo" aria-label="Método de pago">
          <option value="QR">QR</option>
          <option value="EFECTIVO">Efectivo</option>
          <option value="CHEQUE">Cheque</option>
        </select>
        <input class="input" type="number" min="0" step="0.01" v-model.number="p.monto" placeholder="Monto en Bs" aria-label="Monto" />
        <button class="btn btn-outline btn-sm" type="button" :disabled="faltaCobro <= 0" @click="completarPagoCobro(i)">Resto</button>
        <button class="icon-btn danger" type="button" :disabled="cobro.pagos.length === 1" aria-label="Quitar forma de pago" @click="quitarPagoCobro(i)"><icon name="trash" :size="15" /></button>
      </div>
      <button class="btn btn-outline btn-sm" type="button" @click="agregarPagoCobro"><icon name="plus" :size="14" /> Añadir forma de pago</button>
      <div class="pay-status" :class="estadoCobro.clase" style="margin-top: 12px">
        <icon name="info" :size="15" /><span>{{ estadoCobro.texto }}</span>
      </div>

      <template #footer>
        <button class="btn btn-outline" type="button" :disabled="cobro.procesando" @click="cobro.abierto = false">Cancelar</button>
        <button class="btn btn-gold" type="button" :disabled="cobro.procesando || Math.abs(sumCobro - saldoCobro) > 0.009" @click="ejecutarCobro">
          <icon name="wallet" :size="16" /> {{ cobro.procesando ? 'Procesando…' : 'Confirmar cobro' }}
        </button>
      </template>
    </Modal>

    <!-- Cobro exitoso -->
    <Modal v-if="exito" tamano="modal-sm" titulo="" @cerrar="cerrarExito">
      <div class="modal-center">
        <div class="modal-icon ok"><icon name="check" :size="26" /></div>
        <h3 style="font-size: 18px; font-weight: 750">¡Cobro registrado correctamente!</h3>
        <p class="muted" style="margin-top: 6px; font-size: 13px">
          Documento <b class="mono">{{ exito.numero }}</b> · Total <b>{{ money(exito.total) }}</b> · Pagado <b>{{ money(exito.pagado) }}</b>
        </p>
      </div>
      <template #footer>
        <button class="btn btn-ghost" type="button" @click="cerrarExito">Cerrar</button>
        <button class="btn btn-primary" type="button" @click="imprimirExito"><icon name="printer" :size="16" /> Imprimir ticket 80 mm</button>
      </template>
    </Modal>
  </div>
  `},kb="¡MUY BUENAS EN QUE PUEDO AYUDARTE!",wb=["¿Puedo crear usuarios siendo admin?","¿Cómo registro una preventa a crédito?","¿Qué productos tienen stock bajo?","¿Cómo registro un traspaso?"],xb={name:"AsistenteIA",components:{Icon:Et},setup(){const e=F(!1),t=F([{rol:"assistant",contenido:kb,meta:null}]),s=F(""),n=F(!1),i=it({revisado:!1,disponible:!1,modelo:"qwen-coder-BrahianCastro:latest"}),o=F(null),r=F(null);async function a(){try{const p=await me("/ia/estado");i.disponible=!!p.disponible,i.modelo=p.modelo||i.modelo}catch{i.disponible=!1}finally{i.revisado=!0}}function l(){Ls(()=>{const p=o.value;p&&(p.scrollTop=p.scrollHeight)})}function u(){e.value=!e.value,e.value&&(a(),l(),Ls(()=>{r.value&&r.value.focus()}))}function c(){e.value=!1}async function d(p){const y=String(p??s.value).trim();if(!(!y||n.value)){t.value.push({rol:"user",contenido:y,meta:null}),s.value="",n.value=!0,l();try{const g=t.value.map(I=>({role:I.rol,content:I.contenido})).slice(-10),k=await me("/ia/chat",{method:"POST",body:{mensajes:g}});t.value.push({rol:"assistant",contenido:k.respuesta,meta:{fuente:k.fuente,modelo:k.modelo}}),i.modelo=k.modelo||i.modelo,k.fuente==="ollama"?i.disponible=!0:k.fuente==="local"&&(i.disponible=!1)}catch(g){i.disponible=!1,t.value.push({rol:"assistant",contenido:"No pude procesar tu consulta en este momento: "+g.message,meta:{fuente:"error"}})}finally{n.value=!1,l(),Ls(()=>{r.value&&r.value.focus()})}}}function f(p){return p.meta?p.meta.fuente==="ollama"?"Falco IA · "+(p.meta.modelo||"modelo local"):p.meta.fuente==="sistema"?"Respuesta del sistema · datos actualizados":p.meta.fuente==="local"?"Respuesta local · sin conexión con Ollama":"Error de conexión":""}return Ge(a),{abierto:e,mensajes:t,texto:s,enviando:n,estado:i,bodyRef:o,inputRef:r,chips:wb,alternar:u,cerrar:c,enviar:d,etiquetaMeta:f}},template:`
  <div>
    <button class="ia-fab" type="button" :aria-label="abierto ? 'Cerrar asistente Falco IA' : 'Abrir asistente Falco IA'" :aria-expanded="abierto" @click="alternar">
      <icon :name="abierto ? 'x' : 'bot'" :size="27" />
      <span class="ia-dot" :class="{ online: estado.disponible }"></span>
      <span class="ia-tip">Asistente Falco IA</span>
    </button>

    <section class="ia-panel" v-if="abierto" role="dialog" aria-label="Asistente Falco IA">
      <header class="ia-head">
        <div class="ia-avatar"><icon name="bot" :size="21" /></div>
        <div class="ia-head-text">
          <strong>FALCO IA</strong>
          <small>
            <span class="ia-status-dot" :class="{ online: estado.disponible }"></span>
            {{ !estado.revisado ? 'Verificando IA local…' : estado.disponible ? 'IA local conectada · ' + estado.modelo : 'Modo local sin conexión' }}
          </small>
        </div>
        <button class="icon-btn" type="button" aria-label="Cerrar asistente" @click="cerrar"><icon name="minimize" :size="18" /></button>
      </header>

      <div class="ia-body" ref="bodyRef">
        <div v-for="(m, i) in mensajes" :key="i" class="ia-row" :class="m.rol === 'user' ? 'user' : 'bot'">
          <div class="ia-msg">{{ m.contenido }}</div>
          <div class="ia-meta" v-if="m.rol === 'assistant' && m.meta">{{ etiquetaMeta(m) }}</div>
        </div>
        <div class="ia-typing" v-if="enviando" aria-label="Falco IA está escribiendo">
          <i></i><i></i><i></i>
          <span class="ia-typing-text">La IA local está pensando…</span>
        </div>
      </div>

      <div class="ia-chips">
        <button class="ia-chip" type="button" v-for="c in chips" :key="c" :disabled="enviando" @click="enviar(c)">{{ c }}</button>
      </div>

      <form class="ia-form" @submit.prevent="enviar()" autocomplete="off">
        <input ref="inputRef" class="input" type="text" v-model="texto" maxlength="800" placeholder="Escribe tu consulta…" aria-label="Mensaje para Falco IA" :disabled="enviando" />
        <button class="ia-send" type="submit" :disabled="enviando || !texto.trim()" aria-label="Enviar mensaje">
          <icon name="send" :size="17" />
        </button>
      </form>
    </section>
  </div>
  `},lr={"/inicio":{componente:bb},"/clientes":{componente:Gl,props:{tipo:"cliente"}},"/proveedores":{componente:Gl,props:{tipo:"proveedor"}},"/sucursales":{componente:yb},"/productos/nuevo":{componente:_b},"/productos/consultas":{componente:Sb},"/productos/individual":{componente:Cb},"/traspasos":{componente:Eb},"/ventas/nueva":{componente:rr,props:{modo:"venta"}},"/ventas/preventa":{componente:rr,props:{modo:"preventa"}},"/ventas/cotizacion":{componente:rr,props:{modo:"cotizacion"}},"/documentos/ventas":{componente:ar,props:{tipo:"ventas"}},"/documentos/preventas":{componente:ar,props:{tipo:"preventas"}},"/documentos/cotizaciones":{componente:ar,props:{tipo:"cotizaciones"}}},Nb={components:{Login:cb,Layout:gb,AsistenteIA:xb},setup(){const e=se(()=>lr[Y.ruta]||lr["/inicio"]);function t(){const s=Jd();Y.ruta=lr[s]?s:"/inicio"}return Ge(()=>{t(),window.addEventListener("hashchange",t),Y.usuario&&!Y.sucursales.length&&Y.cargarCatalogos().catch(()=>{})}),Oo(()=>window.removeEventListener("hashchange",t)),{store:Y,vista:e}},template:`
    <template v-if="store.usuario">
      <Layout>
        <component :is="vista.componente" :key="store.ruta" v-bind="vista.props || {}" />
      </Layout>
      <AsistenteIA />
    </template>
    <Login v-else />
  `},Xd=io(Nb);Xd.config.errorHandler=(e,t,s)=>{console.error("[RepuestosFAlco] Error en la interfaz:",s,e)};Xd.mount("#app");
