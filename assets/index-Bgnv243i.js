const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./ruffle_web-CCT6noGM.js","./ruffle-imports-29akwK1q.js","./ruffle_web-wasm_mvp-CpdA37RN.js"])))=>i.map(i=>d[i]);
var o=Object.create,c=Object.defineProperty,g=Object.getOwnPropertyDescriptor,v=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,e=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),s=(e,t,n,r)=>{if(t&&typeof t==`object`||typeof t==`function`)for(let i of v(t))!a.call(e,i)&&i!==n&&(r=g(t,i),c(e,i,{get:r&&r.get&&!r.configurable?r.get:()=>t[i],enumerable:!r||r.enumerable}));return e},t=(e,t,n)=>(n=e==null?{}:o(i(e)),s(t||!e||!e.__esModule||!a.call(e,`default`)?c(n,`default`,{value:e,enumerable:!0}):n,e));(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var l=e((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.for(`react.view_transition`),m=Symbol.iterator,h={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},g=Object.assign,_={};function v(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}function y(){}v.prototype.isReactComponent={},v.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},v.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)},y.prototype=v.prototype;function b(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}var ee=b.prototype=new y;ee.constructor=b,g(ee,v.prototype),ee.isPureReactComponent=!0;var te=Array.isArray;function ne(){}var x={H:null,A:null,T:null,S:null},S=Object.prototype.hasOwnProperty;function re(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function ie(e){return typeof e==`object`&&!!e&&e.$$typeof===t}var ae=/\/+/g;function oe(e,t){return typeof e==`object`&&e&&e.key!=null?function(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}(``+e.key):t.toString(36)}function se(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,se(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+oe(e,0):a,te(o)?(i=``,c!=null&&(i=c.replace(ae,`$&/`)+`/`),se(o,r,i,``,function(e){return e})):o!=null&&(ie(o)&&(o=function(e,t){return re(e.type,t,e.props)}(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(ae,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(te(e))for(var u=0;u<e.length;u++)a=e[u],s=l+oe(a,u),c+=se(a,r,i,s,o);else if(typeof(u=function(e){return typeof e!=`object`||!e?null:typeof(e=m&&e[m]||e[`@@iterator`])==`function`?e:null}(e))==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+oe(a,u++),c+=se(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return se(function(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(ne,ne):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function ce(e,t,n){if(e==null)return e;var r=[],i=0;return se(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function le(e){if(e._status===-1){var t=(0,e._result)();t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n,t.status===void 0&&(t.status=`fulfilled`,t.value=n))},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n,t.status===void 0&&(t.status=`rejected`,t.reason=n))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var ue=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)};function de(e){var t=x.T,n={};n.types=t===null?null:t.types,x.T=n;try{var r=e(),i=x.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(ne,ue)}catch(e){ue(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),x.T=t}}function fe(e){var t=x.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else de(fe.bind(null,e))}var pe={map:ce,forEach:function(e,t,n){ce(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return ce(e,function(){t++}),t},toArray:function(e){return ce(e,function(e){return e})||[]},only:function(e){if(!ie(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=pe,e.Component=v,e.Fragment=r,e.Profiler=a,e.PureComponent=b,e.StrictMode=i,e.Suspense=l,e.ViewTransition=p,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=x,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return x.H.useMemoCache(e)}},e.addTransitionType=fe,e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=g({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!S.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return re(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)S.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps)i[r]===void 0&&(i[r]=o[r]);return re(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=ie,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:le}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=de,e.unstable_useCacheRefresh=function(){return x.H.useCacheRefresh()},e.use=function(e){return x.H.use(e)},e.useActionState=function(e,t,n){return x.H.useActionState(e,t,n)},e.useCallback=function(e,t){return x.H.useCallback(e,t)},e.useContext=function(e){return x.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return x.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return x.H.useEffect(e,t)},e.useEffectEvent=function(e){return x.H.useEffectEvent(e)},e.useId=function(){return x.H.useId()},e.useImperativeHandle=function(e,t,n){return x.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return x.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return x.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return x.H.useMemo(e,t)},e.useOptimistic=function(e,t){return x.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return x.H.useReducer(e,t,n)},e.useRef=function(e){return x.H.useRef(e)},e.useState=function(e){return x.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return x.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return x.H.useTransition()},e.version=`19.3.1`})),u=e(((e,t)=>{t.exports=l()})),d=e((e=>{function t(e,t){var n=e.length;for(e.push(t);0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function ee(e){if(h=!1,b(e),!m){if(n(c)!==null)m=!0,te||(te=!0,ae());else{var t=n(l);t!==null&&ce(ee,t.startTime-e)}}}var te=!1,ne=-1,x=5,S=-1;function re(){return g?!0:!(e.unstable_now()-S<x)}function ie(){if(g=!1,te){var t=e.unstable_now();S=t;var i=!0;try{e:{m=!1,h&&(h=!1,v(ne),ne=-1),p=!0;var a=f;try{t:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&re());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break t}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&ce(ee,u.startTime-t),i=!1}}break e}finally{d=null,f=a,p=!1}i=void 0}}finally{i?ae():te=!1}}}var ae;if(typeof y==`function`)ae=function(){y(ie)};else if(typeof MessageChannel<`u`){var oe=new MessageChannel,se=oe.port2;oe.port1.onmessage=ie,ae=function(){se.postMessage(null)}}else ae=function(){_(ie,0)};function ce(t,n){ne=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):x=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=0x3fffffff;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(ne),ne=-1):h=!0,ce(ee,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,te||(te=!0,ae()))),r},e.unstable_shouldYield=re,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),f=e(((e,t)=>{t.exports=d()})),p=e((e=>{var t=u();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function r(){}var i={d:{f:r,r:function(){throw Error(n(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},a=Symbol.for(`react.portal`),o=Symbol.for(`react.recoverable`),s=Symbol.for(`react.optimistic_key`),c=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function l(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=i,e.browser=function(e){return{$$typeof:o,_reason:e}},e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return function(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:a,key:r==null?null:r===s?s:``+r,children:e,containerInfo:t,implementation:n}}(e,t,null,r)},e.flushSync=function(e){var t=c.T,n=i.p;try{if(c.T=null,i.p=2,e)return e()}finally{c.T=t,i.p=n,i.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,i.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&i.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=l(n,t.crossOrigin),a=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?i.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:a,fetchPriority:o}):n===`script`&&i.d.X(e,{crossOrigin:r,integrity:a,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=l(t.as,t.crossOrigin);i.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}}else t??i.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=l(n,t.crossOrigin);i.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=l(t.as,t.crossOrigin);i.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}else i.d.m(e)}},e.requestFormReset=function(e){i.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return c.H.useFormState(e,t,n)},e.useFormStatus=function(){return c.H.useHostTransitionStatus()},e.version=`19.3.1`})),m=e(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=p()})),h=e((e=>{var t=f(),n=u(),r=m();function i(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function a(e){for(var t=e,n=t;n&&!n.alternate;)(t=n).flags&4098&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function o(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate)!==null&&(t=e.memoizedState),t!==null)return t.dehydrated}return null}function s(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate)!==null&&(t=e.memoizedState),t!==null)return t.dehydrated}return null}function c(e){if(a(e)!==e)throw Error(i(188))}function l(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if((t=l(e))!==null)return t;e=e.sibling}return null}function d(e,t,n,r,i,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,r,i,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&d(e.child,t,n,r,i,a))return!0;e=e.sibling}return!1}function p(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function h(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),e.tag!==3&&e.tag!==5&&e.tag!==27);)e=e.return;return t}function g(e){var t=[null,null],n=p(e);return n===null||_(t,e,n.child,{foundSelf:!1}),t}function _(e,t,n,r){for(;n!==null;){if(n===t)r.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(r.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&_(e,t,n.child,r))return!0;n=n.sibling}return!1}function v(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(i(559))}}var y=null,b=null;function ee(e,t,n){return e===n||e===t&&(y=e,!0)}function te(e,t,n){return e===n?(b=e,!1):e===t&&(b!==null&&(y=e),!0)}function ne(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function x(e,t,n){for(var r=0,i=e;i;i=n(i))r++;i=0;for(var a=t;a;a=n(a))i++;for(;0<r-i;)e=n(e),r--;for(;0<i-r;)t=n(t),i--;for(;r--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var S=Object.assign,re=Symbol.for(`react.element`),ie=Symbol.for(`react.transitional.element`),ae=Symbol.for(`react.portal`),oe=Symbol.for(`react.fragment`),se=Symbol.for(`react.strict_mode`),ce=Symbol.for(`react.profiler`),le=Symbol.for(`react.consumer`),ue=Symbol.for(`react.context`),de=Symbol.for(`react.forward_ref`),fe=Symbol.for(`react.suspense`),pe=Symbol.for(`react.suspense_list`),me=Symbol.for(`react.memo`),he=Symbol.for(`react.lazy`),ge=Symbol.for(`react.activity`),_e=Symbol.for(`react.legacy_hidden`),ve=Symbol.for(`react.memo_cache_sentinel`),ye=Symbol.for(`react.view_transition`),be=Symbol.for(`react.recoverable`),xe=Symbol.iterator;function Se(e){return typeof e!=`object`||!e?null:typeof(e=xe&&e[xe]||e[`@@iterator`])==`function`?e:null}var Ce=Symbol.for(`react.client.reference`);function we(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===Ce?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case oe:return`Fragment`;case ce:return`Profiler`;case se:return`StrictMode`;case fe:return`Suspense`;case pe:return`SuspenseList`;case ge:return`Activity`;case ye:return`ViewTransition`}if(typeof e==`object`)switch(e.$$typeof){case ae:return`Portal`;case ue:return e.displayName||`Context`;case le:return(e._context.displayName||`Context`)+`.Consumer`;case de:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``)===``?`ForwardRef`:`ForwardRef(`+e+`)`;case me:return(t=e.displayName||null)===null?we(e.type)||`Memo`:t;case he:t=e._payload,e=e._init;try{return we(e(t))}catch{}}return null}var Te=Array.isArray,C=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,w=r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ee={pending:!1,data:null,method:null,action:null},et=[],tt=-1;function nt(e){return{current:e}}function rt(e){0>tt||(e.current=et[tt],et[tt]=null,tt--)}function T(e,t){tt++,et[tt]=e.current,e.current=t}var it=nt(null),at=nt(null),E=nt(null),ot=nt(null);function st(e,t){switch(T(E,t),T(at,e),T(it,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?g6(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=g6(t),e=_6(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}rt(it),T(it,e)}function ct(){rt(it),rt(at),rt(E)}function D(e){var t=e.memoizedState;t!==null&&(Cx._currentValue=t.memoizedState,T(ot,e)),t=it.current;var n=_6(t,e.type);t!==n&&(T(at,e),T(it,n))}function lt(e){at.current===e&&(rt(it),rt(at)),ot.current===e&&(rt(ot),Cx._currentValue=Ee)}var ut,dt;function ft(e){if(ut===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);ut=t&&t[1]||``,dt=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+ut+e+dt}var pt=!1;function mt(e,t){if(!e||pt)return``;pt=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}n=!1;try{var i=Object.getOwnPropertyDescriptor(e.prototype,`props`);Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),n=!0,new e}finally{n&&(i===void 0?delete e.prototype.props:Object.defineProperty(e.prototype,"props",i))}}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{pt=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?ft(n):``}function ht(e,t){switch(e.tag){case 26:case 27:case 5:return ft(e.type);case 16:return ft(`Lazy`);case 13:return e.child!==t&&t!==null?ft(`Suspense Fallback`):ft(`Suspense`);case 19:return ft(`SuspenseList`);case 0:case 15:return mt(e.type,!1);case 11:return mt(e.type.render,!1);case 1:return mt(e.type,!0);case 31:return ft(`Activity`);case 30:return ft(`ViewTransition`);default:return``}}function gt(e){try{var t=``,n=null;do t+=ht(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var _t=Object.prototype.hasOwnProperty,vt=t.unstable_scheduleCallback,yt=t.unstable_cancelCallback,bt=t.unstable_shouldYield,xt=t.unstable_requestPaint,St=t.unstable_now,Ct=t.unstable_getCurrentPriorityLevel,wt=t.unstable_ImmediatePriority,Tt=t.unstable_UserBlockingPriority,Et=t.unstable_NormalPriority,en=t.unstable_LowPriority,tn=t.unstable_IdlePriority,nn=t.log,rn=t.unstable_setDisableYieldValue,an=null,on=null;function sn(e){if(typeof nn==`function`&&rn(e),on&&typeof on.setStrictMode==`function`)try{on.setStrictMode(an,e)}catch{}}var cn=Math.clz32?Math.clz32:function(e){return(e>>>=0)==0?32:31-(ln(e)/un|0)|0},ln=Math.log,un=Math.LN2,dn=256,fn=262144,pn=4194304;function mn(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 0x8000000:return 0x8000000;case 268435456:return 268435456;case 536870912:return 536870912;case 0x40000000:return 0;default:return e}}function hn(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&0x7ffffff;return s===0?(s=r&~a)===0?o===0?n||(n=r&~e)!==0&&(i=mn(n)):i=mn(o):i=mn(s):(r=s&~a)===0?(o&=s)===0?n||(n=s&~e)!==0&&(i=mn(n)):i=mn(o):i=mn(r),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function gn(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function _n(e,t){t&8&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var r=31-cn(n),i=1<<r;t|=e[r],n&=~i}return t}function vn(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;default:return-1}}function yn(){var e=pn;return!((pn<<=1)&62914560)&&(pn=4194304),e}function bn(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function xn(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Sn(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-cn(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|0x40000000|n&261930}function Cn(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-cn(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function wn(e,t){var n=t&-t;return((n=n&42?1:Tn(n))&(e.suspendedLanes|t))===0?n:0}function Tn(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=0x8000000;break;default:e=0}return e}function En(e){return e&=-e,2<e?8<e?e&0x7ffffff?32:268435456:8:2}function er(){var e=w.p;return e===0?(e=window.event)===void 0?32:u5(e.type):e}function tr(e,t){var n=w.p;try{return w.p=e,t()}finally{w.p=n}}var nr=Math.random().toString(36).slice(2),rr=`__reactFiber$`+nr,ir=`__reactProps$`+nr,ar=`__reactContainer$`+nr,or=`__reactEvents$`+nr,sr=`__reactListeners$`+nr,cr=`__reactHandles$`+nr,lr=`__reactResources$`+nr,ur=`__reactMarker$`+nr,dr=`__reactLoad$`+nr;function fr(e){delete e[rr],delete e[ir],delete e[sr],delete e[cr]}function pr(e){var t;if(t=e[rr])return t;for(var n=e.parentNode;n;){if(t=n[ar]||n[rr]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=m8(e);e!==null;){if(n=e[rr])return n;e=m8(e)}return t}e=n,n=e.parentNode}return null}function O(e){if(e=e[rr]||e[ar]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function k(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(i(33))}function mr(e){var t=e[lr];return t||=e[lr]={hoistableStyles:new Map,hoistableScripts:new Map}}function hr(e){e[ur]=!0}function gr(e){e[dr]=void 0}var _r=new Set,vr={};function yr(e,t){br(e,t),br(e+`Capture`,t)}function br(e,t){for(vr[e]=t,e=0;e<t.length;e++)_r.add(t[e])}var xr=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),Sr={},Cr={},A=!1;function wr(){var e=A;return A=!1,e}function Tr(e,t,n){if(_t.call(Cr,t)||!_t.call(Sr,t)&&(xr.test(t)?Cr[t]=!0:(Sr[t]=!0,0))){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,n)}}}function Er(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,n)}}function ei(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,r)}}function ti(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:case`object`:return e;default:return``}}function ni(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function ri(e){if(!e._valueTracker){var t=ni(e)?`checked`:`value`;e._valueTracker=function(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}(e,t,``+e[t])}}function ii(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=ni(e)?e.checked?`true`:`false`:e.value),(e=r)!==n&&(t.setValue(e),!0)}var ai=/[\n"\\]/g;function oi(e){return e.replace(ai,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function j(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+ti(t)):e.value!==``+ti(t)&&(e.value=``+ti(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):ci(e,ti(n)):o===`number`&&e.value==t?ci(e,ti(e.value)):ci(e,ti(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+ti(s):e.removeAttribute(`name`)}function si(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){ri(e);return}n=n==null?``:``+ti(n),t=t==null?n:``+ti(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),ri(e)}function ci(e,t){e.defaultValue!==``+t&&(e.defaultValue=``+t)}function li(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+ti(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function ui(e,t,n){t!=null&&((t=``+ti(t))!==e.value&&(e.value=t),n==null)?e.defaultValue!==t&&(e.defaultValue=t):e.defaultValue=n==null?``:``+ti(n)}function di(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(i(92));if(Te(r)){if(1<r.length)throw Error(i(93));r=r[0]}n=r}t=n??=``}n=ti(t),e.defaultValue=n,(r=e.textContent)===n&&r!==``&&r!==null&&(e.value=r),ri(e)}function fi(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var pi=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function mi(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||pi.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function hi(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(i(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``,A=!0);for(var a in t)r=t[a],t.hasOwnProperty(a)&&n[a]!==r&&(mi(e,a,r),A=!0)}else for(var o in t)t.hasOwnProperty(o)&&mi(e,o,t[o])}function gi(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var _i=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`maskType`,`mask-type`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),vi=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function yi(e){return vi.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function bi(){}var xi=null;function Si(e){return(e=e.target||e.srcElement||window).correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Ci=null,wi=null;function Ti(e){var t=O(e);if(t&&(e=t.stateNode)){var n=e[ir]||null;switch(e=t.stateNode,t.type){case`input`:if(j(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+oi(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=r[ir]||null;if(!a)throw Error(i(90));j(r,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)(r=n[t]).form===e.form&&ii(r)}break;case`textarea`:ui(e,n.value,n.defaultValue);break;case`select`:(t=n.value)!=null&&li(e,!!n.multiple,t,!1)}}}var Ei=!1;function M(e,t,n){if(Ei)return e(t,n);Ei=!0;try{return e(t)}finally{if(Ei=!1,(Ci!==null||wi!==null)&&(T2(),Ci&&(t=Ci,e=wi,wi=Ci=null,Ti(t),e)))for(t=0;t<e.length;t++)Ti(e[t])}}function ea(e,t){var n=e.stateNode;if(n===null)return null;var r=n[ir]||null;if(r===null)return null;switch(n=r[t],t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(i(231,t,typeof n));return n}var ta=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,na=!1;if(ta)try{var ra={};Object.defineProperty(ra,"passive",{get:function(){na=!0}}),window.addEventListener(`test`,ra,ra),window.removeEventListener(`test`,ra,ra)}catch{na=!1}var ia=null,aa=null,oa=null;function sa(){if(oa)return oa;var e,t=aa,n=t.length,r,i=`value`in ia?ia.value:ia.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return oa=i.slice(e,1<r?1-r:void 0)}function ca(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode)===0&&t===13&&(e=13):e=t,e===10&&(e=13),32<=e||e===13?e:0}function la(){return!0}function ua(){return!1}function da(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?la:ua,this.isPropagationStopped=ua,this}return S(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=la)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=la)},persist:function(){},isPersistent:la}),t}var fa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},pa=da(fa),ma=S({},fa,{view:0,detail:0}),ha=da(ma),ga,N,P,_a=S({},ma,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:L,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==P&&(P&&e.type===`mousemove`?(ga=e.screenX-P.screenX,N=e.screenY-P.screenY):N=ga=0,P=e),ga)},movementY:function(e){return`movementY`in e?e.movementY:N}}),F=da(_a),va=da(S({},_a,{dataTransfer:0})),I=da(S({},ma,{relatedTarget:0})),ya=da(S({},fa,{animationName:0,elapsedTime:0,pseudoElement:0})),ba=da(S({},fa,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),xa=da(S({},fa,{data:0})),Sa={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},Ca={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},wa={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function Ta(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=wa[e])?!!t[e]:!1}function L(){return Ta}var Ea=da(S({},ma,{key:function(e){if(e.key){var t=Sa[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=ca(e))===13?`Enter`:String.fromCharCode(e):e.type===`keydown`||e.type===`keyup`?Ca[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:L,charCode:function(e){return e.type===`keypress`?ca(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?ca(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),eo=da(S({},_a,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),to=da(S({},fa,{submitter:0})),no=da(S({},ma,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:L})),ro=da(S({},fa,{propertyName:0,elapsedTime:0,pseudoElement:0})),io=da(S({},_a,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),ao=da(S({},fa,{newState:0,oldState:0,source:0})),oo=[9,13,27,32],so=ta&&`CompositionEvent`in window,co=null;ta&&`documentMode`in document&&(co=document.documentMode);var lo=ta&&`TextEvent`in window&&!co,uo=ta&&(!so||co&&8<co&&11>=co),fo=` `,po=!1;function mo(e,t){switch(e){case`keyup`:return oo.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function ho(e){return typeof(e=e.detail)==`object`&&`data`in e?e.data:null}var go=!1,_o={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function vo(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!_o[e.type]:t===`textarea`}function yo(e,t,n,r){Ci?wi?wi.push(r):wi=[r]:Ci=r,t=t6(t,`onChange`),0<t.length&&(n=new pa(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var bo=null,xo=null;function So(e){x3(e,0)}function Co(e){if(ii(k(e)))return e}function wo(e,t){if(e===`change`)return t}var To=!1;if(ta){var Eo;if(ta){var es=`oninput`in document;if(!es){var ts=document.createElement(`div`);ts.setAttribute(`oninput`,`return;`),es=typeof ts.oninput==`function`}Eo=es}else Eo=!1;To=Eo&&(!document.documentMode||9<document.documentMode)}function ns(){bo&&(bo.detachEvent(`onpropertychange`,rs),xo=bo=null)}function rs(e){if(e.propertyName===`value`&&Co(xo)){var t=[];yo(t,xo,e,Si(e)),M(So,t)}}function is(e,t,n){e===`focusin`?(ns(),bo=t,xo=n,bo.attachEvent(`onpropertychange`,rs)):e===`focusout`&&ns()}function as(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return Co(xo)}function os(e,t){if(e===`click`)return Co(t)}function ss(e,t){if(e===`input`||e===`change`)return Co(t)}var cs=typeof Object.is==`function`?Object.is:function(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t};function ls(e,t){if(cs(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!_t.call(t,i)||!cs(e[i],t[i]))return!1}return!0}function us(e){if((e||=typeof document<`u`?document:void 0)===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}function ds(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function fs(e,t){var n=ds(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=ds(n)}}function ps(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?ps(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function ms(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=us(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=us(e.document)}return t}function hs(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var gs=ta&&`documentMode`in document&&11>=document.documentMode,_s=null,vs=null,ys=null,bs=!1;function xs(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;bs||_s==null||_s!==us(r)||(r=_s,`selectionStart`in r&&hs(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),ys&&ls(ys,r)||(ys=r,r=t6(vs,`onSelect`),0<r.length&&(t=new pa(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=_s)))}function Ss(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var Cs={animationend:Ss(`Animation`,`AnimationEnd`),animationiteration:Ss(`Animation`,`AnimationIteration`),animationstart:Ss(`Animation`,`AnimationStart`),transitionrun:Ss(`Transition`,`TransitionRun`),transitionstart:Ss(`Transition`,`TransitionStart`),transitioncancel:Ss(`Transition`,`TransitionCancel`),transitionend:Ss(`Transition`,`TransitionEnd`)},ws={},Ts={};ta&&(Ts=document.createElement(`div`).style,`AnimationEvent`in window||(delete Cs.animationend.animation,delete Cs.animationiteration.animation,delete Cs.animationstart.animation),`TransitionEvent`in window||delete Cs.transitionend.transition);function Es(e){if(ws[e])return ws[e];if(!Cs[e])return e;var t=Cs[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Ts)return ws[e]=t[n];return e}var ec=Es(`animationend`),tc=Es(`animationiteration`),nc=Es(`animationstart`),rc=Es(`transitionrun`),ic=Es(`transitionstart`),ac=Es(`transitioncancel`),oc=Es(`transitionend`),sc=new Map,cc=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);cc.push(`scrollEnd`);function lc(e,t){sc.set(e,t),yr(t,[e])}var uc=0;function dc(e,t){if(e.name!=null&&e.name!==`auto`)return e.name;if(t.autoName!==null)return t.autoName;e=o2.identifierPrefix;var n=uc++;return e=`_`+e+`t_`+n.toString(32)+`_`,t.autoName=e}function fc(e){if(e==null||typeof e==`string`)return e;var t=null,n=m2;if(n!==null)for(var r=0;r<n.length;r++){var i=e[n[r]];if(i!=null){if(i===`none`)return`none`;t=t==null?i:t+(` `+i)}}return t??e.default}function pc(e,t){return e=fc(e),(t=fc(t))==null?e===`auto`?null:e:t===`auto`?null:t}var mc=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},hc=[],gc=0,_c=0;function vc(){for(var e=gc,t=_c=gc=0;t<e;){var n=hc[t];hc[t++]=null;var r=hc[t];hc[t++]=null;var i=hc[t];hc[t++]=null;var a=hc[t];if(hc[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&Sc(n,i,a)}}function yc(e,t,n,r){hc[gc++]=e,hc[gc++]=t,hc[gc++]=n,hc[gc++]=r,_c|=r,e.lanes|=r,(e=e.alternate)!==null&&(e.lanes|=r)}function bc(e,t,n,r){return yc(e,t,n,r),Cc(e)}function xc(e,t){return yc(e,null,null,t),Cc(e)}function Sc(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,(r=a.alternate)!==null&&(r.childLanes|=n),a.tag===22&&((e=a.stateNode)===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-cn(n),e=a.hiddenUpdates,(r=e[i])===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function Cc(e){if(50<h2)throw h2=0,g2=null,Error(i(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var wc={};function Tc(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ec(e,t,n,r){return new Tc(e,t,n,r)}function el(e){return!(!(e=e.prototype)||!e.isReactComponent)}function tl(e,t){var n=e.alternate;return n===null?(n=Ec(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&0x47f00000,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function nl(e,t){e.flags&=0x47f00002;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function rl(e,t,n,r,a,o){var s=0;if(typeof(r=e)==`function`)el(r)&&(s=1);else if(typeof r==`string`)s=function(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;return t.rel!==`stylesheet`||(e=t.disabled,typeof t.precedence==`string`&&e==null);case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}(e,n,it.current)?26:e===`html`||e===`head`||e===`body`?27:5;else e:switch(r){case ge:return e=Ec(31,n,t,a),e.elementType=ge,e.lanes=o,e;case oe:return il(n.children,a,o,t);case se:s=8,a|=24;break;case ce:return e=Ec(12,n,t,a|2),e.elementType=ce,e.lanes=o,e;case fe:return e=Ec(13,n,t,a),e.elementType=fe,e.lanes=o,e;case pe:return e=Ec(19,n,t,a),e.elementType=pe,e.lanes=o,e;case _e:case ye:return e=a|32,e=Ec(30,n,t,e),e.elementType=ye,e.lanes=o,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r==`object`&&r)switch(r.$$typeof){case ue:s=10;break e;case le:s=9;break e;case de:s=11;break e;case me:s=14;break e;case he:s=16,r=null;break e}s=29,n=Error(i(130,e===null?`null`:typeof e,``)),r=null}return t=Ec(s,n,t,a),t.elementType=e,t.type=r,t.lanes=o,t}function il(e,t,n,r){return e=Ec(7,e,r,t),e.lanes=n,e}function al(e,t,n){return e=Ec(6,e,null,t),e.lanes=n,e}function ol(e){var t=Ec(18,null,null,0);return t.stateNode=e,t}function sl(e,t,n){return t=Ec(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var cl=new WeakMap;function ll(e,t){if(typeof e==`object`&&e){var n=cl.get(e);return n===void 0?(t={value:e,source:t,stack:gt(t)},cl.set(e,t),t):n}return{value:e,source:t,stack:gt(t)}}var ul=[],dl=0,fl=null,pl=0,ml=[],hl=0,gl=null,_l=1,vl=``;function yl(e,t){ul[dl++]=pl,ul[dl++]=fl,fl=e,pl=t}function bl(e,t,n){ml[hl++]=_l,ml[hl++]=vl,ml[hl++]=gl,gl=e;var r=_l;e=vl;var i=32-cn(r)-1;r&=~(1<<i),n+=1;var a=32-cn(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,_l=1<<32-cn(t)+i|n<<i|r,vl=a+e}else _l=1<<a|n<<i|r,vl=e}function xl(e){e.return!==null&&(yl(e,1),bl(e,1,0))}function Sl(e){for(;e===fl;)fl=ul[--dl],ul[dl]=null,pl=ul[--dl],ul[dl]=null;for(;e===gl;)gl=ml[--hl],ml[hl]=null,vl=ml[--hl],ml[hl]=null,_l=ml[--hl],ml[hl]=null}function Cl(e,t){ml[hl++]=_l,ml[hl++]=vl,ml[hl++]=gl,_l=t.id,vl=t.overflow,gl=e}var wl=null,R=null,z=!1,Tl=null,El=!1,eu=Error(i(519));function tu(e){throw su(ll(Error(i(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),eu}function nu(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[rr]=e,t[ir]=r,n){case`dialog`:Q(`cancel`,t),Q(`close`,t);break;case`iframe`:case`object`:case`embed`:Q(`load`,t);break;case`video`:case`audio`:for(n=0;n<y3.length;n++)Q(y3[n],t);break;case`source`:Q(`error`,t);break;case`img`:case`image`:case`link`:Q(`error`,t),Q(`load`,t);break;case`details`:Q(`toggle`,t);break;case`input`:Q(`invalid`,t),si(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Q(`invalid`,t);break;case`textarea`:Q(`invalid`,t),di(t,r.value,r.defaultValue,r.children)}typeof(n=r.children)!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||s6(t.textContent,n)?(r.popover!=null&&(Q(`beforetoggle`,t),Q(`toggle`,t)),r.onScroll!=null&&Q(`scroll`,t),r.onScrollEnd!=null&&Q(`scrollend`,t),r.onClick!=null&&(t.onclick=bi),t=!0):t=!1,t||tu(e,!0)}function ru(e){for(wl=e.return;wl;)switch(wl.tag){case 5:case 31:case 13:El=!1;return;case 27:case 3:El=!0;return;default:wl=wl.return}}function iu(e){if(e!==wl)return!1;if(!z)return ru(e),z=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||y6(e.type,e.memoizedProps)),n=!n),n&&R&&tu(e),ru(e),t===13){if(e=e.memoizedState,!(e=e===null?null:e.dehydrated))throw Error(i(317));R=p8(e)}else if(t===31){if(e=e.memoizedState,!(e=e===null?null:e.dehydrated))throw Error(i(317));R=p8(e)}else t===27?(t=R,eb(e.type)?(e=f8,f8=null,R=e):R=t):R=wl?d8(e.stateNode.nextSibling):null;return!0}function au(){R=wl=null,z=!1}function ou(){var e=Tl;return e!==null&&(Ey===null?Ey=e:Ey.push.apply(Ey,e),Tl=null),e}function su(e){Tl===null?Tl=[e]:Tl.push(e)}var cu=nt(null),lu=null,uu=null;function du(e,t,n){T(cu,t._currentValue),t._currentValue=n}function fu(e){e._currentValue=cu.current,rt(cu)}function pu(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function mu(e,t,n,r){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var o=a.dependencies;if(o!==null){var s=a.child;o=o.firstContext;e:for(;o!==null;){var c=o;o=a;for(var l=0;l<t.length;l++)if(c.context===t[l]){o.lanes|=n,(c=o.alternate)!==null&&(c.lanes|=n),pu(o.return,n,e),r||(s=null);break e}o=c.next}}else if(a.tag===18){if((s=a.return)===null)throw Error(i(341));s.lanes|=n,(o=s.alternate)!==null&&(o.lanes|=n),pu(s,n,e),s=null}else a.tag===13&&a.memoizedState!==null&&a.memoizedState.dehydrated===null?(a.lanes|=n,(s=a.alternate)!==null&&(s.lanes|=n),pu(a.return,n,e),s=a.child,s=s===null?null:s.sibling):s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===e){s=null;break}if((a=s.sibling)!==null){a.return=s.return,s=a;break}s=s.return}a=s}}function hu(e,t,n,r){e=null;for(var a=t,o=!1;a!==null;){if(!o){if(a.flags&524288)o=!0;else if(a.flags&262144)break}if(a.tag===10){var s=a.alternate;if(s===null)throw Error(i(387));if((s=s.memoizedProps)!==null){var c=a.type;cs(a.pendingProps.value,s.value)||(e===null?e=[c]:e.push(c))}}else if(a===ot.current){if((s=a.alternate)===null)throw Error(i(387));s.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e===null?e=[Cx]:e.push(Cx))}a=a.return}return e!==null&&mu(t,e,n,r),t.flags|=262144,e!==null}function gu(e){for(e=e.firstContext;e!==null;){if(!cs(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function _u(e){lu=e,uu=null,(e=e.dependencies)!==null&&(e.firstContext=null)}function vu(e){return bu(lu,e)}function yu(e,t){return lu===null&&_u(e),bu(e,t)}function bu(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},uu===null){if(e===null)throw Error(i(308));uu=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else uu=uu.next=t;return n}var xu=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},Su=t.unstable_scheduleCallback,Cu=t.unstable_NormalPriority,wu={$$typeof:ue,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Tu(){return{controller:new xu,data:new Map,refCount:0}}function Eu(e){e.refCount--,e.refCount===0&&Su(Cu,function(){e.controller.abort()})}function ed(e,t){if(e.pendingLanes&4194048){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var r=t[e];n.indexOf(r)===-1&&n.push(r)}}}var td=null,nd=null,rd=0,id=0,ad=null;function od(){if(--rd===0&&(td=null,nd!==null)){ad!==null&&(ad.status=`fulfilled`);var e=nd;nd=null,id=0,ad=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function sd(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var cd=C.S;C.S=function(e,t){if(n2=St(),typeof t==`object`&&t&&typeof t.then==`function`&&function(e,t){if(nd===null){var n=nd=[];rd=0,id=h3(),ad={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return rd++,t.then(od,od),t}(e,t),td!==null)for(var n=n3;n!==null;)ed(n,td),n=n.next;if((n=e.types)!==null){for(var r=n3;r!==null;)ed(r,n),r=r.next;if(id!==0){(r=td)===null&&(r=td=[]);for(var i=0;i<n.length;i++){var a=n[i];r.indexOf(a)===-1&&r.push(a)}}}cd!==null&&cd(e,t)};var ld=nt(null);function ud(){var e=ld.current;return e===null?K.pooledCache:e}function dd(e,t){t===null?T(ld,ld.current):T(ld,t.pool)}function fd(){var e=ud();return e===null?null:{parent:wu._currentValue,pool:e}}var pd=Error(i(460)),md=Error(i(474)),hd=Error(i(542)),gd={then:function(){}};function _d(e){return(e=e.status)===`fulfilled`||e===`rejected`}function vd(e,t,n){switch((n=e[n])===void 0?e.push(t):n!==t&&(t.then(bi,bi),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,Sd(e),e===void 0&&!(`reason`in t)?Error(i(600)):e;default:if(typeof t.status==`string`)t.then(bi,bi);else{if((e=K)!==null&&100<e.shellSuspendCounter)throw Error(i(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,Sd(e),e}throw bd=t,pd}}function yd(e){try{return(0,e._init)(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(bd=e,pd):e}}var bd=null;function xd(){if(bd===null)throw Error(i(459));var e=bd;return bd=null,e}function Sd(e){if(e===pd||e===hd)throw Error(i(483))}var Cd=null,wd=0;function Td(e){var t=wd;return wd+=1,Cd===null&&(Cd=[]),vd(Cd,e,t)}function Ed(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function ef(e,t){throw t.$$typeof===re?Error(i(525)):(e=Object.prototype.toString.call(t),Error(i(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function tf(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function a(e,t){return e=tl(e,t),e.index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?(r=t.alternate)===null?(t.flags|=0x8000002,n):(r=r.index)<n?(t.flags|=2,n):r:(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=0x8000002),t}function c(e,t,n,r){return t=t===null||t.tag!==6?al(n,e.mode,r):a(t,n),t.return=e,t}function l(e,t,n,r){var i=n.type;return i===oe?(e=d(e,t,n.props.children,r,n.key),Ed(e,n),e):(t=t!==null&&(t.elementType===i||typeof i==`object`&&i&&i.$$typeof===he&&yd(i)===t.type)?a(t,n.props):rl(n.type,n.key,n.props,null,e.mode,r),Ed(t,n),t.return=e,t)}function u(e,t,n,r){return t=t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?sl(n,e.mode,r):a(t,n.children||[]),t.return=e,t}function d(e,t,n,r,i){return t=t===null||t.tag!==7?il(n,e.mode,r,i):a(t,n),t.return=e,t}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=al(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case ie:return n=rl(t.type,t.key,t.props,null,e.mode,n),Ed(n,t),n.return=e,n;case ae:return t=sl(t,e.mode,n),t.return=e,t;case he:return t=yd(t),f(e,t,n)}if(Te(t)||Se(t))return t=il(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,Td(t),n);if(t.$$typeof===ue)return f(e,yu(e,t),n);ef(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case ie:return n.key===i?l(e,t,n,r):null;case ae:return n.key===i?u(e,t,n,r):null;case he:return n=yd(n),p(e,t,n,r)}if(Te(n)||Se(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,Td(n),r);if(n.$$typeof===ue)return p(e,t,yu(e,n),r);ef(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case ie:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case ae:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case he:return r=yd(r),m(e,t,n,r,i)}if(Te(r)||Se(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,Td(r),i);if(r.$$typeof===ue)return m(e,t,n,yu(t,r),i);ef(t,r)}return null}function h(c,l,u,d){if(typeof u==`object`&&u&&u.type===oe&&u.key===null&&u.props.ref===void 0&&(u=u.props.children),typeof u==`object`&&u){switch(u.$$typeof){case ie:e:{for(var g=u.key;l!==null;){if(l.key===g){if((g=u.type)===oe){if(l.tag===7){n(c,l.sibling),d=a(l,u.props.children),Ed(d,u),d.return=c,c=d;break e}}else if(l.elementType===g||typeof g==`object`&&g&&g.$$typeof===he&&yd(g)===l.type){n(c,l.sibling),d=a(l,u.props),Ed(d,u),d.return=c,c=d;break e}n(c,l);break}t(c,l),l=l.sibling}d=u.type===oe?il(u.props.children,c.mode,d,u.key):rl(u.type,u.key,u.props,null,c.mode,d),Ed(d,u),d.return=c,c=d}return s(c);case ae:e:{for(g=u.key;l!==null;){if(l.key===g){if(l.tag===4&&l.stateNode.containerInfo===u.containerInfo&&l.stateNode.implementation===u.implementation){n(c,l.sibling),d=a(l,u.children||[]),d.return=c,c=d;break e}n(c,l);break}t(c,l),l=l.sibling}d=sl(u,c.mode,d),d.return=c,c=d}return s(c);case he:return u=yd(u),h(c,l,u,d)}if(Te(u))return function(i,a,s,c){for(var l=null,u=null,d=a,h=a=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),a=o(_,a,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),z&&yl(i,h),l;if(d===null){for(;h<s.length;h++)(d=f(i,s[h],c))!==null&&(a=o(d,a,h),u===null?l=d:u.sibling=d,u=d);return z&&yl(i,h),l}for(d=r(d);h<s.length;h++)(g=m(d,i,h,s[h],c))!==null&&(e&&(_=g.alternate)!==null&&d.delete(_.key===null?h:_.key),a=o(g,a,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),z&&yl(i,h),l}(c,l,u,d);if(Se(u)){if(typeof(g=Se(u))!=`function`)throw Error(i(150));return u=g.call(u),function(a,s,c,l){if(c==null)throw Error(i(151));for(var u=null,d=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(a,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(a,h),s=o(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(a,h),z&&yl(a,g),u;if(h===null){for(;!v.done;g++,v=c.next())(v=f(a,v.value,l))!==null&&(s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return z&&yl(a,g),u}for(h=r(h);!v.done;g++,v=c.next())(v=m(h,a,g,v.value,l))!==null&&(e&&(_=v.alternate)!==null&&h.delete(_.key===null?g:_.key),s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(a,e)}),z&&yl(a,g),u}(c,l,u,d)}if(typeof u.then==`function`)return h(c,l,Td(u),d);if(u.$$typeof===ue)return h(c,l,yu(c,u),d);ef(c,u)}return typeof u==`string`&&u!==``||typeof u==`number`||typeof u==`bigint`?(u=``+u,l!==null&&l.tag===6?(n(c,l.sibling),d=a(l,u)):(n(c,l),d=al(u,c.mode,d)),d.return=c,c=d,s(c)):n(c,l)}return function(e,t,n,r){try{wd=0;var i=h(e,t,n,r);return Cd=null,i}catch(t){if(t===pd||t===hd)throw t;var a=Ec(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var nf=tf(!0),rf=tf(!1),af=!1;function of(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function sf(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function cf(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function lf(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,G&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=Cc(e),Sc(e,null,n),t}return yc(e,r,t,n),Cc(e)}function uf(e,t,n){if((t=t.updateQueue)!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Cn(e,n)}}function df(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if((n=n.firstBaseUpdate)!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n}else(e=n.lastBaseUpdate)===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var ff=!1;function pf(){if(ff){var e=ad;if(e!==null)throw e}}function mf(e,t,n,r){ff=!1;var i=e.updateQueue;af=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,(s=u.lastBaseUpdate)!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(J&f)===f:(r&f)===f){f!==0&&f===id&&(ff=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});e:{var m=e,h=s;f=t;var g=n;switch(h.tag){case 1:if(typeof(m=h.payload)==`function`){d=m.call(g,d,f);break e}d=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=h.payload,(f=typeof m==`function`?m.call(g,d,f):m)==null)break e;d=S({},d,f);break e;case 2:af=!0}}(f=s.callback)!==null&&(e.flags|=64,p&&(e.flags|=8192),(p=i.callbacks)===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if((s=s.next)===null){if((s=i.shared.pending)===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),by|=o,e.lanes=o,e.memoizedState=d}}function hf(e,t){if(typeof e!=`function`)throw Error(i(191,e));e.call(t)}function gf(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)hf(n[e],t)}var _f=nt(null),vf=nt(0);function yf(e,t){e=vy,T(vf,e),T(_f,t),vy=e|t.baseLanes}function bf(){T(vf,vy),T(_f,_f.current)}function xf(){vy=vf.current,rt(_f),rt(vf)}var Sf=nt(null),Cf=null;function wf(e){var t=e.alternate;T(np,np.current&1),T(Sf,e),Cf===null&&(t===null||_f.current!==null||t.memoizedState!==null)&&(Cf=e)}function Tf(e){T(np,np.current),T(Sf,e),Cf===null&&(Cf=e)}function Ef(e){e.tag===22?(T(np,np.current),T(Sf,e),Cf===null&&(Cf=e)):ep()}function ep(){T(np,np.current),T(Sf,Sf.current)}function tp(e){rt(Sf),Cf===e&&(Cf=null),rt(np)}var np=nt(0);function rp(e,t){T(Sf,Sf.current),T(np,t)}function ip(e){rt(np),rt(Sf),Cf===e&&(Cf=null)}function ap(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&((n=n.dehydrated)===null||c8(n)||l8(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==`independent`){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var op=0,B=null,V=null,sp=null,cp=!1,lp=!1,up=!1,dp=0,fp=0,pp=null,mp=0;function hp(){throw Error(i(321))}function gp(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!cs(e[n],t[n]))return!1;return!0}function _p(e,t,n,r,i,a){return op=a,B=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,C.H=e===null||e.memoizedState===null?og:sg,up=!1,a=n(r,i),up=!1,lp&&(a=yp(t,n,r,i)),vp(e),a}function vp(e){C.H=ag;var t=V!==null&&V.next!==null;if(op=0,sp=V=B=null,cp=!1,fp=0,pp=null,t)throw Error(i(300));e===null||wg||(e=e.dependencies)!==null&&gu(e)&&(wg=!0)}function yp(e,t,n,r){B=e;var a=0;do{if(lp&&(pp=null),fp=0,lp=!1,25<=a)throw Error(i(301));if(a+=1,sp=V=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}C.H=cg,o=t(n,r)}while(lp);return o}function bp(){var e=C.H,t=e.useState()[0];return t=typeof t.then==`function`?em(t):t,e=e.useState()[0],(V===null?null:V.memoizedState)!==e&&(B.flags|=1024),t}function xp(){var e=dp!==0;return dp=0,e}function Sp(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function Cp(e){if(cp){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}cp=!1}op=0,sp=V=B=null,lp=!1,fp=dp=0,pp=null}function wp(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return sp===null?B.memoizedState=sp=e:sp=sp.next=e,sp}function Tp(){if(V===null){var e=B.alternate;e=e===null?null:e.memoizedState}else e=V.next;var t=sp===null?B.memoizedState:sp.next;if(t!==null)sp=t,V=e;else{if(e===null)throw B.alternate===null?Error(i(467)):Error(i(310));V=e,e={memoizedState:V.memoizedState,baseState:V.baseState,baseQueue:V.baseQueue,queue:V.queue,next:null},sp===null?B.memoizedState=sp=e:sp=sp.next=e}return sp}function Ep(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function em(e){var t=fp;return fp+=1,pp===null&&(pp=[]),e=vd(pp,e,t),t=B,(sp===null?t.memoizedState:sp.next)===null&&(t=t.alternate,C.H=t===null||t.memoizedState===null?og:sg),e}function tm(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return em(e);if(e.$$typeof===be)return;if(e.$$typeof===ue)return vu(e)}throw Error(i(438,String(e)))}function nm(e){var t=null,n=B.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=B.alternate;r!==null&&(r=r.updateQueue)!==null&&(r=r.memoCache)!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})}if(t??={data:[],index:0},n===null&&(n=Ep(),B.updateQueue=n),n.memoCache=t,(n=t.data[t.index])===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=ve;return t.index++,n}function rm(e,t){return typeof t==`function`?t(e):t}function im(e){return am(Tp(),V,e)}function am(e,t,n){var r=e.queue;if(r===null)throw Error(i(311));r.lastRenderedReducer=n;var a=e.baseQueue,o=r.pending;if(o!==null){if(a!==null){var s=a.next;a.next=o.next,o.next=s}t.baseQueue=a=o,r.pending=null}if(o=e.baseState,a===null)e.memoizedState=o;else{t=a.next;var c=s=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(op&f)===f:(J&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===id&&(d=!0);else if((op&p)===p){u=u.next,p===id&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,s=o):l=l.next=f,B.lanes|=p,by|=p;f=u.action,up&&n(o,f),o=u.hasEagerState?u.eagerState:n(o,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,s=o):l=l.next=p,B.lanes|=f,by|=f;u=u.next}while(u!==null&&u!==t);if(l===null?s=o:l.next=c,!cs(o,e.memoizedState)&&(wg=!0,d&&(n=ad)!==null))throw n;e.memoizedState=o,e.baseState=s,e.baseQueue=l,r.lastRenderedState=o}return a===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function om(e){var t=Tp(),n=t.queue;if(n===null)throw Error(i(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var s=a=a.next;do o=e(o,s.action),s=s.next;while(s!==a);cs(o,t.memoizedState)||(wg=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function sm(e,t,n){var r=B,a=Tp(),o=z;if(o){if(n===void 0)throw Error(i(407));n=n()}else n=t();var s=!cs((V||a).memoizedState,n);if(s&&(a.memoizedState=n,wg=!0),a=a.queue,ah(um.bind(null,r,a,e),[e]),e=a.getSnapshot!==t||s||sp!==null&&!!(sp.memoizedState.tag&1),eh(e?9:8,{destroy:void 0},lm.bind(null,r,a,n,t),null),e){if(r.flags|=2048,K===null)throw Error(i(349));o||op&127||cm(r,t,n)}return n}function cm(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},(t=B.updateQueue)===null?(t=Ep(),B.updateQueue=t,t.stores=[e]):(n=t.stores)===null?t.stores=[e]:n.push(e)}function lm(e,t,n,r){t.value=n,t.getSnapshot=r,dm(t)&&fm(e)}function um(e,t,n){return n(function(){dm(t)&&fm(e)})}function dm(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!cs(e,n)}catch{return!0}}function fm(e){var t=xc(e,2);t!==null&&b2(t,e,2)}function pm(e){var t=wp();if(typeof e==`function`){var n=e;if(e=n(),up){sn(!0);try{n()}finally{sn(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:rm,lastRenderedState:e},t}function mm(e,t,n,r){return e.baseState=n,am(e,V,typeof r==`function`?r:rm)}function hm(e,t,n,r,a){if(ng(e))throw Error(i(485));if((e=t.action)!==null){var o={payload:a,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){o.listeners.push(e)}};C.T===null?o.isTransition=!1:n(!0),r(o),(n=t.pending)===null?(o.next=t.pending=o,gm(t,o)):(o.next=n.next,t.pending=n.next=o)}}function gm(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=C.T,o={};o.types=a===null?null:a.types,C.T=o;try{var s=n(i,r),c=C.S;c!==null&&c(o,s),_m(e,t,s)}catch(n){ym(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),C.T=a}}else try{a=n(i,r),_m(e,t,a)}catch(n){ym(e,t,n)}}function _m(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){vm(e,t,n)},function(n){return ym(e,t,n)}):vm(e,t,n)}function vm(e,t,n){t.status=`fulfilled`,t.value=n,bm(t),e.state=n,(t=e.pending)!==null&&((n=t.next)===t?e.pending=null:(n=n.next,t.next=n,gm(e,n)))}function ym(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,bm(t),t=t.next;while(t!==r)}e.action=null}function bm(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function xm(e,t){return t}function Sm(e,t){if(z){var n=K.formState;if(n!==null){e:{var r=B;if(z){if(R){t:{for(var i=R,a=El;i.nodeType!==8;)if(!a||(i=d8(i.nextSibling))===null){i=null;break t}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){R=d8(i.nextSibling),r=i.data===`F!`;break e}}tu(r)}r=!1}r&&(t=n[0])}}return n=wp(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:xm,lastRenderedState:t},n.queue=r,n=Eh.bind(null,B,r),r.dispatch=n,r=pm(!1),a=tg.bind(null,B,!1,r.queue),r=wp(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=hm.bind(null,B,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function Cm(e){return wm(Tp(),V,e)}function wm(e,t,n){if(t=am(e,t,xm)[0],e=im(rm)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=em(t)}catch(e){throw e===pd?hd:e}else r=t;t=Tp();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(B.flags|=2048,eh(9,{destroy:void 0},Tm.bind(null,i,n),null)),[r,a,e]}function Tm(e,t){e.action=t}function Em(e){var t=Tp(),n=V;if(n!==null)return wm(t,n,e);Tp(),t=t.memoizedState,n=Tp();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function eh(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},(t=B.updateQueue)===null&&(t=Ep(),B.updateQueue=t),(n=t.lastEffect)===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function th(){return Tp().memoizedState}function nh(e,t,n,r){var i=wp();B.flags|=e,i.memoizedState=eh(1|t,{destroy:void 0},n,r===void 0?null:r)}function rh(e,t,n,r){var i=Tp();r=r===void 0?null:r;var a=i.memoizedState.inst;V!==null&&r!==null&&gp(r,V.memoizedState.deps)?i.memoizedState=eh(t,a,n,r):(B.flags|=e,i.memoizedState=eh(1|t,a,n,r))}function ih(e,t){nh(8390656,8,e,t)}function ah(e,t){rh(2048,8,e,t)}function oh(e){var t=Tp().memoizedState;return function(e){B.flags|=4;var t=B.updateQueue;if(t===null)t=Ep(),B.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}({ref:t,nextImpl:e}),function(){if(G&2)throw Error(i(440));return t.impl.apply(void 0,arguments)}}function sh(e,t){return rh(4,2,e,t)}function ch(e,t){return rh(4,4,e,t)}function lh(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function uh(e,t,n){n=n==null?null:n.concat([e]),rh(4,4,lh.bind(null,t,e),n)}function dh(){}function fh(e,t){var n=Tp();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&gp(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function ph(e,t){var n=Tp();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&gp(t,r[1]))return r[0];if(r=e(),up){sn(!0);try{e()}finally{sn(!1)}}return n.memoizedState=[r,t],r}function mh(e,t,n){return n===void 0||op&0x40000000&&!(J&261930)?e.memoizedState=t:(e.memoizedState=n,e=v2(),B.lanes|=e,by|=e,n)}function hh(e,t,n,r){return cs(n,t)?n:_f.current===null?!(op&106)||op&0x40000000&&!(J&261930)?(wg=!0,e.memoizedState=n):(e=v2(),B.lanes|=e,by|=e,t):(e=mh(e,n,r),cs(e,t)||(wg=!0),e)}function gh(e,t,n,r,i){var a=w.p;w.p=a!==0&&8>a?a:8;var o=C.T,s={};s.types=o===null?null:o.types,C.T=s,tg(e,!1,t,n);try{var c=i(),l=C.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?eg(e,t,sd(c,r),_2(e)):eg(e,t,r,_2(e))}catch(n){eg(e,t,{then:function(){},status:`rejected`,reason:n},_2())}finally{w.p=a,o!==null&&s.types!==null&&(o.types=s.types),C.T=o}}function _h(){}function vh(e,t,n,r){if(e.tag!==5)throw Error(i(476));gh(e,yh(e).queue,t,Ee,n===null?_h:function(){return bh(e),n(r)})}function yh(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:Ee,baseState:Ee,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:rm,lastRenderedState:Ee},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:rm,lastRenderedState:n},next:null},e.memoizedState=t,(e=e.alternate)!==null&&(e.memoizedState=t),t}function bh(e){var t=yh(e);t.next===null&&(t=e.alternate.memoizedState),eg(e,t.next.queue,{},_2())}function xh(){return vu(Cx)}function Sh(){return Tp().memoizedState}function Ch(){return Tp().memoizedState}function wh(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=_2();e=cf(n);var r=lf(t,e,n);r!==null&&(b2(r,t,n),uf(r,t,n)),t={cache:Tu()},e.payload=t;return}t=t.return}}function Th(e,t,n){var r=_2();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},ng(e)?rg(t,n):(n=bc(e,t,n,r))!==null&&(b2(n,e,r),ig(n,t,r))}function Eh(e,t,n){eg(e,t,n,_2())}function eg(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(ng(e))rg(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer)!==null)try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,cs(s,o))return yc(e,t,i,0),K===null&&vc(),!1}catch{}if((n=bc(e,t,i,r))!==null)return b2(n,e,r),ig(n,t,r),!0}return!1}function tg(e,t,n,r){if(r={lane:2,revertLane:h3(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},ng(e)){if(t)throw Error(i(479))}else(t=bc(e,n,r,2))!==null&&b2(t,e,2)}function ng(e){var t=e.alternate;return e===B||t!==null&&t===B}function rg(e,t){lp=cp=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function ig(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Cn(e,n)}}var ag={readContext:vu,use:tm,useCallback:hp,useContext:hp,useEffect:hp,useImperativeHandle:hp,useLayoutEffect:hp,useInsertionEffect:hp,useMemo:hp,useReducer:hp,useRef:hp,useState:hp,useDebugValue:hp,useDeferredValue:hp,useTransition:hp,useSyncExternalStore:hp,useId:hp,useHostTransitionStatus:hp,useFormState:hp,useActionState:hp,useOptimistic:hp,useMemoCache:hp,useCacheRefresh:hp,useEffectEvent:hp},og={readContext:vu,use:tm,useCallback:function(e,t){return wp().memoizedState=[e,t===void 0?null:t],e},useContext:vu,useEffect:ih,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),nh(4194308,4,lh.bind(null,t,e),n)},useLayoutEffect:function(e,t){return nh(4194308,4,e,t)},useInsertionEffect:function(e,t){nh(4,2,e,t)},useMemo:function(e,t){var n=wp();t=t===void 0?null:t;var r=e();if(up){sn(!0);try{e()}finally{sn(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=wp();if(n!==void 0){var i=n(t);if(up){sn(!0);try{n(t)}finally{sn(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=Th.bind(null,B,e),[r.memoizedState,e]},useRef:function(e){var t=wp();return e={current:e},t.memoizedState=e},useState:function(e){e=pm(e);var t=e.queue,n=Eh.bind(null,B,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:dh,useDeferredValue:function(e,t){return mh(wp(),e,t)},useTransition:function(){var e=pm(!1);return e=gh.bind(null,B,e.queue,!0,!1),wp().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=B,a=wp();if(z){if(n===void 0)throw Error(i(407));n=n()}else{if(n=t(),K===null)throw Error(i(349));J&127||cm(r,t,n)}a.memoizedState=n;var o={value:n,getSnapshot:t};return a.queue=o,ih(um.bind(null,r,o,e),[e]),r.flags|=2048,eh(9,{destroy:void 0},lm.bind(null,r,o,n,t),null),n},useId:function(){var e=wp(),t=K.identifierPrefix;if(z){var n=vl,r=_l;n=(r&~(1<<32-cn(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=dp++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=mp++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:xh,useFormState:Sm,useActionState:Sm,useOptimistic:function(e){var t=wp();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=tg.bind(null,B,!0,n),n.dispatch=t,[e,t]},useMemoCache:nm,useCacheRefresh:function(){return wp().memoizedState=wh.bind(null,B)},useEffectEvent:function(e){var t=wp(),n={impl:e};return t.memoizedState=n,function(){if(G&2)throw Error(i(440));return n.impl.apply(void 0,arguments)}}},sg={readContext:vu,use:tm,useCallback:fh,useContext:vu,useEffect:ah,useImperativeHandle:uh,useInsertionEffect:sh,useLayoutEffect:ch,useMemo:ph,useReducer:im,useRef:th,useState:function(){return im(rm)},useDebugValue:dh,useDeferredValue:function(e,t){return hh(Tp(),V.memoizedState,e,t)},useTransition:function(){var e=im(rm)[0],t=Tp().memoizedState;return[typeof e==`boolean`?e:em(e),t]},useSyncExternalStore:sm,useId:Sh,useHostTransitionStatus:xh,useFormState:Cm,useActionState:Cm,useOptimistic:function(e,t){return mm(Tp(),V,e,t)},useMemoCache:nm,useCacheRefresh:Ch,useEffectEvent:oh},cg={readContext:vu,use:tm,useCallback:fh,useContext:vu,useEffect:ah,useImperativeHandle:uh,useInsertionEffect:sh,useLayoutEffect:ch,useMemo:ph,useReducer:om,useRef:th,useState:function(){return om(rm)},useDebugValue:dh,useDeferredValue:function(e,t){var n=Tp();return V===null?mh(n,e,t):hh(n,V.memoizedState,e,t)},useTransition:function(){var e=om(rm)[0],t=Tp().memoizedState;return[typeof e==`boolean`?e:em(e),t]},useSyncExternalStore:sm,useId:Sh,useHostTransitionStatus:xh,useFormState:Em,useActionState:Em,useOptimistic:function(e,t){var n=Tp();return V===null?(n.baseState=e,[e,n.queue.dispatch]):mm(n,V,e,t)},useMemoCache:nm,useCacheRefresh:Ch,useEffectEvent:oh};function lg(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:S({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var ug={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=_2(),i=cf(r);i.payload=t,n!=null&&(i.callback=n),(t=lf(e,i,r))!==null&&(b2(t,e,r),uf(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=_2(),i=cf(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),(t=lf(e,i,r))!==null&&(b2(t,e,r),uf(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=_2(),r=cf(n);r.tag=2,t!=null&&(r.callback=t),(t=lf(e,r,n))!==null&&(b2(t,e,n),uf(t,e,n))}};function dg(e,t,n,r,i,a,o){return typeof(e=e.stateNode).shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!ls(n,r)||!ls(i,a):!0}function fg(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&ug.enqueueReplaceState(t,t.state,null)}function pg(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=S({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function mg(e){mc(e)}function hg(e){console.error(e)}function gg(e){mc(e)}function _g(e,t){try{(0,e.onUncaughtError)(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function vg(e,t,n){try{(0,e.onCaughtError)(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function yg(e,t,n){return n=cf(n),n.tag=3,n.payload={element:null},n.callback=function(){_g(e,t)},n}function bg(e){return e=cf(e),e.tag=3,e}function xg(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){vg(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){vg(t,n,r),typeof i!=`function`&&(a2===null?a2=new Set([this]):a2.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function Sg(e,t,n,r,a){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if((t=n.alternate)!==null&&hu(t,n,a,!0),(n=Sf.current)!==null){switch(n.tag){case 31:case 13:case 19:return Cf===null?a4():n.alternate===null&&yy===0&&(yy=3),n.flags&=-257,n.flags|=65536,n.lanes=a,r===gd?n.flags|=16384:((t=n.updateQueue)===null?n.updateQueue=new Set([r]):t.add(r),w4(e,r,a)),!1;case 22:return n.flags|=65536,r===gd?n.flags|=16384:((t=n.updateQueue)===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue)===null?t.retryQueue=new Set([r]):n.add(r),w4(e,r,a)),!1}throw Error(i(435,n.tag))}return w4(e,r,a),a4(),!1}if(z)return(t=Sf.current)===null?(r!==eu&&(t=Error(i(423),{cause:r}),su(ll(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,r=ll(r,n),a=yg(e.stateNode,r,a),df(e,a),yy!==4&&(yy=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=a,r!==eu&&(e=Error(i(422),{cause:r}),su(ll(e,n)))),!1;var o=Error(i(520),{cause:r});if(o=ll(o,n),Ty===null?Ty=[o]:Ty.push(o),yy!==4&&(yy=2),t===null)return!0;r=ll(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=yg(n.stateNode,r,e),df(n,e),!1;case 1:if(t=n.type,o=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||o!==null&&typeof o.componentDidCatch==`function`&&(a2===null||!a2.has(o))))return n.flags|=65536,a&=-a,n.lanes|=a,a=bg(a),xg(a,e,n,r),df(n,a),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Cg=Error(i(461)),wg=!1;function Tg(e,t,n,r){t.child=e===null?rf(t,null,n,r):nf(t,e.child,n,r)}function Eg(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return _u(t),r=_p(e,t,n,o,a,i),s=xp(),e!==null&&!wg?(Sp(e,t,i),E_(e,t,i)):(z&&s&&xl(t),t.flags|=1,Tg(e,t,r,i),t.child)}function e_(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!el(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,t_(e,t,a,r,i)):(e=rl(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!e1(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?ls:n,n(o,r)&&e.ref===t.ref)return E_(e,t,i)}return t.flags|=1,e=tl(a,r),e.ref=t.ref,e.return=t,t.child=e}function t_(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(ls(a,r)&&e.ref===t.ref){if(wg=!1,t.pendingProps=r=a,e1(e,i))e.flags&131072&&(wg=!0);else return t.lanes=e.lanes,E_(e,t,i)}}return l_(e,t,n,r,i)}function n_(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return i_(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&dd(t,a===null?null:a.cachePool),a===null?bf():yf(t,a),Ef(t);else return r=t.lanes=536870912,i_(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&dd(t,null),bf(),ep()):(dd(t,a.cachePool),yf(t,a),ep(),t.memoizedState=null);return Tg(e,t,i,n),t.child}function r_(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function i_(e,t,n,r,i){var a=ud();return a=a===null?null:{parent:wu._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&dd(t,null),bf(),Ef(t),e!==null&&hu(e,t,r,!0),t.childLanes=i,null}function a_(e,t){return t=v_({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function o_(e,t,n){return nf(t,e.child,null,n),e=a_(t,t.pendingProps),e.flags|=2,tp(t),t.memoizedState=null,e}function s_(e,t,n){var r=t.pendingProps,a=!!(t.flags&128);if(t.flags&=-129,e===null){if(z){if(r.mode===`hidden`)return e=a_(t,r),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},r_(null,e);if(Tf(t),(e=R)?(e=s8(e,El),(e=e!==null&&e.data===`&`?e:null)!==null&&(t.memoizedState={dehydrated:e,treeContext:gl===null?null:{id:_l,overflow:vl},retryLane:536870912,hydrationErrors:null},n=ol(e),n.return=t,t.child=n,wl=t,R=null)):e=null,e===null)throw tu(t);return t.lanes=536870912,null}return a_(t,r)}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(Tf(t),a){if(t.flags&256)t.flags&=-257,t=o_(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(i(558))}else if(wg||hu(e,t,n,!1),a=(n&e.childLanes)!==0,wg||a){if(_f.current===null){if((r=K)!==null&&(s=wn(r,n))!==0&&s!==o.retryLane)throw o.retryLane=s,xc(e,s),b2(r,e,s),Cg;a4()}t=o_(e,t,n)}else e=o.treeContext,R=d8(s.nextSibling),wl=t,z=!0,Tl=null,El=!1,e!==null&&Cl(t,e),t=a_(t,r),t.flags|=0x8001000;return t}return e=tl(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function c_(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(i(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function l_(e,t,n,r,i){return _u(t),n=_p(e,t,n,r,void 0,i),r=xp(),e!==null&&!wg?(Sp(e,t,i),E_(e,t,i)):(z&&r&&xl(t),t.flags|=1,Tg(e,t,n,i),t.child)}function u_(e,t,n,r,i,a){return _u(t),t.updateQueue=null,n=yp(t,r,n,i),vp(e),r=xp(),e!==null&&!wg?(Sp(e,t,a),E_(e,t,a)):(z&&r&&xl(t),t.flags|=1,Tg(e,t,n,a),t.child)}function d_(e,t,n,r,i){if(_u(t),t.stateNode===null){var a=wc,o=n.contextType;typeof o==`object`&&o&&(a=vu(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=ug,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},of(t),o=n.contextType,a.context=typeof o==`object`&&o?vu(o):wc,a.state=t.memoizedState,typeof(o=n.getDerivedStateFromProps)==`function`&&(lg(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&ug.enqueueReplaceState(a,a.state,null),mf(t,r,a,i),pf(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=pg(n,s);a.props=c;var l=a.context,u=n.contextType;o=wc,typeof u==`object`&&u&&(o=vu(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&fg(t,a,r,o),af=!1;var f=t.memoizedState;a.state=f,mf(t,r,a,i),pf(),l=t.memoizedState,s||f!==l||af?(typeof d==`function`&&(lg(t,n,d,r),l=t.memoizedState),(c=af||dg(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,sf(e,t),o=t.memoizedProps,u=pg(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=wc,typeof l==`object`&&l&&(c=vu(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&fg(t,a,r,c),af=!1,f=t.memoizedState,a.state=f,mf(t,r,a,i),pf();var p=t.memoizedState;o!==d||f!==p||af||e!==null&&e.dependencies!==null&&gu(e.dependencies)?(typeof s==`function`&&(lg(t,n,s,r),p=t.memoizedState),(u=af||dg(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&gu(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,c_(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=nf(t,e.child,null,i),t.child=nf(t,null,n,i)):Tg(e,t,n,i),t.memoizedState=a.state,e=t.child):e=E_(e,t,i),e}function f_(e,t,n,r){return au(),t.flags|=256,Tg(e,t,n,r),t.child}var p_={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function m_(e){return{baseLanes:e,cachePool:fd()}}function h_(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=Cy),e}function g_(e,t,n){var r=t.pendingProps,a=!1,o=!!(t.flags&128),s;if((s=o)||(s=e!==null&&e.memoizedState===null?!1:!!(np.current&2)),s&&(a=!0,t.flags&=-129),s=!!(t.flags&32),t.flags&=-33,e===null){if(z){if(a?wf(t):ep(),(e=R)?(e=s8(e,El),(e=e!==null&&e.data!==`&`?e:null)!==null&&(t.memoizedState={dehydrated:e,treeContext:gl===null?null:{id:_l,overflow:vl},retryLane:536870912,hydrationErrors:null},n=ol(e),n.return=t,t.child=n,wl=t,R=null)):e=null,e===null)throw tu(t);return t.lanes=l8(e)?32:536870912,null}return o=r.children,r=r.fallback,a?(ep(),a=t.mode,o=v_({mode:`hidden`,children:o},a),r=il(r,a,n,null),o.return=t,r.return=t,o.sibling=r,t.child=o,r=t.child,r.memoizedState=m_(n),r.childLanes=h_(e,s,n),t.memoizedState=p_,r_(null,r)):(wf(t),__(t,o))}var c=e.memoizedState;if(c!==null){var l=c.dehydrated;if(l!==null)return function(e,t,n,r,a,o,s,c){if(n)return t.flags&256?(wf(t),t.flags&=-257,y_(e,t,c)):t.memoizedState===null?(ep(),o=a.fallback,s=t.mode,a=v_({mode:`visible`,children:a.children},s),o=il(o,s,c,null),o.flags|=2,a.return=t,o.return=t,a.sibling=o,t.child=a,nf(t,e.child,null,c),a=t.child,a.memoizedState=m_(c),a.childLanes=h_(e,r,c),t.memoizedState=p_,r_(null,a)):(ep(),t.child=e.child,t.flags|=128,null);if(wf(t),l8(o)){if(r=o.nextSibling&&o.nextSibling.dataset)var l=r.dgst;return(r=l)!==``&&(a=Error(i(419)),a.stack=``,a.digest=r,su({value:a,source:null,stack:null})),y_(e,t,c)}if(wg||hu(e,t,c,!1),r=(c&e.childLanes)!==0,wg||r){if(_f.current!==null)return y_(e,t,c);if((r=K)!==null&&(a=wn(r,c))!==0&&a!==s.retryLane)throw s.retryLane=a,xc(e,a),b2(r,e,a),Cg;return c8(o)||a4(),y_(e,t,c)}return c8(o)?(t.flags|=192,t.child=e.child,null):(e=s.treeContext,R=d8(o.nextSibling),wl=t,z=!0,Tl=null,El=!1,e!==null&&Cl(t,e),t=__(t,a.children),t.flags|=0x8001000,t)}(e,t,o,s,r,l,c,n)}return a?(ep(),a=r.fallback,o=t.mode,c=e.child,l=c.sibling,r=tl(c,{mode:`hidden`,children:r.children}),r.subtreeFlags=c.subtreeFlags&0x47f00000,l===null?(a=il(a,o,n,null),a.flags|=2):a=tl(l,a),a.return=t,r.return=t,r.sibling=a,t.child=r,r_(null,r),r=t.child,(a=e.child.memoizedState)===null?a=m_(n):((o=a.cachePool)===null?o=fd():(c=wu._currentValue,o=o.parent===c?o:{parent:c,pool:c}),a={baseLanes:a.baseLanes|n,cachePool:o}),r.memoizedState=a,r.childLanes=h_(e,s,n),t.memoizedState=p_,r_(e.child,r)):(wf(t),n=e.child,e=n.sibling,n=tl(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&((s=t.deletions)===null?(t.deletions=[e],t.flags|=16):s.push(e)),t.child=n,t.memoizedState=null,n)}function __(e,t){return t=v_({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function v_(e,t){return e=Ec(22,e,null,t),e.lanes=0,e}function y_(e,t,n){return nf(t,e.child,null,n),e=__(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function b_(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),pu(e.return,t,n)}function x_(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&ap(n)===null&&(t=e),e=e.sibling}return t}function S_(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function C_(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function w_(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=np.current;if(t.flags&128)return rp(t,o),null;var s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,rp(t,o),i===`backwards`&&e!==null?(C_(e),Tg(e,t,r,n),C_(e)):Tg(e,t,r,n),r=z?pl:0,!s&&e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&b_(e,n,t);else if(e.tag===19)b_(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`backwards`:(n=x_(t.child))===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null,C_(t)),S_(t,!0,i,null,a,r);break;case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if((e=i.alternate)!==null&&ap(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}S_(t,!0,n,null,a,r);break;case`together`:S_(t,!1,null,null,void 0,r);break;case`independent`:t.memoizedState=null;break;default:(n=x_(t.child))===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),S_(t,!1,i,n,a,r)}return t.child}function T_(e,t,n){var r=t.pendingProps;return du(t,t.type,r.value),Tg(e,t,r.children,n),t.child}function E_(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),by|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(hu(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(i(153));if(t.child!==null){for(e=t.child,n=tl(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=tl(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function e1(e,t){return(e.lanes&t)!==0||!!((e=e.dependencies)!==null&&gu(e))}function t1(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)wg=!0;else{if(!e1(e,n)&&!(t.flags&128))return wg=!1,function(e,t,n){switch(t.tag){case 3:st(t,t.stateNode.containerInfo),du(t,wu,e.memoizedState.cache),au();break;case 27:case 5:D(t);break;case 4:st(t,t.stateNode.containerInfo);break;case 10:du(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Tf(t),null;break;case 13:var r=t.memoizedState;if(r!==null){if(r.dehydrated!==null)return wf(t),t.flags|=128,null;r=hu(e,t,n,!1);var i=t.child.childLanes;return r||(n&i)!==0?g_(e,t,n):(wf(t),(e=E_(e,t,n))===null?null:e.sibling)}wf(t);break;case 19:if(t.flags&128)return w_(e,t,n);if(i=!!(e.flags&128),r=(n&t.childLanes)!==0,r||=(hu(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return w_(e,t,n);t.flags|=128}if((i=t.memoizedState)!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),rp(t,np.current),r)break;return null;case 22:return t.lanes=0,n_(e,t,n,t.pendingProps);case 24:du(t,wu,e.memoizedState.cache)}return E_(e,t,n)}(e,t,n);wg=!!(e.flags&131072)}}else wg=!1,z&&t.flags&1048576&&bl(t,pl,t.index);switch(t.lanes=0,t.tag){case 16:e:{var r=t.pendingProps;if(e=yd(t.elementType),t.type=e,typeof e==`function`)el(e)?(r=pg(e,r),t.tag=1,t=d_(null,t,e,r,n)):(t.tag=0,t=l_(null,t,e,r,n));else{if(e!=null){var a=e.$$typeof;if(a===de){t.tag=11,t=Eg(null,t,e,r,n);break e}if(a===me){t.tag=14,t=e_(null,t,e,r,n);break e}if(a===ue){t.tag=10,t.type=e,t=T_(null,t,n);break e}}throw t=we(e)||e,Error(i(306,t,``))}}return t;case 0:return l_(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,a=pg(r,t.pendingProps),d_(e,t,r,a,n);case 3:e:{if(st(t,t.stateNode.containerInfo),e===null)throw Error(i(387));r=t.pendingProps;var o=t.memoizedState;a=o.element,sf(e,t),mf(t,r,null,n);var s=t.memoizedState;if(r=s.cache,du(t,wu,r),r!==o.cache&&mu(t,[wu],n,!0),pf(),r=s.element,o.isDehydrated){if(o={element:r,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=f_(e,t,r,n);break e}if(r!==a){a=ll(Error(i(424)),t),su(a),t=f_(e,t,r,n);break e}for(e=(e=t.stateNode.containerInfo).nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,R=d8(e.firstChild),wl=t,z=!0,Tl=null,El=!0,n=rf(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|0x8001000,n=n.sibling}else{if(au(),r===a){t=E_(e,t,n);break e}Tg(e,t,r,n)}t=t.child}return t;case 26:return c_(e,t),e===null?(n=w8(t.type,null,t.pendingProps,null))?t.memoizedState=n:z||(t.stateNode=v6(t.type,t.pendingProps,E.current,t)):t.memoizedState=w8(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return D(t),e===null&&z&&(r=t.stateNode=h8(t.type,t.pendingProps,E.current),wl=t,El=!0,a=R,eb(t.type)?(f8=a,R=d8(r.firstChild)):R=a),Tg(e,t,t.pendingProps.children,n),c_(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&z&&((a=r=R)&&((r=a8(r,t.type,t.pendingProps,El))===null?a=!1:(t.stateNode=r,wl=t,R=d8(r.firstChild),El=!1,a=!0)),a||tu(t)),D(t),a=t.type,o=t.pendingProps,s=e===null?null:e.memoizedProps,r=o.children,y6(a,o)?r=null:s!==null&&y6(a,s)&&(t.flags|=32),t.memoizedState!==null&&(a=_p(e,t,bp,null,null,n),Cx._currentValue=a),c_(e,t),Tg(e,t,r,n),t.child;case 6:return e===null&&z&&((e=n=R)&&((n=o8(n,t.pendingProps,El))===null?e=!1:(t.stateNode=n,wl=t,R=null,e=!0)),e||tu(t)),null;case 13:return g_(e,t,n);case 4:return st(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=nf(t,null,r,n):Tg(e,t,r,n),t.child;case 11:return Eg(e,t,t.type,t.pendingProps,n);case 7:return r=t.pendingProps,c_(e,t),Tg(e,t,r,n),t.child;case 8:case 12:return Tg(e,t,t.pendingProps.children,n),t.child;case 10:return T_(e,t,n);case 9:return a=t.type._context,r=t.pendingProps.children,_u(t),a=vu(a),r=r(a),t.flags|=1,Tg(e,t,r,n),t.child;case 14:return e_(e,t,t.type,t.pendingProps,n);case 15:return t_(e,t,t.type,t.pendingProps,n);case 19:return w_(e,t,n);case 31:return s_(e,t,n);case 22:return n_(e,t,n,t.pendingProps);case 24:return _u(t),r=vu(wu),e===null?((a=ud())===null&&(a=K,o=Tu(),a.pooledCache=o,o.refCount++,o!==null&&(a.pooledCacheLanes|=n),a=o),t.memoizedState={parent:r,cache:a},of(t),du(t,wu,a)):((e.lanes&n)!==0&&(sf(e,t),mf(t,null,null,n),pf()),a=e.memoizedState,o=t.memoizedState,a.parent===r?(r=o.cache,du(t,wu,r),r!==a.cache&&mu(t,[wu],n,!0)):(a={parent:r,cache:r},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),du(t,wu,r))),Tg(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),(r=t.pendingProps).name!=null&&r.name!==`auto`?t.flags|=e===null?18882560:18874368:z&&xl(t),e!==null&&e.memoizedProps.name!==r.name?t.flags|=4194816:c_(e,t),Tg(e,t,r.children,n),t.child;case 29:throw t.pendingProps}throw Error(i(156,t.tag))}function n1(e){e.flags|=4}function r1(e,t,n,r,i){var a;if((a=!!(e.mode&32))&&(a=n===null?dx(t,r):dx(t,r)&&(r.src!==n.src||r.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(i&335544128)===i){if(e.stateNode.complete)e.flags|=8192;else if(n4())e.flags|=8192;else throw bd=gd,md}}else e.flags&=-16777217}function i1(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!fx(t)){if(n4())e.flags|=8192;else throw bd=gd,md}}function a1(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:yn(),e.lanes|=t,wy|=t)}function o1(e,t){if(!z)switch(e.tailMode){case`visible`:break;case`collapsed`:for(var n=e.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function H(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&0x47f00000,r|=i.flags&0x47f00000,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function s1(e,t,n){var r=t.pendingProps;switch(Sl(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:case 1:return H(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),fu(wu),ct(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(iu(t)?n1(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,ou())),H(t),null;case 26:var a=t.type,o=t.memoizedState;return e===null?(n1(t),o===null?(H(t),r1(t,a,null,r,n)):(H(t),i1(t,o))):o?o===e.memoizedState?(H(t),t.flags&=-16777217):(n1(t),H(t),i1(t,o)):((e=e.memoizedProps)!==r&&n1(t),H(t),r1(t,a,e,r,n)),null;case 27:if(lt(t),n=E.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&n1(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return H(t),t.subtreeFlags&=-33554433,null}e=it.current,iu(t)?nu(t,e):(e=h8(a,r,n),t.stateNode=e,n1(t))}return H(t),t.subtreeFlags&=-33554433,null;case 5:if(lt(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&n1(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return H(t),t.subtreeFlags&=-33554433,null}if(o=it.current,iu(t))nu(t,o);else{var s=h6(E.current);switch(o){case 1:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case 2:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;default:switch(a){case`svg`:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case`math`:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;case`script`:o=s.createElement(`div`),o.innerHTML=`<script><\/script>`,o=o.removeChild(o.firstChild);break;case`select`:o=typeof r.is==`string`?s.createElement(`select`,{is:r.is}):s.createElement(`select`),r.multiple?o.multiple=!0:r.size&&(o.size=r.size);break;default:o=typeof r.is==`string`?s.createElement(a,{is:r.is}):s.createElement(a)}}o[rr]=t,o[ir]=r;e:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)o.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break;for(;s.sibling===null;){if(s.return===null||s.return===t)break e;s=s.return}s.sibling.return=s.return,s=s.sibling}switch(t.stateNode=o,l6(o,a,r),a){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break;case`img`:r=!0;break;default:r=!1}r&&n1(t)}}return H(t),t.subtreeFlags&=-33554433,r1(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&n1(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(i(166));if(e=E.current,iu(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,(a=wl)!==null)switch(a.tag){case 27:case 5:r=a.memoizedProps}e[rr]=t,(e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||s6(e.nodeValue,n)))||tu(t,!0)}else e=h6(e).createTextNode(r),e[rr]=t,t.stateNode=e}return H(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=iu(t),n!==null){if(e===null){if(!r)throw Error(i(318));if(e=t.memoizedState,!(e=e===null?null:e.dehydrated))throw Error(i(557));e[rr]=t}else au(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;H(t),e=!1}else n=ou(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(tp(t),t):(tp(t),null);if(t.flags&128)throw Error(i(558))}return H(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=iu(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(i(318));if(a=t.memoizedState,!(a=a===null?null:a.dehydrated))throw Error(i(317));a[rr]=t}else au(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;H(t),a=!1}else a=ou(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(tp(t),t):(tp(t),null)}return tp(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,a=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(a=r.alternate.memoizedState.cachePool.pool),o=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(o=r.memoizedState.cachePool.pool),o!==a&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),a1(t,t.updateQueue),H(t),null);case 4:return ct(),e===null&&w3(t.stateNode.containerInfo),t.flags|=67108864,H(t),null;case 10:return fu(t.type),H(t),null;case 19:if(ip(t),(r=t.memoizedState)===null)return H(t),null;if(a=!!(t.flags&128),(o=r.rendering)===null){if(a)o1(r,!1);else{if(yy!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if((o=ap(e))!==null){for(t.flags|=128,o1(r,!1),e=o.updateQueue,t.updateQueue=e,a1(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)nl(n,e),n=n.sibling;return rp(t,np.current&1|2),z&&yl(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&St()>r2&&(t.flags|=128,a=!0,o1(r,!1),t.lanes=4194304)}}else{if(!a){if((e=ap(o))!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,a1(t,e),o1(r,!0),r.tail===null&&r.tailMode!==`collapsed`&&r.tailMode!==`visible`&&!o.alternate&&!z)return H(t),null}else 2*St()-r.renderingStartTime>r2&&n!==536870912&&(t.flags|=128,a=!0,o1(r,!1),t.lanes=4194304)}r.isBackwards?(o.sibling=t.child,t.child=o):((e=r.last)===null?t.child=o:e.sibling=o,r.last=o)}if(r.tail!==null){e=r.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=St(),e.sibling=null,o=np.current,o=a?o&1|2:o&1,r.tailMode===`visible`||r.tailMode===`collapsed`||!n||z?rp(t,o):(n=o,T(Sf,t),T(np,n),Cf===null&&(Cf=t)),z&&yl(t,r.treeForkCount),e}return H(t),null;case 22:case 23:return tp(t),xf(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(H(t),t.subtreeFlags&6&&(t.flags|=8192)):H(t),(n=t.updateQueue)!==null&&a1(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&rt(ld),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),fu(wu),H(t),null;case 25:return null;case 30:return t.flags|=33554432,H(t),null}throw Error(i(156,t.tag))}function c1(e,t){switch(Sl(t),t.tag){case 1:return(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 3:return fu(wu),ct(),(e=t.flags)&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return lt(t),null;case 31:if(t.memoizedState!==null){if(tp(t),t.alternate===null)throw Error(i(340));au()}return(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 13:if(tp(t),(e=t.memoizedState)!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(i(340));au()}return(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 19:return ip(t),(e=t.flags)&65536?(t.flags=e&-65537|128,(e=t.memoizedState)!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return ct(),null;case 10:return fu(t.type),null;case 22:case 23:return tp(t),xf(),e!==null&&rt(ld),(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 24:return fu(wu),null;default:return null}}function l1(e,t){switch(Sl(t),t.tag){case 3:fu(wu),ct();break;case 26:case 27:case 5:lt(t);break;case 4:ct();break;case 31:t.memoizedState!==null&&tp(t);break;case 13:tp(t);break;case 19:ip(t);break;case 10:fu(t.type);break;case 22:case 23:tp(t),xf(),e!==null&&rt(ld);break;case 24:fu(wu)}}function u1(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){Z(t,t.return,e)}}function d1(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){Z(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){Z(t,t.return,e)}}function f1(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{gf(t,n)}catch(t){Z(e,e.return,t)}}}function p1(e,t,n){n.props=pg(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){Z(e,t,n)}}function m1(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var i=e.stateNode,a=dc(e.memoizedProps,i);(i.ref===null||i.ref.name!==a)&&(i.ref=db(a)),r=i.ref;break;case 7:if(e.stateNode===null){var o=new fb(e);d(e.child,!1,e8,o,void 0,void 0),e.stateNode=o}r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){Z(e,t,n)}}function h1(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){Z(e,t,n)}finally{e.refCleanup=null,(e=e.alternate)!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){Z(e,t,n)}else n.current=null}}function g1(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)n8(e.stateNode,t[n])}function _1(e){for(var t=e.return;t!==null&&(b1(t)&&n8(e.stateNode,t.stateNode),!y1(t));)t=t.return}function v1(e){for(var t=e.return;t!==null&&(b1(t)&&r8(e.stateNode,t.stateNode),!y1(t));)t=t.return}function y1(e){return e.tag===5||e.tag===3||e.tag===27}function b1(e){return e&&e.tag===7&&e.stateNode!==null}function x1(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){Z(e,e.return,t)}}function S1(e,t,n){try{var r=e.stateNode;d6(r,e.type,n,t),r[ir]=t}catch(t){Z(e,e.return,t)}}function C1(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&eb(e.type)||e.tag===4}function w1(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||C1(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&eb(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function T1(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(i,t):((t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).appendChild(i),(n=n._reactRootContainer)!=null||t.onclick!==null||(t.onclick=bi)),g1(e,r),A=!0;else if(i!==4&&(i===27&&(g1(e,r),r=null,eb(e.type)&&(n=e.stateNode,t=null)),(e=e.child)!==null))for(T1(e,t,n,r),e=e.sibling;e!==null;)T1(e,t,n,r),e=e.sibling}function E1(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?n.insertBefore(i,t):n.appendChild(i),g1(e,r),A=!0;else if(i!==4&&(i===27&&(g1(e,r),r=null,eb(e.type)&&(n=e.stateNode)),(e=e.child)!==null))for(E1(e,t,n,r),e=e.sibling;e!==null;)E1(e,t,n,r),e=e.sibling}function e0(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);l6(t,r,n),t[rr]=e,t[ir]=n}catch(t){Z(e,e.return,t)}}var t0=!1,n0=null;function r0(e){(e.tag===30||e.subtreeFlags&33554432)&&(t0=!0)}var i0=null;function a0(){var e=i0;return i0=null,e}var o0=0;function s0(e,t,n,r,i){return o0=0,c0(e.child,t,n,r,i)}function c0(e,t,n,r,i){for(var a=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(r!==null){var s=ob(o);r.push(s),s.view&&(a=!0)}else a||ob(o).view&&(a=!0);t0=!0,rb(o,o0===0?t:t+`_`+o0,n),o0++}else e.tag===22&&e.memoizedState!==null||e.tag===30&&i||c0(e.child,t,n,r,i)&&(a=!0);e=e.sibling}return a}function l0(e,t){for(;e!==null;)e.tag===5?ib(e.stateNode,e.memoizedProps):e.tag===22&&e.memoizedState!==null||e.tag===30&&t||l0(e.child,t),e=e.sibling}function u0(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(u0(e),e.tag===30&&e.flags&18874368&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name===`auto`)throw Error(i(544));var n=t.name;(t=pc(t.default,t.share))!==`none`&&(s0(e,n,t,null,!1)||l0(e.child,!1))}e=e.sibling}}function d0(e,t){if(e.tag===30){var n=e.stateNode,r=e.memoizedProps,i=dc(r,n),a=pc(r.default,n.paired?r.share:r.enter);a===`none`?u0(e):s0(e,i,a,null,!1)?(u0(e),n.paired||t||y2(e,r.onEnter)):l0(e.child,!1)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)d0(e,t),e=e.sibling;else u0(e)}function f0(e){if(n0!==null&&n0.size!==0){var t=n0;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.memoizedProps,r=n.name;if(r!=null&&r!==`auto`){var i=t.get(r);if(i!==void 0){var a=pc(n.default,n.share);if(a!==`none`&&(s0(e,r,a,null,!1)?(a=e.stateNode,i.paired=a,a.paired=i,y2(e,n.onShare)):l0(e.child,!1)),t.delete(r),t.size===0)break}}}f0(e)}e=e.sibling}}}function p0(e){if(e.tag===30){var t=e.memoizedProps,n=dc(t,e.stateNode),r=n0===null?void 0:n0.get(n),i=pc(t.default,r===void 0?t.exit:t.share);i!==`none`&&(s0(e,n,i,null,!1)?r===void 0?y2(e,t.onExit):(i=e.stateNode,r.paired=i,i.paired=r,n0.delete(n),y2(e,t.onShare)):l0(e.child,!1)),n0!==null&&f0(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)p0(e),e=e.sibling;else n0!==null&&f0(e)}function m0(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=dc(t,e.stateNode);t=pc(t.default,t.update),e.flags&=-5,t!==`none`&&s0(e,n,t,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&m0(e);e=e.sibling}}function h0(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.stateNode;t.paired!==null&&(t.paired=null,l0(e.child,!1))}h0(e)}e=e.sibling}}function g0(e){if(e.tag===30)e.stateNode.paired=null,l0(e.child,!1),h0(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)g0(e),e=e.sibling;else h0(e)}function _0(e){for(e=e.child;e!==null;)e.tag===30?l0(e.child,!1):e.subtreeFlags&33554432&&_0(e),e=e.sibling}function v0(e,t,n,r,i,a,o){for(var s=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(a!==null&&o0<a.length){var l=a[o0],u=ob(c);(l.view||u.view)&&(s=!0);var d;if(d=!(e.flags&4)){if(u.clip)d=!0;else{d=l.rect;var f=u.rect;d=d.y!==f.y||d.x!==f.x||d.height!==f.height||d.width!==f.width}}d&&(e.flags|=4),u.abs?u=!l.abs:(l=l.rect,u=u.rect,u=l.height!==u.height||l.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;e.flags&4&&rb(c,o0===0?n:n+`_`+o0,i),s&&e.flags&4||(i0===null&&(i0=[]),i0.push(c,o0===0?r:r+`_`+o0,t.memoizedProps)),o0++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&o?e.flags|=t.flags&32:v0(e,t.child,n,r,i,a,o)&&(s=!0));t=t.sibling}return s}function y0(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,r=e.stateNode,i=dc(n,r),a=pc(n.default,n.update);if(t){r=r.clones;var o=r===null?null:r.map(sb)}else o=e.memoizedState,e.memoizedState=null;r=e;var s=e.child;o0=0,i=v0(r,s,i,i,a,o,!1),e.flags&4&&i&&(t||y2(e,n.onUpdate))}else e.subtreeFlags&33554432&&y0(e,t);e=e.sibling}}var b0=!1,U=!1,x0=!1,S0=!1,C0=typeof WeakSet==`function`?WeakSet:Set,w0=null,T0=!1,E0=!1,ev=!1,tv=!1;function nv(e,t,n){if(e=e.containerInfo,p6=r5,e=ms(e),hs(e)){if(`selectionStart`in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var i=r.getSelection&&r.getSelection();if(i&&i.rangeCount!==0){r=i.anchorNode;var a=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{r.nodeType,o.nodeType}catch{r=null;break e}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;t:for(;;){for(var m;f!==r||a!==0&&f.nodeType!==3||(c=s+a),f!==o||i!==0&&f.nodeType!==3||(l=s+i),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break t;if(p===r&&++u===a&&(c=s),p===o&&++d===i&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}r=c===-1||l===-1?null:{start:c,end:l}}else r=null}r||={start:0,end:0}}else r=null;for(m6={focusedElem:e,selectionRange:r},r5=!1,n=(n&335544064)===n,w0=t,t=n?9270:1024;w0!==null;){if(e=w0,n&&(r=e.deletions)!==null)for(a=0;a<r.length;a++)n&&p0(r[a]);if(e.alternate===null&&e.flags&2)n&&r0(e),rv(n);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&n&&p0(r),rv(n);continue}if(r!==null&&r.memoizedState!==null){n&&r0(e),rv(n);continue}}r=e.child,(e.subtreeFlags&t)!==0&&r!==null?(r.return=e,w0=r):(n&&m0(e),rv(n))}}n0=null}function rv(e){for(;w0!==null;){var t=w0,n=e,r=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if(a&1024&&r!==null){n=void 0,a=r.memoizedProps,r=r.memoizedState;var o=t.stateNode;try{var s=pg(t.type,a);n=o.getSnapshotBeforeUpdate(s,r),o.__reactInternalSnapshotBeforeUpdate=n}catch(e){Z(t,t.return,e)}}break;case 3:if(a&1024){if(r=t.stateNode.containerInfo,(n=r.nodeType)===9)i8(r);else if(n===1)switch(r.nodeName){case`HEAD`:case`HTML`:case`BODY`:i8(r);break;default:r.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&r!==null&&(n=dc(r.memoizedProps,r.stateNode),a=t.memoizedProps,(a=pc(a.default,a.update))!==`none`&&s0(r,n,a,r.memoizedState=[],!0));break;default:if(a&1024)throw Error(i(163))}if((r=t.sibling)!==null){r.return=t.return,w0=r;break}w0=t.return}}function iv(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:Sv(e,n),r&4&&u1(5,n);break;case 1:if(Sv(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){Z(n,n.return,e)}else{var i=pg(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){Z(n,n.return,e)}}}r&64&&f1(n),r&512&&m1(n,n.return);break;case 3:if(Sv(e,n),r&64&&(e=n.updateQueue)!==null){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:case 1:t=n.child.stateNode}try{gf(e,t)}catch(e){Z(n,n.return,e)}}break;case 27:t===null&&r&4&&e0(n);case 26:case 5:Sv(e,n),t===null&&r&4&&x1(n),r&512&&m1(n,n.return);break;case 12:Sv(e,n);break;case 31:Sv(e,n),r&4&&fv(e,n);break;case 13:Sv(e,n),r&4&&pv(e,n),r&64&&(e=n.memoizedState)!==null&&(e=e.dehydrated)!==null&&(n=e3.bind(null,n),u8(e,n));break;case 22:if(!(r=n.memoizedState!==null||b0)){var a=t!==null&&t.memoizedState!==null||U;t=b0,i=U,b0=r,(U=a)&&!i?(r=2,n.subtreeFlags&8772&&(r|=1),wv(e,n,r)):Sv(e,n),b0=t,U=i}break;case 30:Sv(e,n),r&512&&m1(n,n.return);break;case 7:r&512&&m1(n,n.return);default:Sv(e,n)}}function av(e,t){for(e=e.child;e!==null;)ov(e,t),e=e.sibling}function ov(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var r=n.style;typeof r.setProperty==`function`?r.setProperty(`display`,`none`,`important`):r.display=`none`}else{var i=e.stateNode,a=e.memoizedProps.style,o=a!=null&&a.hasOwnProperty(`display`)?a.display:null;i.style.display=o==null||typeof o==`boolean`?``:(``+o).trim()}}catch(t){Z(e,e.return,t)}sv(e,t);break;case 6:try{e.stateNode.nodeValue=t?``:e.memoizedProps,A=!0}catch(t){Z(e,e.return,t)}break;case 18:try{var s=e.stateNode;t?nb(s,!0):nb(e.stateNode,!1)}catch(t){Z(e,e.return,t)}break;case 22:case 23:e.memoizedState===null&&av(e,t);break;default:av(e,t)}}function sv(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,r=t;switch(n.tag){case 4:ov(n,r);break e;case 22:n.memoizedState===null&&sv(n,r);break e;default:sv(n,r)}}e=e.sibling}}function cv(e){var t=e.alternate;t!==null&&(e.alternate=null,cv(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode)!==null&&fr(t),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var W=null,lv=!1;function uv(e,t,n){for(n=n.child;n!==null;)dv(e,t,n),n=n.sibling}function dv(e,t,n){if(on&&typeof on.onCommitFiberUnmount==`function`)try{on.onCommitFiberUnmount(an,n)}catch{}switch(n.tag){case 26:U||h1(n,t),uv(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!U&&(n=n.stateNode).parentNode.removeChild(n);break;case 27:U||h1(n,t),v1(n);var r=W,i=lv;eb(n.type)&&(W=n.stateNode,lv=!1),uv(e,t,n),g8(n.stateNode,n.type,n.memoizedProps),W=r,lv=i;break;case 5:U||h1(n,t),v1(n);case 6:if(n.tag===6&&v1(n),r=W,i=lv,W=null,uv(e,t,n),W=r,lv=i,W!==null){if(lv)try{(W.nodeType===9?W.body:W.nodeName===`HTML`?W.ownerDocument.body:W).removeChild(n.stateNode),A=!0}catch(e){Z(n,t,e)}else try{W.removeChild(n.stateNode),A=!0}catch(e){Z(n,t,e)}}break;case 18:W!==null&&(lv?(e=W,tb(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),t7(e)):tb(W,n.stateNode));break;case 4:r=W,i=lv,W=n.stateNode.containerInfo,lv=!0,uv(e,t,n),W=r,lv=i;break;case 0:case 11:case 14:case 15:d1(2,n,t),U||d1(4,n,t),uv(e,t,n);break;case 1:U||(h1(n,t),typeof(r=n.stateNode).componentWillUnmount==`function`&&p1(n,t,r)),uv(e,t,n);break;case 21:uv(e,t,n);break;case 22:U=(r=U)||n.memoizedState!==null,uv(e,t,n),U=r;break;case 30:h1(n,t),uv(e,t,n);break;case 7:U||h1(n,t),uv(e,t,n);break;default:uv(e,t,n)}}function fv(e,t){if(t.memoizedState===null&&(e=t.alternate)!==null&&(e=e.memoizedState)!==null){e=e.dehydrated;try{t7(e)}catch(e){Z(t,t.return,e)}}}function pv(e,t){if(t.memoizedState===null&&(e=t.alternate)!==null&&(e=e.memoizedState)!==null&&(e=e.dehydrated)!==null)try{t7(e)}catch(e){Z(t,t.return,e)}}function mv(e,t){var n=function(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new C0),t;case 22:return e=e.stateNode,(t=e._retryCache)===null&&(t=e._retryCache=new C0),t;default:throw Error(i(435,e.tag))}}(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=t3.bind(null,e,t);t.then(r,r)}})}function hv(e,t,n){var r=t.deletions;if(r!==null)for(var a=0;a<r.length;a++){var o=r[a],s=e,c=t,l=c;e:for(;l!==null;){switch(l.tag){case 27:if(eb(l.type)){W=l.stateNode,lv=!1;break e}break;case 5:W=l.stateNode,lv=!1;break e;case 3:case 4:W=l.stateNode.containerInfo,lv=!0;break e}l=l.return}if(W===null)throw Error(i(160));dv(s,c,o),W=null,lv=!1,(s=o.alternate)!==null&&(s.return=null),o.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)_v(t,e,n),t=t.sibling}var gv=null;function _v(e,t,n){var r=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(a&4&&(r=e.updateQueue,(r=r===null?null:r.events)!==null))for(var o=0;o<r.length;o++){var s=r[o];s.ref.impl=s.nextImpl}hv(t,e,n),vv(e),a&4&&(d1(3,e,e.return),u1(3,e),d1(5,e,e.return));break;case 1:hv(t,e,n),vv(e),a&512&&(U||r===null||h1(r,r.return)),a&64&&b0&&(e=e.updateQueue)!==null&&(t=e.callbacks)!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t));break;case 26:if(o=gv,hv(t,e,n),vv(e),a&512&&(U||r===null||h1(r,r.return)),a&4){if(a=r===null?null:r.memoizedState,n=e.memoizedState,r===null){if(n===null){if(e.stateNode===null){if(b0)e.stateNode=v6(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,a=o.ownerDocument||o;t:switch(t){case`title`:(!(r=a.getElementsByTagName(`title`)[0])||r[ur]||r[rr]||r.namespaceURI===`http://www.w3.org/2000/svg`||r.hasAttribute(`itemprop`))&&(r=a.createElement(t),a.head.insertBefore(r,a.querySelector(`head > title`))),l6(r,t,n),r[rr]=e,hr(r),t=r;break e;case`link`:if(o=lx(`link`,`href`,a).get(t+(n.href||``))){for(s=0;s<o.length;s++)if((r=o[s]).getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&r.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&r.getAttribute(`title`)===(n.title==null?null:n.title)&&r.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){o.splice(s,1);break t}}r=a.createElement(t),l6(r,t,n),a.head.appendChild(r);break;case`meta`:if(o=lx(`meta`,`content`,a).get(t+(n.content||``))){for(s=0;s<o.length;s++)if((r=o[s]).getAttribute(`content`)===(n.content==null?null:``+n.content)&&r.getAttribute(`name`)===(n.name==null?null:n.name)&&r.getAttribute(`property`)===(n.property==null?null:n.property)&&r.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&r.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){o.splice(s,1);break t}}r=a.createElement(t),l6(r,t,n),a.head.appendChild(r);break;default:throw Error(i(468,t))}r[rr]=e,hr(r),t=r}e.stateNode=t}}else b0||ux(o,e.type,e.stateNode)}else e.stateNode=ix(o,n,e.memoizedProps)}else a===n?n===null&&e.stateNode!==null&&S1(e,e.memoizedProps,r.memoizedProps):(a===null?(t=r.stateNode)===null||U||t.parentNode.removeChild(t):a.count--,n===null?b0||ux(o,e.type,e.stateNode):ix(o,n,e.memoizedProps))}break;case 27:hv(t,e,n),vv(e),a&512&&(U||r===null||h1(r,r.return)),r!==null&&a&4&&S1(e,e.memoizedProps,r.memoizedProps);break;case 5:if(o=x0,x0=!1,hv(t,e,n),x0=o,vv(e),a&512&&(U||r===null||h1(r,r.return)),e.flags&32){t=e.stateNode;try{fi(t,``),A=!0}catch(t){Z(e,e.return,t)}}a&4&&e.stateNode!=null&&(t=e.memoizedProps,S1(e,t,r===null?t:r.memoizedProps)),a&1024&&(S0=!0);break;case 6:if(hv(t,e,n),vv(e),a&4){if(e.stateNode===null)throw Error(i(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,A=!0}catch(t){Z(e,e.return,t)}}break;case 3:if(A=!1,cx=null,o=gv,gv=b8(t.containerInfo),hv(t,e,n),gv=o,vv(e),a&4&&r!==null&&r.memoizedState.isDehydrated)try{t7(t.containerInfo)}catch(t){Z(e,e.return,t)}S0&&(S0=!1,yv(e)),A=!1;break;case 4:a=x0,x0=b0,r=wr(),o=gv,gv=b8(e.stateNode.containerInfo),hv(t,e,n),vv(e),gv=o,A&&E0&&(ev=!0),A=r,x0=a;break;case 12:hv(t,e,n),vv(e);break;case 31:hv(t,e,n),vv(e),a&4&&(t=e.updateQueue)!==null&&(e.updateQueue=null,mv(e,t));break;case 13:hv(t,e,n),vv(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(t2=St()),a&4&&(t=e.updateQueue)!==null&&(e.updateQueue=null,mv(e,t));break;case 22:o=e.memoizedState!==null,s=r!==null&&r.memoizedState!==null;var c=b0,l=U,u=x0;b0=c||o,x0=u||o,U=l||s,hv(t,e,n),U=l,x0=u,b0=c,vv(e),a&8192&&(t=e.stateNode,t._visibility=o?t._visibility&-2:t._visibility|1,!o||r===null||s||b0||U||(t=s||U,n=b0,r=U,b0=o||b0,U=t,Cv(e,2),b0=n,U=r),!o&&x0||av(e,o)),a&4&&(t=e.updateQueue)!==null&&(n=t.retryQueue)!==null&&(t.retryQueue=null,mv(e,n));break;case 19:hv(t,e,n),vv(e),a&4&&(t=e.updateQueue)!==null&&(e.updateQueue=null,mv(e,t));break;case 30:a&512&&(U||r===null||h1(r,r.return)),a=wr(),o=E0,s=(n&335544064)===n,c=e.memoizedProps,E0=s&&pc(c.default,c.update)!==`none`,hv(t,e,n),vv(e),s&&r!==null&&A&&(e.flags|=4),E0=o,A=a;break;case 21:break;case 7:a&512&&(U||r===null||h1(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:hv(t,e,n),vv(e)}}function vv(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(C1(r)){n=r;break}r=r.return}r=null;for(var a=e.return;a!==null;){if(b1(a)){var o=a.stateNode;r===null?r=[o]:r.push(o)}if(y1(a))break;a=a.return}var s=r;if(n==null)throw Error(i(160));switch(n.tag){case 27:var c=n.stateNode;E1(e,w1(e),c,s);break;case 5:var l=n.stateNode;n.flags&32&&(fi(l,``),n.flags&=-33),E1(e,w1(e),l,s);break;case 3:case 4:var u=n.stateNode.containerInfo;T1(e,w1(e),u,s);break;default:throw Error(i(161))}}catch(t){Z(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function yv(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;yv(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,r5=!0,t.reset(),r5=!1),e=e.sibling}}function bv(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)xv(t,e),t=t.sibling;else y0(t,!1)}function xv(e,t){var n=e.alternate;if(n===null)d0(e,!1);else switch(e.tag){case 3:if(tv=T0=!1,a0(),bv(t,e),!T0&&!ev){if((e=i0)!==null)for(var r=0;r<e.length;r+=3){n=e[r];var i=e[r+1];ib(n,e[r+2]),(n=n.ownerDocument.documentElement)!==null&&n.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(`+i+`)`})}e=t.containerInfo,(e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement)!==null&&e.style.viewTransitionName===``&&(e.style.viewTransitionName=`none`,e.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(root)`}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition`})),tv=!0}i0=null;break;case 5:bv(t,e);break;case 4:r=T0,T0=!1,bv(t,e),T0&&(ev=!0),T0=r;break;case 22:e.memoizedState===null&&(n.memoizedState===null?bv(t,e):d0(e,!1));break;case 30:r=T0,i=a0(),T0=!1,bv(t,e),T0&&(e.flags|=4);var a=e.memoizedProps,o=e.stateNode;t=dc(a,o),o=dc(n.memoizedProps,o);var s=pc(a.default,a.update);s===`none`?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,o0=0,t=v0(e,n,t,o,s,a,!0),o0!==(a===null?0:a.length)&&(e.flags|=32)),e.flags&4&&t?(y2(e,e.memoizedProps.onUpdate),i0=i):i!==null&&(i.push.apply(i,i0),i0=i),T0=e.flags&32?!0:r;break;default:bv(t,e)}}function Sv(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)iv(e,t.alternate,t),t=t.sibling}function Cv(e,t){for(e=e.child;e!==null;){var n=e,r=t;switch(n.tag){case 0:case 11:case 14:case 15:d1(4,n,n.return),Cv(n,r);break;case 1:h1(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount==`function`&&p1(n,n.return,i),Cv(n,r);break;case 27:r&2&&g8(n.stateNode,n.type,n.memoizedProps);case 5:h1(n,n.return),n.tag!==5&&n.tag!==27||v1(n),Cv(n,r);break;case 6:v1(n);break;case 26:h1(n,n.return),i=n.stateNode,n.memoizedState!==null||i===null||U||i.parentNode.removeChild(i),Cv(n,r);break;case 22:n.memoizedState===null&&Cv(n,r);break;case 30:h1(n,n.return),Cv(n,r);break;case 7:h1(n,n.return);default:Cv(n,r)}e=e.sibling}}function wv(e,t,n){for(n=t.subtreeFlags&8772?n:n&-2,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags,s=!!(n&1);switch(a.tag){case 0:case 11:case 15:wv(i,a,n),u1(4,a);break;case 1:if(wv(i,a,n),r=a,typeof(i=r.stateNode).componentDidMount==`function`)try{i.componentDidMount()}catch(e){Z(r,r.return,e)}if(r=a,(i=r.updateQueue)!==null){var c=r.stateNode;try{var l=i.shared.hiddenCallbacks;if(l!==null)for(i.shared.hiddenCallbacks=null,i=0;i<l.length;i++)hf(l[i],c)}catch(e){Z(r,r.return,e)}}s&&o&64&&f1(a),m1(a,a.return);break;case 27:n&2&&e0(a);case 5:a.tag!==5&&a.tag!==27||_1(a),wv(i,a,n),s&&r===null&&o&4&&x1(a),m1(a,a.return);break;case 6:_1(a);break;case 26:c=a.stateNode,a.memoizedState!==null||c===null||b0||ux(b8(c.ownerDocument),a.type,c),wv(i,a,n),s&&r===null&&o&4&&x1(a),m1(a,a.return);break;case 12:wv(i,a,n);break;case 31:wv(i,a,n),s&&o&4&&fv(i,a);break;case 13:wv(i,a,n),s&&o&4&&pv(i,a);break;case 22:a.memoizedState===null&&wv(i,a,n),m1(a,a.return);break;case 30:wv(i,a,n),m1(a,a.return);break;case 7:m1(a,a.return);default:wv(i,a,n)}t=t.sibling}}function Tv(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Eu(n))}function Ev(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),(t=t.memoizedState.cache)!==e&&(t.refCount++,e!=null&&Eu(e))}function ey(e,t,n,r){var i=(n&335544064)===n;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)ty(e,t,n,r),t=t.sibling;else i&&_0(t)}function ty(e,t,n,r){var i=(n&335544064)===n;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&g0(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:ey(e,t,n,r),a&2048&&u1(9,t);break;case 1:ey(e,t,n,r);break;case 3:ey(e,t,n,r),i&&tv&&(e=e.containerInfo,(e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e).style.viewTransitionName===`root`&&(e.style.viewTransitionName=``),(e=e.ownerDocument.documentElement)!==null&&e.style.viewTransitionName===`none`&&(e.style.viewTransitionName=``)),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),(t=t.memoizedState.cache)!==a&&(t.refCount++,a!=null&&Eu(a)));break;case 12:if(a&2048){ey(e,t,n,r),a=t.stateNode;try{var o=t.memoizedProps,s=o.id,c=o.onPostCommit;typeof c==`function`&&c(s,t.alternate===null?`mount`:`update`,a.passiveEffectDuration,-0)}catch(e){Z(t,t.return,e)}}else ey(e,t,n,r);break;case 31:case 13:ey(e,t,n,r);break;case 23:break;case 22:o=t.stateNode,s=t.alternate,t.memoizedState===null?(i&&s!==null&&s.memoizedState!==null&&g0(t),o._visibility&2?ey(e,t,n,r):(o._visibility|=2,ny(e,t,n,r,!!(t.subtreeFlags&10256)))):(i&&s!==null&&s.memoizedState===null&&g0(s),o._visibility&2?ey(e,t,n,r):ry(e,t)),a&2048&&Tv(s,t);break;case 24:ey(e,t,n,r),a&2048&&Ev(t.alternate,t);break;case 30:i&&(a=t.alternate)!==null&&(l0(a.child,!0),l0(t.child,!0)),ey(e,t,n,r);break;default:ey(e,t,n,r)}}function ny(e,t,n,r,i){for(i&&=!!(t.subtreeFlags&10256),t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:ny(a,o,s,c,i),u1(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,ny(a,o,s,c,i)):u._visibility&2?ny(a,o,s,c,i):ry(a,o),i&&l&2048&&Tv(o.alternate,o);break;case 24:ny(a,o,s,c,i),i&&l&2048&&Ev(o.alternate,o);break;default:ny(a,o,s,c,i)}t=t.sibling}}function ry(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:ry(n,r),i&2048&&Tv(r.alternate,r);break;case 24:ry(n,r),i&2048&&Ev(r.alternate,r);break;default:ry(n,r)}t=t.sibling}}var iy=8192;function ay(e,t,n){if(e.subtreeFlags&iy)for(e=e.child;e!==null;)oy(e,t,n),e=e.sibling}function oy(e,t,n){switch(e.tag){case 26:ay(e,t,n),e.flags&iy&&(e.memoizedState===null?(e=e.stateNode,(t&335544128)===t&&mx(n,e)):hx(n,gv,e.memoizedState,e.memoizedProps));break;case 5:ay(e,t,n),e.flags&iy&&(e=e.stateNode,(t&335544128)===t&&mx(n,e));break;case 3:case 4:var r=gv;gv=b8(e.stateNode.containerInfo),ay(e,t,n),gv=r;break;case 22:e.memoizedState===null&&((r=e.alternate)!==null&&r.memoizedState!==null?(r=iy,iy=16777216,ay(e,t,n),iy=r):ay(e,t,n));break;case 30:if((e.flags&iy)!==0&&(r=e.memoizedProps.name)!=null&&r!==`auto`){var i=e.stateNode;i.paired=null,n0===null&&(n0=new Map),n0.set(r,i)}ay(e,t,n);break;default:ay(e,t,n)}}function sy(e){var t=e.alternate;if(t!==null&&(e=t.child)!==null){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function cy(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];w0=r,dy(r,e)}sy(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)ly(e),e=e.sibling}function ly(e){switch(e.tag){case 0:case 11:case 15:cy(e),e.flags&2048&&d1(9,e,e.return);break;case 3:case 12:cy(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,uy(e)):cy(e);break;default:cy(e)}}function uy(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];w0=r,dy(r,e)}sy(e)}for(e=e.child;e!==null;){switch((t=e).tag){case 0:case 11:case 15:d1(8,t,t.return),uy(t);break;case 22:(n=t.stateNode)._visibility&2&&(n._visibility&=-3,uy(t));break;default:uy(t)}e=e.sibling}}function dy(e,t){for(;w0!==null;){var n=w0;switch(n.tag){case 0:case 11:case 15:d1(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Eu(n.memoizedState.cache)}if((r=n.child)!==null)r.return=n,w0=r;else for(n=e;w0!==null;){r=w0;var i=r.sibling,a=r.return;if(cv(r),r===n){w0=null;break}if(i!==null){i.return=a,w0=i;break}w0=a}}}var fy={getCacheForType:function(e){var t=vu(wu),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return vu(wu).controller.signal}},py=typeof WeakMap==`function`?WeakMap:Map,G=0,K=null,q=null,J=0,Y=0,my=null,hy=!1,gy=!1,_y=!1,vy=0,yy=0,by=0,xy=0,Sy=0,Cy=0,wy=0,Ty=null,Ey=null,e2=!1,t2=0,n2=0,r2=1/0,i2=null,a2=null,X=0,o2=null,s2=null,c2=0,l2=0,u2=null,d2=null,f2=null,p2=null,m2=null,h2=0,g2=null;function _2(){return G&2&&J!==0?J&-J:C.T===null?er():h3()}function v2(){if(Cy===0){if(!(J&536870912)||z){var e=fn;!((fn<<=1)&3932160)&&(fn=262144),Cy=e}else Cy=536870912}return(e=Sf.current)!==null&&(e.flags|=32),Cy}function y2(e,t){if(t!=null){var n=e.stateNode,r=n.ref;r===null&&(r=n.ref=db(dc(e.memoizedProps,n))),p2===null&&(p2=[]),p2.push(t.bind(null,r))}}function b2(e,t,n){(e===K&&(Y===2||Y===9)||e.cancelPendingCommit!==null)&&(e4(e,0),w2(e,J,Cy,!1)),xn(e,n),G&2&&e===K||(e===K&&(!(G&2)&&(xy|=n),yy===4&&w2(e,J,Cy,!1)),c3(e))}function x2(e,t,n){if(G&6)throw Error(i(327));var r=!n&&!(t&127)&&(t&e.expiredLanes)===0||gn(e,t),a=r?function(e,t){var n=G;G|=2;var r=r4(),a=i4();K!==e||J!==t?(i2=null,r2=St()+500,e4(e,t)):gy=gn(e,t);e:do try{if(Y!==0&&q!==null){t=q;var o=my;t:switch(Y){case 1:Y=0,my=null,d4(e,t,o,1);break;case 2:case 9:if(_d(o)){Y=0,my=null,u4(t);break}t=function(){Y!==2&&Y!==9||K!==e||(Y=7),c3(e)},o.then(t,t);break e;case 3:Y=7;break e;case 4:Y=5;break e;case 7:_d(o)?(Y=0,my=null,u4(t)):(Y=0,my=null,d4(e,t,o,7));break;case 5:var s=null;switch(q.tag){case 26:s=q.memoizedState;case 5:case 27:var c=q;if(s?fx(s):c.stateNode.complete){Y=0,my=null;var l=c.sibling;if(l!==null)q=l;else{var u=c.return;u===null?q=null:(q=u,f4(u))}break t}}Y=0,my=null,d4(e,t,o,5);break;case 6:Y=0,my=null,d4(e,t,o,6);break;case 8:E2(),yy=6;break e;default:throw Error(i(462))}}c4();break}catch(t){t4(e,t)}while(1);return uu=lu=null,C.H=r,C.A=a,G=n,q===null?(K=null,J=0,vc(),yy):0}(e,t):o4(e,t,!0),o=r;do{if(a===0){gy&&!r&&w2(e,t,0,!1);break}if(n=e.current.alternate,o&&!C2(n))a=o4(e,t,!1),o=!1;else{if(a===2){if(o=t,e.errorRecoveryDisabledLanes&o)var s=0;else s=e.pendingLanes&-536870913,s=s===0?s&536870912?536870912:0:s;if(s!==0){t=s;e:{var c=e;a=Ty;var l=c.current.memoizedState.isDehydrated;if(l&&(e4(c,s).flags|=256),(s=o4(c,s,!1))!==2&&s!==6){if(_y&&!l){c.errorRecoveryDisabledLanes|=o,xy|=o,a=4;break e}o=Ey,Ey=a,o!==null&&(Ey===null?Ey=o:Ey.push.apply(Ey,o))}a=s}if(o=!1,a!==2)continue}}if(a===1){e4(e,0),w2(e,t,0,!0);break}e:{switch(r=e,o=a){case 0:case 1:throw Error(i(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:w2(r,t,Cy,!hy);break e;case 2:Ey=null;break;case 3:case 5:break;default:throw Error(i(329))}if((t&62914560)===t&&(a=t2+300-St(),10<a)){if(w2(r,t,Cy,!hy),hn(r,0,!0)!==0)break e;c2=t,r.timeoutHandle=x6(S2.bind(null,r,n,Ey,i2,e2,t,Cy,xy,wy,hy,o,`Throttled`,-0,0),a);break e}S2(r,n,Ey,i2,e2,t,Cy,xy,wy,hy,o,null,-0,0)}break}}while(1);c3(e)}function S2(e,t,n,r,i,a,o,s,c,l,u,d,f,p){e.timeoutHandle=-1;var m=t.subtreeFlags,h=(a&335544064)===a;d=null,(h||m&8192||(m&16785408)==16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:bi},n0=null,oy(t,a,d),h&&(m=d,h=e.containerInfo,(h=(h.nodeType===9?h:h.ownerDocument).__reactViewTransition)!=null&&(m.count++,m.waitingForViewTransition=!0,m=vx.bind(m),h.finished.then(m,m))),m=(a&62914560)===a?t2-St():(a&4194048)===a?n2-St():0,(m=function(e,t){return e.stylesheets&&e.count===0&&xx(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&xx(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&gx===0&&(gx=62500*function(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&f6(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&f6(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&typeof(e=navigator.connection.downlink)==`number`?e:5}());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&xx(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>gx?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}(d,m))!==null)?(c2=a,e.cancelPendingCommit=m(m4.bind(null,e,t,a,n,r,i,o,s,c,l,u,d,null,f,p)),w2(e,a,o,!l)):m4(e,t,a,n,r,i,o,s,c,l,u,d)}function C2(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue)!==null&&(n=n.stores)!==null)for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!cs(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function w2(e,t,n,r){t=_n(e,t),t&=~Sy,t&=~xy,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-cn(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&Sn(e,n,t)}function T2(){return G&6?!0:(l3(0,!1),!1)}function E2(){if(q!==null){if(Y===0)var e=q.return;else e=q,uu=lu=null,Cp(e),Cd=null,wd=0,e=q;for(;e!==null;)l1(e.alternate,e),e=e.return;q=null}}function e4(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,S6(n)),(n=e.cancelPendingCommit)!==null&&(e.cancelPendingCommit=null,n()),c2=0,E2(),K=e,q=n=tl(e.current,null),J=t,Y=0,my=null,hy=!1,gy=gn(e,t),_y=!1,wy=Cy=Sy=xy=by=yy=0,Ey=Ty=null,e2=!1,vy=_n(e,t),vc(),n}function t4(e,t){B=null,C.H=ag,t===pd||t===hd?(t=xd(),Y=3):t===md?(t=xd(),Y=4):Y=t===Cg?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,my=t,q===null&&(yy=1,_g(e,ll(t,e.current)))}function n4(){var e=Sf.current;return e===null?!0:(J&4194048)===J?Cf===null:(J&62914560)===J||J&536870912?e===Cf:!1}function r4(){var e=C.H;return C.H=ag,e===null?ag:e}function i4(){var e=C.A;return C.A=fy,e}function a4(){yy=4,hy||(J&4194048)!==J&&Sf.current!==null||(gy=!0),!(by&0x7ffffff)&&!(xy&0x7ffffff)||K===null||w2(K,J,Cy,!1)}function o4(e,t,n){var r=G;G|=2;var i=r4(),a=i4();(K!==e||J!==t)&&(i2=null,e4(e,t)),t=!1;var o=yy;e:do try{if(Y!==0&&q!==null){var s=q,c=my;switch(Y){case 8:E2(),o=6;break e;case 3:case 2:case 9:case 6:Sf.current===null&&(t=!0);var l=Y;if(Y=0,my=null,d4(e,s,c,l),n&&gy){o=0;break e}break;default:l=Y,Y=0,my=null,d4(e,s,c,l)}}s4(),o=yy;break}catch(t){t4(e,t)}while(1);return t&&e.shellSuspendCounter++,uu=lu=null,G=r,C.H=i,C.A=a,q===null&&(K=null,J=0,vc()),o}function s4(){for(;q!==null;)l4(q)}function c4(){for(;q!==null&&!bt();)l4(q)}function l4(e){var t=t1(e.alternate,e,vy);e.memoizedProps=e.pendingProps,t===null?f4(e):q=t}function u4(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=u_(n,t,t.pendingProps,t.type,void 0,J);break;case 11:t=u_(n,t,t.pendingProps,t.type.render,t.ref,J);break;case 5:Cp(t);var r=t;r===wl&&(z?(ru(r),r.tag===5&&r.stateNode!=null&&(R=r.stateNode)):(ru(r),z=!0));default:l1(n,t),t=q=nl(t,vy),t=t1(n,t,vy)}e.memoizedProps=e.pendingProps,t===null?f4(e):q=t}function d4(e,t,n,r){uu=lu=null,Cp(t),Cd=null,wd=0;var i=t.return;try{if(Sg(e,i,t,n,J)){yy=1,_g(e,ll(n,e.current)),q=null;return}}catch(t){if(i!==null)throw q=i,t;yy=1,_g(e,ll(n,e.current)),q=null;return}t.flags&32768?(z||r===1?e=!0:gy||J&536870912?e=!1:(hy=e=!0,(r===2||r===9||r===3||r===6)&&(r=Sf.current)!==null&&r.tag===13&&(r.flags|=16384)),p4(t,e)):f4(t)}function f4(e){var t=e;do{if(t.flags&32768){p4(t,hy);return}e=t.return;var n=s1(t.alternate,t,vy);if(n!==null){q=n;return}if((t=t.sibling)!==null){q=t;return}q=t=e}while(t!==null);yy===0&&(yy=5)}function p4(e,t){do{var n=c1(e.alternate,e);if(n!==null){n.flags&=32767,q=n;return}if((n=e.return)!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling)!==null){q=e;return}q=e=n}while(e!==null);yy=6,q=null}function m4(e,t,n,r,a,o,s,c,l,u,d,f){e.cancelPendingCommit=null;do x4();while(X!==0);if(G&6)throw Error(i(327));if(t!==null){if(t===e.current)throw Error(i(177));e===K&&(q=K=null,J=0),s2=t,o2=e,c2=n,u2=a,d2=r,function(e,t,n,r,i,a,o){var s=t.lanes|t.childLanes;if(l2=s,s|=_c,function(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-cn(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&Sn(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}(e,n,s,r,i,a),p2=null,(n&335544064)===n?(m2=function(e){var t=e.transitionTypes;return e.transitionTypes=null,t}(e),r=10262):(m2=null,r=10256),(t.subtreeFlags&r)!==0||(t.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,function(e,t){return vt(e,t)}(Et,function(){return S4(),null})):(e.callbackNode=null,e.callbackPriority=0),t0=!1,r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=C.T,C.T=null,i=w.p,w.p=2,a=G,G|=4;try{nv(e,t,n)}finally{G=a,w.p=i,C.T=r}}X=1,t0?f2=function(e,t,n,r,i,a,o,s,c){var l=t.nodeType===9?t:t.ownerDocument;try{var u=l.startViewTransition({update:function(){var t=l.defaultView,n=t.navigation&&t.navigation.transition,o=l.fonts.status;r();var s=[];if(o===`loaded`&&(cb(l),l.fonts.status===`loading`&&s.push(l.fonts.ready)),o=s.length,e!==null)for(var c=e.suspenseyImages,u=0,d=0;d<c.length;d++){var f=c[d];if(!f.complete){var p=f.getBoundingClientRect();if(0<p.bottom&&0<p.right&&p.top<t.innerHeight&&p.left<t.innerWidth){if((u+=px(f))>gx){s.length=o;break}f=new Promise(lb.bind(f)),s.push(f)}}}if(0<s.length)return t=Promise.race([Promise.all(s),new Promise(function(e){return setTimeout(e,500)})]).then(i,i),(n?Promise.allSettled([n.finished,t]):t).then(a,a);if(i(),n)return n.finished.then(a,a);a()},types:n});l.__reactViewTransition=u;var d=[];return u.ready.then(function(){for(var e=l.documentElement.getAnimations({subtree:!0}),t=0;t<e.length;t++){var n=e[t],r=n.effect,i=r.pseudoElement;if(i!=null&&i.startsWith(`::view-transition`)){d.push(n),n=r.getKeyframes();for(var a=i=void 0,s=!0,c=0;c<n.length;c++){var u=n[c],f=u.width;if(i===void 0)i=f;else if(i!==f){s=!1;break}if(f=u.height,a===void 0)a=f;else if(a!==f){s=!1;break}delete u.width,delete u.height,u.transform===`none`&&delete u.transform}s&&i!==void 0&&a!==void 0&&(r.setKeyframes(n),(s=getComputedStyle(r.target,r.pseudoElement)).width!==i||s.height!==a)&&(s=n[0],s.width=i,s.height=a,s=n[n.length-1],s.width=i,s.height=a,r.setKeyframes(n))}}o()},function(e){l.__reactViewTransition===u&&(l.__reactViewTransition=null);try{if(typeof e==`object`&&e)switch(e.name){case`InvalidStateError`:(e.message===`View transition was skipped because document visibility state is hidden.`||e.message===`Skipping view transition because document visibility state has become hidden.`||e.message===`Skipping view transition because viewport size changed.`||e.message===`Transition was aborted because of invalid state`)&&(e=null)}e!==null&&c(e)}finally{r(),i(),o()}}),u.finished.finally(function(){for(var e=0;e<d.length;e++)d[e].cancel();l.__reactViewTransition===u&&(l.__reactViewTransition=null),s()}),u}catch{return r(),i(),o(),null}}(o,e.containerInfo,m2,_4,v4,g4,y4,S4,h4,null,null):(_4(),v4(),y4())}(e,t,n,s,c,l,f)}}function h4(e){X!==0&&(0,o2.onRecoverableError)(e,{componentStack:null})}function g4(){X===3&&(X=0,xv(s2,o2),X=4)}function _4(){if(X===1){X=0;var e=o2,t=s2,n=c2,r=!!(t.flags&13878);if(t.subtreeFlags&13878||r){r=C.T,C.T=null;var i=w.p;w.p=2;var a=G;G|=4;try{E0=ev=!1,_v(t,e,n),n=m6;var o=ms(e.containerInfo),s=n.focusedElem,c=n.selectionRange;if(o!==s&&s&&s.ownerDocument&&ps(s.ownerDocument.documentElement,s)){if(c!==null&&hs(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=fs(s,h),v=fs(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}r5=!!p6,m6=p6=null}finally{G=a,w.p=i,C.T=r}}e.current=t,X=2}}function v4(){if(X===2){X=0;var e=o2,t=s2,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=C.T,C.T=null;var r=w.p;w.p=2;var i=G;G|=4;try{iv(e,t.alternate,t)}finally{G=i,w.p=r,C.T=n}}X=3}}function y4(){if(X===4||X===3){X=0;var e=f2;f2=null,xt();var t=o2,n=s2,r=c2,i=d2,a=(r&335544064)===r?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?X=5:(X=0,s2=o2=null,b4(t,t.pendingLanes)),(a=t.pendingLanes)===0&&(a2=null),En(r),n=n.stateNode,on&&typeof on.onCommitFiberRoot==`function`)try{on.onCommitFiberRoot(an,n,void 0,(n.current.flags&128)==128)}catch{}if(i!==null){n=C.T,a=w.p,w.p=2,C.T=null;try{for(var o=t.onRecoverableError,s=0;s<i.length;s++){var c=i[s];o(c.value,{componentStack:c.stack})}}finally{C.T=n,w.p=a}}if(i=p2,o=m2,m2=null,i!==null&&(p2=null,o===null&&(o=[]),e!==null))for(c=0;c<i.length;c++)(n=(0,i[c])(o))!==void 0&&e.finished.finally(n);c2&3&&x4(),c3(t),a=t.pendingLanes,r&261930&&a&42?t===g2?h2++:(h2=0,g2=t):(h2=0,g2=null),l3(0,!1)}}function b4(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache)!=null&&(e.pooledCache=null,Eu(t))}function x4(){return f2!==null&&(f2.skipTransition(),f2=null),_4(),v4(),y4(),S4()}function S4(){if(X!==5)return!1;var e=o2,t=l2;l2=0;var n=En(c2),r=C.T,a=w.p;try{w.p=32>n?32:n,C.T=null,n=u2,u2=null;var o=o2,s=c2;if(X=0,s2=o2=null,c2=0,G&6)throw Error(i(331));var c=G;if(G|=4,ly(o.current),ty(o,o.current,s,n),G=c,l3(0,!1),on&&typeof on.onPostCommitFiberRoot==`function`)try{on.onPostCommitFiberRoot(an,o)}catch{}return!0}finally{w.p=a,C.T=r,b4(e,t)}}function C4(e,t,n){t=ll(n,t),t=yg(e.stateNode,t,2),(e=lf(e,t,2))!==null&&(xn(e,2),c3(e))}function Z(e,t,n){if(e.tag===3)C4(e,e,n);else for(;t!==null;){if(t.tag===3){C4(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(a2===null||!a2.has(r))){e=ll(n,e),n=bg(2),(r=lf(t,n,2))!==null&&(xg(n,r,t,e),xn(r,2),c3(r));break}}t=t.return}}function w4(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new py;var i=new Set;r.set(t,i)}else(i=r.get(t))===void 0&&(i=new Set,r.set(t,i));i.has(n)||(_y=!0,i.add(n),e=T4.bind(null,e,t,n),t.then(e,e))}function T4(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,K===e&&(J&n)===n&&(yy===4||yy===3&&(J&62914560)===J&&300>St()-t2?G&2?Sy|=n:e4(e,0):Sy|=n,wy===J&&(wy=0)),c3(e)}function E4(e,t){t===0&&(t=yn()),(e=xc(e,t))!==null&&(xn(e,t),c3(e))}function e3(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),E4(e,n)}function t3(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(i(314))}r!==null&&r.delete(t),E4(e,n)}var n3=null,r3=null,i3=!1,a3=!1,o3=!1,s3=0;function c3(e){e!==r3&&e.next===null&&(r3===null?n3=r3=e:r3=r3.next=e),a3=!0,i3||(i3=!0,T6(function(){G&6?vt(wt,u3):d3()}))}function l3(e,t){if(!o3&&a3){o3=!0;do for(var n=!1,r=n3;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-cn(42|e)+1)-1,a&=i&~(o&~s),a=a&0xc000095?a&0xc000095|1:a?a|2:0}a!==0&&(n=!0,m3(r,a))}else a=J,!((a=hn(r,r===K?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1))&3)||gn(r,a)||(n=!0,m3(r,a))}r=r.next}while(n);o3=!1}}function u3(){d3()}function d3(){a3=i3=!1;var e=0;s3!==0&&function(){var e=window.event;return e&&e.type===`popstate`?e!==b6&&(b6=e,!0):(b6=null,!1)}()&&(e=s3);for(var t=St(),n=null,r=n3;r!==null;){var i=r.next,a=f3(r,t);a===0?(r.next=null,n===null?n3=i:n.next=i,i===null&&(r3=n)):(n=r,(e!==0||a&3)&&(a3=!0)),r=i}X!==0&&X!==5||l3(e,!1),s3!==0&&(s3=0)}function f3(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-cn(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=vn(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=K,n=J,n=hn(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(Y===2||Y===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&yt(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||gn(e,n)){if((t=n&-n)===e.callbackPriority)return t;switch(r!==null&&yt(r),En(n)){case 2:case 8:n=Tt;break;case 32:n=Et;break;case 268435456:n=tn;break;default:n=Et}return r=p3.bind(null,e),n=vt(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&yt(r),e.callbackPriority=2,e.callbackNode=null,2}function p3(e,t){if(X!==0&&X!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(x4()&&e.callbackNode!==n)return null;var r=J;return(r=hn(e,e===K?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1))===0?null:(x2(e,r,t),f3(e,St()),e.callbackNode!=null&&e.callbackNode===n?p3.bind(null,e):null)}function m3(e,t){if(x4())return null;x2(e,t,!0)}function h3(){if(s3===0){var e=id;e===0&&(e=dn,!((dn<<=1)&261888)&&(dn=256)),s3=e}return s3}function g3(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:yi(e)}for(var _3=0;_3<cc.length;_3++){var v3=cc[_3];lc(v3.toLowerCase(),`on`+(v3[0].toUpperCase()+v3.slice(1)))}lc(ec,`onAnimationEnd`),lc(tc,`onAnimationIteration`),lc(nc,`onAnimationStart`),lc(`dblclick`,`onDoubleClick`),lc(`focusin`,`onFocus`),lc(`focusout`,`onBlur`),lc(rc,`onTransitionRun`),lc(ic,`onTransitionStart`),lc(ac,`onTransitionCancel`),lc(oc,`onTransitionEnd`),br(`onMouseEnter`,[`mouseout`,`mouseover`]),br(`onMouseLeave`,[`mouseout`,`mouseover`]),br(`onPointerEnter`,[`pointerout`,`pointerover`]),br(`onPointerLeave`,[`pointerout`,`pointerover`]),yr(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),yr(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),yr(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),yr(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),yr(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),yr(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var y3=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),b3=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(y3));function x3(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;e:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){mc(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){mc(e)}i.currentTarget=null,a=c}}}}function Q(e,t){var n=t[or];n===void 0&&(n=t[or]=new Set);var r=e+`__bubble`;n.has(r)||(T3(t,e,2,!1),n.add(r))}function S3(e,t,n){var r=0;t&&(r|=4),T3(n,e,r,t)}var C3=`_reactListening`+Math.random().toString(36).slice(2);function w3(e){if(!e[C3]){e[C3]=!0,_r.forEach(function(t){t!==`selectionchange`&&(b3.has(t)||S3(t,!1,e),S3(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[C3]||(t[C3]=!0,S3(`selectionchange`,!1,t))}}function T3(e,t,n,r){switch(u5(t)){case 2:var i=i5;break;case 8:i=a5;break;default:i=o5}n=i.bind(null,t,n,e),i=void 0,!na||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function E3(e,t,n,r,i){var o=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var c=r.stateNode.containerInfo;if(c===i)break;if(s===4)for(s=r.return;s!==null;){var l=s.tag;if((l===3||l===4)&&s.stateNode.containerInfo===i)return;s=s.return}for(;c!==null;){if((s=pr(c))===null)return;if((l=s.tag)===5||l===6||l===26||l===27){r=o=s;continue e}c=c.parentNode}}r=r.return}M(function(){var r=o,i=Si(n),s=[];e:{var c=sc.get(e);if(c!==void 0){var l=pa,u=e;switch(e){case`keypress`:if(ca(n)===0)break e;case`keydown`:case`keyup`:l=Ea;break;case`focusin`:u=`focus`,l=I;break;case`focusout`:u=`blur`,l=I;break;case`beforeblur`:case`afterblur`:l=I;break;case`click`:if(n.button===2)break e;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:l=F;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:l=va;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:l=no;break;case ec:case tc:case nc:l=ya;break;case oc:l=ro;break;case`scroll`:case`scrollend`:l=ha;break;case`wheel`:l=io;break;case`copy`:case`cut`:case`paste`:l=ba;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:l=eo;break;case`submit`:l=to;break;case`toggle`:case`beforetoggle`:l=ao}var d=!!(t&4),f=!d&&(e===`scroll`||e===`scrollend`),p=d?c===null?null:c+`Capture`:c;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,(g=g.tag)!==5&&g!==26&&g!==27||h===null||p===null||(g=ea(m,p))!=null&&d.push(e6(m,g,h)),f)break;m=m.return}0<d.length&&(c=new l(c,u,null,n,i),s.push({event:c,listeners:d}))}}if(!(t&7)){e:{if(l=e===`mouseover`||e===`pointerover`,c=e===`mouseout`||e===`pointerout`,l&&n!==xi&&(u=n.relatedTarget||n.fromElement)&&(pr(u)||u[ar]))break e;(c||l)&&(u=i.window===i?i:(l=i.ownerDocument)?l.defaultView||l.parentWindow:window,c?(l=n.relatedTarget||n.toElement,c=r,(l=l?pr(l):null)!==null&&(f=a(l),d=l.tag,l!==f||d!==5&&d!==27&&d!==6)&&(l=null)):(c=null,l=r),c!==l&&(d=F,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=eo,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=c==null?u:k(c),h=l==null?u:k(l),u=new d(g,m+`leave`,c,n,i),u.target=f,u.relatedTarget=h,g=null,pr(i)===r&&(d=new d(p,m+`enter`,l,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,d=c&&l?x(c,l,n6):null,c!==null&&r6(s,u,c,d,!1),l!==null&&f!==null&&r6(s,f,l,d,!0)))}e:{if(c=r?k(r):window,(l=c.nodeName&&c.nodeName.toLowerCase())===`select`||l===`input`&&c.type===`file`)var _=wo;else if(vo(c)){if(To)_=ss;else{_=as;var v=is}}else!(l=c.nodeName)||l.toLowerCase()!==`input`||c.type!==`checkbox`&&c.type!==`radio`?r&&gi(r.elementType)&&(_=wo):_=os;if(_&&=_(e,r)){yo(s,_,n,i);break e}v&&v(e,c,r)}switch(v=r?k(r):window,e){case`focusin`:(vo(v)||v.contentEditable===`true`)&&(_s=v,vs=r,ys=null);break;case`focusout`:ys=vs=_s=null;break;case`mousedown`:bs=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:bs=!1,xs(s,n,i);break;case`selectionchange`:if(gs)break;case`keydown`:case`keyup`:xs(s,n,i)}var y;if(so)e:{switch(e){case`compositionstart`:var b=`onCompositionStart`;break e;case`compositionend`:b=`onCompositionEnd`;break e;case`compositionupdate`:b=`onCompositionUpdate`;break e}b=void 0}else go?mo(e,n)&&(b=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(b=`onCompositionStart`);b&&(uo&&n.locale!==`ko`&&(go||b!==`onCompositionStart`?b===`onCompositionEnd`&&go&&(y=sa()):(ia=i,aa=`value`in ia?ia.value:ia.textContent,go=!0)),v=t6(r,b),0<v.length&&(b=new xa(b,e,null,n,i),s.push({event:b,listeners:v}),(y||(y=ho(n))!==null)&&(b.data=y))),(y=lo?function(e,t){switch(e){case`compositionend`:return ho(t);case`keypress`:return t.which===32?(po=!0,fo):null;case`textInput`:return(e=t.data)===fo&&po?null:e;default:return null}}(e,n):function(e,t){if(go)return e===`compositionend`||!so&&mo(e,t)?(e=sa(),oa=aa=ia=null,go=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return uo&&t.locale!==`ko`?null:t.data;default:return null}}(e,n))&&(b=t6(r,`onBeforeInput`),0<b.length&&(v=new xa(`onBeforeInput`,`beforeinput`,null,n,i),s.push({event:v,listeners:b}),v.data=y)),function(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=g3((i[ir]||null).action),o=r.submitter;o&&(t=(t=o[ir]||null)?g3(t.formAction):o.getAttribute(`formAction`))!==null&&(a=t,o=null);var s=new pa(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(s3!==0){var e=new FormData(i,o);vh(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=new FormData(i,o),vh(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}(s,e,r,n,i)}x3(s,t)})}function e6(e,t,n){return{instance:e,listener:t,currentTarget:n}}function t6(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if((i=i.tag)!==5&&i!==26&&i!==27||a===null||((i=ea(e,n))!=null&&r.unshift(e6(e,i,a)),(i=ea(e,t))!=null&&r.push(e6(e,i,a))),e.tag===3)return r;e=e.return}return[]}function n6(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function r6(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=ea(n,a))!=null&&o.unshift(e6(n,l,c)):i||(l=ea(n,a))!=null&&o.push(e6(n,l,c))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var i6=/\r\n?/g,a6=/\u0000|\uFFFD/g;function o6(e){return(typeof e==`string`?e:``+e).replace(i6,`
`).replace(a6,``)}function s6(e,t){return t=o6(t),o6(e)===t}function $(e,t,n,r,a,o){switch(n){case`children`:if(typeof r==`string`)t===`body`||t===`textarea`&&r===``||fi(e,r);else if(typeof r==`number`||typeof r==`bigint`)t!==`body`&&fi(e,``+r);else return;break;case`className`:Er(e,`class`,r);break;case`tabIndex`:Er(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:Er(e,n,r);break;case`style`:hi(e,r,o);return;case`data`:if(t!==`object`){Er(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)||r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=yi(r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof o==`function`&&(n===`formAction`?(t!==`input`&&$(e,t,`name`,a.name,a,null),$(e,t,`formEncType`,a.formEncType,a,null),$(e,t,`formMethod`,a.formMethod,a,null),$(e,t,`formTarget`,a.formTarget,a,null)):($(e,t,`encType`,a.encType,a,null),$(e,t,`method`,a.method,a,null),$(e,t,`target`,a.target,a,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=yi(r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=bi);return;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if((n=r.__html)!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=yi(r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`credentialless`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Q(`beforetoggle`,e),Q(`toggle`,e),Tr(e,`popover`,r);break;case`xlinkActuate`:ei(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:ei(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:ei(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:ei(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:ei(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:ei(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:ei(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:ei(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:ei(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:Tr(e,`is`,r);break;case`innerText`:case`textContent`:return;default:if(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)n=_i.get(n)||n,Tr(e,n,r);else return}A=!0}function c6(e,t,n,r,a,o){switch(n){case`style`:hi(e,r,o);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if((n=r.__html)!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`children`:if(typeof r==`string`)fi(e,r);else if(typeof r==`number`||typeof r==`bigint`)fi(e,``+r);else return;break;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`onClick`:r!=null&&(e.onclick=bi);return;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:case`innerText`:case`textContent`:return;default:if(!vr.hasOwnProperty(n))e:{if(n[0]===`o`&&n[1]===`n`&&(a=n.endsWith(`Capture`),o=n.slice(2,a?n.length-7:void 0),t=e[ir]||null,typeof(t=t==null?null:t[n])==`function`&&e.removeEventListener(o,t,a),typeof r==`function`)){typeof t!=`function`&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(o,r,a);break e}A=!0,n in e?e[n]=r:!0===r?e.setAttribute(n,``):Tr(e,n,r)}return}A=!0}function l6(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Q(`error`,e),Q(`load`,e);var r=!1,a=!1,o;for(o in n)if(n.hasOwnProperty(o)){var s=n[o];if(s!=null)switch(o){case`src`:r=!0;break;case`srcSet`:a=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,o,s,n,null)}}a&&$(e,t,`srcSet`,n.srcSet,n,null),r&&$(e,t,`src`,n.src,n,null);return;case`input`:Q(`invalid`,e);var c=o=s=a=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:a=d;break;case`type`:s=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:o=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(i(137,t));break;default:$(e,t,r,d,n,null)}}si(e,o,c,l,u,s,a,!1);return;case`select`:for(a in Q(`invalid`,e),r=s=o=null,n)if(n.hasOwnProperty(a)&&(c=n[a])!=null)switch(a){case`value`:o=c;break;case`defaultValue`:s=c;break;case`multiple`:r=c;default:$(e,t,a,c,n,null)}t=o,n=s,e.multiple=!!r,t==null?n!=null&&li(e,!!r,n,!0):li(e,!!r,t,!1);return;case`textarea`:for(s in Q(`invalid`,e),o=a=r=null,n)if(n.hasOwnProperty(s)&&(c=n[s])!=null)switch(s){case`value`:r=c;break;case`defaultValue`:a=c;break;case`children`:o=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(i(91));break;default:$(e,t,s,c,n,null)}di(e,r,a,o);return;case`option`:for(l in n)n.hasOwnProperty(l)&&(r=n[l])!=null&&(l===`selected`?e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`:$(e,t,l,r,n,null));return;case`dialog`:Q(`beforetoggle`,e),Q(`toggle`,e),Q(`cancel`,e),Q(`close`,e);break;case`iframe`:case`object`:Q(`load`,e);break;case`video`:case`audio`:for(r=0;r<y3.length;r++)Q(y3[r],e);break;case`image`:Q(`error`,e),Q(`load`,e);break;case`details`:Q(`toggle`,e);break;case`embed`:case`source`:case`link`:Q(`error`,e),Q(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u])!=null)switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,u,r,n,null)}return;default:if(gi(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d])!==void 0&&c6(e,t,d,r,n,void 0);return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c])!=null&&$(e,t,c,r,n,null)}var u6={};function d6(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var a=null,o=null,s=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||$(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:m!==f&&(A=!0),o=m;break;case`name`:m!==f&&(A=!0),a=m;break;case`checked`:m!==f&&(A=!0),u=m;break;case`defaultChecked`:m!==f&&(A=!0),d=m;break;case`value`:m!==f&&(A=!0),s=m;break;case`defaultValue`:m!==f&&(A=!0),c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(i(137,t));break;default:m!==f&&$(e,t,p,m,r,f)}}j(e,s,c,l,u,d,o,a);return;case`select`:for(o in m=s=c=p=null,n)if(l=n[o],n.hasOwnProperty(o)&&l!=null)switch(o){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(o)||$(e,t,o,null,r,l)}for(a in r)if(o=r[a],l=n[a],r.hasOwnProperty(a)&&(o!=null||l!=null))switch(a){case`value`:o!==l&&(A=!0),p=o;break;case`defaultValue`:o!==l&&(A=!0),c=o;break;case`multiple`:o!==l&&(A=!0),s=o;default:o!==l&&$(e,t,a,o,r,l)}t=c,n=s,r=m,p==null?!!r!=!!n&&(t==null?li(e,!!n,n?[]:``,!1):li(e,!!n,t,!0)):li(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(a=n[c],n.hasOwnProperty(c)&&a!=null&&!r.hasOwnProperty(c))switch(c){case`value`:case`children`:break;default:$(e,t,c,null,r,a)}for(s in r)if(a=r[s],o=n[s],r.hasOwnProperty(s)&&(a!=null||o!=null))switch(s){case`value`:a!==o&&(A=!0),p=a;break;case`defaultValue`:a!==o&&(A=!0),m=a;break;case`children`:break;case`dangerouslySetInnerHTML`:if(a!=null)throw Error(i(91));break;default:a!==o&&$(e,t,s,a,r,o)}ui(e,p,m);return;case`option`:for(var h in n)p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h)&&(h===`selected`?e.selected=!1:$(e,t,h,null,r,p));for(l in r)p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null)&&(l===`selected`?(p!==m&&(A=!0),e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`):$(e,t,l,p,r,m));return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&$(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(i(137,t));break;default:$(e,t,u,p,r,m)}return;default:if(gi(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&c6(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||c6(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&$(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||$(e,t,f,p,r,m)}function f6(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}var p6=null,m6=null;function h6(e){return e.nodeType===9?e:e.ownerDocument}function g6(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function _6(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function v6(e,t,n,r){return n=h6(n).createElement(e),n[rr]=r,n[ir]=t,l6(n,e,t),hr(n),n}function y6(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var b6=null,x6=typeof setTimeout==`function`?setTimeout:void 0,S6=typeof clearTimeout==`function`?clearTimeout:void 0,C6=typeof Promise==`function`?Promise:void 0,w6=typeof requestAnimationFrame==`function`?requestAnimationFrame:x6,T6=typeof queueMicrotask==`function`?queueMicrotask:C6===void 0?x6:function(e){return C6.resolve(null).then(e).catch(E6)};function E6(e){setTimeout(function(){throw e})}function eb(e){return e===`head`}function tb(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if((n=i.data)===`/$`||n===`/&`){if(r===0){e.removeChild(i),t7(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)_8(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,_8(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[ur]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&_8(e.ownerDocument.body)}n=i}while(n);t7(t)}function nb(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8){if((n=r.data)===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++}n=r}while(n)}function rb(e,t,n){if(t=CSS.escape(t)===t?t:`r-`+btoa(t).replace(/=/g,``),e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),(n=getComputedStyle(e)).display===`inline`){if((t=e.getClientRects()).length===1)var r=1;else for(var i=r=0;i<t.length;i++){var a=t[i];0<a.width&&0<a.height&&r++}r===1&&(e=e.style,e.display=t.length===1?`inline-block`:`block`,e.marginTop=`-`+n.paddingTop,e.marginBottom=`-`+n.paddingBottom)}}function ib(e,t){e=e.style,t=t.style;var n=t==null?null:t.hasOwnProperty(`viewTransitionName`)?t.viewTransitionName:t.hasOwnProperty(`view-transition-name`)?t[`view-transition-name`]:null;e.viewTransitionName=n==null||typeof n==`boolean`?``:(``+n).trim(),n=t==null?null:t.hasOwnProperty(`viewTransitionClass`)?t.viewTransitionClass:t.hasOwnProperty(`view-transition-class`)?t[`view-transition-class`]:null,e.viewTransitionClass=n==null||typeof n==`boolean`?``:(``+n).trim(),e.display===`inline-block`&&(t==null?e.display=e.margin=``:(n=t.display,e.display=n==null||typeof n==`boolean`?``:n,(n=t.margin)==null?(n=t.hasOwnProperty(`marginTop`)?t.marginTop:t[`margin-top`],e.marginTop=n==null||typeof n==`boolean`?``:n,t=t.hasOwnProperty(`marginBottom`)?t.marginBottom:t[`margin-bottom`],e.marginBottom=t==null||typeof t==`boolean`?``:t):e.margin=n))}function ab(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position===`absolute`||t.position===`fixed`,clip:t.clipPath!==`none`||t.overflow!==`visible`||t.filter!==`none`||t.mask!==`none`||t.mask!==`none`||t.borderRadius!==`0px`,view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function ob(e){return ab(e.getBoundingClientRect(),getComputedStyle(e),e)}function sb(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return ab(t,n,e)}function cb(e){return e.documentElement.clientHeight}function lb(e){this.addEventListener(`load`,e),this.addEventListener(`error`,e)}function ub(e,t){this._scope=document.documentElement,this._selector=`::view-transition-`+e+`(`+t+`)`}function db(e){return{name:e,group:new ub(`group`,e),imagePair:new ub(`image-pair`,e),old:new ub(`old`,e),new:new ub(`new`,e)}}function fb(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}function pb(e,t,n,r){return v(e).addEventListener(t,n,r),!1}function mb(e,t,n,r){return v(e).removeEventListener(t,n,r),!1}function hb(e){return e!=null&&typeof e!=`boolean`&&(!0===e.once||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function gb(e){return e==null?`c=0`:typeof e==`boolean`?`c=`+(e?`1`:`0`):`c=`+(e.capture?`1`:`0`)}function _b(e,t,n,r){if(e.length===0)return-1;r=gb(r);for(var i=0;i<e.length;i++){var a=e[i];if(a.type===t&&a.listener===n&&gb(a.optionsOrUseCapture)===r)return i}return-1}function vb(e,t){return e.tag!==6&&(e=v(e),function(e,t){function n(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener(`focus`,n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener(`focus`,n,!0)}return r}(e,t))}function yb(e,t){return t.push(e),!1}function bb(e,t){return e.tag===6?!1:(e=v(e))===t||e.contains(t)?(t.blur(),!0):!1}function xb(e,t){return e.tag===6||(e=v(e),t.observe(e)),!1}ub.prototype.animate=function(e,t){return t=typeof t==`number`?{duration:t}:S({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},ub.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),r=[],i=0;i<n.length;i++){var a=n[i].effect;a!==null&&a.target===e&&a.pseudoElement===t&&r.push(n[i])}return r},ub.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)},fb.prototype.addEventListener=function(e,t,n){var r=null,i=null;if(!(n!=null&&typeof n!=`boolean`&&(r=n.signal||null)!==null&&r.aborted)){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(_b(a,e,t,n)===-1){var o=this,s=t;n!=null&&typeof n!=`boolean`&&!0===n.once&&(s=function(r){o.removeEventListener(e,t,n),typeof t==`function`?t.call(this,r):t.handleEvent(r)}),r!==null&&(i=o.removeEventListener.bind(o,e,t,n),r.addEventListener(`abort`,i,{once:!0}),i=r.removeEventListener.bind(r,`abort`,i)),r=hb(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:s,cleanup:i}),d(this._fragmentFiber.child,!1,pb,e,s,r)}this._eventListeners=a}},fb.prototype.removeEventListener=function(e,t,n){var r=this._eventListeners;if(r!==null&&(t=_b(r,e,t,n))!==-1){var i=r[t];n=i.attachedListener;var a=i.cleanup;i=hb(i.optionsOrUseCapture),d(this._fragmentFiber.child,!1,mb,e,n,i),r.splice(t,1),a!==null&&a()}},fb.prototype.dispatchEvent=function(e){var t=p(this._fragmentFiber);if(t===null)return!0;t=v(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var r=t.nodeType===9?t.createComment(``):document.createTextNode(``);if(n)for(var i=0;i<n.length;i++){var a=n[i];r.addEventListener(a.type,a.attachedListener,hb(a.optionsOrUseCapture))}if(t.appendChild(r),e=r.dispatchEvent(e),n)for(i=0;i<n.length;i++)a=n[i],r.removeEventListener(a.type,a.attachedListener,hb(a.optionsOrUseCapture));return t.removeChild(r),e}return t.dispatchEvent(e)},fb.prototype.focus=function(e){d(this._fragmentFiber.child,!0,vb,e,void 0,void 0)},fb.prototype.focusLast=function(e){var t=[];d(this._fragmentFiber.child,!0,yb,t,void 0,void 0);for(var n=t.length-1;0<=n&&!vb(t[n],e);n--);},fb.prototype.blur=function(){var e=p(this._fragmentFiber);e!==null&&(e=v(e),(e=h6(e).activeElement)!==null&&d(this._fragmentFiber.child,!1,bb,e,void 0,void 0))},fb.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),d(this._fragmentFiber.child,!1,xb,e,void 0,void 0)},fb.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),d(this._fragmentFiber.child,!1,Sb,e,void 0,void 0);for(var n=t=0;n<Cb.length;n++){var r=Cb[n];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):Cb[t++]=r}Cb.length=t}};function Sb(e,t){return e.tag===6||(e=v(e),t.unobserve(e)),!1}var Cb=[],wb=!1;function Tb(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=v(e),t.push.apply(t,e.getClientRects());return!1}function Eb(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}fb.prototype.getClientRects=function(){var e=[];return d(this._fragmentFiber.child,!1,Tb,e,void 0,void 0),e},fb.prototype.getRootNode=function(e){var t=p(this._fragmentFiber);return t===null?this:v(t).getRootNode(e)},fb.prototype.compareDocumentPosition=function(e){var t=p(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];d(this._fragmentFiber.child,!1,yb,n,void 0,void 0);var r=v(t);if(n.length===0){if(n=r,h(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var i=r=n.compareDocumentPosition(e);return n===e?i=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&((n=g(t)[1])===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=v(n).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=v(n[0]),i=v(n[n.length-1]);var a=h(this._fragmentFiber)?t.parentElement:r;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=t.compareDocumentPosition(e),s=i.compareDocumentPosition(e),c=o&Node.DOCUMENT_POSITION_CONTAINED_BY||s&Node.DOCUMENT_POSITION_CONTAINED_BY;return s=r&&a&&o&Node.DOCUMENT_POSITION_FOLLOWING&&s&Node.DOCUMENT_POSITION_PRECEDING,(t=r&&t===e||a&&i===e||c||s?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&t===e||!a&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o)&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||function(e,t,n,r,i){var a=pr(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)e:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break e}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=i.ownerDocument,i===a||i===a.documentElement||i===a.body;e:{for(a=t,t=p(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break e}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&((t=x(n,a,ne))===null?t=!1:(d(t,!0,ee,a,n),a=y,y=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===r)&&((t=x(r,a,ne))===null?t=!1:(d(t,!0,te,a,r),a=y,b=y=null,t=a!==null)),t):!1}(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC},fb.prototype.scrollIntoView=function(e){if(typeof e==`object`)throw Error(i(566));var t=[];d(this._fragmentFiber.child,!1,yb,t,void 0,void 0);var n=!1!==e;if(t.length===0){var r=g(this._fragmentFiber);if((r=n?r[1]||r[0]||p(this._fragmentFiber):r[0]||r[1])===null)return;if(r.tag===6){e=v(r),Eb(e,n);return}if((r=v(r)).nodeType!==9){if(r.nodeType===11){(n=`host`in r?r.host:null)!==null&&n.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=n?t.length-1:0;r!==(n?-1:t.length);){var a=t[r];a.tag===6?(a=v(a),Eb(a,n)):v(a).scrollIntoView(e),r+=n?-1:1}};function e8(e,t){return e=v(e),t8(e,t),!1}function t8(e,t){e.reactFragments??=new Set,e.reactFragments.add(t)}function n8(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.addEventListener(i.type,i.attachedListener,hb(i.optionsOrUseCapture))}e.nodeType!==3&&((n=t._observers)!==null&&n.forEach(function(n){for(var r=0,i=0;i<Cb.length;i++){var a=Cb[i];(a.fragmentInstance!==t||a.observer!==n||a.instance!==e)&&(Cb[r++]=a)}Cb.length=r,n.observe(e)}),t8(e,t))}function r8(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.removeEventListener(i.type,i.attachedListener,hb(i.optionsOrUseCapture))}e.nodeType!==3&&((n=t._observers)!==null&&n.forEach(function(n){typeof n.rootMargin==`string`?function(e,t,n){Cb.push({fragmentInstance:e,observer:t,instance:n}),wb||(wb=!0,function(e){w6(function(){w6(function(t){return e(t)})})}(function(){wb=!1;var e=Cb;Cb=[];for(var t=0;t<e.length;t++){var n=e[t];n.observer.unobserve(n.instance)}}))}(t,n,e):n.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function i8(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:i8(n),fr(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function a8(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[ur])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if((a=e.getAttribute(`rel`))===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(((a=e.getAttribute(`src`))!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if((e=d8(e.nextSibling))===null)break}return null}function o8(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=d8(e.nextSibling))===null)return null;return e}function s8(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=d8(e.nextSibling))===null)return null;return e}function c8(e){return e.data===`$?`||e.data===`$~`}function l8(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function u8(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function d8(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if((t=e.data)===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var f8=null;function p8(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return d8(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function m8(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function h8(e,t,n){switch(t=h6(n),e){case`html`:if(!(e=t.documentElement))throw Error(i(452));return e;case`head`:if(!(e=t.head))throw Error(i(453));return e;case`body`:if(!(e=t.body))throw Error(i(454));return e;default:throw Error(i(451))}}function g8(e,t,n){for(var r in n){var i=n[r];n.hasOwnProperty(r)&&i!=null&&$(e,t,r,null,u6,i)}n.dangerouslySetInnerHTML!=null&&(e.textContent=``),e.onclick===bi&&(e.onclick=null),fr(e)}function _8(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);fr(e)}var v8=new Map,y8=new Set;function b8(e){if(typeof e.getRootNode==`function`){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var x8=w.d;w.d={f:function(){var e=x8.f(),t=T2();return e||t},r:function(e){var t=O(e);t!==null&&t.tag===5&&t.type===`form`?bh(t):x8.r(e)},D:function(e){x8.D(e),C8(`dns-prefetch`,e,null)},C:function(e,t){x8.C(e,t),C8(`preconnect`,e,t)},L:function(e,t,n){x8.L(e,t,n);var r=S8;if(r&&e&&t){var i=`link[rel="preload"][as="`+oi(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+oi(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+oi(n.imageSizes)+`"]`)):i+=`[href="`+oi(e)+`"]`;var a=i;switch(t){case`style`:a=T8(e);break;case`script`:a=nx(e)}if(!(v8.has(a)||(e=S({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),v8.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(E8(a))||t===`script`&&r.querySelector(rx(a))))){var o=r.createElement(`link`);l6(o,`link`,e),t===`style`&&(o[dr]=!0,o.onload=o.onerror=function(){gr(o)}),hr(o),r.head.appendChild(o)}}},m:function(e,t){x8.m(e,t);var n=S8;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+oi(r)+`"][href="`+oi(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=nx(e)}if(!v8.has(a)&&(e=S({rel:`modulepreload`,href:e},t),v8.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(rx(a)))return}r=n.createElement(`link`),l6(r,`link`,e),hr(r),n.head.appendChild(r)}}},X:function(e,t){x8.X(e,t);var n=S8;if(n&&e){var r=mr(n).hoistableScripts,i=nx(e),a=r.get(i);a||((a=n.querySelector(rx(i)))||(e=S({src:e,async:!0},t),(t=v8.get(i))&&sx(e,t),a=n.createElement(`script`),hr(a),l6(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}},S:function(e,t,n){x8.S(e,t,n);var r=S8;if(r&&e){var i=mr(r).hoistableStyles,a=T8(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(E8(a)))s.loading=5;else{e=S({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=v8.get(a))&&ox(e,n);var c=o=r.createElement(`link`);hr(c),l6(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,ax(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}},M:function(e,t){x8.M(e,t);var n=S8;if(n&&e){var r=mr(n).hoistableScripts,i=nx(e),a=r.get(i);a||((a=n.querySelector(rx(i)))||(e=S({src:e,async:!0,type:`module`},t),(t=v8.get(i))&&sx(e,t),a=n.createElement(`script`),hr(a),l6(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}};var S8=typeof document>`u`?null:document;function C8(e,t,n){var r=S8;if(r&&typeof t==`string`&&t){var i=oi(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),y8.has(i)||(y8.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),l6(t,`link`,e),hr(t),r.head.appendChild(t)))}}function w8(e,t,n,r){var a=(a=E.current)?b8(a):null;if(!a)throw Error(i(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(n=T8(n.href),t=mr(a).hoistableStyles,(r=t.get(n))||(r={type:`style`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=T8(n.href);var o=mr(a).hoistableStyles,s=o.get(e);if(s||(a=a.ownerDocument||a,s={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},o.set(e,s),(o=a.querySelector(E8(e)))?o._p||(s.instance=o,s.state.loading=5):((o=v8.get(e))||(o={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},v8.set(e,o)),tx(a,e,o,s.state))),t&&r===null)throw Error(i(528,``));return s}if(t&&r!==null)throw Error(i(529,``));return null;case`script`:return t=n.async,typeof(n=n.src)==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(n=nx(n),t=mr(a).hoistableScripts,(r=t.get(n))||(r={type:`script`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(i(444,e))}}function T8(e){return`href="`+oi(e)+`"`}function E8(e){return`link[rel="stylesheet"][`+e+`]`}function ex(e){return S({},e,{"data-precedence":e.precedence,precedence:null})}function tx(e,t,n,r){if(t=e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)){if(!0!==t[dr]){r.loading=1;return}}else t=e.createElement(`link`),t[dr]=!0,t.onload=t.onerror=gr.bind(null,t),l6(t,`link`,n),hr(t),e.head.appendChild(t);r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2})}function nx(e){return`[src="`+oi(e)+`"]`}function rx(e){return`script[async]`+e}function ix(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+oi(n.href)+`"]`);if(r)return t.instance=r,hr(r),r;var a=S({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),hr(r),l6(r,`style`,a),ax(r,n.precedence,e),t.instance=r;case`stylesheet`:a=T8(n.href);var o=e.querySelector(E8(a));if(o)return t.state.loading|=4,t.instance=o,hr(o),o;r=ex(n),(a=v8.get(a))&&ox(r,a),o=(e.ownerDocument||e).createElement(`link`),hr(o);var s=o;return s._p=new Promise(function(e,t){s.onload=e,s.onerror=t}),l6(o,`link`,r),t.state.loading|=4,ax(o,n.precedence,e),t.instance=o;case`script`:return o=nx(n.src),(a=e.querySelector(rx(o)))?(t.instance=a,hr(a),a):(r=n,(a=v8.get(o))&&(r=S({},n),sx(r,a)),e=e.ownerDocument||e,a=e.createElement(`script`),hr(a),l6(a,`link`,r),e.head.appendChild(a),t.instance=a);case`void`:return null;default:throw Error(i(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,ax(r,n.precedence,e));return t.instance}function ax(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n).insertBefore(e,t.firstChild)}function ox(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function sx(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var cx=null;function lx(e,t,n){if(cx===null){var r=new Map,i=cx=new Map;i.set(n,r)}else i=cx,(r=i.get(n))||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[ur]||a[rr]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function ux(e,t,n){(e=e.ownerDocument||e).head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function dx(e,t){return e===`img`&&t.src!=null&&t.src!==``&&t.onLoad==null&&t.loading!==`lazy`}function fx(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function px(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio==`number`?devicePixelRatio:1)*.25}function mx(e,t){typeof t.decode==`function`&&(e.imgCount++,t.complete||(e.imgBytes+=px(t),e.suspenseyImages.push(t)),e=yx.bind(e),t.decode().then(e,e))}function hx(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=T8(r.href),a=t.querySelector(E8(i));if(a){typeof(t=a._p)==`object`&&t&&typeof t.then==`function`&&(e.count++,e=vx.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,hr(a);return}a=t.ownerDocument||t,r=ex(r),(i=v8.get(i))&&ox(r,i),a=a.createElement(`link`),hr(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),l6(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=vx.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var gx=0;function _x(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)xx(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function vx(){this.count--,_x(this)}function yx(){this.imgCount--,_x(this)}var bx=null;function xx(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,bx=new Map,t.forEach(Sx,e),bx=null,vx.call(e))}function Sx(e,t){if(!(t.state.loading&4)){var n=bx.get(e);if(n)var r=n.get(null);else{n=new Map,bx.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),(a=n.get(o)||r)===r&&n.set(null,i),n.set(o,i),this.count++,r=vx.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e).insertBefore(i,e.firstChild),t.state.loading|=4}}var Cx={$$typeof:ue,Provider:null,Consumer:null,_currentValue:Ee,_currentValue2:Ee,_threadCount:0};function wx(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=bn(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=bn(0),this.hiddenUpdates=bn(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.transitionTypes=null,this.incompleteTransitions=new Map}function Tx(e,t,n,r,i,a){i=function(e){return e?e=wc:wc}(i),r.context===null?r.context=i:r.pendingContext=i,r=cf(t),r.payload={element:n},(a=a===void 0?null:a)!==null&&(r.callback=a),(n=lf(e,r,t))!==null&&(b2(n,e,t),uf(n,e,t))}function Ex(e,t){if((e=e.memoizedState)!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function e5(e,t){Ex(e,t),(e=e.alternate)&&Ex(e,t)}function t5(e){if(e.tag===13||e.tag===31){var t=xc(e,67108864);t!==null&&b2(t,e,67108864),e5(e,67108864)}}function n5(e){if(e.tag===13||e.tag===31){var t=_2();t=Tn(t);var n=xc(e,t);n!==null&&b2(n,e,t),e5(e,t)}}var r5=!0;function i5(e,t,n,r){var i=C.T;C.T=null;var a=w.p;try{w.p=2,o5(e,t,n,r)}finally{w.p=a,C.T=i}}function a5(e,t,n,r){var i=C.T;C.T=null;var a=w.p;try{w.p=8,o5(e,t,n,r)}finally{w.p=a,C.T=i}}function o5(e,t,n,r){if(r5){var i=s5(r);if(i===null)E3(e,t,r,c5,n),y5(e,r);else if(function(e,t,n,r,i){switch(t){case`focusin`:return f5=b5(f5,e,t,n,r,i),!0;case`dragenter`:return p5=b5(p5,e,t,n,r,i),!0;case`mouseover`:return m5=b5(m5,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return h5.set(a,b5(h5.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,g5.set(a,b5(g5.get(a)||null,e,t,n,r,i)),!0}return!1}(i,e,t,n,r))r.stopPropagation();else if(y5(e,r),t&4&&-1<v5.indexOf(e)){for(;i!==null;){var a=O(i);if(a!==null)switch(a.tag){case 3:if((a=a.stateNode).current.memoizedState.isDehydrated){var o=mn(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-cn(o);s.entanglements[1]|=c,o&=~c}c3(a),!(G&6)&&(r2=St()+500,l3(0,!1))}}break;case 31:case 13:(s=xc(a,2))!==null&&b2(s,a,2),T2(),e5(a,2)}if((a=s5(r))===null&&E3(e,t,r,c5,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else E3(e,t,r,null,n)}}function s5(e){return e=Si(e),l5(e)}var c5=null;function l5(e){if(c5=null,(e=pr(e))!==null){var t=a(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if((e=o(t))!==null)return e;e=null}else if(n===31){if((e=s(t))!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return c5=e,null}function u5(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`fullscreenerror`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`resize`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(Ct()){case wt:return 2;case Tt:return 8;case Et:case en:return 32;case tn:return 268435456;default:return 32}default:return 32}}var d5=!1,f5=null,p5=null,m5=null,h5=new Map,g5=new Map,_5=[],v5=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function y5(e,t){switch(e){case`focusin`:case`focusout`:f5=null;break;case`dragenter`:case`dragleave`:p5=null;break;case`mouseover`:case`mouseout`:m5=null;break;case`pointerover`:case`pointerout`:h5.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:g5.delete(t.pointerId)}}function b5(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=O(t))!==null&&t5(t)):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i)),e}function x5(e){var t=pr(e.target);if(t!==null){var n=a(t);if(n!==null){if((t=n.tag)===13){if((t=o(n))!==null){e.blockedOn=t,tr(e.priority,function(){n5(n)});return}}else if(t===31){if((t=s(n))!==null){e.blockedOn=t,tr(e.priority,function(){n5(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function S5(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=s5(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);xi=r,n.target.dispatchEvent(r),xi=null}else return(t=O(n))!==null&&t5(t),e.blockedOn=n,!1;t.shift()}return!0}function C5(e,t,n){S5(e)&&n.delete(t)}function w5(){d5=!1,f5!==null&&S5(f5)&&(f5=null),p5!==null&&S5(p5)&&(p5=null),m5!==null&&S5(m5)&&(m5=null),h5.forEach(C5),g5.forEach(C5)}function T5(e,n){e.blockedOn===n&&(e.blockedOn=null,d5||(d5=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,w5)))}var E5=null;function e7(e){E5!==e&&(E5=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){E5===e&&(E5=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(l5(r||n)===null)continue;break}var a=O(n);a!==null&&(e.splice(t,3),t-=3,vh(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function t7(e){function t(t){return T5(t,e)}f5!==null&&T5(f5,e),p5!==null&&T5(p5,e),m5!==null&&T5(m5,e),h5.forEach(t),g5.forEach(t);for(var n=0;n<_5.length;n++){var r=_5[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<_5.length&&(n=_5[0]).blockedOn===null;)x5(n),n.blockedOn===null&&_5.shift();if((n=(e.ownerDocument||e).$$reactFormReplay)!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[ir]||null;if(typeof a==`function`)o||e7(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[ir]||null)s=o.formAction;else if(l5(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),e7(n)}}}function n7(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function r7(e){this._internalRoot=e}function i7(e){this._internalRoot=e}i7.prototype.render=r7.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(i(409));Tx(t.current,_2(),e,t,null,null)},i7.prototype.unmount=r7.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Tx(e.current,2,null,e,null,null),T2(),t[ar]=null}},i7.prototype.unstable_scheduleHydration=function(e){if(e){var t=er();e={blockedOn:null,target:e,priority:t};for(var n=0;n<_5.length&&t!==0&&t<_5[n].priority;n++);_5.splice(n,0,e),n===0&&x5(e)}};var a7=n.version;if(a7!==`19.3.1`)throw Error(i(527,a7,`19.3.1`));w.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(i(188)):(e=Object.keys(e).join(`,`),Error(i(268,e)));return e=function(e){var t=e.alternate;if(!t){if((t=a(e))===null)throw Error(i(188));return t===e?e:null}for(var n=e,r=t;;){var o=n.return;if(o===null)break;var s=o.alternate;if(s===null){if((r=o.return)!==null){n=r;continue}break}if(o.child===s.child){for(s=o.child;s;){if(s===n)return c(o),e;if(s===r)return c(o),t;s=s.sibling}throw Error(i(188))}if(n.return!==r.return)n=o,r=s;else{for(var l=!1,u=o.child;u;){if(u===n){l=!0,n=o,r=s;break}if(u===r){l=!0,r=o,n=s;break}u=u.sibling}if(!l){for(u=s.child;u;){if(u===n){l=!0,n=s,r=o;break}if(u===r){l=!0,r=s,n=o;break}u=u.sibling}if(!l)throw Error(i(189))}}if(n.alternate!==r)throw Error(i(190))}if(n.tag!==3)throw Error(i(188));return n.stateNode.current===n?e:t}(t),e=e===null?null:l(e),e=e===null?null:e.stateNode};var o7={bundleType:0,version:`19.3.1`,rendererPackageName:`react-dom`,currentDispatcherRef:C,reconcilerVersion:`19.3.1`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var s7=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!s7.isDisabled&&s7.supportsFiber)try{an=s7.inject(o7),on=s7}catch{}}e.createRoot=function(e,t){if(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)throw Error(i(299));var n=!1,r=``,a=mg,o=hg,s=gg;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(a=t.onUncaughtError),t.onCaughtError!==void 0&&(o=t.onCaughtError),t.onRecoverableError!==void 0&&(s=t.onRecoverableError)),t=function(e,t,n,r,i,a,o,s,c,l,u,d){return e=new wx(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=Ec(3,null,null,t),e.current=a,a.stateNode=e,t=Tu(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},of(a),e}(e,1,!1,null,null,n,r,null,a,o,s,n7),e[ar]=t.current,w3(e),new r7(t)}})),n=e(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=h()})),_=t(u(),1),r=t(n(),1),y=e((e=>{var t=Symbol.for(`react.transitional.element`);function n(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=Symbol.for(`react.fragment`),e.jsx=n,e.jsxs=n})),b=e(((e,t)=>{t.exports=y()}))(),ee=class extends _.Component{container;player=null;isLoading=!1;constructor(e){super(e),this.container=_.createRef()}componentDidMount(){this.player=window.RufflePlayer.newest().createPlayer(),this.player.id=`player`,this.player.addEventListener(`loadedmetadata`,()=>{this.props.onLoadedMetadata&&this.props.onLoadedMetadata(this.player.ruffle().metadata)}),this.isLoading=!1,this.container.current.appendChild(this.player)}componentWillUnmount(){this.player?.remove(),this.player=null,this.isLoading=!1}render(){return b.jsx(`div`,{id:this.props.id,ref:this.container,onDragEnter:this.props.onDragEnter,onDragLeave:this.props.onDragLeave,onDragOver:this.props.onDragOver,onDrop:this.props.onDragDrop,children:this.props.children})}reload(){this.isLoading||(this.isLoading=!0,this.player?.ruffle().reload().finally(()=>{this.isLoading=!1}))}loadUrl(e,t){this.isLoading||(this.isLoading=!0,this.player?.ruffle().load({url:e,...this.props.baseConfig,...t}).finally(()=>{this.isLoading=!1}))}loadFile(e){this.isLoading||(this.isLoading=!0,new Response(e).arrayBuffer().then(e=>this.player?.ruffle().load({data:e,...this.props.baseConfig})).finally(()=>{this.isLoading=!1}))}},te=``+new URL(`../logo.svg`,import.meta.url).href,ne={Animation:`Animations`,Game:`Games`};function x({sampleSelectionInput:e,selectedSample:t,setSelectedSample:n,setSelectedFilename:r,onSelectUrl:i}){let[a,o]=_.useState([]),s=e=>{let t=e.target,n=parseInt(t.value,10);a[n]&&(c(a[n]),window.history.replaceState(null,``,`${window.location.pathname}?file=${a[n].location}`))},c=_.useCallback(e=>{i(e.location,e.config??{}),n(e),r(null)},[i,r,n]);return _.useEffect(()=>{(async()=>{let t=await fetch(`swfs.json`);if(t.ok){let n=await t.json();if(o(n.swfs),n.swfs.length>0){let t=new URLSearchParams(window.location.search).get(`file`),r=0;t&&(r=n.swfs.findIndex(e=>e.location===t))===-1&&(r=0),c(n.swfs[r]),requestAnimationFrame(()=>{e.current&&(e.current.selectedIndex=r)})}}})()},[c,e]),b.jsxs(`div`,{id:`sample-swfs-container`,className:a.length===0?`hidden`:``,children:[b.jsx(`span`,{id:`sample-swfs-label`,children:`Sample SWF:`}),b.jsxs(`select`,{id:`sample-swfs`,"aria-describedby":`sample-swfs-label`,onChange:s,ref:e,children:[a.map((e,t)=>b.jsx(_.Fragment,{children:e.type===void 0&&b.jsx(`option`,{value:t,children:e.title})},t)),Object.keys(ne).map(e=>b.jsx(`optgroup`,{label:ne[e],children:a.map((t,n)=>b.jsx(_.Fragment,{children:t.type===e&&b.jsx(`option`,{value:n,children:t.title})},n))},e))]}),b.jsxs(`div`,{id:`author-container`,className:t?.author?``:`hidden`,children:[b.jsx(`span`,{children:`Author: `}),b.jsx(`a`,{href:t?.authorLink,target:`_blank`,id:`author`,children:t?.author})]})]})}function S({allowUrlLoading:e,allowSampleSwfs:t,onToggleMetadata:n,onReloadMovie:r,onSelectUrl:i,onSelectFile:a,selectedFilename:o,setSelectedFilename:s,onFileDragLeave:c,onFileDragOver:l,onFileDragDrop:u}){let d=_.useRef(null),f=_.useRef(null),p=_.useRef(null),[m,h]=_.useState(null),g=()=>{d.current?.click()},v=e=>{i(e,{}),s(null),h(null),window.history.replaceState(null,``,`${window.location.pathname}${window.location.hash}`),p.current&&(p.current.selectedIndex=-1)},y=e=>{a(e),h(null),s(e.name),window.history.replaceState(null,``,window.location.pathname),p.current&&(p.current.selectedIndex=-1)},ee=e=>{e.preventDefault(),f.current?.value&&v(f.current.value)},ne=e=>{let t=e.target;t?.files&&t?.files.length>0&&t.files[0]&&y(t.files[0])},S=()=>{confirm(`Reload the current SWF?`)&&r()},re=navigator.userAgent.match(/iPad/i)||navigator.userAgent.match(/iPhone/i)||navigator.platform===`MacIntel`&&navigator.standalone!==void 0;return b.jsxs(`div`,{id:`nav`,children:[b.jsx(`a`,{id:`logo-container`,href:`https://ruffle.rs/`,target:`_blank`,children:b.jsx(`img`,{className:`logo`,src:te,alt:`Ruffle`})}),b.jsxs(`div`,{className:`select-container`,children:[b.jsxs(`form`,{id:`web-url-container`,onSubmit:ee,hidden:!e,children:[b.jsx(`input`,{id:`web-url`,name:`web-url`,type:`text`,placeholder:`URL of a .swf file on the web`,ref:f}),b.jsx(`button`,{id:`web-form-submit`,type:`submit`,children:`Load`})]}),b.jsxs(`div`,{id:`local-file-container`,onDragLeave:c,onDragOver:l,onDrop:u,children:[b.jsx(`span`,{id:`local-file-static-label`,onClick:g,children:`Local SWF:`}),b.jsx(`input`,{type:`file`,accept:re?void 0:`.swf,.spl`,id:`local-file`,"aria-describedby":`local-file-static-label`,ref:d,onChange:ne}),b.jsx(`button`,{id:`local-file-label`,onClick:g,children:`Select File`}),b.jsx(`label`,{id:`local-file-name`,htmlFor:`local-file`,children:o??`No file selected.`})]}),t&&b.jsx(x,{onSelectUrl:i,selectedSample:m,setSelectedFilename:s,setSelectedSample:h,sampleSelectionInput:p})]}),b.jsxs(`div`,{children:[b.jsx(`svg`,{id:`toggle-info`,width:`20px`,viewBox:`0 0 416.979 416.979`,onClick:n,children:b.jsx(`path`,{fill:`white`,d:`M356.004 61.156c-81.37-81.47-213.377-81.551-294.848-.182-81.47 81.371-81.552 213.379-.181 294.85 81.369 81.47 213.378 81.551 294.849.181 81.469-81.369 81.551-213.379.18-294.849zM237.6 340.786a5.821 5.821 0 0 1-5.822 5.822h-46.576a5.821 5.821 0 0 1-5.822-5.822V167.885a5.821 5.821 0 0 1 5.822-5.822h46.576a5.82 5.82 0 0 1 5.822 5.822v172.901zm-29.11-202.885c-18.618 0-33.766-15.146-33.766-33.765 0-18.617 15.147-33.766 33.766-33.766s33.766 15.148 33.766 33.766c0 18.619-15.149 33.765-33.766 33.765z`})}),b.jsx(`svg`,{id:`reload-swf`,width:`20px`,viewBox:`0 0 489.711 489.711`,onClick:S,children:b.jsx(`path`,{fill:`white`,d:`M112.156 97.111c72.3-65.4 180.5-66.4 253.8-6.7l-58.1 2.2c-7.5.3-13.3 6.5-13 14 .3 7.3 6.3 13 13.5 13h.5l89.2-3.3c7.3-.3 13-6.2 13-13.5v-1.6l-3.3-88.2c-.3-7.5-6.6-13.3-14-13-7.5.3-13.3 6.5-13 14l2.1 55.3c-36.3-29.7-81-46.9-128.8-49.3-59.2-3-116.1 17.3-160 57.1-60.4 54.7-86 137.9-66.8 217.1 1.5 6.2 7 10.3 13.1 10.3 1.1 0 2.1-.1 3.2-.4 7.2-1.8 11.7-9.1 9.9-16.3-16.8-69.6 5.6-142.7 58.7-190.7zm350.3 98.4c-1.8-7.2-9.1-11.7-16.3-9.9-7.2 1.8-11.7 9.1-9.9 16.3 16.9 69.6-5.6 142.7-58.7 190.7-37.3 33.7-84.1 50.3-130.7 50.3-44.5 0-88.9-15.1-124.7-44.9l58.8-5.3c7.4-.7 12.9-7.2 12.2-14.7s-7.2-12.9-14.7-12.2l-88.9 8c-7.4.7-12.9 7.2-12.2 14.7l8 88.9c.6 7 6.5 12.3 13.4 12.3.4 0 .8 0 1.2-.1 7.4-.7 12.9-7.2 12.2-14.7l-4.8-54.1c36.3 29.4 80.8 46.5 128.3 48.9 3.8.2 7.6.3 11.3.3 55.1 0 107.5-20.2 148.7-57.4 60.4-54.7 86-137.8 66.8-217.1z`})})]})]})}var re={1:`1`,2:`2`,3:`3`,4:`4`,5:`5`,6:`6`,7:`7`,8:`8`,9:`9.0`,10:`10.0/10.1`,11:`10.2`,12:`10.3`,13:`11.0`,14:`11.1`,15:`11.2`,16:`11.3`,17:`11.4`,18:`11.5`,19:`11.6`,20:`11.7`,21:`11.8`,22:`11.9`,23:`12`,24:`13`,25:`14`,26:`15`,27:`16`,28:`17`,29:`18`,30:`19`,31:`20`,32:`21`,33:`22`,34:`23`,35:`24`,36:`25`,37:`26`,38:`27`,39:`28`,40:`29`,41:`30`,42:`31`,43:`32`};function ie({visible:e,metadata:t}){return b.jsxs(`div`,{id:`info-container`,className:e?``:`hidden`,children:[b.jsxs(`div`,{children:[b.jsx(`span`,{children:`Uncompressed Length`}),b.jsxs(`span`,{id:`uncompressedLength`,children:[(t?.uncompressedLength??0)>>10,`Kb`]})]}),b.jsxs(`div`,{children:[b.jsx(`span`,{children:`SWF Version`}),b.jsx(`span`,{id:`swfVersion`,children:t?.swfVersion})]}),b.jsxs(`div`,{children:[b.jsx(`span`,{children:`FP Version`}),b.jsx(`span`,{id:`flashVersion`,children:t?re[t.swfVersion]??`Unknown`:``})]}),b.jsxs(`div`,{children:[b.jsx(`span`,{children:`ActionScript 3`}),b.jsx(`span`,{id:`isActionScript3`,children:t?.isActionScript3?`true`:`false`})]}),b.jsxs(`div`,{children:[b.jsx(`span`,{children:`Total Frames`}),b.jsx(`span`,{id:`numFrames`,children:t?.numFrames})]}),b.jsxs(`div`,{children:[b.jsx(`span`,{children:`Frame Rate`}),b.jsx(`span`,{id:`frameRate`,children:t?.frameRate})]}),b.jsxs(`div`,{children:[b.jsx(`span`,{children:`SWF Width`}),b.jsx(`span`,{id:`width`,children:t?.width})]}),b.jsxs(`div`,{children:[b.jsx(`span`,{children:`SWF Height`}),b.jsx(`span`,{id:`height`,children:t?.height})]}),b.jsxs(`div`,{children:[b.jsx(`span`,{children:`SWF Background Color`}),b.jsx(`span`,{id:`backgroundColor`,style:{backgroundColor:t?.backgroundColor??void 0}})]})]})}var ae=class e{constructor(e,t,n,r,i){this.major=e,this.minor=t,this.patch=n,this.prIdent=r,this.buildIdent=i}static fromSemver(t){let n=t.split(`+`),r=n[0].split(`-`),i=r[0].split(`.`),a=parseInt(i[0],10),o=0,s=0,c=null,l=null;return i[1]!==void 0&&(o=parseInt(i[1],10)),i[2]!==void 0&&(s=parseInt(i[2],10)),r[1]!==void 0&&(c=r[1].split(`.`)),n[1]!==void 0&&(l=n[1].split(`.`)),new e(a,o,s,c,l)}isCompatibleWith(e){return this.major!==0&&this.major===e.major||this.major===0&&e.major===0&&this.minor!==0&&this.minor===e.minor||this.major===0&&e.major===0&&this.minor===0&&e.minor===0&&this.patch!==0&&this.patch===e.patch}hasPrecedenceOver(e){if(this.major>e.major)return!0;if(this.major<e.major)return!1;if(this.minor>e.minor)return!0;if(this.minor<e.minor)return!1;if(this.patch>e.patch)return!0;if(this.patch<e.patch)return!1;if(this.prIdent===null&&e.prIdent!==null)return!0;if(this.prIdent!==null&&e.prIdent===null)return!1;if(this.prIdent!==null&&e.prIdent!==null){let t=/^[0-9]*$/;for(let n=0;n<this.prIdent.length&&n<e.prIdent.length;n+=1){let r=t.test(e.prIdent[n]),i=t.test(this.prIdent[n]);if(!i&&r)return!0;if(i&&r){let t=parseInt(this.prIdent[n],10),r=parseInt(e.prIdent[n],10);if(t>r)return!0;if(t<r)return!1}else if(i&&!r)return!1;else if(!i&&!r){if(this.prIdent[n]>e.prIdent[n])return!0;if(this.prIdent[n]<e.prIdent[n])return!1}}if(this.prIdent.length>e.prIdent.length)return!0;if(this.prIdent.length<e.prIdent.length)return!1}if(this.buildIdent!==null&&e.buildIdent===null)return!0;if(this.buildIdent===null&&e.buildIdent!==null)return!1;if(this.buildIdent!==null&&e.buildIdent!==null){let t=/^[0-9]*$/;for(let n=0;n<this.buildIdent.length&&n<e.buildIdent.length;n+=1){let r=t.test(this.buildIdent[n]),i=t.test(e.buildIdent[n]);if(!r&&i)return!0;if(r&&i){let t=parseInt(this.buildIdent[n],10),r=parseInt(e.buildIdent[n],10);if(t>r)return!0;if(t<r)return!1}else if(r&&!i)return!1;else if(!r&&!i){if(this.buildIdent[n]>e.buildIdent[n])return!0;if(this.buildIdent[n]<e.buildIdent[n])return!1}}return this.buildIdent.length>e.buildIdent.length}return!1}isEqual(e){return this.major===e.major&&this.minor===e.minor&&this.patch===e.patch}isStableOrCompatiblePrerelease(e){return e.prIdent===null||this.major===e.major&&this.minor===e.minor&&this.patch===e.patch}},oe=class e{constructor(e){this.requirements=e}satisfiedBy(e){for(let t of this.requirements){let n=!0;for(let{comparator:r,version:i}of t)n&&=i.isStableOrCompatiblePrerelease(e),r===``||r===`=`?n&&=i.isEqual(e):r===`>`?n&&=e.hasPrecedenceOver(i):r===`>=`?n&&=e.hasPrecedenceOver(i)||i.isEqual(e):r===`<`?n&&=i.hasPrecedenceOver(e):r===`<=`?n&&=i.hasPrecedenceOver(e)||i.isEqual(e):r===`^`&&(n&&=i.isCompatibleWith(e));if(n)return!0}return!1}static fromRequirementString(t){let n=t.split(` `),r=[],i=[];for(let e of n)if(e===`||`)r.length>0&&(i.push(r),r=[]);else if(e.length>0){let t=/[0-9]/.exec(e);if(t){let n=e.slice(0,t.index).trim(),i=ae.fromSemver(e.slice(t.index).trim());r.push({comparator:n,version:i})}}return r.length>0&&i.push(r),new e(i)}},se=class{constructor(e){this.sources=e?.sources||{},this.config=e?.config||{},this.invoked=e?.invoked||!1,this.newestName=e?.newestName||null,e?.superseded?.(),document.readyState===`loading`?document.addEventListener(`readystatechange`,this.init.bind(this)):window.setTimeout(this.init.bind(this),0)}get version(){return`0.1.0`}newestSourceName(){let e=null,t=ae.fromSemver(`0.0.0`);for(let n in this.sources)if(Object.prototype.hasOwnProperty.call(this.sources,n)){let r=ae.fromSemver(this.sources[n].version);r.hasPrecedenceOver(t)&&(e=n,t=r)}return e}init(){if(!this.invoked){if(this.invoked=!0,this.newestName=this.newestSourceName(),this.newestName===null)throw Error(`No registered Ruffle source!`);(`polyfills`in this.config?this.config.polyfills:!0)!==!1&&this.sources[this.newestName].polyfill()}}newest(){let e=this.newestSourceName();return e===null?null:this.sources[e]}satisfying(e){let t=oe.fromRequirementString(e),n=null;for(let e in this.sources)if(Object.prototype.hasOwnProperty.call(this.sources,e)){let r=ae.fromSemver(this.sources[e].version);t.satisfiedBy(r)&&(n=this.sources[e])}return n}localCompatible(){return this.sources.local===void 0?this.newest():this.satisfying(`^`+this.sources.local.version)}local(){return this.sources.local===void 0?this.newest():this.satisfying(`=`+this.sources.local.version)}superseded(){this.invoked=!0}},ce={versionNumber:`0.9.0-nightly.2027.1.2`,versionName:`0.9.0-nightly.2027.1.2`,versionChannel:`nightly`,buildDate:`2027-01-02T00:10:30.831Z`,commitHash:`03eeee19a37fcb45e68cfde42d539e698b8ea672`},le;{let e=le||={};e[e.HaveNothing=0]=`HaveNothing`,e[e.Loading=1]=`Loading`,e[e.Loaded=2]=`Loaded`}var ue=e((e=>{Object.defineProperty(e,"__esModule",{value:!0})})),de=e((e=>{Object.defineProperty(e,"__esModule",{value:!0})})),fe=e((e=>{Object.defineProperty(e,"__esModule",{value:!0})})),pe=e((e=>{Object.defineProperty(e,"__esModule",{value:!0})})),me=e((e=>{Object.defineProperty(e,"__esModule",{value:!0})})),he=e((e=>{Object.defineProperty(e,"__esModule",{value:!0}),e.classnames=function(e){let t=a(e).filter(r);return t.length>0?t.join(` `):void 0};var t=e=>Object.entries(e).map(([e,t])=>t&&e),n=e=>!!e,r=(e,t,n)=>n.indexOf(e)===t,i=[];function a(e){return e?typeof e==`string`?[e]:Array.isArray(e)?e.flatMap(a).filter(n):t(e).filter(n):i}})),ge=e(((e,t,n)=>{var r=n&&n.__createBinding||(Object.create?(function(e,t,n,r){r===void 0&&(r=n);var i=Object.getOwnPropertyDescriptor(t,n);(!i||(`get`in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}):(function(e,t,n,r){r===void 0&&(r=n),e[r]=t[n]})),i=n&&n.__exportStar||function(e,t){for(var n in e)n!=="default"&&!Object.prototype.hasOwnProperty.call(t,n)&&r(t,e,n)};Object.defineProperty(e,"__esModule",{value:!0}),i(ue(),e),i(de(),e),i(fe(),e),i(pe(),e),i(me(),e),i(he(),e)})),_e=e((e=>{Object.defineProperty(e,"__esModule",{value:!0}),e.setAttributes=function(e,i){for(let a of Object.keys(i)){if(a===`__source`||a===`__self`||a===`tsxTag`)continue;let o=i[a];if(a===`class`){let n=(0,t.classnames)(o);n&&e.setAttribute(a,n)}else if(a===`ref`)o.current=e;else if(r.test(a)){let t=a.replace(/Capture$/,``),n=a!==t,r=t.toLowerCase().substring(2);e.addEventListener(r,o,n)}else a===`style`&&typeof o!=`string`?n(o,e.style):a===`dangerouslySetInnerHTML`?e.innerHTML=o:o===!0?e.setAttribute(a,a):(o||o===0||o===``)&&e.setAttribute(a,o.toString())}};var t=ge();function n(e,t){for(let n of Object.keys(e))n in t&&(t[n]=e[n])}var r=/^on\p{Lu}/u})),ve=e((e=>{Object.defineProperty(e,"__esModule",{value:!0}),e.applyChildren=n,e.createDomElement=function(e,t){let n=t?.is?{is:t.is}:void 0;return t?.xmlns?document.createElementNS(t.xmlns,e,n):document.createElement(e,n)},e.applyTsxTag=function(e,t){let n=e,r=t;return r&&`tsxTag`in r&&(n=r.tsxTag,!r.is&&e.includes(`-`)&&(r={...r,is:e})),{finalTag:n,finalAttrs:r}};function t(e,t){t instanceof Element?e.appendChild(t):typeof t==`string`||typeof t==`number`?e.appendChild(document.createTextNode(t.toString())):console.warn(`Unknown type to append: `,t)}function n(e,r){for(let i of r)(i||i===0)&&(Array.isArray(i)?n(e,i):t(e,i))}})),ye=e((e=>{Object.defineProperty(e,"__esModule",{value:!0}),e.jsx=r,e.jsxs=r,e.jsxDEV=r;var t=_e(),n=ve();function r(e,r){if(typeof e==`function`)return e(r);let{children:i,...a}=r,{finalTag:o,finalAttrs:s}=(0,n.applyTsxTag)(e,a),c=(0,n.createDomElement)(o,s);return(0,t.setAttributes)(c,s),(0,n.applyChildren)(c,[i]),c}})),be;{let e=be||={};e.On=`on`,e.Off=`off`,e.Auto=`auto`}var xe;{let e=xe||={};e.Off=`off`,e.Fullscreen=`fullscreen`,e.On=`on`}var Se;{let e=Se||={};e.Visible=`visible`,e.Hidden=`hidden`}var Ce;{let e=Ce||={};e.Error=`error`,e.Warn=`warn`,e.Info=`info`,e.Debug=`debug`,e.Trace=`trace`}var we;{let e=we||={};e.Window=`window`,e.Opaque=`opaque`,e.Transparent=`transparent`,e.Direct=`direct`,e.Gpu=`gpu`}var Te;{let e=Te||={};e.WebGpu=`webgpu`,e.WgpuWebgl=`wgpu-webgl`,e.Webgl=`webgl`,e.Canvas=`canvas`}var C;{let e=C||={};e.On=`on`,e.RightClickOnly=`rightClickOnly`,e.Off=`off`}var w;{let e=w||={};e.AIR=`air`,e.FlashPlayer=`flashPlayer`}var Ee;{let e=Ee||={};e.Allow=`allow`,e.Confirm=`confirm`,e.Deny=`deny`}var et;{let e=et||={};e.All=`all`,e.Internal=`internal`,e.None=`none`}var tt;{let e=tt||={};e.Always=`always`,e.Never=`never`,e.Smart=`smart`}var nt;{let e=nt||={};e.Embedded=`embedded`,e.Canvas=`canvas`}var rt;{let e=rt||={};e.None=`none`,e.MainThread=`mainThread`}var T;{let e=T||={};e.South=`south`,e.East=`east`,e.North=`north`,e.West=`west`,e.LeftTrigger=`left-trigger`,e.LeftTrigger2=`left-trigger-2`,e.RightTrigger=`right-trigger`,e.RightTrigger2=`right-trigger-2`,e.Select=`select`,e.Start=`start`,e.DPadUp=`dpad-up`,e.DPadDown=`dpad-down`,e.DPadLeft=`dpad-left`,e.DPadRight=`dpad-right`}var it;{let e=it||={};e.RestoreAndInform=`restore-and-inform`,e.Restore=`restore`,e.Reload=`reload`}var at={allowScriptAccess:!1,parameters:{},autoplay:be.Auto,backgroundColor:null,letterbox:xe.Fullscreen,unmuteOverlay:Se.Visible,upgradeToHttps:!0,compatibilityRules:!0,favorFlash:!0,bfcacheBehavior:it.RestoreAndInform,warnOnUnsupportedContent:!0,logLevel:Ce.Error,showSwfDownload:!1,contextMenu:C.On,preloader:!0,splashScreen:!0,maxExecutionDuration:15,base:null,menu:!0,allowFullscreen:!1,salign:``,fullScreenAspectRatio:``,forceAlign:!1,quality:null,scale:`showAll`,forceScale:!1,frameRate:null,wmode:we.Window,publicPath:null,polyfills:!0,playerVersion:null,preferredRenderer:null,openUrlMode:Ee.Allow,allowNetworking:et.All,openInNewTab:null,socketProxy:[],fontSources:[],defaultFonts:{},credentialAllowList:[],playerRuntime:w.FlashPlayer,gamepadButtonMapping:{},urlRewriteRules:[],scrollingBehavior:tt.Smart,deviceFontRenderer:nt.Embedded,backgroundExecutionMode:rt.MainThread},E=ye(),ot=navigator.userAgent.includes(`Mac OS X`)?`Command`:`Ctrl`,st=document.createElement(`template`);st.content.appendChild((0,E.jsx)(function(){return(0,E.jsx)(`style`,{children:`:host{all:initial;pointer-events:inherit;--ruffle-blue:#37528c;--ruffle-blue-dark:#253559;--ruffle-orange:#ffad33;--modal-background:#fafafa;--modal-foreground-rgb:0, 0, 0;--modal-foreground-filter:none;display:inline-block;position:relative;width:550px;height:400px;font-family:Arial,sans-serif;letter-spacing:.4px;touch-action:none;-webkit-user-select:none;-moz-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}:host(:-webkit-full-screen){display:block;width:100%!important;height:100%!important}.hidden{display:none!important}#container,#message-overlay,#panic,#play-button,#splash-screen,#unmute-overlay,#unmute-overlay .background{position:absolute;top:0;bottom:0;left:0;right:0}#container{overflow:hidden;outline:none}#container canvas{width:100%;height:100%}#play-button,#unmute-overlay{cursor:pointer;display:none}#unmute-overlay .background{background:#000;opacity:.7}#play-button .icon,#unmute-overlay .icon{position:absolute;top:50%;left:50%;width:50%;height:50%;max-width:384px;max-height:384px;transform:translate(-50%,-50%);opacity:.8}#play-button:hover .icon,#unmute-overlay:hover .icon{opacity:1}#unmute-overlay-svg{scale:.8;overflow:visible}#panic{font-size:15px;text-align:center;background:linear-gradient(180deg,#fd3a40,#fda138);color:#fff;display:flex;flex-flow:column;align-items:center;justify-content:center;gap:8px;padding:16px;overflow:auto}#panic a{color:#fff;text-underline-offset:2px}#panic-title{font-size:30px;font-weight:700;letter-spacing:-.5px}#panic-body{max-width:480px;width:100%;opacity:.85}#panic-details-modal{position:absolute;top:0;bottom:0;left:0;right:0;background:#0008;display:flex;align-items:center;justify-content:center;padding:8px;box-sizing:border-box;z-index:1}#panic-details-content{position:relative;background-color:var(--modal-background);color:rgb(var(--modal-foreground-rgb));width:100%;max-width:720px;height:80%;border-radius:12px;overflow:hidden;box-shadow:0 2px 6px #0008;padding:44px 12px 12px;box-sizing:border-box}#panic-details-content .panic-copy-button{position:absolute;top:14px;right:40px;width:16px;height:16px;background-image:url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' height='16px' viewBox='0 -960 960 960' width='16px' fill='black'><path d='M360-240q-33 0-56.5-23.5T280-320v-480q0-33 23.5-56.5T360-880h360q33 0 56.5 23.5T800-800v480q0 33-23.5 56.5T720-240H360Zm0-80h360v-480H360v480ZM200-80q-33 0-56.5-23.5T120-160v-560h80v560h440v80H200Zm160-240v-480 480Z'/></svg>");cursor:pointer;filter:var(--modal-foreground-filter);border-radius:4px;opacity:.6;transition:opacity .15s,background-image}:is(#panic-details-content .panic-copy-button):hover{opacity:1}.copied:is(#panic-details-content .panic-copy-button){background-image:url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' height='16px' viewBox='0 -960 960 960' width='16px' fill='%2322c55e'><path d='M382-240 154-468l57-57 171 171 367-367 57 57-424 424Z'/></svg>");filter:none;opacity:1;pointer-events:none;cursor:default}#panic-details-content textarea{width:100%;height:100%;font-family:monospace;font-size:12px;resize:none;background:rgb(var(--modal-foreground-rgb),.07);border:none;border-radius:8px;color:rgb(var(--modal-foreground-rgb));padding:10px;box-sizing:border-box;outline:none}#panic-details-content textarea::-webkit-scrollbar{width:6px}#panic-details-content textarea::-webkit-scrollbar-thumb{background:rgb(var(--modal-foreground-rgb),.25);border-radius:3px}#panic-details-content textarea::-webkit-scrollbar-track{background:transparent}#message-overlay{background:var(--ruffle-blue);color:var(--ruffle-orange);opacity:1;z-index:2;display:flex;align-items:center;justify-content:center;overflow:auto}#message-overlay .message{text-align:center;max-height:100%;max-width:100%;padding:5%;font-size:20px}#message-overlay p{margin:.5em 0}#message-overlay .message div{display:flex;justify-content:center;flex-wrap:wrap;-moz-column-gap:1em;column-gap:1em}#message-overlay a,#message-overlay button{cursor:pointer;background:var(--ruffle-blue);color:var(--ruffle-orange);border:2px solid var(--ruffle-orange);font-weight:700;font-size:16px;font-family:inherit;border-radius:8px;padding:10px 16px;text-decoration:none;margin:8px 0;transition:background .15s}#panic ul{padding:0;margin:0;display:flex;list-style-type:none;justify-content:center;flex-wrap:wrap;gap:8px}:is(#panic ul) li a{display:inline-block;background:transparent;border:1px solid hsla(0,0%,100%,.7);border-radius:8px;padding:8px 16px;color:#fff;text-decoration:none;font-weight:700;font-size:13px;font-family:inherit;transition:background .15s}:is(:is(#panic ul) li a):hover{background:hsla(0,0%,100%,.2)}#message-overlay a:hover,#message-overlay button:hover{background:#ffffff4c}#context-menu-overlay,.modal{width:100%;height:100%;z-index:1;position:absolute}#context-menu{color:rgb(var(--modal-foreground-rgb));background-color:var(--modal-background);box-shadow:0 0 16px #0006;border-radius:8px;overflow:hidden;position:absolute;font-size:14px;text-align:start;list-style:none;white-space:nowrap;padding:5px 0;margin:0}#context-menu .menu-item{padding:7px 12px}#context-menu.has-checkmarks .menu-item{padding-inline-start:32px;position:relative}#context-menu.has-checkmarks .menu-item.checked:before{content:"";width:16px;height:16px;position:absolute;inset-inline-start:8px;top:50%;transform:translateY(-50%);background-image:url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' height='16px' viewBox='0 -960 960 960' width='16px' fill='black'><path d='M382-240 154-468l57-57 171 171 367-367 57 57-424 424Z'/></svg>");background-repeat:no-repeat;background-size:contain;filter:var(--modal-foreground-filter)}#context-menu .menu-item.disabled{cursor:default;color:rgb(var(--modal-foreground-rgb),.5)}#context-menu .menu-item:not(.disabled):hover{background-color:rgb(var(--modal-foreground-rgb),.15)}#context-menu .menu-separator hr{border:none;border-bottom:1px solid rgb(var(--modal-foreground-rgb),.2);margin:4px 0}#splash-screen{display:flex;flex-direction:column;background:var(--splash-screen-background,var(--preloader-background,var(--ruffle-blue)));align-items:center;justify-content:center}.loadbar{width:100%;max-width:316px;max-height:10px;height:20%;background:var(--ruffle-blue-dark)}.loadbar-inner{width:0;max-width:100%;height:100%;background:var(--ruffle-orange)}.logo{display:var(--logo-display,block);max-width:380px;max-height:150px}.loading-animation{max-width:28px;max-height:28px;margin-bottom:2%;width:10%;aspect-ratio:1}.spinner{stroke-dasharray:180;stroke-dashoffset:135;stroke:var(--ruffle-orange);transform-origin:50% 50%;animation:a 1.5s linear infinite}@keyframes a{to{transform:rotate(1turn)}}#virtual-keyboard{position:absolute;opacity:0;top:-100px;width:1px;height:1px}.modal{background-color:#0008}.modal-area{position:relative;left:50%;transform:translateX(-50%);background-color:var(--modal-background);color:rgb(var(--modal-foreground-rgb));width:-moz-fit-content;width:fit-content;padding:8px 12px;border-radius:12px;box-shadow:0 2px 6px #0008}#modal-area{width:450px;height:300px}.close-modal{width:16px;height:16px;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' height='16px' viewBox='0 -960 960 960' width='16px' fill='black'%3E%3Cpath d='M480-392 300-212q-18 18-44 18t-44-18q-18-18-18-44t18-44l180-180-180-180q-18-18-18-44t18-44q18-18 44-18t44 18l180 180 180-180q18-18 44-18t44 18q18 18 18 44t-18 44L568-480l180 180q18 18 18 44t-18 44q-18 18-44 18t-44-18L480-392Z'/%3E%3C/svg%3E");cursor:pointer;filter:var(--modal-foreground-filter)}.modal-button{display:inline-block;background-color:rgb(var(--modal-foreground-rgb),.2);color:rgb(var(--modal-foreground-rgb));text-decoration:none;padding:4px 8px;border-radius:6px;cursor:pointer}:not(#volume-controls)>.close-modal{position:absolute;top:14px;right:16px}.general-save-options{text-align:center;padding-bottom:8px;border-bottom:2px solid rgb(var(--modal-foreground-rgb),.3)}#local-saves{color:inherit;border-collapse:collapse;overflow-y:auto;display:block;height:calc(100% - 45px);min-height:30px}#local-saves td{border-bottom:2px solid rgb(var(--modal-foreground-rgb),.15);height:30px}#local-saves td:first-child{width:100%;word-break:break-all}.save-option{display:inline-block;width:24px;height:24px;cursor:pointer;filter:var(--modal-foreground-filter);vertical-align:middle;opacity:.4}#local-saves>tr:hover .save-option{opacity:1}#download-save{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' height='24px' viewBox='0 -960 960 960' width='24px' fill='black'%3E%3Cpath d='M480-337q-8 0-15-2.5t-13-8.5L308-492q-12-12-11.5-28t11.5-28q12-12 28.5-12.5T365-549l75 75v-286q0-17 11.5-28.5T480-800q17 0 28.5 11.5T520-760v286l75-75q12-12 28.5-11.5T652-548q11 12 11.5 28T652-492L508-348q-6 6-13 8.5t-15 2.5ZM240-160q-33 0-56.5-23.5T160-240v-80q0-17 11.5-28.5T200-360q17 0 28.5 11.5T240-320v80h480v-80q0-17 11.5-28.5T760-360q17 0 28.5 11.5T800-320v80q0 33-23.5 56.5T720-160H240Z'/%3E%3C/svg%3E")}#replace-save{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' height='24px' viewBox='0 -1080 960 1200' width='24px' fill='black'%3E%3Cpath d='M440-367v127q0 17 11.5 28.5T480-200q17 0 28.5-11.5T520-240v-127l36 36q6 6 13.5 9t15 2.5q7.5-.5 14.5-3.5t13-9q11-12 11.5-28T612-388L508-492q-6-6-13-8.5t-15-2.5q-8 0-15 2.5t-13 8.5L348-388q-12 12-11.5 28t12.5 28q12 11 28 11.5t28-11.5l35-35ZM240-80q-33 0-56.5-23.5T160-160v-640q0-33 23.5-56.5T240-880h287q16 0 30.5 6t25.5 17l194 194q11 11 17 25.5t6 30.5v447q0 33-23.5 56.5T720-80H240Zm280-560q0 17 11.5 28.5T560-600h160L520-800v160Z'/%3E%3C/svg%3E")}#delete-save{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' height='24px' viewBox='0 -1020 960 1080' width='24px' fill='black'%3E%3Cpath d='M280-120q-33 0-56.5-23.5T200-200v-520q-17 0-28.5-11.5T160-760q0-17 11.5-28.5T200-800h160q0-17 11.5-28.5T400-840h160q17 0 28.5 11.5T600-800h160q17 0 28.5 11.5T800-760q0 17-11.5 28.5T760-720v520q0 33-23.5 56.5T680-120H280Zm120-160q17 0 28.5-11.5T440-320v-280q0-17-11.5-28.5T400-640q-17 0-28.5 11.5T360-600v280q0 17 11.5 28.5T400-280Zm160 0q17 0 28.5-11.5T600-320v-280q0-17-11.5-28.5T560-640q-17 0-28.5 11.5T520-600v280q0 17 11.5 28.5T560-280Z'/%3E%3C/svg%3E")}.replace-save{display:none}#video-modal .modal-area{width:95%;height:95%;box-sizing:border-box}#video-holder{height:100%;box-sizing:border-box;padding:36px 4px 6px}#video-holder video{width:100%;height:100%;background-color:#000}#volume-controls{display:flex;align-items:center;gap:6px}#mute-checkbox{display:none}label[for=mute-checkbox]{width:24px;height:24px;line-height:0;cursor:pointer;filter:var(--modal-foreground-filter)}#volume-mute{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' height='24px' viewBox='0 -960 960 960' width='24px' fill='black'%3E%3Cpath d='m719.13-419.35-71.67 71.68Q634.78-335 617.13-335t-30.33-12.67q-12.67-12.68-12.67-30.33t12.67-30.33L658.48-480l-71.68-71.67q-12.67-12.68-12.67-30.33t12.67-30.33Q599.48-625 617.13-625t30.33 12.67l71.67 71.68 71.67-71.68Q803.48-625 821.13-625t30.33 12.67q12.67 12.68 12.67 30.33t-12.67 30.33L779.78-480l71.68 71.67q12.67 12.68 12.67 30.33t-12.67 30.33Q838.78-335 821.13-335t-30.33-12.67l-71.67-71.68ZM278-357.87H161.22q-17.66 0-30.33-12.67-12.67-12.68-12.67-30.33v-158.26q0-17.65 12.67-30.33 12.67-12.67 30.33-12.67H278l130.15-129.91q20.63-20.63 46.98-9.45 26.35 11.19 26.35 39.77v443.44q0 28.58-26.35 39.77-26.35 11.18-46.98-9.45L278-357.87Z'/%3E%3C/svg%3E")}#volume-min{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' height='24px' viewBox='161 -960 960 960' width='24px' fill='black'%3E%3Cpath d='M438.65-357.87H321.87q-17.65 0-30.33-12.67-12.67-12.68-12.67-30.33v-158.26q0-17.65 12.67-30.33 12.68-12.67 30.33-12.67h116.78L568.8-732.04q20.63-20.63 46.98-9.45 26.35 11.19 26.35 39.77v443.44q0 28.58-26.35 39.77-26.35 11.18-46.98-9.45L438.65-357.87Z'/%3E%3C/svg%3E")}#volume-mid{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' height='24px' viewBox='80 -960 960 960' width='24px' fill='black'%3E%3Cpath d='M357.98-357.87H241.2q-17.66 0-30.33-12.67-12.67-12.68-12.67-30.33v-158.26q0-17.65 12.67-30.33 12.67-12.67 30.33-12.67h116.78L487.65-731.8q20.63-20.64 47.1-9.57 26.47 11.07 26.47 39.65v443.44q0 28.58-26.47 39.65t-47.1-9.57L357.98-357.87ZM741.8-480q0 42.48-20.47 80.09-20.48 37.61-54.94 60.82-10.22 5.98-20.19.25-9.98-5.73-9.98-17.44v-248.44q0-11.71 9.98-17.32 9.97-5.61 20.19.37 34.46 23.71 54.94 61.45Q741.8-522.48 741.8-480Z'/%3E%3C/svg%3E")}#volume-max{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' height='24px' viewBox='9 -960 960 960' width='24px' fill='black'%3E%3Cpath d='M754.22-480.5q0-78.52-41.88-143.9-41.88-65.38-111.91-98.62-14.47-6.74-20.47-20.96-6-14.22-.53-28.93 5.74-15.72 20.34-22.46t29.58 0q92.48 42.46 147.97 127.05 55.48 84.6 55.48 187.82t-55.48 187.82q-55.49 84.59-147.97 127.05-14.98 6.74-29.58 0-14.6-6.74-20.34-22.46-5.47-14.71.53-28.93 6-14.22 20.47-20.96 70.03-33.24 111.91-98.62 41.88-65.38 41.88-143.9ZM286.98-357.87H170.2q-17.66 0-30.33-12.67-12.67-12.68-12.67-30.33v-158.26q0-17.65 12.67-30.33 12.67-12.67 30.33-12.67h116.78L416.65-731.8q20.63-20.64 47.1-9.57 26.47 11.07 26.47 39.65v443.44q0 28.58-26.47 39.65t-47.1-9.57L286.98-357.87ZM670.8-480q0 42.48-20.47 80.09-20.48 37.61-54.94 60.82-10.22 5.98-20.19.25-9.98-5.73-9.98-17.44v-248.44q0-11.71 9.98-17.32 9.97-5.61 20.19.37 34.46 23.71 54.94 61.45Q670.8-522.48 670.8-480Z'/%3E%3C/svg%3E")}#volume-slider-text{width:4.8ch;text-align:center;-webkit-user-select:none;-moz-user-select:none;user-select:none}#hardware-acceleration-modal .modal-area{text-align:center;padding:16px 48px;width:95%;box-sizing:border-box}#acceleration-text{display:block;margin-bottom:8px}#clipboard-modal h2{margin-top:4px;margin-right:36px}#clipboard-modal p:last-child{margin-bottom:2px}@media(prefers-color-scheme:light){:host{--modal-background:#fafafa;--modal-foreground-rgb:0, 0, 0;--modal-foreground-filter:none}}@media(prefers-color-scheme:dark){:host{--modal-background:#282828;--modal-foreground-rgb:221, 221, 221;--modal-foreground-filter:invert(90%)}}`})},{})),st.content.appendChild((0,E.jsx)(function(){return(0,E.jsx)(`style`,{id:`dynamic-styles`})},{})),st.content.appendChild((0,E.jsx)(function(){return(0,E.jsxs)(`div`,{id:`container`,children:[(0,E.jsx)(`div`,{id:`play-button`,children:(0,E.jsx)(`div`,{class:`icon`,children:(0,E.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,preserveAspectRatio:`xMidYMid`,viewBox:`0 0 250 250`,width:`100%`,height:`100%`,children:[(0,E.jsxs)(`defs`,{xmlns:`http://www.w3.org/2000/svg`,children:[(0,E.jsxs)(`linearGradient`,{xmlns:`http://www.w3.org/2000/svg`,id:`a`,gradientUnits:`userSpaceOnUse`,x1:`125`,y1:`0`,x2:`125`,y2:`250`,spreadMethod:`pad`,children:[(0,E.jsx)(`stop`,{xmlns:`http://www.w3.org/2000/svg`,offset:`0%`,"stop-color":`#FDA138`}),(0,E.jsx)(`stop`,{xmlns:`http://www.w3.org/2000/svg`,offset:`100%`,"stop-color":`#FD3A40`})]}),(0,E.jsxs)(`g`,{xmlns:`http://www.w3.org/2000/svg`,id:`b`,children:[(0,E.jsx)(`path`,{xmlns:`http://www.w3.org/2000/svg`,fill:`url(#a)`,d:`M250 125q0-52-37-88-36-37-88-37T37 37Q0 73 0 125t37 88q36 37 88 37t88-37q37-36 37-88M87 195V55l100 70-100 70z`}),(0,E.jsx)(`path`,{xmlns:`http://www.w3.org/2000/svg`,fill:`#FFF`,d:`M87 55v140l100-70L87 55z`})]})]}),(0,E.jsx)(`use`,{xmlns:`http://www.w3.org/2000/svg`,href:`#b`})]})})}),(0,E.jsxs)(`div`,{id:`unmute-overlay`,children:[(0,E.jsx)(`div`,{class:`background`}),(0,E.jsx)(`div`,{class:`icon`,children:(0,E.jsxs)(`svg`,{id:`unmute-overlay-svg`,xmlns:`http://www.w3.org/2000/svg`,preserveAspectRatio:`xMidYMid`,viewBox:`0 0 512 584`,width:`100%`,height:`100%`,children:[(0,E.jsx)(`path`,{xmlns:`http://www.w3.org/2000/svg`,fill:`#FFF`,stroke:`#FFF`,d:`m457.941 256 47.029-47.029c9.372-9.373 9.372-24.568 0-33.941-9.373-9.373-24.568-9.373-33.941 0l-47.029 47.029-47.029-47.029c-9.373-9.373-24.568-9.373-33.941 0-9.372 9.373-9.372 24.568 0 33.941l47.029 47.029-47.029 47.029c-9.372 9.373-9.372 24.568 0 33.941 4.686 4.687 10.827 7.03 16.97 7.03s12.284-2.343 16.971-7.029l47.029-47.03 47.029 47.029c4.687 4.687 10.828 7.03 16.971 7.03s12.284-2.343 16.971-7.029c9.372-9.373 9.372-24.568 0-33.941z`}),(0,E.jsx)(`path`,{xmlns:`http://www.w3.org/2000/svg`,fill:`#FFF`,stroke:`#FFF`,d:`m99 160h-55c-24.301 0-44 19.699-44 44v104c0 24.301 19.699 44 44 44h55c2.761 0 5-2.239 5-5v-182c0-2.761-2.239-5-5-5z`}),(0,E.jsx)(`path`,{xmlns:`http://www.w3.org/2000/svg`,fill:`#FFF`,stroke:`#FFF`,d:`m280 56h-24c-5.269 0-10.392 1.734-14.578 4.935l-103.459 79.116c-1.237.946-1.963 2.414-1.963 3.972v223.955c0 1.557.726 3.026 1.963 3.972l103.459 79.115c4.186 3.201 9.309 4.936 14.579 4.936h23.999c13.255 0 24-10.745 24-24v-352.001c0-13.255-10.745-24-24-24z`}),(0,E.jsx)(`text`,{xmlns:`http://www.w3.org/2000/svg`,id:`unmute-text`,x:`256`,y:`560`,"text-anchor":`middle`,"font-size":`60px`,fill:`#FFF`,stroke:`#FFF`,"data-i18n-key":`click-to-unmute`})]})})]}),(0,E.jsx)(`input`,{"aria-hidden":`true`,id:`virtual-keyboard`,type:`text`,autocomplete:`off`,autocorrect:`off`,autocapitalize:`none`})]})},{})),st.content.appendChild((0,E.jsx)(function(){return(0,E.jsxs)(`div`,{id:`splash-screen`,class:`hidden`,children:[(0,E.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,class:`logo`,preserveAspectRatio:`xMidYMid`,viewBox:`0 0 380 150`,children:(0,E.jsxs)(`g`,{xmlns:`http://www.w3.org/2000/svg`,children:[(0,E.jsx)(`path`,{xmlns:`http://www.w3.org/2000/svg`,fill:`#966214`,d:`M58.75 85.6q.75-.1 1.5-.35.85-.25 1.65-.75.55-.35 1.05-.8.5-.45.95-1 .5-.5.75-1.2-.05.05-.15.1-.1.15-.25.25l-.1.2q-.15.05-.25.1-.4 0-.8.05-.5-.25-.9-.5-.3-.1-.55-.3l-.6-.6-4.25-6.45-1.5 11.25h3.45m83.15-.2h3.45q.75-.1 1.5-.35.25-.05.45-.15.35-.15.65-.3l.5-.3q.25-.15.5-.35.45-.35.9-.75.45-.35.75-.85l.1-.1q.1-.2.2-.35.2-.3.35-.6l-.3.4-.15.15q-.5.15-1.1.1-.25 0-.4-.05-.5-.15-.8-.4-.15-.1-.25-.25-.3-.3-.55-.6l-.05-.05v-.05l-4.25-6.4-1.5 11.25m-21.15-3.95q-.3-.3-.55-.6l-.05-.05v-.05l-4.25-6.4-1.5 11.25h3.45q.75-.1 1.5-.35.85-.25 1.6-.75.75-.5 1.4-1.1.45-.35.75-.85.35-.5.65-1.05l-.45.55q-.5.15-1.1.1-.9 0-1.45-.7m59.15.3q-.75-.5-1.4-1-3.15-2.55-3.5-6.4l-1.5 11.25h21q-3.1-.25-5.7-.75-5.6-1.05-8.9-3.1m94.2 3.85h3.45q.6-.1 1.2-.3.4-.1.75-.2.35-.15.65-.3.7-.35 1.35-.8.75-.55 1.3-1.25.1-.15.25-.3-2.55-.25-3.25-1.8l-4.2-6.3-1.5 11.25m-45.3-4.85q-.5-.4-.9-.8-2.3-2.35-2.6-5.6l-1.5 11.25h21q-11.25-.95-16-4.85m97.7 4.85q-.3-.05-.6-.05-10.8-1-15.4-4.8-3.15-2.55-3.5-6.35l-1.5 11.2h21Z`}),(0,E.jsx)(`path`,{xmlns:`http://www.w3.org/2000/svg`,fill:`var(--ruffle-orange)`,d:`M92.6 54.8q-1.95-1.4-4.5-1.4H60.35q-1.35 0-2.6.45-1.65.55-3.15 1.8-2.75 2.25-3.25 5.25l-1.65 12h.05v.3l5.85 1.15h-9.5q-.5.05-1 .15-.5.15-1 .35-.5.2-.95.45-.5.3-.95.7-.45.35-.85.8-.35.4-.65.85-.3.45-.5.9-.15.45-.3.95l-5.85 41.6H50.3l5-35.5 1.5-11.25 4.25 6.45.6.6q.25.2.55.3.4.25.9.5.4-.05.8-.05.1-.05.25-.1l.1-.2q.15-.1.25-.25.1-.05.15-.1l.3-1.05 1.75-12.3h11.15L75.8 82.6h16.5l2.3-16.25h-.05l.8-5.7q.4-2.45-1-4.2-.35-.4-.75-.8-.25-.25-.55-.5-.2-.2-.45-.35m16.2 18.1h.05l-.05.3 5.85 1.15H105.2q-.5.05-1 .15-.5.15-1 .35-.5.2-.95.45-.5.3-1 .65-.4.4-.8.85-.25.3-.55.65-.05.1-.15.2-.25.45-.4.9-.2.45-.3.95-.1.65-.2 1.25-.2 1.15-.4 2.25l-4.3 30.6q-.25 3 1.75 5.25 1.6 1.8 4 2.15.6.1 1.25.1h27.35q3.25 0 6-2.25.35-.35.7-.55l.3-.2q2-2 2.25-4.5l1.65-11.6q.05-.05.1-.05l1.65-11.35h.05l.7-5.2 1.5-11.25 4.25 6.4v.05l.05.05q.25.3.55.6.1.15.25.25.3.25.8.4.15.05.4.05.6.05 1.1-.1l.15-.15.3-.4.3-1.05 1.3-9.05h-.05l.7-5.05h-.05l.15-1.25h-.05l1.65-11.7h-16.25l-2.65 19.5h.05v.2l-.05.1h.05l5.8 1.15H132.7q-.5.05-1 .15-.5.15-1 .35-.15.05-.3.15-.3.1-.55.25-.05 0-.1.05-.5.3-1 .65-.4.35-.7.7-.55.7-.95 1.45-.35.65-.55 1.4-.15.7-.25 1.4v.05q-.15 1.05-.35 2.05l-1.2 8.75v.1l-2.1 14.7H111.4l2.25-15.55h.05l.7-5.2 1.5-11.25 4.25 6.4v.05l.05.05q.25.3.55.6.55.7 1.45.7.6.05 1.1-.1l.45-.55.3-1.05 1.3-9.05h-.05l.7-5.05h-.05l.15-1.25h-.05l1.65-11.7h-16.25l-2.65 19.5m106.5-41.75q-2.25-2.25-5.5-2.25h-27.75q-3 0-5.75 2.25-1.3.95-2.05 2.1-.45.6-.7 1.2-.2.5-.35 1-.1.45-.15.95l-4.15 29.95h-.05l-.7 5.2h-.05l-.2 1.35h.05l-.05.3 5.85 1.15h-9.45q-2.1.05-3.95 1.6-1.9 1.55-2.25 3.55l-.5 3.5h-.05l-5.3 38.1h16.25l5-35.5 1.5-11.25q.35 3.85 3.5 6.4.65.5 1.4 1 3.3 2.05 8.9 3.1 2.6.5 5.7.75l1.75-11.25h-12.2l.4-2.95h-.05l.7-5.05h-.05q.1-.9.3-1.9.1-.75.2-1.6.85-5.9 2.15-14.9 0-.15.05-.25l.1-.9q.2-1.55.45-3.15h11.25l-3.1 20.8h16.5l4.1-28.05q.15-1.7-.4-3.15-.5-1.1-1.35-2.1m46.65 44.15q-.5.3-1 .65-.4.4-.8.85-.35.4-.7.85-.25.45-.45.9-.15.45-.3.95l-5.85 41.6h16.25l5-35.5 1.5-11.25 4.2 6.3q.7 1.55 3.25 1.8l.05-.1q.25-.4.35-.85l.3-1.05 1.8-14.05v-.05l5.35-37.45h-16.25l-6.15 44.3 5.85 1.15h-9.45q-.5.05-1 .15-.5.15-1 .35-.5.2-.95.45m5.4-38.9q.15-1.7-.4-3.15-.5-1.1-1.35-2.1-2.25-2.25-5.5-2.25h-27.75q-2.3 0-4.45 1.35-.65.35-1.3.9-1.3.95-2.05 2.1-.45.6-.7 1.2-.4.9-.5 1.95l-4.15 29.95h-.05l-.7 5.2h-.05l-.2 1.35h.05l-.05.3 5.85 1.15h-9.45q-2.1.05-3.95 1.6-1.9 1.55-2.25 3.55l-.5 3.5h-.05l-1.2 8.75v.1l-4.1 29.25h16.25l5-35.5 1.5-11.25q.3 3.25 2.6 5.6.4.4.9.8 4.75 3.9 16 4.85l1.75-11.25h-12.2l.4-2.95h-.05l.7-5.05h-.05q.15-.9.3-1.9.1-.75.25-1.6.15-1.25.35-2.65v-.05q.95-6.7 2.35-16.5h11.25l-3.1 20.8h16.5l4.1-28.05M345 66.35h-.05l1.15-8.2q.5-3-1.75-5.25-1.25-1.25-3-1.75-1-.5-2.25-.5h-27.95q-.65 0-1.3.1-2.5.35-4.7 2.15-2.75 2.25-3.25 5.25l-1.95 14.7v.05l-.05.3 5.85 1.15h-9.45q-1.9.05-3.6 1.35-.2.1-.35.25-1.9 1.55-2.25 3.55l-4.85 34.1q-.25 3 1.75 5.25 1.25 1.4 3 1.95 1.05.3 2.25.3H320q3.25 0 6-2.25 2.75-2 3.25-5l2.75-18.5h-16.5l-1.75 11H302.5l2.1-14.75h.05l.85-6 1.5-11.2q.35 3.8 3.5 6.35 4.6 3.8 15.4 4.8.3 0 .6.05h15.75L345 66.35m-16.4-.95-1.25 8.95h-11.3l.4-2.95h-.05l.7-5.05h-.1l.15-.95h11.45Z`})]})}),(0,E.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,class:`loading-animation`,viewBox:`0 0 66 66`,children:(0,E.jsx)(`circle`,{xmlns:`http://www.w3.org/2000/svg`,class:`spinner`,fill:`none`,"stroke-width":`6`,"stroke-linecap":`round`,cx:`33`,cy:`33`,r:`30`})}),(0,E.jsx)(`div`,{class:`loadbar`,children:(0,E.jsx)(`div`,{class:`loadbar-inner`})})]})},{})),st.content.appendChild((0,E.jsx)(function(){return(0,E.jsx)(`div`,{id:`save-manager`,class:`modal hidden`,children:(0,E.jsxs)(`div`,{id:`modal-area`,class:`modal-area`,children:[(0,E.jsx)(`span`,{class:`close-modal`}),(0,E.jsx)(`div`,{class:`general-save-options`,children:(0,E.jsx)(`span`,{class:`modal-button`,"data-i18n-key":`save-backup-all`})}),(0,E.jsx)(`table`,{id:`local-saves`})]})})},{})),st.content.appendChild((0,E.jsx)(function(){return(0,E.jsx)(`div`,{id:`volume-controls-modal`,class:`modal hidden`,children:(0,E.jsx)(`div`,{class:`modal-area`,children:(0,E.jsxs)(`div`,{id:`volume-controls`,children:[(0,E.jsx)(`input`,{id:`mute-checkbox`,type:`checkbox`}),(0,E.jsx)(`label`,{id:`volume-mute`,for:`mute-checkbox`,"data-i18n-title-key":`volume-controls-unmute`}),(0,E.jsx)(`label`,{id:`volume-min`,for:`mute-checkbox`,"data-i18n-title-key":`volume-controls-mute`}),(0,E.jsx)(`label`,{id:`volume-mid`,for:`mute-checkbox`,"data-i18n-title-key":`volume-controls-mute`}),(0,E.jsx)(`label`,{id:`volume-max`,for:`mute-checkbox`,"data-i18n-title-key":`volume-controls-mute`}),(0,E.jsx)(`input`,{id:`volume-slider`,type:`range`,min:`0`,max:`100`,step:`1`}),(0,E.jsx)(`span`,{id:`volume-slider-text`}),(0,E.jsx)(`span`,{class:`close-modal`})]})})})},{})),st.content.appendChild((0,E.jsx)(function(){return(0,E.jsx)(`div`,{id:`video-modal`,class:`modal hidden`,children:(0,E.jsxs)(`div`,{class:`modal-area`,children:[(0,E.jsx)(`span`,{class:`close-modal`}),(0,E.jsx)(`div`,{id:`video-holder`})]})})},{})),st.content.appendChild((0,E.jsx)(function(){return(0,E.jsx)(`div`,{id:`hardware-acceleration-modal`,class:`modal hidden`,children:(0,E.jsxs)(`div`,{class:`modal-area`,children:[(0,E.jsx)(`span`,{class:`close-modal`}),(0,E.jsx)(`span`,{id:`acceleration-text`,"data-i18n-key":`enable-hardware-acceleration`}),(0,E.jsx)(`a`,{href:`https://github.com/ruffle-rs/ruffle/wiki/Frequently-Asked-Questions-For-Users#chrome-hardware-acceleration`,target:`_blank`,class:`modal-button`,"data-i18n-key":`enable-hardware-acceleration-link`})]})})},{})),st.content.appendChild((0,E.jsx)(function(){return(0,E.jsx)(`div`,{id:`clipboard-modal`,class:`modal hidden`,children:(0,E.jsxs)(`div`,{class:`modal-area`,children:[(0,E.jsx)(`span`,{class:`close-modal`}),(0,E.jsx)(`h2`,{"data-i18n-key":`clipboard-message-title`}),(0,E.jsx)(`p`,{id:`clipboard-modal-description`}),(0,E.jsxs)(`p`,{children:[(0,E.jsxs)(`b`,{children:[ot,`+C`]}),(0,E.jsx)(`span`,{"data-i18n-key":`clipboard-message-copy`})]}),(0,E.jsxs)(`p`,{children:[(0,E.jsxs)(`b`,{children:[ot,`+X`]}),(0,E.jsx)(`span`,{"data-i18n-key":`clipboard-message-cut`})]}),(0,E.jsxs)(`p`,{children:[(0,E.jsxs)(`b`,{children:[ot,`+V`]}),(0,E.jsx)(`span`,{"data-i18n-key":`clipboard-message-paste`})]})]})})},{})),st.content.appendChild((0,E.jsx)(function(){return(0,E.jsx)(`div`,{id:`context-menu-overlay`,class:`hidden`,children:(0,E.jsx)(`ul`,{id:`context-menu`})})},{}));var ct=class{constructor(e){this.value=e}valueOf(){return this.value}},D=class extends ct{constructor(e=`???`){super(e)}toString(e){return`{${this.value}}`}},lt=class extends ct{constructor(e,t={}){super(e),this.opts=t}toString(e){if(e)try{return e.memoizeIntlObject(Intl.NumberFormat,this.opts).format(this.value)}catch(t){e.reportError(t)}return this.value.toString(10)}},ut=class e extends ct{static supportsValue(t){if(typeof t==`number`||t instanceof Date)return!0;if(t instanceof ct)return e.supportsValue(t.valueOf());if(`Temporal`in globalThis){let e=globalThis.Temporal;if(t instanceof e.Instant||t instanceof e.PlainDateTime||t instanceof e.PlainDate||t instanceof e.PlainMonthDay||t instanceof e.PlainTime||t instanceof e.PlainYearMonth)return!0}return!1}constructor(t,n={}){t instanceof e?(n={...t.opts,...n},t=t.value):t instanceof ct&&(t=t.valueOf()),typeof t==`object`&&`calendarId`in t&&n.calendar===void 0&&(n={...n,calendar:t.calendarId}),super(t),this.opts=n}[Symbol.toPrimitive](e){return e===`string`?this.toString():this.toNumber()}toNumber(){let e=this.value;if(typeof e==`number`)return e;if(e instanceof Date)return e.getTime();if(`epochMilliseconds`in e)return e.epochMilliseconds;if(`toZonedDateTime`in e)return e.toZonedDateTime(`UTC`).epochMilliseconds;throw TypeError(`Unwrapping a non-number value as a number`)}toString(e){if(e)try{return e.memoizeIntlObject(Intl.DateTimeFormat,this.opts).format(this.value)}catch(t){e.reportError(t)}return typeof this.value==`number`||this.value instanceof Date?new Date(this.value).toISOString():this.value.toString()}},dt=100,ft=`⁨`,pt=`⁩`;function mt(e,t,n){return n===t||n instanceof lt&&t instanceof lt&&n.value===t.value||t instanceof lt&&typeof n==`string`&&n===e.memoizeIntlObject(Intl.PluralRules,t.opts).select(t.value)}function ht(e,t,n){return t[n]?wt(e,t[n].value):(e.reportError(RangeError(`No default`)),new D)}function gt(e,t){let n=[],r=Object.create(null);for(let i of t)i.type===`narg`?r[i.name]=_t(e,i.value):n.push(_t(e,i));return{positional:n,named:r}}function _t(e,t){switch(t.type){case`str`:return t.value;case`num`:return new lt(t.value,{minimumFractionDigits:t.precision});case`var`:return vt(e,t);case`mesg`:return yt(e,t);case`term`:return bt(e,t);case`func`:return xt(e,t);case`select`:return St(e,t);default:return new D}}function vt(e,{name:t}){let n;if(e.params){if(Object.prototype.hasOwnProperty.call(e.params,t))n=e.params[t];else return new D(`$${t}`)}else if(e.args&&Object.prototype.hasOwnProperty.call(e.args,t))n=e.args[t];else return e.reportError(ReferenceError(`Unknown variable: $${t}`)),new D(`$${t}`);if(n instanceof ct)return n;switch(typeof n){case`string`:return n;case`number`:return new lt(n);case`object`:if(ut.supportsValue(n))return new ut(n);default:return e.reportError(TypeError(`Variable type not supported: $${t}, ${typeof n}`)),new D(`$${t}`)}}function yt(e,{name:t,attr:n}){let r=e.bundle._messages.get(t);if(!r)return e.reportError(ReferenceError(`Unknown message: ${t}`)),new D(t);if(n){let i=r.attributes[n];return i?wt(e,i):(e.reportError(ReferenceError(`Unknown attribute: ${n}`)),new D(`${t}.${n}`))}return r.value?wt(e,r.value):(e.reportError(ReferenceError(`No value: ${t}`)),new D(t))}function bt(e,{name:t,attr:n,args:r}){let i=`-${t}`,a=e.bundle._terms.get(i);if(!a)return e.reportError(ReferenceError(`Unknown term: ${i}`)),new D(i);if(n){let t=a.attributes[n];if(t){e.params=gt(e,r).named;let n=wt(e,t);return e.params=null,n}return e.reportError(ReferenceError(`Unknown attribute: ${n}`)),new D(`${i}.${n}`)}e.params=gt(e,r).named;let o=wt(e,a.value);return e.params=null,o}function xt(e,{name:t,args:n}){let r=e.bundle._functions[t];if(!r)return e.reportError(ReferenceError(`Unknown function: ${t}()`)),new D(`${t}()`);if(typeof r!=`function`)return e.reportError(TypeError(`Function ${t}() is not callable`)),new D(`${t}()`);try{let t=gt(e,n);return r(t.positional,t.named)}catch(n){return e.reportError(n),new D(`${t}()`)}}function St(e,{selector:t,variants:n,star:r}){let i=_t(e,t);if(i instanceof D)return ht(e,n,r);for(let t of n)if(mt(e,i,_t(e,t.key)))return wt(e,t.value);return ht(e,n,r)}function Ct(e,t){if(e.dirty.has(t))return e.reportError(RangeError(`Cyclic reference`)),new D;e.dirty.add(t);let n=[],r=e.bundle._useIsolating&&t.length>1;for(let i of t)if(typeof i==`string`)n.push(e.bundle._transform(i));else{if(e.placeables++,e.placeables>dt)throw e.dirty.delete(t),RangeError(`Too many placeables expanded: ${e.placeables}, max allowed is ${dt}`);r&&n.push(ft),n.push(_t(e,i).toString(e)),r&&n.push(pt)}return e.dirty.delete(t),n.join(``)}function wt(e,t){return typeof t==`string`?e.bundle._transform(t):Ct(e,t)}var Tt=class{constructor(e,t,n){this.dirty=new WeakSet,this.params=null,this.placeables=0,this.bundle=e,this.errors=t,this.args=n}reportError(e){if(!this.errors||!(e instanceof Error))throw e;this.errors.push(e)}memoizeIntlObject(e,t){let n=this.bundle._intls.get(e);n||(n={},this.bundle._intls.set(e,n));let r=JSON.stringify(t);return n[r]||(n[r]=new e(this.bundle.locales,t)),n[r]}};function Et(e,t){let n=Object.create(null);for(let[r,i]of Object.entries(e))t.includes(r)&&(n[r]=i.valueOf());return n}var en=[`unitDisplay`,`currencyDisplay`,`useGrouping`,`minimumIntegerDigits`,`minimumFractionDigits`,`maximumFractionDigits`,`minimumSignificantDigits`,`maximumSignificantDigits`];function tn(e,t){let n=e[0];if(n instanceof D)return new D(`NUMBER(${n.valueOf()})`);if(n instanceof lt)return new lt(n.valueOf(),{...n.opts,...Et(t,en)});if(n instanceof ut)return new lt(n.toNumber(),{...Et(t,en)});throw TypeError(`Invalid argument to NUMBER`)}var nn=[`dateStyle`,`timeStyle`,`fractionalSecondDigits`,`dayPeriod`,`hour12`,`weekday`,`era`,`year`,`month`,`day`,`hour`,`minute`,`second`,`timeZoneName`];function rn(e,t){let n=e[0];if(n instanceof D)return new D(`DATETIME(${n.valueOf()})`);if(n instanceof ut||n instanceof lt)return new ut(n,Et(t,nn));throw TypeError(`Invalid argument to DATETIME`)}var an=new Map,on=class{constructor(e,{functions:t,useIsolating:n=!0,transform:r=e=>e}={}){var i,a;this._terms=new Map,this._messages=new Map,this.locales=Array.isArray(e)?e:[e],this._functions={NUMBER:tn,DATETIME:rn,...t},this._useIsolating=n,this._transform=r,this._intls=(i=Array.isArray(e)?e.join(` `):e,(a=an.get(i))===void 0&&(a=new Map,an.set(i,a)),a)}hasMessage(e){return this._messages.has(e)}getMessage(e){return this._messages.get(e)}addResource(e,{allowOverrides:t=!1}={}){let n=[];for(let r=0;r<e.body.length;r++){let i=e.body[r];if(i.id.startsWith(`-`)){if(t===!1&&this._terms.has(i.id)){n.push(Error(`Attempt to override an existing term: "${i.id}"`));continue}this._terms.set(i.id,i)}else{if(t===!1&&this._messages.has(i.id)){n.push(Error(`Attempt to override an existing message: "${i.id}"`));continue}this._messages.set(i.id,i)}}return n}formatPattern(e,t=null,n=null){if(typeof e==`string`)return this._transform(e);let r=new Tt(this,n,t);try{return Ct(r,e).toString(r)}catch(e){if(r.errors&&e instanceof Error)return r.errors.push(e),new D().toString(r);throw e}}},sn=/^(-?[a-zA-Z][\w-]*) *= */gm,cn=/\.([a-zA-Z][\w-]*) *= */y,ln=/\*?\[/y,un=/(-?[0-9]+(?:\.([0-9]+))?)/y,dn=/([a-zA-Z][\w-]*)/y,fn=/([$-])?([a-zA-Z][\w-]*)(?:\.([a-zA-Z][\w-]*))?/y,pn=/^[A-Z][A-Z0-9_-]*$/,mn=/([^{}\n\r]+)/y,hn=/([^\\"\n\r]*)/y,gn=/\\([\\"])/y,_n=/\\u([a-fA-F0-9]{4})|\\U([a-fA-F0-9]{6})/y,vn=/^\n+/,yn=/ +$/,bn=/ *\r?\n/g,xn=/( *)$/,Sn=/{\s*/y,Cn=/\s*}/y,wn=/\[\s*/y,Tn=/\s*] */y,En=/\s*\(\s*/y,er=/\s*->\s*/y,tr=/\s*:\s*/y,nr=/\s*,?\s*/y,rr=/\s+/y,ir=class{constructor(e){this.body=[],sn.lastIndex=0;let t=0;for(;;){let n=sn.exec(e);if(n===null)break;t=sn.lastIndex;try{this.body.push(s(n[1]))}catch(e){if(e instanceof SyntaxError)continue;throw e}}function n(n){return n.lastIndex=t,n.test(e)}function r(n,r){if(e[t]===n)return t++,!0;if(r)throw new r(`Expected ${n}`);return!1}function i(e,r){if(n(e))return t=e.lastIndex,!0;if(r)throw new r(`Expected ${e.toString()}`);return!1}function a(n){n.lastIndex=t;let r=n.exec(e);if(r===null)throw SyntaxError(`Expected ${n.toString()}`);return t=n.lastIndex,r}function o(e){return a(e)[1]}function s(e){let t=c(),r=function(){let e=Object.create(null);for(;n(cn);){let t=o(cn),n=c();if(n===null)throw SyntaxError(`Expected attribute value`);e[t]=n}return e}();if(t===null&&Object.keys(r).length===0)throw SyntaxError(`Expected message value or attributes`);return{id:e,value:t,attributes:r}}function c(){let r;if(n(mn)&&(r=o(mn)),e[t]===`{`||e[t]===`}`)return l(r?[r]:[],1/0);let i=_();return i?r?l([r,i],i.length):(i.value=v(i.value,vn),l([i],i.length)):r?v(r,yn):null}function l(r=[],i){for(;;){if(n(mn)){r.push(o(mn));continue}if(e[t]===`{`){r.push(u());continue}if(e[t]===`}`)throw SyntaxError(`Unbalanced closing brace`);let a=_();if(a)r.push(a),i=Math.min(i,a.length);else break}let a=r.length-1,s=r[a];typeof s==`string`&&(r[a]=v(s,yn));let c=[];for(let e of r)e instanceof ar&&(e=e.value.slice(0,e.value.length-i)),e&&c.push(e);return c}function u(){i(Sn,SyntaxError);let e=d();if(i(Cn))return e;if(i(er)){let t=function(){let e=[],t=0,i;for(;n(ln);){r(`*`)&&(i=t);let n=p(),a=c();if(a===null)throw SyntaxError(`Expected variant value`);e[t++]={key:n,value:a}}if(t===0)return null;if(i===void 0)throw SyntaxError(`Expected default variant`);return{variants:e,star:i}}();return i(Cn,SyntaxError),{type:`select`,selector:e,...t}}throw SyntaxError(`Unclosed placeable`)}function d(){if(e[t]===`{`)return u();if(n(fn)){let[,n,r,o=null]=a(fn);if(n===`$`)return{type:`var`,name:r};if(i(En)){let a=function(){let n=[];for(;;){switch(e[t]){case`)`:return t++,n;case void 0:throw SyntaxError(`Unclosed argument list`)}n.push(f()),i(nr)}}();if(n===`-`)return{type:`term`,name:r,attr:o,args:a};if(pn.test(r))return{type:`func`,name:r,args:a};throw SyntaxError(`Function names must be all upper-case`)}return n===`-`?{type:`term`,name:r,attr:o,args:[]}:{type:`mesg`,name:r,attr:o}}return m()}function f(){let e=d();return e.type===`mesg`&&i(tr)?{type:`narg`,name:e.name,value:m()}:e}function p(){i(wn,SyntaxError);let e;return e=n(un)?h():{type:`str`,value:o(dn)},i(Tn,SyntaxError),e}function m(){if(n(un))return h();if(e[t]===`"`)return function(){r(`"`,SyntaxError);let n=``;for(;;)if(n+=o(hn),e[t]===`\\`)n+=g();else{if(r(`"`))return{type:`str`,value:n};throw SyntaxError(`Unclosed string literal`)}}();throw SyntaxError(`Invalid expression`)}function h(){let[,e,t=``]=a(un),n=t.length;return{type:`num`,value:parseFloat(e),precision:n}}function g(){if(n(gn))return o(gn);if(n(_n)){let[,e,t]=a(_n),n=parseInt(e||t,16);return n<=55295||57344<=n?String.fromCodePoint(n):`�`}throw SyntaxError(`Unknown escape sequence`)}function _(){let n=t;switch(i(rr),e[t]){case`.`:case`[`:case`*`:case`}`:case void 0:return!1;case`{`:return y(e.slice(n,t))}return e[t-1]===` `&&y(e.slice(n,t))}function v(e,t){return e.replace(t,``)}function y(e){return new ar(e.replace(bn,`
`),xn.exec(e)[1].length)}}},ar=class{constructor(e,t){this.value=e,this.length=t}},or=RegExp(`^([a-z]{2,3}|\\*)(?:-([a-z]{4}|\\*))?(?:-([a-z]{2}|\\*))?(?:-(([0-9][a-z0-9]{3}|[a-z0-9]{5,8})|\\*))?$`,`i`),sr=class{constructor(e){let t=or.exec(e.replace(/_/g,`-`));if(!t){this.isWellFormed=!1;return}let[,n,r,i,a]=t;n&&(this.language=n.toLowerCase()),r&&(this.script=r[0].toUpperCase()+r.slice(1)),i&&(this.region=i.toUpperCase()),this.variant=a,this.isWellFormed=!0}isEqual(e){return this.language===e.language&&this.script===e.script&&this.region===e.region&&this.variant===e.variant}matches(e,t=!1,n=!1){return(this.language===e.language||t&&this.language===void 0||n&&e.language===void 0)&&(this.script===e.script||t&&this.script===void 0||n&&e.script===void 0)&&(this.region===e.region||t&&this.region===void 0||n&&e.region===void 0)&&(this.variant===e.variant||t&&this.variant===void 0||n&&e.variant===void 0)}toString(){return[this.language,this.script,this.region,this.variant].filter(e=>e!==void 0).join(`-`)}clearVariants(){this.variant=void 0}clearRegion(){this.region=void 0}addLikelySubtags(){let e=function(e){if(Object.prototype.hasOwnProperty.call(cr,e))return new sr(cr[e]);let t=new sr(e);return t.language&&lr.includes(t.language)?(t.region=t.language.toUpperCase(),t):null}(this.toString().toLowerCase());return e?(this.language=e.language,this.script=e.script,this.region=e.region,this.variant=e.variant,!0):!1}},cr={ar:`ar-arab-eg`,"az-arab":`az-arab-ir`,"az-ir":`az-arab-ir`,be:`be-cyrl-by`,da:`da-latn-dk`,el:`el-grek-gr`,en:`en-latn-us`,fa:`fa-arab-ir`,ja:`ja-jpan-jp`,ko:`ko-kore-kr`,pt:`pt-latn-br`,sr:`sr-cyrl-rs`,"sr-ru":`sr-latn-ru`,sv:`sv-latn-se`,ta:`ta-taml-in`,uk:`uk-cyrl-ua`,zh:`zh-hans-cn`,"zh-hant":`zh-hant-tw`,"zh-hk":`zh-hant-hk`,"zh-mo":`zh-hant-mo`,"zh-tw":`zh-hant-tw`,"zh-gb":`zh-hant-gb`,"zh-us":`zh-hant-us`},lr=[`az`,`bg`,`cs`,`de`,`es`,`fi`,`fr`,`hu`,`it`,`lt`,`lv`,`nl`,`pl`,`ro`,`ru`];function ur(e,t,{strategy:n=`filtering`,defaultLocale:r}={}){let i=function(e,t,n){let r=new Set,i=new Map;for(let e of t)new sr(e).isWellFormed&&i.set(e,new sr(e));e:for(let t of e){let e=t.toLowerCase(),a=new sr(e);if(a.language!==void 0){for(let t of i.keys())if(e===t.toLowerCase()){if(r.add(t),i.delete(t),n===`lookup`)return Array.from(r);if(n===`filtering`)continue;continue e}for(let[e,t]of i.entries())if(t.matches(a,!0,!1)){if(r.add(e),i.delete(e),n===`lookup`)return Array.from(r);if(n===`filtering`)continue;continue e}if(a.addLikelySubtags()){for(let[e,t]of i.entries())if(t.matches(a,!0,!1)){if(r.add(e),i.delete(e),n===`lookup`)return Array.from(r);if(n===`filtering`)continue;continue e}}a.clearVariants();for(let[e,t]of i.entries())if(t.matches(a,!0,!0)){if(r.add(e),i.delete(e),n===`lookup`)return Array.from(r);if(n===`filtering`)continue;continue e}if(a.clearRegion(),a.addLikelySubtags()){for(let[e,t]of i.entries())if(t.matches(a,!0,!1)){if(r.add(e),i.delete(e),n===`lookup`)return Array.from(r);if(n===`filtering`)continue;continue e}}a.clearRegion();for(let[e,t]of i.entries())if(t.matches(a,!0,!0)){if(r.add(e),i.delete(e),n===`lookup`)return Array.from(r);if(n===`filtering`)continue;continue e}}}return Array.from(r)}(Array.from(e??[]).map(String),Array.from(t??[]).map(String),n);if(n===`lookup`){if(r===void 0)throw Error("defaultLocale cannot be undefined for strategy `lookup`");i.length===0&&i.push(r)}else r&&!i.includes(r)&&i.push(r);return i}var dr={"ar-SA":{"context_menu.ftl":`context-menu-download-swf = حمِّل .swf
context-menu-copy-debug-info = انسخ معلومات التنقيح
context-menu-open-save-manager = افتح مدير الحفظ
context-menu-about-ruffle =
    { $flavor ->
        [extension] عن ملحق رَفل ({ $version })
       *[other] عن رَفل ({ $version })
    }
context-menu-hide = أخفِ هذه القائمة
context-menu-exit-fullscreen = اخرج من وضعية الشاشة الكاملة
context-menu-enter-fullscreen = ادخل وضعية الشاشة الكاملة
context-menu-volume-controls = عناصر التحكم بالصوت
`,"messages.ftl":`message-cant-embed =
    لم يكن رفل قادرًا على تشغيل الفلاش المضمنة في هذه الصفحة.
    يمكنك محاولة فتح الملف في علامة تبويب منفصلة لتجاوز هذه المشكلة.
message-restored-from-bfcache =
    استعاد متصفحك محتوى فلاش هذا من جلسة سابقة.
    للبدء من جديد، أعد تحميل الصفحة.
panic-title = لقد حدث خطأ ما :(
more-info = معلومات أكثر
run-anyway = شغِّل على أي حال
continue = استمر
report-bug = بلِّغ عن علة
update-ruffle = تحديث رفل
ruffle-demo = العرض التجريبي
ruffle-desktop = برنامج سطح المكتب
ruffle-wiki = اعرض ويكي رفل
enable-hardware-acceleration = يبدو أن تسريع الجهاز معطل. على الرغم من أن رفل قد يعمل، إلا أنه قد يكون بطيئًا جدًا. يمكنك معرفة كيفية تمكين تسريع الأجهزة بالنقر على الرابط أدناه:
enable-hardware-acceleration-link = الأسئلة الشائعة - تسريع أجهزة كروم
view-error-details = إعرض تفاصيل الخطأ
open-in-new-tab = إفتح في علامة تبويب جديدة
click-to-unmute = إنقر لإلغاء الكتم
clipboard-message-title = النسخ واللصق في رفل
clipboard-message-description =
    {$variant ->
       *[unsupported] متصفحك لا يدعم الوصول للحافظة الكاملة،
        [access-denied] تم رفض الوصول للحافظة،
    } لكن يمكنك إستخدام هذه الاختصارات دائمًا:
clipboard-message-copy = { " " } للنسخ
clipboard-message-cut = { " " } للقص
clipboard-message-paste = { " " } للصق
error-canvas-reload = تعذر إعادة التحميل مع مُصَير اللوحة عندما استُخدِم مُصَير اللوحة مسبقًا.
error-file-protocol =
    يبدو أنك تشغِّل رفل على البروتوكول "file:".
    لا يعمل هذا إذ تمنع المتصفحات الكثير من الميزات من العمل لأسباب أمنية.
    بدلًا من ذلك، ندعوك إلى إعداد خادوم محلي أو استخدام عارض الويب أو تطبيق سطح المكتب.
error-javascript-config =
    تعرض رفل إلى مشكلة كبيرة بسبب الإعدادات الخاطئة لجافا سكرِبت.
    إذا كنت مسؤول الخادوم، نحن ندعوك إلى التحقق من تفاصيل الخطأ لمعرفة سبب المشكلة.
    يمكنك أيضًا الرجوع إلى ويكي رفل للحصول على المساعدة.
error-wasm-not-found =
    فشل رفل في تحميل مكون الملف ".wasm" المطلوب.
    إذا كنت مسؤول الخادوم، يرجى التأكد من أن الملف قد رُفِع بشكل صحيح.
    إذا استمرت المشكلة، قد تحتاج إلى استخدام إعداد "publicPath": رجاءً راجع ويكي رفل للحصول على المساعدة.
error-wasm-mime-type =
    واجه رفل مشكلة كبيرة أثناء محاولة التهيئة.
    خادوم الويب هذا لا يخدم ملفات ". wasm" مع نوع MIME الصحيح.
    إذا كنت مسؤول الخادم، يرجى مراجعة ويكي رفل للحصول على المساعدة.
error-invalid-swf =
    لا يمكن لرفل تحليل الملف المطلوب.
    السبب الأكثر إحتمالاً هو أن الملف المطلوب ليس صالحًا.
error-swf-fetch =
    فشل رفل في تحميل ملف فلاش SWF.
    السبب الأكثر احتمالًا هو أن الملف لم يعد موجودًا، لذلك لا يوجد شيء ليحمله رفل.
    حاول الاتصال بمسؤول الموقع للحصول على المساعدة.
error-swf-cors =
    فشل رفل في تحميل ملف فلاش SWF.
    من المحتمل أن إحضار الملف قد حُظِر بواسطة سياسة CORS.
    إذا كنت مسؤول الخادم، يرجى مراجعة رفل ويكي للحصول على المساعدة.
error-wasm-cors =
    فشل رفل في تحميل مكون ملف ".wasm" المطلوب.
    من المحتمل أن إحضار الملف قد حُظِر بواسطة سياسة CORS.
    إذا كنت مسؤول الخادم، يرجى مراجعة رفل ويكي للحصول على المساعدة.
error-wasm-invalid =
    واجه رفل مشكلة كبيرة أثناء محاولة التهيئة.
    يبدو أن هذه الصفحة تحتوي على ملفات مفقودة أو غير صالحة لتشغيل رفل.
    إذا كنت مسؤول الخادم، يرجى مراجعة ويكي رفل للحصول على المساعدة.
error-wasm-download =
    واجه رفل مشكلة كبيرة أثناء محاولتها التهيئة.
    هذا يمكن أن يحل نفسه في كثير من الأحيان، لذلك يمكنك محاولة إعادة تحميل الصفحة.
    وإلا يرجى الاتصال بمدير الموقع.
error-wasm-disabled-on-edge =
    فشل Ruffle في تحميل مكون الملف ".wasm" المطلوب.
    لإصلاح هذه المشكلة، حاول فتح إعدادات متصفحك، ثم إنقر فوق "الخصوصية، البحث، الخدمات"، والتمرير لأسفل، وإيقاف "تعزيز أمانك على الويب".
    هذا سيسمح لمتصفحك بتحميل الملفات ".wasm" المطلوبة.
    إذا إستمرت المشكلة، قد تحتاج إلى إستخدام متصفح أخر.
error-wasm-unsupported-browser =
    لا يدعم المتصفح الذي تستخدمه امتدادات WebAssembly الذي يتطلبه رفل لتشغيله.
    رجاءً انتقل لمتصفح داعم.
    يمكنك إيجاد لائحة للمتصفحات الداعمة في الويكي.
error-javascript-conflict =
    واجه رفل مشكلة كبيرة أثناء محاولة التهيئة.
    يبدو أن هذه الصفحة تستخدم كود جافا سكريبت الذي يتعارض مع رفل.
    إذا كنت مسؤول الخادم، فإننا ندعوك إلى محاولة تحميل الملف على صفحة فارغة.
error-javascript-conflict-outdated = يمكنك أيضًا محاولة تحميل نسخة أحدث من رفل التي قد تحل المشكلة (النسخة الحالية قديمة: { $buildDate }).
error-csp-conflict =
    واجه Ruffle مشكلة كبيرة أثناء محاولة التهيئة.
    لا تسمح سياسة أمان المحتوى لخادم الويب هذا بتشغيل مكون ".wasm" المطلوب.
    إذا كنت مسؤول الخادم، يرجى الرجوع إلى ويكي Ruffle للحصول على المساعدة.
error-unknown =
    واجه رفل مشكلة كبيرة أثناء محاولة عرض محتوى الفلاش هذا.
    { $outdated ->
        [true] إذا كنت مسؤول الخادم، يرجى محاولة تحميل إصدار أحدث من رفل (النسخة الحالية قديمة: { $buildDate }).
       *[false] ليس من المفترض أن يحدث هذا، لذلك نحن نقدر حقًا إذا بلغت عن الخطأ!
    }
`,"save-manager.ftl":`save-delete-prompt = هل أنت متأكد أنك تريد حذف ملف الحفظ هذا؟
save-reload-prompt =
    الطريقة الوحيدة لـ { $action ->
        [delete] حذف
       *[replace] إستبدال
    } ملف الحفظ هذا دون تعارض محتمل هي إعادة تحميل هذه الصفحة. هل ترغب في المتابعة على أي حال؟
save-download = حمّل
save-replace = إستبدل
save-delete = إحذف
save-backup-all = حمّل جميع ملفات الحفظ
`,"volume-controls.ftl":`volume-controls-mute = إكتم
volume-controls-unmute = ألغِ الكتم
`},"bs-BA":{"context_menu.ftl":`context-menu-download-swf = Preuzmite SWF datoteku
context-menu-copy-debug-info = Kopiraj informacije o otklanjanju grešaka
context-menu-open-save-manager = Otvori upravitelj spremanja
context-menu-about-ruffle =
    { $flavor ->
    [extension] O ekstenziji Ruffle-a ({ $version })
    *[other] O Ruffle-u ({ $version })
    }
context-menu-hide = Sakrij ovaj meni
context-menu-exit-fullscreen = Izlaz iz režima punog ekrana
context-menu-enter-fullscreen = Pređi na cijeli ekran
context-menu-volume-controls = Kontrole jačine zvuka
`,"messages.ftl":`message-cant-embed =
    Ruffle nije mogao pokrenuti Flash ugrađen na ovoj stranici.
    Možete pokušati otvoriti datoteku u zasebnoj kartici kako biste izbjegli ovaj problem.
message-restored-from-bfcache =
    Vaš preglednik je vratio ovaj Flash sadržaj iz prethodne sesije.
    Molimo vas da ponovo učitate stranicu za novi početak.
panic-title = Nešto je pošlo po zlu :(
more-info = Dodatne informacije
run-anyway = Ipak pokreni
continue = Nastavi
report-bug = Prijavi grešku
update-ruffle = Ažuriraj Ruffle
ruffle-demo = Web probna verzija
ruffle-desktop = Desktop aplikacija
ruffle-wiki = Pogledaj Ruffle Wiki
enable-hardware-acceleration = Izgleda da je hardversko ubrzanje onemogućeno. Iako Ruffle možda radi, moguće je da je vrlo spor. Možete saznati kako omogućiti hardversko ubrzanje slijedeći link ispod:
enable-hardware-acceleration-link = Često postavljana pitanja - Hardversko ubrzanje u Chromeu
view-error-details = Prikaži detalje greške
open-in-new-tab = Otvori u novoj kartici
click-to-unmute = Kliknite da biste uključili zvuk
clipboard-message-title = Kopiranje i naljepljivanje u Ruffle-u
clipboard-message-description =
    { $variant ->
    *[unsupported] Vaš preglednik ne podržava potpuni pristup međuspremniku,
    [access-denied] Pristup međuspremniku je odbijen,
    } ali uvijek možete koristiti ove prečice:
clipboard-message-copy = { " " } za kopiranje
clipboard-message-cut = { " " } za isijecanje
clipboard-message-paste = { " " } za lijepljenje
error-canvas-reload = Nije moguće ponovo učitati renderer kada je renderer već u upotrebi.
error-file-protocol =
    Izgleda da koristite Ruffle na protokolu "file:".
    Ovo ne funkcioniše jer preglednici blokiraju mnoge funkcije iz sigurnosnih razloga.
    Umjesto toga, preporučujemo vam da postavite lokalni server ili koristite web probnu verziju ili aplikaciju.
error-javascript-config =
    Ruffle je naišao na ozbiljan problem zbog pogrešne konfiguracije JavaScript-a.
    Ako ste administrator servera, preporučujemo vam da provjerite detalje greške kako biste saznali koji parametar uzrokuje problem. Također možete konsultovati Ruffle wiki za pomoć.
error-wasm-not-found =
    Ruffle nije uspio učitati potrebnu komponentu datoteke ".wasm".
    Ako ste administrator servera, provjerite je li datoteka ispravno otpremljena.
    Ako problem i dalje postoji, možda ćete morati koristiti postavku "publicPath": obratite se Ruffle wiki stranici za pomoć.
error-wasm-mime-type =
    Ruffle je naišao na ozbiljan problem prilikom pokušaja inicijalizacije.
    Ovaj web server ne poslužuje ".wasm" datoteke s ispravnim MIME tipom.
    Ako ste administrator servera, molimo vas da se obratite Ruffle wiki stranici za pomoć.
error-invalid-swf =
    Ruffle ne može analizirati traženu datoteku.
    Najvjerovatniji razlog je taj što tražena datoteka nije važeći SWF.
error-swf-fetch =
    Ruffle nije uspio učitati Flash SWF datoteku.
    Najvjerovatniji razlog je taj što datoteka više ne postoji, tako da Ruffle nema šta učitati.
    Pokušajte kontaktirati administratora web stranice za pomoć.
error-swf-cors =
    Ruffle nije uspio učitati Flash SWF datoteku.
    Pristup za preuzimanje je vjerovatno blokiran CORS politikom.
    Ako ste administrator servera, obratite se Ruffle wiki stranici za pomoć.
error-wasm-cors =
    Ruffle nije uspio učitati potrebnu komponentu datoteke ".wasm".
    Pristup dohvatu je vjerovatno blokiran CORS politikom.
    Ako ste administrator servera, obratite se Ruffle wiki stranici za pomoć.
error-wasm-invalid =
    Ruffle je naišao na ozbiljan problem prilikom pokušaja inicijalizacije.
    Izgleda da ovoj stranici nedostaju ili su datoteke nevažeće za pokretanje Rufflea.
    Ako ste administrator servera, pogledajte Ruffle wiki za pomoć.
error-wasm-download =
    Ruffle je naišao na ozbiljan problem prilikom pokušaja inicijalizacije.
    Ovo se često može riješiti jednostavnim ponovnim učitavanjem stranice.
    U suprotnom, kontaktirajte administratora stranice.
error-wasm-disabled-on-edge =
    Ruffle nije uspio učitati potrebnu komponentu datoteke ".wasm".
    Da biste riješili ovaj problem, pokušajte otvoriti postavke preglednika, kliknuti na "Privatnost, pretraga i usluge", pomaknuti se prema dolje i isključiti "Poboljšanje web sigurnosti".
    Ovo će omogućiti vašem pregledniku da učita potrebne datoteke ".wasm".
    Ako problem i dalje postoji, možda ćete morati koristiti drugi preglednik.
error-wasm-unsupported-browser =
    Preglednik koji koristite ne podržava WebAssembly ekstenzije potrebne za rad Ruffle-a.
    Molimo vas da pređete na podržani preglednik.
    Popis podržanih preglednika možete pronaći na Wiki stranici.
error-javascript-conflict =
    Ruffle je naišao na ozbiljan problem prilikom pokušaja inicijalizacije.
    Izgleda da ova stranica koristi JavaScript kod koji je u sukobu sa Ruffleom.
    Ako ste administrator servera, pozivamo vas da pokušate otpremiti datoteku na praznu stranicu.
error-javascript-conflict-outdated = Također možete pokušati prenijeti noviju verziju Rufflea koja bi mogla riješiti problem (trenutna verzija je zastarjela: { $buildDate }).
error-csp-conflict =
    Ruffle je naišao na ozbiljan problem prilikom pokušaja inicijalizacije.
    Politike sigurnosti sadržaja ovog web servera ne dozvoljavaju pokretanje potrebne komponente ".wasm".
    Ako ste administrator servera, obratite se Ruffle wiki stranici za pomoć.
error-unknown =
    Ruffle je naišao na ozbiljan problem prilikom pokušaja prikazivanja ovog Flash sadržaja.
    { $outdated ->
    [true] Ako ste administrator servera, pokušajte prenijeti noviju verziju Rufflea (trenutna verzija je zastarjela: { $buildDate }).
    *[false] Ovo se ne bi trebalo dogoditi, pa bismo vam bili jako zahvalni ako biste prijavili grešku!
    }
`,"save-manager.ftl":`save-delete-prompt = Jeste li sigurni da želite izbrisati ovu sačuvanu datoteku?
save-reload-prompt =
    Jedini način da { $action ->
    [delete] izbrišete
    *[replace] zamijenite
    } ovu sačuvanu datoteku bez potencijalnog konflikta je da ponovo učitate ovaj sadržaj. Želite li ipak nastaviti?
save-download = Preuzmite
save-replace = Zamijeni
save-delete = Izbriši
save-backup-all = Preuzmi sve sačuvane datoteke
`,"volume-controls.ftl":`volume-controls-mute = Isključi zvuk
volume-controls-unmute = Uključi zvuk
`},"ca-ES":{"context_menu.ftl":`context-menu-download-swf = Baixa el fitxer SWF
context-menu-copy-debug-info = Copia la informació de depuració
context-menu-open-save-manager = Obre el gestor d'emmagatzematge
context-menu-about-ruffle =
    { $flavor ->
        [extension] Quant a l'extensió de Ruffle ({ $version })
       *[other] Quant a Ruffle ({ $version })
    }
context-menu-hide = Amaga aquest menú
context-menu-exit-fullscreen = Surt de la pantalla completa
context-menu-enter-fullscreen = Pantalla completa
context-menu-volume-controls = Controls de volum
`,"messages.ftl":`message-cant-embed =
    Ruffle no ha pogut executar el contingut Flash incrustat en aquesta pàgina.
    Podeu provar d'obrir el fitxer en una pestanya a part per evitar aquest problema.
panic-title = Alguna cosa ha fallat :(
more-info = Més informació
run-anyway = Reprodueix igualment
continue = Continua
report-bug = Informa d'un error
update-ruffle = Actualitza Ruffle
ruffle-demo = Demostració web
ruffle-desktop = Aplicació d'escriptori
ruffle-wiki = Obre la wiki de Ruffle
enable-hardware-acceleration-link = FAQ - Acceleració per Hardware a Chrome
view-error-details = Mostra detalls de l'error
open-in-new-tab = Obre en una pestanya nova
click-to-unmute = Feu clic per activar el so
clipboard-message-title = Copiar i enganxar en Ruffle
error-file-protocol =
    Sembla que esteu executant Ruffle al protocol "file:".
    Això no funcionarà perquè els navegadors bloquegen moltes característiques per raons de seguretat. En comptes d'això, us suggerim que configureu un servidor local o bé utilitzeu la demostració web o l'aplicació d'escriptori.
error-javascript-config =
    Ruffle ha topat amb un problema greu a causa d'una configuració JavaScript errònia.
    Si sou l'administrador del servidor, us suggerim que comproveu els detalls de l'error per determinar el paràmetre culpable.
    També podeu consultar la wiki del Ruffle per obtenir ajuda.
error-wasm-not-found =
    Ruffle no ha pogut carregar el component de fitxer ".wasm" necessari.
    Si sou l'administrador del servidor, si us plau, comproveu que el fitxer ha estat carregat correctament.
    Si el problema continua, és possible que hàgiu d'utilitzar el parámetre "publicPath": us preguem que consulteu la wiki de Ruffle per obtenir ajuda.
error-wasm-mime-type =
    Ruffle ha topat amb un problema greu mentre provava d'inicialitzar-se.
    Aquest servidor no està servint els fitxers ".wasm" amb el tipus MIME adequat.
    Si sou l'administrador del servidor, us preguem que consulteu la wiki de Ruffle per obtenir ajuda.
error-invalid-swf =
    Ruffle no ha pogut llegir el fitxer sol·licitat.
    La raó més probable és que no sigui un fitxer SWF vàlid.
error-swf-fetch =
    Ruffle no ha pogut carregar el fitxer SWF Flash.
    La raó més probable és que el fitxer ja no existeixi, així que no hi ha res que el Ruffle pugui carregar.
    Proveu de contactar a l'administrador del lloc per obtenir ajuda.
error-swf-cors =
    Ruffle no ha pogut carregar el fitxer SWF Flash.
    És probable que l'accés a la càrrega hagi estat denegat per una política CORS.
    Si sou l'administrador del servidor, us preguem que consulteu la wiki del Ruffle per obtenir ajuda.
error-wasm-cors =
    Ruffle no ha pogut carregar el component de fitxer ".wasm" necessari.
    És probable que l'accés a la càrrega hagi estat denegat per una política CORS.
    Si sou l'administrador del servidor, us preguem que consulteu la wiki del Ruffle per obtenir ajuda.
error-wasm-invalid =
    Ruffle ha topat amb un problema greu mentre provava d'inicialitzar-se.
    Sembla que a aquest lloc li manquen fitxers o aquests no són vàlids per a l'execució de Ruffle.
    Si sou l'administrador del servidor, us preguem que consulteu la wiki de Ruffle per obtenir ajuda.
error-wasm-download =
    Ruffle ha topat amb un problema greu mentre provava d'inicialitzar-se.
    Això sovint això pot resoldre's sol, així que podeu provar de recarregar la pàgina.
    En cas contrari, us preguem que contacteu l'administrador del lloc.
error-wasm-disabled-on-edge =
    Ruffle no ha pogut carregar el component de fitxer ".wasm" necessari.
    Per a arreglar-ho, proveu d'obrir els paràmetres del navegador, feu clic sobre "Privadesa, cerca i serveis", i desactiveu "Prevenció de seguiment".
    Això permetrà que el vostre navegador carregui els fitxers ".wasm" necessaris.
    Si el problema continua, possiblement haureu d'utilitzar un altre navegador.
error-javascript-conflict =
    Ruffle ha topat amb un problema greu mentre provava d'inicialitzar-se.
    Sembla que aquest lloc fa servir codi JavaScript que entra en conflicte amb Ruffle.
    Si sou l'administrador del servidor, us preguem que consulteu la wiki de Ruffle per obtenir ajuda.
error-javascript-conflict-outdated = També podeu provar de carregar una versió més recent de Ruffle que podria resoldre el problema (la compilació actual està desactualitzada: { $buildDate }).
error-csp-conflict =
    Ruffle ha topat amb un problema greu mentre provava d'inicialitzar-se.
    La política de seguretat del contingut (CSP) no permet l'execució del component ".wasm" necessari.
    Si sou l'administrador del servidor, us preguem que consulteu la wiki de Ruffle per obtenir ajuda.
error-unknown =
    Ruffle ha topat amb un problema greu mentre provava de mostrar aquest contingut Flash.
    { $outdated ->
        [true] Si sou l'administrador del servidor, us preguem que proveu de carregar una versió més recent de Ruffle (la compilació actual està desactualitzada: { $buildDate }).
       *[false] Això no hauria d'haver passat, així que us agrairíem molt que n'informéssiu l'error!
    }
`,"save-manager.ftl":`save-delete-prompt = Segur que vols esborrar aquest fitxer desat?
save-reload-prompt =
    L'única forma d{ $action ->
        [delete] 'eliminar
       *[replace] e substituir
    } aquest fitxer desat sense crear un potencial conflicte és recarregant el contingut. Voleu continuar igualment?
save-download = Baixa
save-replace = Substitueix
save-delete = Elimina
save-backup-all = Baixa tots els fitxers desats
`,"volume-controls.ftl":`volume-controls-mute = Silenci
`},"cs-CZ":{"context_menu.ftl":`context-menu-download-swf = Stáhnout SWF
context-menu-copy-debug-info = Zkopírovat debug info
context-menu-open-save-manager = Otevřít správce uložení
context-menu-about-ruffle =
    { $flavor ->
         [extension] O Ruffle rozšíření ({ $version })
        *[other] O Ruffle ({ $version })
    }
context-menu-hide = Skrýt menu
context-menu-exit-fullscreen = Ukončit režim celé obrazovky
context-menu-enter-fullscreen = Přejít do režimu celé obrazovky
context-menu-volume-controls = Ovládání hlasitosti
`,"messages.ftl":`message-cant-embed =
    Ruffle nemohl spustit Flash vložený na této stránce.
    Můžete se pokusit otevřít soubor na samostatné kartě, abyste se vyhnuli tomuto problému.
message-restored-from-bfcache =
    Váš prohlížeč obnovil tento Flash obsah z předchozí relace.
    Chcete-li začít znovu, znovu načtěte stránku.
panic-title = Něco se pokazilo :(
more-info = Další informace
run-anyway = Přesto spustit
continue = Pokračovat
report-bug = Nahlásit chybu
update-ruffle = Aktualizovat Ruffle
ruffle-demo = Web Demo
ruffle-desktop = Desktopová aplikace
ruffle-wiki = Zobrazit Ruffle Wiki
enable-hardware-acceleration = Zdá se, že hardwarová akcelerace je vypnutá. I když Ruffle funguje správně, může být nepřiměřeně pomalý. Jak povolit hardwarovou akceleraci zjistíte na tomto odkazu:
enable-hardware-acceleration-link = Časté dotazy - Hardwarová akcelerace Chrome
view-error-details = Zobrazit podrobnosti o chybě
open-in-new-tab = Otevřít na nové kartě
click-to-unmute = Kliknutím zrušíte ztlumení
clipboard-message-title = Kopírování a vkládání v Ruffle
clipboard-message-description =
    { $variant ->
       *[unsupported] Váš prohlížeč nepodporuje plný přístup ke schránce,
        [access-denied] Přístup ke schránce byl odepřen,
    } ale místo toho můžete vždy použít tyto zkratky:
clipboard-message-copy = { " " } pro kopírování
clipboard-message-cut = { " " } pro vystřihování
clipboard-message-paste = { " " } pro vkládání
error-canvas-reload = Nelze znovu načíst pomocí vykreslovače plátna, pokud je vykreslovač plátna již používán.
error-file-protocol =
    Zdá se, že používáte Ruffle na protokolu "file:".
    To není možné, protože prohlížeče blokují fungování mnoha funkcí z bezpečnostních důvodů.
    Namísto toho vám doporučujeme nastavit lokální server nebo použít web demo či desktopovou aplikaci.
error-javascript-config =
    Ruffle narazil na problém v důsledku nesprávné konfigurace JavaScriptu.
    Pokud jste správcem serveru, doporučujeme vám zkontrolovat podrobnosti o chybě, abyste zjistili, který parametr je vadný.
    Pomoc můžete získat také na wiki Ruffle.
error-wasm-not-found =
    Ruffle se nepodařilo načíst požadovanou komponentu souboru „.wasm“.
    Pokud jste správcem serveru, zkontrolujte, zda byl soubor správně nahrán.
    Pokud problém přetrvává, možná budete muset použít nastavení „publicPath“: pomoc naleznete na wiki Ruffle.
error-wasm-mime-type =
    Ruffle narazil na problém při pokusu o inicializaci.
    Tento webový server neposkytuje soubory „.wasm“ se správným typem MIME.
    Pokud jste správcem serveru, nápovědu najdete na Ruffle wiki.
error-invalid-swf =
    Ruffle nemůže zpracovat požadovaný soubor.
    Nejpravděpodobnějším důvodem je, že požadovaný soubor není platným souborem SWF.
error-swf-fetch =
    Ruffle se nepodařilo načíst SWF soubor Flash.
    Nejpravděpodobnějším důvodem je, že soubor již neexistuje, takže Ruffle nemá co načíst.
    Zkuste požádat o pomoc správce webu.
error-swf-cors =
    Ruffle se nepodařilo načíst SWF soubor Flash.
    Přístup k načítání byl pravděpodobně zablokován politikou CORS.
    Pokud jste správcem serveru, nápovědu najdete na Ruffle wiki.
error-wasm-cors =
    Ruffle se nepodařilo načíst požadovanou komponentu souboru „.wasm“.
    Přístup k načítání byl pravděpodobně zablokován politikou CORS.
    Pokud jste správcem serveru, nápovědu najdete na Ruffle wiki.
error-wasm-invalid =
    Ruffle narazil na problém při pokusu o inicializaci.
    Zdá se, že na této stránce chybí nebo jsou neplatné soubory ke spuštění Ruffle.
    Pokud jste správcem serveru, nápovědu najdete na Ruffle wiki.
error-wasm-download =
    Ruffle narazil na problém při pokusu o inicializaci.
    Problém se může vyřešit i sám, takže můžete zkusit stránku načíst znovu.
    V opačném případě kontaktujte administrátora stránky.
error-wasm-disabled-on-edge =
    Ruffle se nepodařilo načíst požadovanou komponentu souboru „.wasm“.
    Chcete-li tento problém vyřešit, zkuste otevřít nastavení prohlížeče, klikněte na položku „Ochrana osobních údajů, vyhledávání a služby“, přejděte dolů a vypněte možnost „Zvyšte svou bezpečnost na webu“.
    Vašemu prohlížeči to umožní načíst požadované soubory „.wasm“.
    Pokud problém přetrvává, budete možná muset použít jiný prohlížeč.
error-wasm-unsupported-browser =
    Prohlížeč, který používáte, nepodporuje rozšíření WebAssembly, které Ruffle vyžaduje ke spuštění.
    Přejděte na podporovaný prohlížeč.
    Seznam podporovaných prohlížečů naleznete na Wiki.
error-javascript-conflict =
    Ruffle narazil na problém při pokusu o inicializaci.
    Zdá se, že tato stránka používá kód JavaScript, který je v konfliktu s Ruffle.
    Pokud jste správcem serveru, doporučujeme vám zkusit načíst soubor na prázdnou stránku.
error-javascript-conflict-outdated = Můžete se také pokusit nahrát novější verzi Ruffle, která může daný problém vyřešit (aktuální build je zastaralý: { $buildDate }).
error-csp-conflict =
    Ruffle narazil na problém při pokusu o inicializaci.
    Zásady zabezpečení obsahu tohoto webového serveru nepovolují spuštění požadované komponenty „.wasm“.
    Pokud jste správcem serveru, nápovědu najdete na Ruffle wiki.
error-unknown =
    Ruffle narazil na problém při pokusu zobrazit tento Flash obsah.
    { $outdated ->
          [true] Pokud jste správcem serveru, zkuste nahrát novější verzi Ruffle (aktuální build je zastaralý: { $buildDate }).
         *[false] Toto by se nemělo stát, takže bychom opravdu ocenili, kdybyste mohli nahlásit chybu!
    }
`,"save-manager.ftl":`save-delete-prompt = Opravdu chcete odstranit tento soubor s uloženými pozicemi?
save-reload-prompt =
    Jediný způsob, jak { $action ->
          [delete] vymazat
         *[replace] nahradit
    } tento soubor s uloženými pozicemi bez potenciálního konfliktu je opětovné načtení tohoto obsahu. Chcete přesto pokračovat?
save-download = Stáhnout
save-replace = Nahradit
save-delete = Vymazat
save-backup-all = Stáhnout všechny soubory s uloženými pozicemi
`,"volume-controls.ftl":`volume-controls-mute = Ztlumit
volume-controls-unmute = Zrušit ztlumení
`},"de-DE":{"context_menu.ftl":`context-menu-download-swf = SWF herunterladen
context-menu-copy-debug-info = Debug-Info kopieren
context-menu-open-save-manager = Dateimanager öffnen
context-menu-about-ruffle =
    { $flavor ->
        [extension] Über Ruffle Erweiterung ({ $version })
       *[other] Über Ruffle ({ $version })
    }
context-menu-hide = Menü ausblenden
context-menu-exit-fullscreen = Vollbild verlassen
context-menu-enter-fullscreen = Vollbildmodus aktivieren
context-menu-volume-controls = Lautstärke einstellen
`,"messages.ftl":`message-cant-embed =
    Ruffle konnte das in diese Seite eingebettete Flash-Element nicht ausführen.
    Sie können versuchen, die Datei in einem separaten Tab zu öffnen, um dieses Problem zu umgehen.
message-restored-from-bfcache =
    Ihr Browser hat diesen Flash-Inhalt aus einer vorherigen Sitzung wiederhergestellt.
    Laden Sie die Seite neu, um neu zu starten.
panic-title = Etwas ist schiefgelaufen :(
more-info = Weitere Informationen
run-anyway = Trotzdem ausführen
continue = Fortfahren
report-bug = Fehler melden
update-ruffle = Ruffle aktualisieren
ruffle-demo = Web-Demo
ruffle-desktop = Desktop-Anwendung
ruffle-wiki = Ruffle-Wiki anzeigen
enable-hardware-acceleration = Es sieht so aus, als sei die Hardwarebeschleunigung deaktiviert. Ruffle funktioniert zwar möglicherweise, könnte aber sehr langsam sein. Unter dem folgenden Link erfahren Sie, wie Sie die Hardwarebeschleunigung aktivieren können:
enable-hardware-acceleration-link = FAQ - Chrome Hardwarebeschleunigung
view-error-details = Fehlerdetails anzeigen
open-in-new-tab = In einem neuen Tab öffnen
click-to-unmute = Zum Aktivieren des Tons klicken
clipboard-message-title = Kopieren und Einfügen in Ruffle
clipboard-message-description =
    { $variant ->
       *[unsupported] Ihr Browser unterstützt keinen vollständigen Zugriff auf die Zwischenablage,
        [access-denied] Der Zugriff auf die Zwischenablage wurde verweigert,
    } Sie können jedoch stattdessen jederzeit diese Tastenkombinationen verwenden:
clipboard-message-copy = { " " } zum Kopieren
clipboard-message-cut = { " " } zum Ausschneiden
clipboard-message-paste = { " " } zum Einfügen
error-canvas-reload = Das Neuladen mit dem Canvas-Renderer ist nicht möglich, wenn dieser bereits verwendet wird.
error-file-protocol =
    Es scheint, als würden Sie Ruffle über das "file:"-Protokoll ausführen.
    Dies funktioniert nicht, da Browser aus Sicherheitsgründen viele Funktionen blockieren.
    Wir empfehlen Ihnen stattdessen, einen lokalen Server einzurichten oder entweder die Web-Demo oder die Desktop-Anwendung zu nutzen.
error-javascript-config =
    Bei Ruffle ist aufgrund einer fehlerhaften JavaScript-Konfiguration ein schwerwiegendes Problem aufgetreten.
    Wenn Sie der Serveradministrator sind, bitten wir Sie, die Fehlerdetails zu überprüfen, um festzustellen, welcher Parameter die Ursache ist.
    Sie können auch im Ruffle-Wiki nach Hilfe suchen.
error-wasm-not-found =
    Ruffle konnte die erforderliche ".wasm"-Datei-Komponente nicht laden.
    Wenn Sie der Server-Administrator sind, stellen Sie bitte sicher, dass die Datei korrekt hochgeladen wurde.
    Wenn das Problem weiterhin besteht, müssen Sie unter Umständen die "publicPath"-Einstellung verwenden: Bitte konsultieren Sie das Ruffle-Wiki für Hilfe.
error-wasm-mime-type =
    Bei der Initialisierung von Ruffle ist ein schwerwiegendes Problem aufgetreten.
    Dieser Webserver stellt ".wasm"-Dateien nicht mit dem richtigen MIME-Typ bereit.
    Wenn Sie der Serveradministrator sind, finden Sie Hilfe im Ruffle-Wiki.
error-invalid-swf =
    Ruffle kann die angeforderte Datei nicht verarbeiten.
    Der wahrscheinlichste Grund dafür ist, dass die angeforderte Datei keine gültige SWF-Datei ist.
error-swf-fetch =
    Ruffle konnte die Flash-SWF-Datei nicht laden.
    Der wahrscheinlichste Grund ist, dass die Datei nicht mehr vorhanden ist und Ruffle daher nichts laden kann.
    Wenden Sie sich bitte an den Administrator der Website, um Hilfe zu erhalten.
error-swf-cors =
    Ruffle konnte die Flash-SWF-Datei nicht laden.
    Der Zugriff auf die Datei wurde wahrscheinlich durch die CORS-Richtlinie blockiert.
    Wenn Sie der Serveradministrator sind, finden Sie Hilfe im Ruffle-Wiki.
error-wasm-cors =
    Ruffle konnte die Flash-SWF-Datei nicht laden.
    Der Zugriff auf den Abruf wurde wahrscheinlich durch die CORS-Richtlinie blockiert.
    Wenn Sie der Serveradministrator sind, finden Sie Hilfe im Ruffle-Wiki.
error-wasm-invalid =
    Bei der Initialisierung von Ruffle ist ein schwerwiegendes Problem aufgetreten.
    Es scheint, als fehlten auf dieser Seite Dateien, die für die Ausführung von Ruffle erforderlich sind, oder als seien diese ungültig.
    Wenn Sie der Serveradministrator sind, finden Sie Hilfe im Ruffle-Wiki.
error-wasm-download =
    Bei der Initialisierung von Ruffle ist ein schwerwiegendes Problem aufgetreten.
    Oftmals behebt sich dieses Problem von selbst, sodass Sie versuchen können, die Seite neu zu laden.
    Andernfalls wenden Sie sich an den Website-Administrator.
error-wasm-disabled-on-edge =
    Ruffle konnte die erforderliche ".wasm"-Datei nicht laden.
    Um das Problem zu beheben, öffnen Sie die Einstellungen Ihres Browsers, klicken Sie auf "Datenschutz, Suche und Dienste", scrollen Sie nach unten und deaktivieren Sie die Option "Sicherheit im Internet verbessern".
    Dadurch kann Ihr Browser die erforderlichen ".wasm"-Dateien laden.
    Sollte das Problem weiterhin bestehen, müssen Sie möglicherweise einen anderen Browser verwenden.
error-wasm-unsupported-browser =
    Der von Ihnen verwendete Browser unterstützt die WebAssembly-Erweiterungen nicht, die Ruffle zum Ausführen benötigt.
    Bitte wechseln Sie zu einem unterstützten Browser.
    Eine Liste der unterstützten Browser finden Sie im Wiki.
error-javascript-conflict =
    Bei der Initialisierung von Ruffle ist ein schwerwiegendes Problem aufgetreten.
    Es scheint, als würde diese Seite JavaScript-Code verwenden, der mit Ruffle in Konflikt steht.
    Falls Sie der Serveradministrator sind, bitten wir Sie, die Datei auf einer leeren Seite zu laden.
error-javascript-conflict-outdated = Sie können auch versuchen, eine neuere Version von Ruffle hochzuladen, die das Problem möglicherweise behebt (der aktuelle Build ist veraltet: { $buildDate }).
error-csp-conflict =
    Bei der Initialisierung von Ruffle ist ein schwerwiegendes Problem aufgetreten.
    Die Content Security Policy dieses Webservers lässt die Ausführung der erforderlichen ".wasm"-Komponente nicht zu.
    Wenn Sie der Serveradministrator sind, finden Sie Hilfe im Ruffle-Wiki.
error-url-invalid =
    Ruffle konnte die SWF-Datei nicht laden.
    Der wahrscheinlichste Grund ist eine fehlerhafte URL.
error-unknown =
    Bei der Anzeige dieses Flash-Inhalts ist bei Ruffle ein schwerwiegendes Problem aufgetreten.
    { $outdated ->
        [true] Wenn Sie der Serveradministrator sind, versuchen Sie bitte, eine aktuellere Version von Ruffle hochzuladen (der aktuelle Build ist veraltet: { $buildDate }).
       *[false] Das sollte eigentlich nicht passieren, daher wären wir Ihnen sehr dankbar, wenn Sie den Fehler melden könnten!
    }
`,"save-manager.ftl":`save-delete-prompt = Sind Sie sicher, dass Sie diese Speicherdatei löschen möchten?
save-reload-prompt =
    Diese Speicherdatei kann nur ohne Konflikte { $action ->
        [delete] gelöscht
       *[replace] ersetzt
    } werden, wenn der Inhalt neu geladen wird. Trotzdem fortfahren?
save-download = Herunterladen
save-replace = Ersetzen
save-delete = Löschen
save-backup-all = Alle Speicherdateien herunterladen
`,"volume-controls.ftl":`volume-controls-mute = Stummschalten
volume-controls-unmute = Stummschaltung aufheben
`},"en-US":{"context_menu.ftl":`context-menu-download-swf = Download SWF
context-menu-copy-debug-info = Copy Debug Info
context-menu-open-save-manager = Open Save Manager
context-menu-about-ruffle =
    { $flavor ->
        [extension] About Ruffle Extension ({$version})
        *[other] About Ruffle ({$version})
    }
context-menu-hide = Hide This Menu
context-menu-exit-fullscreen = Exit Full Screen
context-menu-enter-fullscreen = Enter Full Screen
context-menu-volume-controls = Volume Controls
`,"messages.ftl":`message-cant-embed =
    Ruffle wasn't able to run the Flash embedded in this page.
    You can try to open the file in a separate tab, to sidestep this issue.
message-restored-from-bfcache =
    Your browser restored this Flash content from a previous session.
    To start fresh, reload the page.
panic-title = Something went wrong :(
more-info = More info
run-anyway = Run anyway
continue = Continue
report-bug = Report Bug
update-ruffle = Update Ruffle
ruffle-demo = Web Demo
ruffle-desktop = Desktop Application
ruffle-wiki = View Ruffle Wiki
enable-hardware-acceleration = It looks like hardware acceleration is disabled. While Ruffle may work, it could be very slow. You can find out how to enable hardware acceleration by following the link below:
enable-hardware-acceleration-link = FAQ - Chrome Hardware Acceleration
view-error-details = View Error Details
open-in-new-tab = Open in a new tab
click-to-unmute = Click to unmute
clipboard-message-title = Copying and pasting in Ruffle
clipboard-message-description =
    { $variant ->
        *[unsupported] Your browser does not support full clipboard access,
        [access-denied] Access to the clipboard has been denied,
    } but you can always use these shortcuts instead:
clipboard-message-copy = { " " } for copy
clipboard-message-cut = { " " } for cut
clipboard-message-paste = { " " } for paste
error-canvas-reload = Cannot reload with the canvas renderer when the canvas renderer is already in use.
error-file-protocol =
    It appears you are running Ruffle on the "file:" protocol.
    This doesn't work as browsers block many features from working for security reasons.
    Instead, we invite you to setup a local server or either use the web demo or the desktop application.
error-javascript-config =
    Ruffle has encountered a major issue due to an incorrect JavaScript configuration.
    If you are the server administrator, we invite you to check the error details to find out which parameter is at fault.
    You can also consult the Ruffle wiki for help.
error-wasm-not-found =
    Ruffle failed to load the required ".wasm" file component.
    If you are the server administrator, please ensure the file has correctly been uploaded.
    If the issue persists, you may need to use the "publicPath" setting: please consult the Ruffle wiki for help.
error-wasm-mime-type =
    Ruffle has encountered a major issue whilst trying to initialize.
    This web server is not serving ".wasm" files with the correct MIME type.
    If you are the server administrator, please consult the Ruffle wiki for help.
error-invalid-swf =
    Ruffle cannot parse the requested file.
    The most likely reason is that the requested file is not a valid SWF.
error-swf-fetch =
    Ruffle failed to load the Flash SWF file.
    The most likely reason is that the file no longer exists, so there is nothing for Ruffle to load.
    Try contacting the website administrator for help.
error-swf-cors =
    Ruffle failed to load the Flash SWF file.
    Access to fetch has likely been blocked by CORS policy.
    If you are the server administrator, please consult the Ruffle wiki for help.
error-wasm-cors =
    Ruffle failed to load the required ".wasm" file component.
    Access to fetch has likely been blocked by CORS policy.
    If you are the server administrator, please consult the Ruffle wiki for help.
error-wasm-invalid =
    Ruffle has encountered a major issue whilst trying to initialize.
    It seems like this page has missing or invalid files for running Ruffle.
    If you are the server administrator, please consult the Ruffle wiki for help.
error-wasm-download =
    Ruffle has encountered a major issue whilst trying to initialize.
    This can often resolve itself, so you can try reloading the page.
    Otherwise, please contact the website administrator.
error-wasm-disabled-on-edge =
    Ruffle failed to load the required ".wasm" file component.
    To fix this, try opening your browser's settings, clicking "Privacy, search, and services", scrolling down, and turning off "Enhance your security on the web".
    This will allow your browser to load the required ".wasm" files.
    If the issue persists, you might have to use a different browser.
error-wasm-unsupported-browser =
    The browser you are using does not support the WebAssembly extensions Ruffle requires to run.
    Please switch to a supported browser.
    You can find a list of supported browsers on the Wiki.
error-javascript-conflict =
    Ruffle has encountered a major issue whilst trying to initialize.
    It seems like this page uses JavaScript code that conflicts with Ruffle.
    If you are the server administrator, we invite you to try loading the file on a blank page.
error-javascript-conflict-outdated = You can also try to upload a more recent version of Ruffle that may circumvent the issue (current build is outdated: {$buildDate}).
error-csp-conflict =
    Ruffle has encountered a major issue whilst trying to initialize.
    This web server's Content Security Policy does not allow the required ".wasm" component to run.
    If you are the server administrator, please consult the Ruffle wiki for help.
error-url-invalid =
    Ruffle failed to load the Flash SWF file.
    The most likely reason is that an invalid URL for the SWF file was passed to Ruffle.
error-unknown =
    Ruffle has encountered a major issue whilst trying to display this Flash content.
    {$outdated ->
        [true] If you are the server administrator, please try to upload a more recent version of Ruffle (current build is outdated: {$buildDate}).
        *[false] This isn't supposed to happen, so we'd really appreciate if you could file a bug!
    }
`,"save-manager.ftl":`save-delete-prompt = Are you sure you want to delete this save file?
save-reload-prompt =
    The only way to {$action ->
    [delete] delete
    *[replace] replace
    } this save file without potential conflict is to reload this content. Do you wish to continue anyway?
save-download = Download
save-replace = Replace
save-delete = Delete
save-backup-all = Download all save files
`,"volume-controls.ftl":`volume-controls-mute = Mute
volume-controls-unmute = Unmute
`},"eo-UY":{"context_menu.ftl":``,"messages.ftl":``,"save-manager.ftl":``,"volume-controls.ftl":``},"es-ES":{"context_menu.ftl":`context-menu-download-swf = Descargar SWF
context-menu-copy-debug-info = Copiar información de depuración
context-menu-open-save-manager = Abrir gestor de guardado
context-menu-about-ruffle =
    { $flavor ->
        [extension] Sobre la extensión de Ruffle ({ $version })
       *[other] Sobre Ruffle ({ $version })
    }
context-menu-hide = Ocultar este menú
context-menu-exit-fullscreen = Salir de pantalla completa
context-menu-enter-fullscreen = Entrar a pantalla completa
context-menu-volume-controls = Controles de volumen
`,"messages.ftl":`message-cant-embed =
    Ruffle no pudo ejecutar el Flash incrustado en esta página.
    Puedes intentar abrir el archivo en una pestaña aparte, para evitar este problema.
message-restored-from-bfcache =
    Su navegador ha recuperado este contenido Flash de una sesión anterior.
    Para empezar de cero, refresque la página.
panic-title = Algo salió mal :(
more-info = Más info
run-anyway = Ejecutar de todos modos
continue = Continuar
report-bug = Reportar un error
update-ruffle = Actualizar Ruffle
ruffle-demo = Demostración de web
ruffle-desktop = Aplicación de escritorio
ruffle-wiki = Ver la página wiki
enable-hardware-acceleration = Al parecer, la aceleración de hardware está deshabilitada. Puede que Ruffle funcione, pero este podría funcionar muy lentamente. Puedes averiguar como habilitar aceleración de hardware presionando el enlace:
enable-hardware-acceleration-link = Preguntas frecuentes sobre la aceleración de hardware en Chrome
view-error-details = Ver los detalles del error
open-in-new-tab = Abrir en una pestaña nueva
click-to-unmute = Haz clic para dejar de silenciar
clipboard-message-title = Para copiar y pegar en Ruffle
clipboard-message-description =
    { $variant ->
       *[unsupported] Este navegador no apoya acceso completo al portapapeles,
        [access-denied] Se ha denegado el acceso al portapapeles,
    } pero siempre se puede utilizar estos atajos:
clipboard-message-copy = Para copiar
clipboard-message-cut = Para cortar
clipboard-message-paste = Para pegar
error-canvas-reload = No se puede recargar con el renderizado de lienzo cuando este ya está en uso.
error-file-protocol =
    Parece que está ejecutando Ruffle en el protocolo "archivo:".
    Esto no funciona porque los navegadores bloquean que muchas características funcionen por razones de seguridad.
    En su lugar, le invitamos a configurar un servidor local o bien usar la demostración web o la aplicación de desktop.
error-javascript-config =
    Ruffle ha encontrado un problema crítico debido a una configuración JavaScript incorrecta.
    Si usted es el administrador del servidor, le invitamos a comprobar los detalles del error para averiguar qué parámetro está en falta.
    También puedes consultar la wiki de Ruffle para obtener ayuda.
error-wasm-not-found =
    Ruffle no pudo cargar el componente de archivo ".wasm" requerido.
    Si usted es el administrador del servidor, asegúrese de que el archivo ha sido subido correctamente.
    Si el problema persiste, puede que necesite usar la configuración "publicPath": por favor consulte la wiki de Ruffle para obtener ayuda.
error-wasm-mime-type =
    Ruffle ha encontrado un problema crítico al intentar inicializar.
    Este servidor web no está sirviendo archivos wasm" con el tipo MIME correcto.
    Si usted es el administrador del servidor, consulte la wiki de Ruffle para obtener ayuda.
error-invalid-swf = Ruffle no puede analizar el archivo solicitado. La razón más probable es que no es un archivo válido SWF.
error-swf-fetch =
    Ruffle no pudo cargar el archivo Flash SWF.
    La razón más probable es que el archivo ya no existe, así que no hay nada para cargar Ruffle.
    Intente ponerse en contacto con el administrador del sitio web para obtener ayuda.
error-swf-cors =
    Ruffle no pudo cargar el archivo Flash SWF.
    Es probable que el acceso a la búsqueda haya sido bloqueado por la política CORS.
    Si usted es el administrador del servidor, consulte la wiki de Ruffle para obtener ayuda.
error-wasm-cors =
    Ruffle no pudo cargar el archivo ".wasm."
    Es probable que el acceso a la búsqueda o la llamada a la función fetch haya sido bloqueado por la política CORS.
    Si usted es el administrador del servidor, consulte la wiki de Ruffle para obtener ayuda.
error-wasm-invalid =
    Ruffle ha encontrado un problema crítico al intentar inicializar.
    Este servidor web no está sirviendo archivos wasm" con el tipo Mime correcto.
    Si usted es el administrador del servidor, consulte la wiki de Ruffle para obtener ayuda.
error-wasm-download =
    Ruffle ha encontrado un problema crítico mientras intentaba inicializarse.
    Esto a menudo puede resolverse por sí mismo, así que puede intentar recargar la página.
    De lo contrario, póngase en contacto con el administrador del sitio web.
error-wasm-disabled-on-edge =
    Ruffle no pudo cargar el componente de archivo ".wasm" requerido.
    Para solucionar esto, intenta abrir la configuración de tu navegador, haciendo clic en "Privacidad, búsqueda y servicios", desplazándote y apagando "Mejore su seguridad en la web".
    Esto permitirá a su navegador cargar los archivos ".wasm" necesarios.
    Si el problema persiste, puede que tenga que utilizar un navegador diferente.
error-wasm-unsupported-browser =
    Este navegador no apoya las extensiones de WebAssembly que Ruffle requiere para ejecutar.
    Por favor, cambia a un navegador apoyado.
    Se puede ver una lista de navegadores apoyados en el Wiki.
error-javascript-conflict =
    Ruffle ha encontrado un problema crítico mientras intentaba inicializarse.
    Parece que esta página utiliza código JavaScript que entra en conflicto con Ruffle.
    Si usted es el administrador del servidor, le invitamos a intentar cargar el archivo en una página en blanco.
error-javascript-conflict-outdated = También puedes intentar subir una versión más reciente de Ruffle que puede eludir el problema (la versión actual está desactualizada: { $buildDate }).
error-csp-conflict =
    Ruffle encontró un problema al intentar inicializarse.
    La Política de Seguridad de Contenido de este servidor web no permite el componente requerido ".wasm".
    Si usted es el administrador del servidor, por favor consulta la wiki de Ruffle para obtener ayuda.
error-unknown =
    Ruffle ha encontrado un problema al tratar de mostrar el contenido Flash.
    { $outdated ->
        [true] Si usted es el administrador del servidor, intenta cargar una version más reciente de Ruffle (la version actual esta desactualizada: { $buildDate }).
       *[false] Esto no deberia suceder! apreciariamos que reportes el error!
    }
`,"save-manager.ftl":`save-delete-prompt = ¿Está seguro de querer eliminar este archivo de guardado?
save-reload-prompt =
    La única forma de { $action ->
        [delete] eliminar
       *[replace] sobreescribir
    } este archivo de guardado sin conflictos potenciales es reiniciando el contenido. ¿Desea continuar de todos modos?
save-download = Descargar
save-replace = Sobreescribir
save-delete = Borrar
save-backup-all = Borrar todos los archivos de guardado
`,"volume-controls.ftl":`volume-controls-mute = Silenciar
volume-controls-unmute = Desmutear
`},"fi-FI":{"context_menu.ftl":`context-menu-download-swf = Lataa SWF
context-menu-copy-debug-info = Kopioi vianjäljitystiedot
context-menu-about-ruffle =
    { $flavor ->
        [extension] Tietoja – Ruffle-laajennus ({ $version })
       *[other] Tietoja – Ruffle ({ $version })
    }
context-menu-hide = Piilota tämä valikko
context-menu-exit-fullscreen = Poistu koko näytön tilasta
context-menu-enter-fullscreen = Siirry koko näytön tilaan
context-menu-volume-controls = Äänenvoimakkuuden säätö
`,"messages.ftl":`message-restored-from-bfcache =
    Selaimesi palautti tämän Flash-sisällön aiemmasta istunnosta.
    Aloita alusta lataamalla sivu uudelleen.
panic-title = Jokin meni pieleen :(
more-info = Lisätietoja
run-anyway = Suorita silti
continue = Jatka
report-bug = Ilmoita ongelmasta
update-ruffle = Päivitä Ruffle
ruffle-desktop = Työpöytäsovellus
ruffle-wiki = Näytä Rufflen wiki
enable-hardware-acceleration = Vaikuttaa siltä, että laitteistokiihdytys on pois käytöstä. Ruffle saattaa silti toimia, mutta hitaasti. Lisätietoja laitteistokiihdytyksen ottamisesta käyttöön on saatavilla alla olevan linkin kautta:
enable-hardware-acceleration-link = UKK - Chromen laitteistokiihdytys
view-error-details = Näytä virheen tiedot
open-in-new-tab = Avaa uudessa välilehdessä
click-to-unmute = Napsauta palauttaaksesi äänet
clipboard-message-title = Kopiointi ja liittäminen Rufflessa
clipboard-message-copy = { " " } kopioi
clipboard-message-cut = { " " } leikkaa
clipboard-message-paste = { " " } liittää
error-wasm-unsupported-browser =
    Käyttämäsi selain ei tue Rufflen vaatimia WebAssembly-laajennuksia.
    Vaihda tuettuun selaimeen.
    Lista tuetuista selaimista on koottu wikiin.
`,"save-manager.ftl":`save-delete-prompt = Haluatko varmasti poistaa tämän tallennuksen?
save-reload-prompt =
    Ainoa tapa { $action ->
        [delete] poistaa
       *[replace] korvata
    } tämä tiedosto ilman mahdollista ristiriitaa on ladata sisältö uudelleen. Haluatko jatkaa silti?
save-download = Lataa
save-replace = Korvaa
save-delete = Poista
`,"volume-controls.ftl":`volume-controls-mute = Mykistä
volume-controls-unmute = Poista mykistys
`},"fr-FR":{"context_menu.ftl":`context-menu-download-swf = Télécharger en tant que SWF
context-menu-copy-debug-info = Copier les infos de débogage
context-menu-open-save-manager = Ouvrir le gestionnaire de stockage
context-menu-about-ruffle =
    { $flavor ->
        [extension] À propos de l'Extension Ruffle ({ $version })
       *[other] À propos de Ruffle ({ $version })
    }
context-menu-hide = Masquer ce menu
context-menu-exit-fullscreen = Sortir du mode plein écran
context-menu-enter-fullscreen = Afficher en plein écran
context-menu-volume-controls = Contrôles du volume
`,"messages.ftl":`message-cant-embed =
    Ruffle n'a pas été en mesure de lire le fichier Flash intégré dans cette page.
    Vous pouvez essayer d'ouvrir le fichier dans un onglet isolé, pour contourner le problème.
message-restored-from-bfcache =
    Votre navigateur a restauré ce contenu Flash d'une session antérieure.
    Rechargez la page pour repartir de zéro.
panic-title = Une erreur est survenue :(
more-info = Plus d'infos
run-anyway = Exécuter quand même
continue = Continuer
report-bug = Signaler le bug
update-ruffle = Mettre à jour Ruffle
ruffle-demo = Démo en ligne
ruffle-desktop = Application de bureau
ruffle-wiki = Wiki de Ruffle
enable-hardware-acceleration = Il semblerait que l'accélération matérielle soit désactivée. Cela n'empêche généralement pas Ruffle de fonctionner, mais il peut être beaucoup plus lent. Vous pouvez trouver comment activer l'accélération matérielle en suivant le lien ci-dessous :
enable-hardware-acceleration-link = FAQ - Accélération matérielle dans Chrome
view-error-details = Détails de l'erreur
open-in-new-tab = Ouvrir dans un nouvel onglet
click-to-unmute = Cliquez pour activer le son
clipboard-message-title = Copier et coller dans Ruffle
clipboard-message-description =
    { $variant ->
       *[unsupported] Votre navigateur ne prend pas en charge l'accès au presse-papiers,
        [access-denied] L'accès au presse-papiers a été refusé,
    } mais vous pouvez toujours utiliser ces raccourcis clavier à la place :
clipboard-message-copy = { " " } pour copier
clipboard-message-cut = { " " } pour couper
clipboard-message-paste = { " " } pour coller
error-canvas-reload = Impossible de recharger avec le moteur de rendu canvas lorsque celui-ci est déjà en cours d'utilisation.
error-file-protocol =
    Il semblerait que vous exécutiez Ruffle sur le protocole "file:".
    Cela ne fonctionne pas car les navigateurs bloquent de nombreuses fonctionnalités pour des raisons de sécurité.
    Nous vous invitons soit à configurer un serveur local, soit à utiliser la démo en ligne ou l'application de bureau.
error-javascript-config =
    Ruffle a rencontré un problème majeur en raison d'une configuration JavaScript incorrecte.
    Si vous êtes l'administrateur du serveur, nous vous invitons à vérifier les détails de l'erreur pour savoir quel est le paramètre en cause.
    Vous pouvez également consulter le wiki de Ruffle pour obtenir de l'aide.
error-wasm-not-found =
    Ruffle n'a pas réussi à charger son fichier ".wasm".
    Si vous êtes l'administrateur du serveur, veuillez vous assurer que ce fichier a bien été mis en ligne.
    Si le problème persiste, il vous faudra peut-être utiliser le paramètre "publicPath" : veuillez consulter le wiki de Ruffle pour obtenir de l'aide.
error-wasm-mime-type =
    Ruffle a rencontré un problème majeur durant sa phase d'initialisation.
    Ce serveur web ne renvoie pas le bon type MIME pour les fichiers ".wasm".
    Si vous êtes l'administrateur du serveur, veuillez consulter le wiki de Ruffle pour obtenir de l'aide.
error-invalid-swf =
    Ruffle n'a pas été en mesure de lire le fichier demandé.
    La raison la plus probable est que ce fichier n'est pas un SWF valide.
error-swf-fetch =
    Ruffle n'a pas réussi à charger le fichier Flash.
    La raison la plus probable est que le fichier n'existe pas ou plus.
    Vous pouvez essayer de prendre contact avec l'administrateur du site pour obtenir plus d'informations.
error-swf-cors =
    Ruffle n'a pas réussi à charger le fichier Flash.
    La requête a probablement été rejetée en raison de la configuration du CORS.
    Si vous êtes l'administrateur du serveur, veuillez consulter le wiki de Ruffle pour obtenir de l'aide.
error-wasm-cors =
    Ruffle n'a pas réussi à charger son fichier ".wasm".
    La requête a probablement été rejetée en raison de la configuration du CORS.
    Si vous êtes l'administrateur du serveur, veuillez consulter le wiki de Ruffle pour obtenir de l'aide.
error-wasm-invalid =
    Ruffle a rencontré un problème majeur durant sa phase d'initialisation.
    Il semblerait que cette page comporte des fichiers manquants ou invalides pour exécuter Ruffle.
    Si vous êtes l'administrateur du serveur, veuillez consulter le wiki de Ruffle pour obtenir de l'aide.
error-wasm-download =
    Ruffle a rencontré un problème majeur durant sa phase d'initialisation.
    Le problème détecté peut souvent se résoudre de lui-même, donc vous pouvez essayer de recharger la page.
    Si le problème persiste, veuillez prendre contact avec l'administrateur du site.
error-wasm-disabled-on-edge =
    Ruffle n'a pas réussi à charger son fichier ".wasm".
    Pour résoudre ce problème, essayez d'ouvrir les paramètres de votre navigateur et de cliquer sur "Confidentialité, recherche et services". Puis, vers le bas de la page, désactivez l'option "Améliorez votre sécurité sur le web".
    Cela permettra à votre navigateur de charger les fichiers ".wasm".
    Si le problème persiste, vous devrez peut-être utiliser un autre navigateur.
error-wasm-unsupported-browser =
    Votre navigateur ne prend pas en charge les extensions WebAssembly nécessaires au fonctionnement de Ruffle.
    Veuillez utiliser un navigateur les prenant en charge.
    Vous pouvez trouver une liste de navigateurs fonctionnant avec Ruffle sur le wiki.
error-javascript-conflict =
    Ruffle a rencontré un problème majeur durant sa phase d'initialisation.
    Il semblerait que cette page contienne du code JavaScript qui entre en conflit avec Ruffle.
    Si vous êtes l'administrateur du serveur, nous vous invitons à essayer de charger le fichier dans une page vide.
error-javascript-conflict-outdated = Vous pouvez également essayer de mettre en ligne une version plus récente de Ruffle qui pourrait avoir corrigé le problème (la version que vous utilisez est obsolète : { $buildDate }).
error-csp-conflict =
    Ruffle a rencontré un problème majeur durant sa phase d'initialisation.
    La stratégie de sécurité du contenu (CSP) de ce serveur web n'autorise pas l'exécution de fichiers ".wasm".
    Si vous êtes l'administrateur du serveur, veuillez consulter le wiki de Ruffle pour obtenir de l'aide.
error-unknown =
    Ruffle a rencontré un problème majeur durant l'exécution de ce contenu Flash.
    { $outdated ->
        [true] Si vous êtes l'administrateur du serveur, veuillez essayer de mettre en ligne une version plus récente de Ruffle (la version que vous utilisez est obsolète : { $buildDate }).
       *[false] Cela n'est pas censé se produire, donc nous vous serions reconnaissants si vous pouviez nous signaler ce bug !
    }
`,"save-manager.ftl":`save-delete-prompt = Voulez-vous vraiment supprimer ce fichier de sauvegarde ?
save-reload-prompt =
    La seule façon de { $action ->
        [delete] supprimer
       *[replace] remplacer
    } ce fichier de sauvegarde sans conflit potentiel est de recharger ce contenu. Souhaitez-vous quand même continuer ?
save-download = Télécharger
save-replace = Remplacer
save-delete = Supprimer
save-backup-all = Télécharger tous les fichiers de sauvegarde
`,"volume-controls.ftl":`volume-controls-mute = Rendre muet
volume-controls-unmute = Rendre audible
`},"gl-ES":{"context_menu.ftl":``,"messages.ftl":``,"save-manager.ftl":``,"volume-controls.ftl":``},"he-IL":{"context_menu.ftl":`context-menu-download-swf = הורדת קובץ הSWF
context-menu-copy-debug-info = העתקת נתוני ניפוי שגיאות
context-menu-open-save-manager = פתח את מנהל השמירות
context-menu-about-ruffle =
    { $flavor ->
        [extension] אודות התוסף Ruffle ({ $version })
       *[other] אודות Ruffle ({ $version })
    }
context-menu-hide = הסתר תפריט זה
context-menu-exit-fullscreen = יציאה ממסך מלא
context-menu-enter-fullscreen = מסך מלא
context-menu-volume-controls = בקרת עוצמת קול
`,"messages.ftl":`message-cant-embed =
    Ruffle לא הצליח להריץ את תוכן הפלאש המוטמע בדף זה.
    אתה יכול לפתוח את הקובץ בלשונית נפרדת, על מנת לעקוף בעיה זו.
panic-title = משהו השתבש :(
more-info = מידע נוסף
run-anyway = הפעל בכל זאת
continue = המשך
report-bug = דווח על תקלה
update-ruffle = עדכן את Ruffle
ruffle-demo = הדגמה
ruffle-desktop = אפליקציית שולחן עבודה
ruffle-wiki = ראה את ויקי של Ruffle
enable-hardware-acceleration = נראה שהאצת החומרה שלך לא מופעלת. בעוד שRuffle עשוי לעבוד, הוא יכול להיות איטי. תוכל לראות כיצד להפעיל תכונה זו בלחיצה על הלינק הזה:
enable-hardware-acceleration-link = שאלות נפוצות - האצת החומרה של Chrome
view-error-details = ראה פרטי שגיאה
open-in-new-tab = פתח בכרטיסייה חדשה
click-to-unmute = לחץ על מנת לבטל השתקה
clipboard-message-title = העתקה והדבקה בRuffle
clipboard-message-copy = { " " } עבור העתקה
clipboard-message-cut = { " " } עבור גזירה
clipboard-message-paste = { " " } עבור הדבקה
error-canvas-reload = לא ניתן לטעון מחדש עם מעבד הקנבס כאשר מעבד הקנבס כבר בשימוש.
error-file-protocol =
    נדמה שאתה מריץ את Ruffle תחת פרוטוקול "file:".
    זה לא יעבוד מכיוון שדפדפנים חוסמים אפשרויות רבות מלעבוד עקב סיבות אבטחה.
    במקום זה, אנו מזמינים אותך לאחסן אתר זה תחת שרת מקומי או הדגמה ברשת או דרך אפליקציית שולחן העבודה.
error-javascript-config =
    Ruffle נתקל בתקלה חמורה עקב הגדרת JavaScript שגויה.
    אם אתה מנהל האתר, אנו מזמינים אותך לבדוק את פרטי השגיאה על מנת למצוא איזה פרמטר הוא שגוי.
    אתה יכול לעיין ולהועץ בwiki של Ruffle על מנת לקבל עזרה.
error-wasm-not-found =
    Ruffle נכשל לטעון את קובץ ה"wasm." הדרוש.
    אם אתה מנהל האתר, אנא וודא כי הקובץ הועלה כשורה.
    אם הבעיה ממשיכה, ייתכן ותצטרך להשתמש בהגדרת "publicPath": אנא עיין והועץ בwiki של Ruffle על מנת לקבל עזרה.
error-wasm-mime-type =
    Ruffle נתקל בבעיה חמורה תוך כדי ניסיון לאתחל.
    שרתו של אתר זה לא משייך קבצי ".wasm" עם סוג הMIME הנכון.
    אם אתה מנהל האתר, אנא עיין והועץ בwiki של Ruffle על מנת לקבל עזרה.
error-invalid-swf =
    Ruffle לא יכול לנתח את הקובץ המבוקש.
    הסיבה הסבירה ביותר לבעיה זו היא בגלל שהקובץ המבוקש אינו SWF חוקי.
error-swf-fetch =
    Ruffle נכשל לטעון את קובץ הפלאש/swf. .
    זה נובע ככל הנראה מכיוון והקובץ לא קיים יותר, אז אין לRuffle מה לטעון.
    נסה ליצור קשר עם מנהל האתר על מנת לקבל עזרה.
error-swf-cors =
    Ruffle נכשל לטעון את קובץ הפלאש/swf. .
    גישה לfetch ככל הנראה נחסמה על ידי מדיניות CORS.
    אם אתה מנהל האתר, אנא עיין והועץ בwiki של Ruffle על מנת לקבל עזרה.
error-wasm-cors =
    Ruffle נכשל לטעון את קובץ ה".wasm" הדרוש.
    גישה לfetch ככל הנראה נחסמה על ידי מדיניות CORS.
    אם אתה מנהל האתר, אנא עיין והועץ בwiki של Ruffle על מנת לקבל עזרה.
error-wasm-invalid =
    Ruffle נתקל בבעיה חמורה תוך כדי ניסיון לאתחל.
    נדמה כי בדף זה חסרים או לא עובדים כראוי קבצים אשר משמשים את Ruffle כדי לפעול
    אם אתה מנהל האתר, אנא עיין והועץ בwiki של Ruffle על מנת לקבל עזרה.
error-wasm-download =
    Ruffle נתקל בבעיה חמורה תוך כדי ניסיון לאתחל.
    לעיתים בעיה זו יכולה לפתור את עצמה, אז אתה יכול לנסות לטעון מחדש את הדף זה.
    אם לא, אנא פנה למנהל האתר.
error-wasm-disabled-on-edge =
    Ruffle נכשל לטעון את קובץ ה".wasm" הדרוש.
    על מנת לתקן בעיה זו, נסה לפתוח את הגדרות הדפדפן שלך, לחץ על "אבטחה, חיפוש ושירות",
    גלול מטה, וכבה את "הגבר את האבטחה שלך ברשת".
    זה יאפשר לדפדפן שלך לטעון את קובץ ה".wasm" הדרוש.
    אם הבעיה ממשיכה, ייתכן ועליך להשתמש בדפדפן אחר.
error-wasm-unsupported-browser =
    הדפדפן שבו אתה משתמש אינו תומך בתוספי WebAssembly ש-Ruffle דורש כדי לפעול.
    אנא עבור לדפדפן נתמך.
    אתה יכול למצוא רשימה של דפדפנים נתמכים ב-Wiki שלנו.
error-javascript-conflict =
    Ruffle נתקל בבעיה חמורה תוך כדי ניסיון לאתחל.
    נדמה כי דף זה משתמש בקוד JavaScript אשר מתנגש עם Ruffle.
    אם אתה מנהל האתר, אנו מזמינים אותך לנסות לטעון את הדף תחת עמוד ריק.
error-javascript-conflict-outdated = בנוסף, אתה יכול לנסות ולהעלות גרסאות עדכניות של Ruffle אשר עלולים לעקוף בעיה זו (גרסה זו הינה מיושנת : { $buildDate }).
error-csp-conflict =
    Ruffle נתקל בבעיה חמורה תוך כדי ניסיון לאתחל.
    מדיניות אבטחת התוכן של שרתו של אתר זה אינה מאפשרת לקובץ ה"wasm." הדרוש לפעול.
    אם אתה מנהל האתר, אנא עיין והועץ בwiki של Ruffle על מנת לקבל עזרה.
error-unknown =
    Ruffle נתקל בבעיה חמורה בניסיון להציג את תוכן פלאש זה.
    { $outdated ->
        [true] אם אתה מנהל האתר, אנא נסה להעלות גרסה עדכנית יותר של Ruffle (גרסה זו הינה מיושנת:  { $buildDate }).
       *[false] זה לא אמור לקרות, נשמח אם תוכל לשתף תקלה זו!
    }
`,"save-manager.ftl":`save-delete-prompt = האם אתה בטוח שברצונך למחוק את קובץ שמירה זה?
save-reload-prompt =
    הדרך היחידה { $action ->
        [delete] למחוק
       *[replace] להחליף
    } את קובץ השמירה הזה מבלי לגרום לו להתנגש היא לטעון מחדש את תוכן זה. האם אתה רוצה להמשיך בכל זאת?
save-download = הורדה
save-replace = החלפה
save-delete = מחיקה
save-backup-all = הורדת כל קבצי השמירה
`,"volume-controls.ftl":`volume-controls-mute = השתק
volume-controls-unmute = ביטול השתקה
`},"hr-HR":{"context_menu.ftl":`context-menu-download-swf = Preuzmi SWF datoteku
context-menu-copy-debug-info = Kopiraj informacije o otklanjanju pogrešaka
context-menu-open-save-manager = Otvori Upravitelj spremanja
context-menu-about-ruffle =
    { $flavor ->
    [extension] O proširenju Ruffle ({ $version })
    *[other] O Ruffle ({ $version })
    }
context-menu-hide = Sakrij ovaj izbornik
context-menu-exit-fullscreen = Izađi iz cijelog zaslona
context-menu-enter-fullscreen = Uđi u cijeli zaslon
context-menu-volume-controls = Kontrole glasnoće
`,"messages.ftl":`message-cant-embed =
    Ruffle nije uspio pokrenuti Flash ugrađen na ovoj stranici.
    Možete pokušati otvoriti datoteku u zasebnoj kartici kako biste izbjegli ovaj problem.
message-restored-from-bfcache =
    Vaš je preglednik vratio ovaj Flash sadržaj iz prethodne sesije.
    Za novi početak ponovno učitajte stranicu.
panic-title = Nešto je pošlo po zlu :(
more-info = Dodatne informacije
run-anyway = Svejedno pokreni
continue = Nastavi
report-bug = Prijavi grešku
update-ruffle = Ažurirajte Ruffle
ruffle-demo = Web demo
ruffle-desktop = Aplikacija za stolna računala
ruffle-wiki = Pogledajte Ruffle Wiki
enable-hardware-acceleration = Izgleda da je hardversko ubrzanje onemogućeno. Iako Ruffle možda radi, mogao bi biti vrlo spor. Kako omogućiti hardversko ubrzanje možete saznati slijedeći donju poveznicu:
enable-hardware-acceleration-link = Često postavljana pitanja - Ubrzanje hardvera u Chromeu
view-error-details = Prikaži detalje o pogrešci
open-in-new-tab = Otvori u novoj kartici
click-to-unmute = Kliknite za uključivanje zvuka
clipboard-message-title = Kopiranje i lijepljenje u Ruffleu
clipboard-message-description =
    { $variant ->
       *[unsupported] Vaš preglednik ne podržava puni pristup međuspremniku,
        [access-denied] Pristup međuspremniku je uskraćen,
    } ali uvijek možete umjesto toga koristiti ove prečace:
clipboard-message-copy = { " " } za kopiranje
clipboard-message-cut = { " " } za izrezivanje
clipboard-message-paste = { " " } za lijepljenje
error-canvas-reload = Nije moguće ponovno učitavanje s rendererom platna kada je renderer platna već u upotrebi.
error-file-protocol =
    Čini se da koristite Ruffle na protokolu "file:".
    Ovo ne radi jer preglednici blokiraju mnoge značajke iz sigurnosnih razloga.
    Umjesto toga, pozivamo vas da postavite lokalni poslužitelj ili koristite web demo ili desktop aplikaciju.
error-javascript-config =
    Ruffle je naišao na veliki problem zbog netočne konfiguracije JavaScripta.
    Ako ste administrator poslužitelja, pozivamo vas da provjerite detalje pogreške kako biste saznali koji je parametar uzrok problema. Također možete konzultirati Ruffle wiki za pomoć.
error-wasm-not-found =
    Ruffle nije uspio učitati potrebnu komponentu datoteke ".wasm".
    Ako ste administrator poslužitelja, provjerite je li datoteka ispravno prenesena.
    Ako se problem nastavi, možda ćete morati upotrijebiti postavku "publicPath": za pomoć se obratite Ruffle wikiju.
error-wasm-mime-type =
    Ruffle je naišao na ozbiljan problem prilikom pokušaja inicijalizacije.
    Ovaj web poslužitelj ne poslužuje ".wasm" datoteke s ispravnom MIME vrstom.
    Ako ste administrator poslužitelja, obratite se Ruffle wiki stranici za pomoć.
error-invalid-swf =
    Ruffle ne može analizirati traženu datoteku.
    Najvjerojatniji razlog je taj što tražena datoteka nije valjani SWF.
error-swf-fetch =
    Ruffle nije uspio učitati Flash SWF datoteku.
    Najvjerojatniji razlog je taj što datoteka više ne postoji, pa Ruffle nema što učitati.
    Pokušajte se obratiti administratoru web-mjesta za pomoć.
error-swf-cors =
    Ruffle nije uspio učitati Flash SWF datoteku.
    Pristup dohvaćanju vjerojatno je blokiran pravilom CORS.
    Ako ste administrator poslužitelja, za pomoć se obratite Ruffle wikiju.
error-wasm-cors =
    Ruffle nije uspio učitati potrebnu komponentu datoteke ".wasm".
    Pristup dohvaćanju vjerojatno je blokiran CORS pravilom.
    Ako ste administrator poslužitelja, za pomoć se obratite Ruffle wikiju.
error-wasm-invalid =
    Ruffle je naišao na ozbiljan problem prilikom pokušaja inicijalizacije.
    Čini se da ovoj stranici nedostaju ili su datoteke nevažeće za pokretanje Rufflea.
    Ako ste administrator poslužitelja, za pomoć se obratite Ruffle wikiju.
error-wasm-download =
    Ruffle je naišao na ozbiljan problem prilikom pokušaja inicijalizacije.
    To se često može samo riješiti, pa možete pokušati ponovno učitati stranicu.
    U suprotnom, obratite se administratoru web-mjesta.
error-wasm-disabled-on-edge =
    Ruffle nije uspio učitati potrebnu komponentu datoteke ".wasm".
    Da biste to riješili, pokušajte otvoriti postavke preglednika, kliknuti "Privatnost, pretraživanje i usluge", pomaknuti se prema dolje i isključiti "Poboljšajte sigurnost na webu".
    To će omogućiti vašem pregledniku da učita potrebne datoteke ".wasm".
    Ako se problem nastavi, možda ćete morati koristiti drugi preglednik.
error-wasm-unsupported-browser =
    Preglednik koji koristite ne podržava WebAssembly ekstenzije koje su potrebne za rad Rufflea.
    Molimo prebacite se na podržani preglednik.
    Popis podržanih preglednika možete pronaći na Wiki stranici.
error-javascript-conflict =
    Ruffle je naišao na ozbiljan problem prilikom pokušaja inicijalizacije.
    Čini se da ova stranica koristi JavaScript kod koji je u sukobu s Ruffleom.
    Ako ste administrator poslužitelja, pozivamo vas da pokušate učitati datoteku na praznoj stranici.
error-javascript-conflict-outdated = Također možete pokušati prenijeti noviju verziju Rufflea koja bi mogla zaobići problem (trenutna verzija je zastarjela: { $buildDate }).
error-csp-conflict =
    Ruffle je naišao na ozbiljan problem prilikom pokušaja inicijalizacije.
    Pravila sigurnosti sadržaja ovog web poslužitelja ne dopuštaju pokretanje potrebne komponente ".wasm".
    Ako ste administrator poslužitelja, za pomoć se obratite Ruffle wikiju.
error-url-invalid =
    Ruffle nije uspio učitati Flash SWF datoteku.
    Najvjerojatniji razlog je taj što je Ruffleu proslijeđen nevažeći URL za SWF datoteku.
error-unknown =
    Ruffle je naišao na ozbiljan problem prilikom pokušaja prikaza ovog Flash sadržaja.
    { $outdated ->
    [true] Ako ste administrator poslužitelja, pokušajte prenijeti noviju verziju Rufflea (trenutna verzija je zastarjela: { $buildDate }).
    *[false] Ovo se ne bi trebalo događati, pa bismo vam bili jako zahvalni ako biste prijavili grešku!
    }
`,"save-manager.ftl":`save-delete-prompt = Jeste li sigurni da želite izbrisati ovu spremljenu datoteku?
save-reload-prompt =
    Jedini način da { $action ->
    [delete] izbrišete
    *[replace] zamijenite
    } ovu datoteku za spremanje bez potencijalnog sukoba jest ponovno učitavanje ovog sadržaja. Želite li ipak nastaviti?
save-download = Preuzmite
save-replace = Zamijeni
save-delete = Izbriši
save-backup-all = Preuzmi sve spremljene datoteke
`,"volume-controls.ftl":`volume-controls-mute = Isključi zvuk
volume-controls-unmute = Uključi zvuk
`},"hu-HU":{"context_menu.ftl":`context-menu-download-swf = SWF fájl letöltése
context-menu-copy-debug-info = Hibakeresési információk másolása
context-menu-open-save-manager = Mentéskezelő megnyitása
context-menu-about-ruffle =
    { $flavor ->
        [extension] A Ruffle kiegészítő ({ $version }) névjegye
       *[other] A Ruffle ({ $version }) névjegye
    }
context-menu-hide = Ezen menü elrejtése
context-menu-exit-fullscreen = Kilépés a teljes képernyőből
context-menu-enter-fullscreen = Váltás teljes képernyőre
context-menu-volume-controls = Hangerőszabályzó
`,"messages.ftl":`message-cant-embed =
    A Ruffle nem tudta futtatni az oldalba ágyazott Flash tartalmat.
    A probléma kikerüléséhez megpróbálhatod megnyitni a fájlt egy külön lapon.
message-restored-from-bfcache =
    A böngésző ezt a Flash tartalmat egy korábbi munkamenetből állította vissza.
    A tiszta induláshoz frissítse az oldalt.
panic-title = Valami baj történt :(
more-info = További információ
run-anyway = Futtatás mégis
continue = Folytatás
report-bug = Hiba jelentése
update-ruffle = Ruffle frissítése
ruffle-demo = Webes demó
ruffle-desktop = Asztali alkalmazás
ruffle-wiki = Ruffle Wiki megnyitása
enable-hardware-acceleration = Úgy tűnik, a hardveres gyorsítás ki van kapcsolva. Bár a Ruffle működhet, nagyon lassú lehet. Az alábbi hivatkozást követve megtudhatod, hogyan engedélyezd a hardveres gyorsítást:
enable-hardware-acceleration-link = GYIK - Chrome hardveres gyorsítás
view-error-details = Hiba részletei
open-in-new-tab = Megnyitás új lapon
click-to-unmute = Kattints a némítás feloldásához
clipboard-message-title = Másolás és beíllesztés a Ruffle-ben
clipboard-message-description =
    { $variant ->
       *[unsupported] A böngésződ nem támogatja a vágólaphoz való teljes hozzáférést,
        [access-denied] A vágólaphoz való hozzáférés el lett utasítva,
    } de mindig használhatod ezeket a gyorsbillentyűket helyette:
clipboard-message-copy = { " " } másoláshoz
clipboard-message-cut = { " " } kivágáshoz
clipboard-message-paste = { " " } beillesztéshez
error-canvas-reload = Újratöltés a canvas megjelenítővel nem lehetséges, ha már az van használatban.
error-file-protocol =
    Úgy tűnik, a Ruffle-t a "file:" protokollon futtatod.
    Ez nem működik, mivel így a böngészők biztonsági okokból számos funkció működését letiltják.
    Ehelyett azt ajánljuk hogy indíts egy helyi kiszolgálót, vagy használd a webes demót vagy az asztali alkalmazást.
error-javascript-config =
    A Ruffle komoly problémába ütközött egy helytelen JavaScript-konfiguráció miatt.
    Ha a szerver rendszergazdája vagy, kérjük, ellenőrizd a hiba részleteit, hogy megtudd, melyik paraméter a hibás.
    A Ruffle wikiben is találhatsz ehhez segítséget.
error-wasm-not-found =
    A Ruffle nem tudta betölteni a szükséges ".wasm" összetevőt.
    Ha a szerver rendszergazdája vagy, kérjük ellenőrizd, hogy a fájl megfelelően lett-e feltöltve.
    Ha a probléma továbbra is fennáll, előfordulhat, hogy a "publicPath" beállítást kell használnod: segítségért keresd fel a Ruffle wikit.
error-wasm-mime-type =
    A Ruffle komoly problémába ütközött az inicializálás során.
    Ez a webszerver a ".wasm" fájlokat nem a megfelelő MIME-típussal szolgálja ki.
    Ha a szerver rendszergazdája vagy, kérjük, keresd fel a Ruffle wikit segítségért.
error-invalid-swf =
    A Ruffle nem tudta értelmezni a kért fájlt.
    Ennek a legvalószínűbb oka az, hogy a kért fájl nem érvényes SWF.
error-swf-fetch =
    A Ruffle nem tudta betölteni a Flash SWF fájlt.
    A legvalószínűbb ok az, hogy a fájl már nem létezik, így a Ruffle számára nincs mit betölteni.
    Próbáld meg felvenni a kapcsolatot a webhely rendszergazdájával segítségért.
error-swf-cors =
    A Ruffle nem tudta betölteni a Flash SWF fájlt.
    A lekéréshez való hozzáférést valószínűleg letiltotta a CORS-házirend.
    Ha a szerver rendszergazdája vagy, kérjük, keresd fel a Ruffle wikit segítségért.
error-wasm-cors =
    A Ruffle nem tudta betölteni a szükséges ".wasm" összetevőt.
    A lekéréshez való hozzáférést valószínűleg letiltotta a CORS-házirend.
    Ha a szerver rendszergazdája vagy, kérjük keresd fel a Ruffle wikit segítségért.
error-wasm-invalid =
    A Ruffle komoly problémába ütközött az inicializálás során.
    Úgy tűnik, hogy ezen az oldalon hiányoznak vagy hibásak a Ruffle futtatásához szükséges fájlok.
    Ha a szerver rendszergazdája vagy, kérjük keresd fel a Ruffle wikit segítségért.
error-wasm-download =
    A Ruffle komoly problémába ütközött az inicializálás során.
    Ez gyakran magától megoldódik, ezért megpróbálhatod újratölteni az oldalt.
    Ellenkező esetben fordulj a webhely rendszergazdájához.
error-wasm-disabled-on-edge =
    A Ruffle nem tudta betölteni a szükséges ".wasm" összetevőt.
    A probléma megoldásához nyisd meg a böngésző beállításait, kattints az „Adatvédelem, keresés és szolgáltatások” elemre, görgess le, és kapcsold ki a „Fokozott biztonság a weben” opciót.
    Ez lehetővé teszi a böngésző számára, hogy betöltse a szükséges ".wasm" fájlokat.
    Ha a probléma továbbra is fennáll, lehet, hogy másik böngészőt kell használnod.
error-wasm-unsupported-browser =
    Az általad használt böngésző nem támogatja a Ruffle futtatásához szükséges WebAssembly kiegészítéseket.
    Kérlek, válts egy támogatott böngészőre.
    A támogatott böngészők listáját a Wikin találod.
error-javascript-conflict =
    A Ruffle komoly problémába ütközött az inicializálás során.
    Úgy tűnik, ez az oldal olyan JavaScript-kódot használ, amely ütközik a Ruffle-lel.
    Ha a kiszolgáló rendszergazdája vagy, kérjük, próbáld meg a fájlt egy üres oldalon betölteni.
error-javascript-conflict-outdated = Megpróbálhatod továbbá feltölteni a Ruffle egy újabb verzióját is, amely megkerülheti a problémát (a jelenlegi elavult: { $buildDate }).
error-csp-conflict =
    A Ruffle komoly problémába ütközött az inicializálás során.
    A kiszolgáló tartalombiztonsági házirendje nem teszi lehetővé a szükséges „.wasm” összetevők futtatását.
    Ha a szerver rendszergazdája vagy, kérjük, keresd fel a Ruffle wikit segítségért.
error-unknown =
    A Ruffle komoly problémába ütközött, miközben megpróbálta megjeleníteni ezt a Flash-tartalmat.
    { $outdated ->
        [true] Ha a szerver rendszergazdája vagy, kérjük, próbáld meg feltölteni a Ruffle egy újabb verzióját (a jelenlegi elavult: { $buildDate }).
       *[false] Ennek nem lett volna szabad megtörténnie, ezért nagyon hálásak lennénk, ha jeleznéd a hibát!
    }
`,"save-manager.ftl":`save-delete-prompt = Biztosan törölni akarod ezt a mentést?
save-reload-prompt =
    Ennek a mentésnek az esetleges konfliktus nélküli { $action ->
        [delete] törléséhez
       *[replace] cseréjéhez
    } újra kell tölteni a tartalmat. Mégis szeretnéd folytatni?
save-download = Letöltés
save-replace = Csere
save-delete = Törlés
save-backup-all = Az összes fájl letöltése
`,"volume-controls.ftl":`volume-controls-mute = Némítás
volume-controls-unmute = Némítás feloldása
`},"id-ID":{"context_menu.ftl":`context-menu-download-swf = Unduh SWF
context-menu-copy-debug-info = Salin info debug
context-menu-open-save-manager = Buka Manager Save
context-menu-about-ruffle =
    { $flavor ->
        [extension] Tentang Ekstensi Ruffle ({ $version })
       *[other] Tentang Ruffle ({ $version })
    }
context-menu-hide = Sembunyikan Menu ini
context-menu-exit-fullscreen = Keluar dari layar penuh
context-menu-enter-fullscreen = Masuk mode layar penuh
context-menu-volume-controls = Pengaturan Volume
`,"messages.ftl":`message-cant-embed =
    Ruffle tidak dapat menjalankan Flash yang disematkan di halaman ini.
    Anda dapat mencoba membuka berkas di tab terpisah, untuk menghindari masalah ini.
panic-title = Terjadi kesalahan :(
more-info = Info lebih lanjut
run-anyway = Jalankan
continue = Lanjutkan
report-bug = Laporkan Bug
update-ruffle = Perbarui Ruffle
ruffle-demo = Demo Web
ruffle-desktop = Aplikasi Desktop
ruffle-wiki = Kunjungi Wiki Ruffle
view-error-details = Tunjukan Detail Error
open-in-new-tab = Buka di Tab Baru
click-to-unmute = Tekan untuk menyalakan suara
clipboard-message-title = Menyalin dan Menempel di Ruffle
clipboard-message-copy = { " " } untuk menyalin
clipboard-message-cut = { " " } untuk memotong
clipboard-message-paste = { " " } untuk menempel
error-file-protocol =
    Sepertinya anda menjalankan Ruffle di protokol "file:".
    Ini tidak berfungsi karena browser memblokir fitur ini dengan alasan keamanan.
    Sebagai gantinya, kami mengajak anda untuk membuat server lokal, menggunakan demo web atau aplikasi desktop.
error-javascript-config =
    Ruffle mengalami masalah besar karena konfigurasi JavaScript yang salah.
    Jika Anda adalah administrator server ini, kami mengajak Anda untuk memeriksa detail kesalahan untuk mengetahui parameter mana yang salah.
    Anda juga dapat membaca wiki Ruffle untuk mendapatkan bantuan.
error-wasm-not-found =
    Ruffle gagal memuat komponen berkas ".wasm" yang diperlukan.
    Jika Anda adalah administrator server ini, pastikan berkas telah diunggah dengan benar.
    Jika masalah terus berlanjut, Anda mungkin perlu menggunakan pengaturan "publicPath": silakan baca wiki Ruffle untuk mendapatkan bantuan.
error-wasm-mime-type =
    Ruffle mengalami masalah ketika mencoba melakukan inisialisasi.
    Server web ini tidak melayani berkas ".wasm" dengan tipe MIME yang benar.
    Jika Anda adalah administrator server ini, silakan baca wiki Ruffle untuk mendapatkan bantuan.
error-invalid-swf =
    Ruffle tidak dapat membaca berkas yang diminta.
    Kemungkinan terbesar berkas yang diminta bukan berkas SWF valid.
error-swf-fetch =
    Ruffle gagal memuat berkas SWF Flash.
    Kemungkinan berkas tersebut sudah tidak ada, sehingga tidak dapat dimuat oleh Ruffle.
    Coba hubungi administrator situs web ini untuk mendapatkan bantuan.
error-swf-cors =
    Ruffle gagal memuat berkas SWF Flash.
    Akses untuk memuat kemungkinan telah diblokir oleh kebijakan CORS.
    Jika Anda adalah administrator server ini, silakan baca wiki Ruffle untuk mendapatkan bantuan.
error-wasm-cors =
    Ruffle gagal memuat komponen berkas ".wasm" yang diperlukan.
    Akses untuk mengambil kemungkinan telah diblokir oleh kebijakan CORS.
    Jika Anda adalah administrator server ini, silakan baca wiki Ruffle untuk mendapatkan bantuan.
error-wasm-invalid =
    Ruffle mengalami masalah besar ketika mencoba melakukan inisialisasi.
    Sepertinya halaman ini memiliki berkas yang hilang atau tidak valid untuk menjalankan Ruffle.
    Jika Anda adalah administrator server ini, silakan baca wiki Ruffle untuk mendapatkan bantuan.
error-wasm-download =
    Ruffle mengalami masalah besar ketika mencoba melakukan inisialisasi.
    Hal ini sering kali dapat teratasi dengan sendirinya, sehingga Anda dapat mencoba memuat ulang halaman.
    Jika tidak, silakan hubungi administrator situs web ini.
error-wasm-disabled-on-edge =
    Ruffle gagal memuat komponen berkas ".wasm" yang diperlukan.
    Untuk mengatasinya, coba buka pengaturan peramban Anda, klik "Privasi, pencarian, dan layanan", turun ke bawah, dan matikan "Tingkatkan keamanan Anda di web".
    Ini akan memungkinkan browser Anda memuat berkas ".wasm" yang diperlukan.
    Jika masalah berlanjut, Anda mungkin harus menggunakan browser yang berbeda.
error-javascript-conflict =
    Ruffle mengalami masalah besar ketika mencoba melakukan inisialisasi.
    Sepertinya situs web ini menggunakan kode JavaScript yang bertentangan dengan Ruffle.
    Jika Anda adalah administrator server ini, kami mengajak Anda untuk mencoba memuat berkas pada halaman kosong.
error-javascript-conflict-outdated = Anda juga dapat mencoba mengunggah versi Ruffle yang lebih baru yang mungkin dapat mengatasi masalah ini (versi saat ini sudah kedaluwarsa: { $buildDate }).
error-csp-conflict =
    Ruffle mengalami masalah besar ketika mencoba melakukan inisialisasi.
    Kebijakan Keamanan Konten server web ini tidak mengizinkan komponen ".wasm" yang diperlukan untuk dijalankan.
    Jika Anda adalah administrator server ini, silakan baca wiki Ruffle untuk mendapatkan bantuan.
error-unknown =
    Ruffle mengalami masalah besar saat menampilkan konten Flash ini.
    { $outdated ->
        [true] Jika Anda administrator server ini, cobalah untuk mengganti versi Ruffle yang lebih baru (versi saat ini sudah kedaluwarsa: { $buildDate }).
       *[false] Hal ini seharusnya tidak terjadi, jadi kami sangat menghargai jika Anda dapat melaporkan bug ini!
    }
`,"save-manager.ftl":`save-delete-prompt = Anda yakin ingin menghapus berkas ini?
save-reload-prompt =
    Satu-satunya cara untuk { $action ->
        [delete] menghapus
       *[replace] mengganti
    } berkas penyimpanan ini tanpa potensi konflik adalah dengan memuat ulang konten ini. Apakah Anda ingin melanjutkannya?
save-download = Unduh
save-replace = Ganti
save-delete = Hapus
save-backup-all = Unduh semua berkas penyimpanan
`,"volume-controls.ftl":`volume-controls-mute = Bisukan
volume-controls-unmute = Bunyikan
`},"it-IT":{"context_menu.ftl":`context-menu-download-swf = Scarica SWF
context-menu-copy-debug-info = Copia informazioni di debug
context-menu-open-save-manager = Apri gestione salvataggi
context-menu-about-ruffle =
    { $flavor ->
        [extension] Informazioni su Ruffle Extension ({ $version })
       *[other] Informazioni su Ruffle ({ $version })
    }
context-menu-hide = Nascondi questo menu
context-menu-exit-fullscreen = Esci dallo schermo intero
context-menu-enter-fullscreen = Entra a schermo intero
context-menu-volume-controls = Controlli volume
`,"messages.ftl":`message-cant-embed =
    Ruffle non è stato in grado di eseguire il Flash incorporato in questa pagina.
    Puoi provare ad aprire il file in una scheda separata, per evitare questo problema.
message-restored-from-bfcache =
    Il tuo browser ha ripristinato il contenuto del Flash da una sessione precedente.
    Per iniziare da capo, ricarica la pagina.
panic-title = Qualcosa è andato storto :(
more-info = Maggiori informazioni
run-anyway = Esegui comunque
continue = Continua
report-bug = Segnala un bug
update-ruffle = Aggiorna Ruffle
ruffle-demo = Demo web
ruffle-desktop = Applicazione desktop
ruffle-wiki = Visualizza la wiki di Ruffle
enable-hardware-acceleration = Sembra che l'accelerazione hardware sia disabilitata. Sebbene Ruffle possa funzionare, potrebbe essere molto lento. Puoi scoprire come abilitare l'accelerazione hardware seguendo il link seguente:
enable-hardware-acceleration-link = FAQ - Accelerazione hardware di Chrome
view-error-details = Visualizza dettagli errore
open-in-new-tab = Apri in una nuova scheda
click-to-unmute = Clicca per riattivare l'audio
clipboard-message-title = Copiando e incollando su Ruffle
clipboard-message-description =
    { $variant ->
      *[unsupported] Il tuo browser non ha supporto per accesso completo degli appunti,
       [access-denied] Accesso agli appunti e stato negato,
    } ma puoi sempre usare le scorciatoie al loro posto:
clipboard-message-copy = { " " } per copiare
clipboard-message-cut = { " " } per tagliare
clipboard-message-paste = { " " } per incollare
error-canvas-reload = Impossibile ricaricare con il canvas renderer quando è in uso.
error-file-protocol =
    Sembra che tu stia eseguendo Ruffle sul protocollo "file:".
    Questo non funziona come browser blocca molte funzionalità di lavoro per motivi di sicurezza.
    Invece, ti invitiamo a configurare un server locale o a utilizzare la demo web o l'applicazione desktop.
error-javascript-config =
    Ruffle ha incontrato un problema importante a causa di una configurazione JavaScript non corretta.
    Se sei l'amministratore del server, ti invitiamo a controllare i dettagli dell'errore per scoprire quale parametro è in errore.
    Puoi anche consultare la wiki di Ruffle per aiuto.
error-wasm-not-found =
    Ruffle non è riuscito a caricare il componente di file ".wasm".
    Se sei l'amministratore del server, assicurati che il file sia stato caricato correttamente.
    Se il problema persiste, potrebbe essere necessario utilizzare l'impostazione "publicPath": si prega di consultare la wiki di Ruffle per aiuto.
error-wasm-mime-type =
    Ruffle ha incontrato un problema importante durante il tentativo di inizializzazione.
    Questo server web non serve ".wasm" file con il tipo MIME corretto.
    Se sei l'amministratore del server, consulta la wiki di Ruffle per aiuto.
error-invalid-swf =
    Ruffle non può leggere il file richiesto.
    La ragione più probabile è che il file non è un SWF valido.
error-swf-fetch =
    Ruffle non è riuscito a caricare il file Flash SWF.
    La ragione più probabile è che il file non esiste più, quindi non c'è nulla che Ruffle possa caricare.
    Prova a contattare l'amministratore del sito web per aiuto.
error-swf-cors =
    Ruffle non è riuscito a caricare il file SWF Flash.
    L'accesso al recupero probabilmente è stato bloccato dalla politica CORS.
    Se sei l'amministratore del server, consulta la wiki di Ruffle per ricevere aiuto.
error-wasm-cors =
    Ruffle non è riuscito a caricare il componente di file ".wasm".
    L'accesso al recupero probabilmente è stato bloccato dalla politica CORS.
    Se sei l'amministratore del server, consulta la wiki di Ruffle per ricevere aiuto.
error-wasm-invalid =
    Ruffle ha incontrato un problema importante durante il tentativo di inizializzazione.
    Sembra che questa pagina abbia file mancanti o non validi per l'esecuzione di Ruffle.
    Se sei l'amministratore del server, consulta la wiki di Ruffle per ricevere aiuto.
error-wasm-download =
    Ruffle ha incontrato un problema importante durante il tentativo di inizializzazione.
    Questo può spesso risolversi da solo, quindi puoi provare a ricaricare la pagina.
    Altrimenti, contatta l'amministratore del sito.
error-wasm-disabled-on-edge =
    Ruffle non ha caricato il componente di file ".wasm" richiesto.
    Per risolvere il problema, prova ad aprire le impostazioni del tuo browser, facendo clic su "Privacy, ricerca e servizi", scorrendo verso il basso e disattivando "Migliora la tua sicurezza sul web".
    Questo permetterà al tuo browser di caricare i file ".wasm" richiesti.
    Se il problema persiste, potresti dover usare un browser diverso.
error-wasm-unsupported-browser =
    Il browser che stai usando non ha supporto per l'estensione WebAssembly che Ruffle richiede per funzionare.
    Per favore cambi con un browser supportato.
    Puoi trovare una lista di browser supportati nella Wiki.
error-javascript-conflict =
    Ruffle ha riscontrato un problema importante durante il tentativo di inizializzazione.
    Sembra che questa pagina utilizzi il codice JavaScript che è in conflitto con Ruffle.
    Se sei l'amministratore del server, ti invitiamo a provare a caricare il file su una pagina vuota.
error-javascript-conflict-outdated = Puoi anche provare a caricare una versione più recente di Ruffle che potrebbe aggirare il problema (l'attuale build è obsoleta: { $buildDate }).
error-csp-conflict =
    Ruffle ha incontrato un problema importante durante il tentativo di inizializzare.
    La Politica di Sicurezza dei Contenuti di questo server web non consente l'impostazione richiesta". asm" componente da eseguire.
    Se sei l'amministratore del server, consulta la Ruffle di wiki per aiuto.
error-url-invalid =
    Ruffle non è riuscito a caricare il file Flash SWF.
    La ragione più probabile è che un URL non valido per il file SWF è stato passato a Ruffle.
error-unknown =
    Ruffle ha incontrato un problema importante durante il tentativo di visualizzare questo contenuto Flash.
    { $outdated ->
        [true] Se sei l'amministratore del server, prova a caricare una versione più recente di Ruffle (la versione attuale è obsoleta: { $buildDate }).
       *[false] Questo non dovrebbe accadere, quindi ci piacerebbe molto se si potesse inviare un bug!
    }
`,"save-manager.ftl":`save-delete-prompt = Sei sicuro di voler eliminare questo file di salvataggio?
save-reload-prompt =
    L'unico modo per { $action ->
        [delete] delete
       *[replace] replace
    } questo salvataggio file senza potenziali conflitti è quello di ricaricare questo contenuto. Volete continuare comunque?
save-download = Scarica
save-replace = Sostituisci
save-delete = Elimina
save-backup-all = Scarica tutti i file di salvataggio
`,"volume-controls.ftl":`volume-controls-mute = Silenzia
volume-controls-unmute = Riattiva l'audio
`},"ja-JP":{"context_menu.ftl":`context-menu-download-swf = .swfをダウンロード
context-menu-copy-debug-info = デバッグ情報をコピー
context-menu-open-save-manager = セーブマネージャーを開く
context-menu-about-ruffle =
    { $flavor ->
        [extension] Ruffle拡張機能について ({ $version })
       *[other] Ruffleについて ({ $version })
    }
context-menu-hide = メニューを隠す
context-menu-exit-fullscreen = フルスクリーンを終了
context-menu-enter-fullscreen = フルスクリーンにする
context-menu-volume-controls = 音量調節
`,"messages.ftl":`message-cant-embed =
    Ruffleはこのページに埋め込まれた Flash を実行できませんでした。
    別のタブでファイルを開くことで、この問題を解決できるかもしれません。
message-restored-from-bfcache =
    ブラウザは、前回のセッションからFlashコンテンツを復元しました。
    最初から開始するには、ページを再読み込みしてください。
panic-title = エラーが発生しました :(
more-info = 詳細情報
run-anyway = とにかく実行する
continue = 続行
report-bug = バグを報告
update-ruffle = Ruffleを更新
ruffle-demo = Webデモ
ruffle-desktop = デスクトップアプリ
ruffle-wiki = Ruffle Wikiを閲覧
enable-hardware-acceleration = ハードウェア アクセラレーションが無効になっているようです。Ruffle は動作するかもしれませんが、非常に遅くなる可能性があります。ハードウェア アクセラレーションを有効にする方法については、以下のリンクを参照してください。
enable-hardware-acceleration-link = よくある質問 - Chromeのハードウェア アクセラレーション
view-error-details = エラーの詳細を表示
open-in-new-tab = 新しいタブで開く
click-to-unmute = クリックでミュートを解除
clipboard-message-title = Ruffleでのコピーと貼り付け
clipboard-message-description =
    { $variant ->
       *[unsupported] お使いのブラウザはクリップボードへのフルアクセスをサポートしていません。
        [access-denied] クリップボードへのアクセスが拒否されました。
    } 代わりに、以下のショートカットを利用できます:
clipboard-message-copy = { " " } : コピー
clipboard-message-cut = { " " } : 切り取り
clipboard-message-paste = { " " } : 貼り付け
error-canvas-reload = canvasレンダラ使用中のため、canvasレンダラによる再読み込みはできません。
error-file-protocol =
    Ruffleを"file:"プロトコルで使用しているようです。
    ブラウザはセキュリティ上の理由から多くの機能を制限しているため、正しく動作しません。
    ローカルサーバーをセットアップするか、ウェブデモまたはデスクトップアプリをご利用ください。
error-javascript-config =
    JavaScriptの設定が正しくないため、Ruffleで問題が発生しました。
    サーバー管理者の方は、エラーの詳細から、どのパラメーターに問題があるのかを確認してください。
    Ruffleのwikiを参照することで、解決方法が見つかるかもしれません。
error-wasm-not-found =
    Ruffleは、必要な「.wasm」ファイルコンポーネントの読み込みに失敗しました。
    サーバーの管理者は、ファイルが正しくアップロードされているか確認をしてください。問題が解決しない場合は、「publicPath」の設定が必要かもしれません。Ruffleのwikiを参照してください。
error-wasm-mime-type =
    Ruffleの初期化中に大きな問題が発生しました。
    このWebサーバーは「.wasm」ファイルを正しいMIMEタイプで提供していません。
    サーバーの管理者は、Ruffleのwikiを参照してください。
error-invalid-swf =
    Ruffle はリクエストされたファイルのパースに失敗しました。
    最も考えられる原因は、ファイルが有効な SWF でないことです。
error-swf-fetch =
    RuffleがFlash SWFファイルの読み込みに失敗しました。
    読み込むべきファイルが既に存在していないことが原因である可能性が高いです。
    Webサイトの管理者にお問い合わせください。
error-swf-cors =
    RuffleはSWFファイルの読み込みに失敗しました。
    CORSポリシーの設定により、fetchへのアクセスがブロックされている可能性があります。
    サーバー管理者の方は、Ruffleのwikiを参照してください。
error-wasm-cors =
    Ruffleに必要となる「.wasm」ファイルコンポーネントの読み込みに失敗しました。
    CORSポリシーによってfetchへのアクセスがブロックされている可能性があります。
    サーバーの管理者は、Ruffle wikiを参照してください。
error-wasm-invalid =
    Ruffleの初期化時に重大な問題が発生しました。
    このページにはRuffleを実行するためのファイルが存在しないか、無効なファイルがあるかもしれません。
    サーバーの管理者は、Ruffleのwikiを参照してください。
error-wasm-download =
    Ruffleの初期化時に重大な問題が発生しました。
    この問題は自然に解決する場合があるため、ページの再読み込みを試してください。
    それでも解決しない場合は、Webサイトの管理者にお問い合わせください。
error-wasm-disabled-on-edge =
    Ruffleに必要となる「.wasm」ファイルコンポーネントの読み込みに失敗しました。
    問題解決のため、ブラウザーの設定画面から、「プライバシー、検索、サービス」をクリックし、下にスクロールして「Web上のセキュリティを強化する」をオフにしてみてください。
    必要となる「.wasm」ファイルの読み込みが許可されます。
    それでも問題が解決しない場合、別のブラウザーを使用する必要があるかもしれません。
error-wasm-unsupported-browser =
    現在使用中のブラウザは、Ruffleの動作に必要なWebAssembly拡張をサポートしていません。
    サポートされているブラウザをご利用ください。
    サポートされているブラウザ一覧は、Wikiに記載されています。
error-javascript-conflict =
    Ruffleの初期化時に重大な問題が発生しました。
    このページではRuffleと競合するJavaScriptコードが使用されているかもしれません。
    サーバーの管理者は、空白のページでファイルを読み込みし直してみてください。
error-javascript-conflict-outdated = 新しいバージョンのRuffleをアップロードすることで、この問題を回避できる可能性があります。(現在のビルドは古い物です:{ $buildDate })
error-csp-conflict =
    Ruffleの初期化時に重大な問題が発生しました。
    このWebサーバーのコンテンツセキュリティポリシーが実行に必要となる「.wasm」コンポーネントの実行を許可していません。
    サーバーの管理者は、Ruffleのwikiを参照してください。
error-url-invalid =
    RuffleはSWFファイルの読み込みに失敗しました。
    Ruffleに渡されたURLが無効であることが原因かもしれません。
error-unknown =
    Flashコンテンツを表示する際にRuffleで問題が発生しました。
    { $outdated ->
        [true] 現在使用しているビルドは最新ではないため、サーバー管理者の方は、最新版のRuffleに更新してみてください(現在利用中のビルド: { $buildDate })。
       *[false] 想定外の問題なので、バグとして報告していただけると嬉しいです!
    }
`,"save-manager.ftl":`save-delete-prompt = このセーブファイルを削除してもよろしいですか?
save-reload-prompt =
    セーブファイルを競合の可能性なく { $action ->
        [delete] 削除する
       *[replace] 置き換える
    } ために、このコンテンツを再読み込みすることを推奨します。続行しますか？
save-download = ダウンロード
save-replace = 置き換え
save-delete = 削除
save-backup-all = すべてのセーブファイルをダウンロード
`,"volume-controls.ftl":`volume-controls-mute = ミュート
volume-controls-unmute = ミュート解除
`},"ko-KR":{"context_menu.ftl":`context-menu-download-swf = SWF 다운로드
context-menu-copy-debug-info = 디버그 정보 복사
context-menu-open-save-manager = 저장 관리자 열기
context-menu-about-ruffle =
    { $flavor ->
        [extension] Ruffle 확장 프로그램 정보 ({ $version })
       *[other] Ruffle 정보 ({ $version })
    }
context-menu-hide = 이 메뉴 숨기기
context-menu-exit-fullscreen = 전체화면 나가기
context-menu-enter-fullscreen = 전체화면으로 열기
context-menu-volume-controls = 음량 조절
`,"messages.ftl":`message-cant-embed = Ruffle이 이 페이지에 포함된 플래시를 실행할 수 없었습니다. 별도의 탭에서 파일을 열어봄으로서 이 문제를 해결할 수 있습니다.
message-restored-from-bfcache =
    브라우저가 이전 세션에서 플래시 콘텐츠를 복원했습니다.
    새로 시작하려면 페이지를 새로 고침하세요.
panic-title = 문제가 발생했습니다 :(
more-info = 추가 정보
run-anyway = 그래도 실행하기
continue = 계속하기
report-bug = 버그 제보
update-ruffle = Ruffle 업데이트
ruffle-demo = 웹 데모
ruffle-desktop = 데스크톱 애플리케이션
ruffle-wiki = Ruffle 위키 보기
enable-hardware-acceleration = 하드웨어 가속이 비활성화되어 있는 것 같습니다. Ruffle은 계속 작동하지만 매우 느릴 수 있습니다. 아래 링크를 참고하여 하드웨어 가속을 활성화하는 방법을 찾아보세요:
enable-hardware-acceleration-link = FAQ - 크롬 하드웨어 가속
view-error-details = 오류 세부 정보 보기
open-in-new-tab = 새 탭에서 열기
click-to-unmute = 클릭하여 음소거 해제
clipboard-message-title = Ruffle에서 복사하고 붙여넣기
clipboard-message-description =
    { $variant ->
       *[unsupported] 이 브라우저는 클립보드 액세스를 지원하지 않습니다,
        [access-denied] 클립보드 액세스가 거절되었습니다,
    } 하지만 다음 단축키를 대신 사용할 수 있습니다:
clipboard-message-copy = { " " } 복사
clipboard-message-cut = { " " } 잘라내기
clipboard-message-paste = { " " } 붙여넣기
error-canvas-reload = 캔버스 렌더러가 이미 사용 중인 경우 캔버스 렌더러로 다시 로드할 수 없습니다.
error-file-protocol =
    Ruffle을 "file:" 프로토콜에서 실행하고 있는 것으로 보입니다.
    브라우저에서는 이 프로토콜을 보안상의 이유로 많은 기능을 작동하지 않게 차단하므로 이 방법은 작동하지 않습니다.
    대신, 로컬 서버를 직접 열어서 설정하거나 웹 데모 또는 데스크톱 애플리케이션을 사용하시기 바랍니다.
error-javascript-config =
    잘못된 자바스크립트 설정으로 인해 Ruffle에서 중대한 문제가 발생했습니다.
    만약 당신이 서버 관리자인 경우, 오류 세부사항을 확인하여 어떤 매개변수가 잘못되었는지 알아보세요.
    또는 Ruffle 위키를 통해 도움을 받아 볼 수도 있습니다.
error-wasm-not-found =
    Ruffle이 ".wasm" 필수 파일 구성요소를 로드하지 못했습니다.
    만약 당신이 서버 관리자라면 파일이 올바르게 업로드되었는지 확인하세요.
    문제가 지속된다면 "publicPath" 옵션을 사용해야 할 수도 있습니다: Ruffle 위키를 참조하여 도움을 받으세요.
error-wasm-mime-type =
    Ruffle이 초기화를 시도하는 동안 중대한 문제가 발생했습니다.
    이 웹 서버는 올바른 MIME 유형의 ".wasm" 파일을 제공하지 않습니다.
    만약 당신이 서버 관리자라면 Ruffle 위키를 통해 도움을 받으세요.
error-invalid-swf =
    Ruffle이 요청한 파일을 분석하지 못했습니다.
    요청한 파일이 유효한 SWF 파일이 아닐 가능성이 높습니다.
error-swf-fetch =
    Ruffle이 플래시 SWF 파일을 로드하는 데 실패하였습니다.
    이는 주로 파일이 더 이상 존재하지 않아 Ruffle이 로드할 수 있는 것이 없을 가능성이 높습니다.
    웹사이트 관리자에게 문의하여 도움을 받아보세요.
error-swf-cors =
    Ruffle이 플래시 SWF 파일을 로드하는 데 실패하였습니다.
    CORS 정책에 의해 데이터 가져오기에 대한 액세스가 차단되었을 수 있습니다.
    만약 당신이 서버 관리자라면 Ruffle 위키를 참조하여 도움을 받아볼 수 있습니다.
error-wasm-cors =
    Ruffle이 ".wasm" 필수 파일 구성요소를 로드하지 못했습니다.
    CORS 정책에 의해 데이터 가져오기에 대한 액세스가 차단되었을 수 있습니다.
    만약 당신이 서버 관리자라면 Ruffle 위키를 참조하여 도움을 받아볼 수 있습니다.
error-wasm-invalid =
    Ruffle이 초기화를 시도하는 동안 중대한 문제가 발생했습니다.
    이 페이지에 Ruffle을 실행하기 위한 파일이 누락되었거나 잘못된 것 같습니다.
    만약 당신이 서버 관리자라면 Ruffle 위키를 참조하여 도움을 받아볼 수 있습니다.
error-wasm-download =
    Ruffle이 초기화를 시도하는 동안 중대한 문제가 발생했습니다.
    이 문제는 때때로 바로 해결될 수 있으므로 페이지를 새로고침하여 다시 시도해보세요.
    그래도 문제가 지속된다면, 웹사이트 관리자에게 문의해주세요.
error-wasm-disabled-on-edge =
    Ruffle이 ".wasm" 필수 파일 구성요소를 로드하지 못했습니다.
    이를 해결하려면 브라우저 설정에서 "개인 정보, 검색 및 서비스"를 클릭한 후, 하단으로 스크롤하여 "웹에서 보안 강화" 기능을 꺼야 합니다.
    이는 필요한 ".wasm" 파일을 브라우저에서 로드할 수 있도록 허용합니다.
    이 문제가 지속될 경우 다른 브라우저를 사용해야 할 수 있습니다.
error-wasm-unsupported-browser =
    사용 중인 브라우저에서 Ruffle이 필요한 웹 어셈블리 확장을 지원하지 않습니다.
    지원되는 브라우저로 전환하세요. 지원되는 브라우저 목록은 위키에서 확인할 수 있습니다.
error-javascript-conflict =
    Ruffle이 초기화를 시도하는 동안 중대한 문제가 발생했습니다.
    이 페이지에서 사용되는 자바스크립트 코드가 Ruffle과 충돌하는 것으로 보입니다.
    만약 당신이 서버 관리자라면 빈 페이지에서 파일을 로드해보세요.
error-javascript-conflict-outdated = 또한 Ruffle의 최신 버전을 업로드하는 것을 시도하여 문제를 우회해볼 수 있습니다. (현재 빌드가 오래되었습니다: { $buildDate }).
error-csp-conflict =
    Ruffle이 초기화를 시도하는 동안 중대한 문제가 발생했습니다.
    이 웹 서버의 CSP(Content Security Policy) 정책이 ".wasm" 필수 구성요소를 실행하는 것을 허용하지 않습니다.
    만약 당신이 서버 관리자라면 Ruffle 위키를 참조하여 도움을 받아볼 수 있습니다.
error-unknown =
    Ruffle이 플래시 콘텐츠를 표시하려고 시도하는 동안 중대한 문제가 발생했습니다.
    { $outdated ->
        [true] 만약 당신이 서버 관리자라면, Ruffle의 최신 버전을 업로드하여 다시 시도해보세요. (현재 빌드가 오래되었습니다: { $buildDate }).
       *[false] 이런 현상이 발생해서는 안되므로, 버그를 제보해주신다면 감사하겠습니다!
    }
`,"save-manager.ftl":`save-delete-prompt = 정말로 이 세이브 파일을 삭제하시겠습니까?
save-reload-prompt =
    \b이 파일을 잠재적인 충돌 없이 { $action ->
        [delete] 삭제
       *[replace] 교체
    }하려면 콘텐츠를 다시 로드해야 합니다. 그래도 계속하시겠습니까?
save-download = 다운로드
save-replace = 교체
save-delete = 삭제
save-backup-all = 모든 저장 파일 다운로드
`,"volume-controls.ftl":`volume-controls-mute = 음소거
volume-controls-unmute = 음소거 해제
`},"nb-NO":{"context_menu.ftl":`context-menu-download-swf = Last ned SWF
context-menu-copy-debug-info = Kopier feilsøkningsinfo
context-menu-open-save-manager = Åpne lagringsadministrasjon
context-menu-about-ruffle =
    { $flavor ->
        [extension] Om Ruffle-tillegget ({ $version })
       *[other] Om Ruffle ({ $version })
    }
context-menu-hide = Skjul denne menyen
context-menu-exit-fullscreen = Avslutt fullskjermmodus
context-menu-enter-fullscreen = Fullskjermmodus
context-menu-volume-controls = Justering av lydnivå
`,"messages.ftl":``,"save-manager.ftl":`save-delete-prompt = Er du sikker på at du vil slette filen?
save-download = Last ned
save-replace = Erstatt
save-delete = Slett
`,"volume-controls.ftl":`volume-controls-mute = Demp
volume-controls-unmute = Skru på lyd
`},"nl-NL":{"context_menu.ftl":`context-menu-download-swf = SWF downloaden
context-menu-copy-debug-info = Kopieer debuginformatie
context-menu-open-save-manager = Open opgeslagen-data-manager
context-menu-about-ruffle =
    { $flavor ->
        [extension] Over Ruffle Uitbreiding ({ $version })
       *[other] Over Ruffle ({ $version })
    }
context-menu-hide = Verberg dit menu
context-menu-exit-fullscreen = Verlaat volledig scherm
context-menu-enter-fullscreen = Naar volledig scherm
context-menu-volume-controls = Volumeregelaars
`,"messages.ftl":`message-cant-embed =
    Ruffle kon de Flash-inhoud op de pagina niet draaien.
    Je kan proberen het bestand in een apart tabblad te openen, om hier omheen te werken.
message-restored-from-bfcache =
    Je browser heeft deze Flash-inhoud uit een eerdere sessie hersteld.
    Herlaad de pagina voor een frisse start.
panic-title = Er ging iets mis :(
more-info = Meer informatie
run-anyway = Toch starten
continue = Doorgaan
report-bug = Bug rapporteren
update-ruffle = Ruffle updaten
ruffle-demo = Web Demo
ruffle-desktop = Desktopapplicatie
ruffle-wiki = Bekijk de Ruffle Wiki
enable-hardware-acceleration = Het lijkt erop dat hardwareversnelling is uitgeschakeld. Ruffle zou hierdoor erg traag kunnen zijn. In de link hieronder wordt uitgelegd hoe je hardwareversnelling kunt inschakelen:
enable-hardware-acceleration-link = FAQ - Chrome Hardwareversnelling
view-error-details = Foutdetails tonen
open-in-new-tab = Openen in een nieuw tabblad
click-to-unmute = Klik om te ontdempen
clipboard-message-title = Kopiëren en plakken in Ruffle
clipboard-message-description =
    { $variant ->
       *[unsupported] Je browser heeft geen ondersteuning voor volledige toegang tot het klembord,
        [access-denied] Toegang tot het klembord werd geweigerd,
    } maar je kunt altijd nog de volgende sneltoetsen gebruiken:
clipboard-message-copy = { " " } om te kopiëren
clipboard-message-cut = { " " } om te knippen
clipboard-message-paste = { " " } om te plakken
error-canvas-reload = De canvas renderer kan niet herladen worden wanneer deze al in gebruik is.
error-file-protocol =
    Het lijkt erop dat je Ruffle gebruikt met het "file" protocol.
    De meeste browsers blokkeren dit om veiligheidsredenen, waardoor het niet werkt.
    In plaats hiervan raden we aan om een lokale server te draaien, de web demo te gebruiken, of de desktopapplicatie.
error-javascript-config =
    Ruffle heeft een groot probleem ondervonden vanwege een onjuiste JavaScript configuratie.
    Als je de serverbeheerder bent, kijk dan naar de foutdetails om te zien wat er verkeerd is.
    Je kan ook in de Ruffle wiki kijken voor hulp.
error-wasm-not-found =
    Ruffle kon het vereiste ".wasm" bestandscomponent niet laden.
    Als je de serverbeheerder bent, controleer dan of het bestaand juist is geüpload.
    Mocht het probleem blijven voordoen, moet je misschien de "publicPath" instelling gebruiken: zie ook de Ruffle wiki voor hulp.
error-wasm-mime-type =
    Ruffle heeft een groot probleem ondervonden tijdens het initialiseren.
    Deze webserver serveert ".wasm" bestanden niet met het juiste MIME type.
    Als je de serverbeheerder bent, kijk dan in de Ruffle wiki voor hulp.
error-invalid-swf =
    Ruffle kon het gevraagde bestand niet verwerken.
    Waarschijnlijk is het geen geldig SWF bestand.
error-swf-fetch =
    Ruffle kon het Flash SWF bestand niet inladen.
    De meest waarschijnlijke reden is dat het bestand niet langer bestaat, en er dus niets is om in te laden.
    Probeer contact op te nemen met de websitebeheerder voor hulp.
error-swf-cors =
    Ruffle kon het Flash SWD bestand niet inladen.
    Toegang is waarschijnlijk geblokeerd door het CORS beleid.
    Als je de serverbeheerder bent, kijk dan in de Ruffle wiki voor hulp.
error-wasm-cors =
    Ruffle kon het vereiste ".wasm" bestandscomponent niet laden.
    Toegang is waarschijnlijk geblokeerd door het CORS beleid.
    Als je de serverbeheerder bent, kijk dan in de Ruffle wiki voor hulp.
error-wasm-invalid =
    Ruffle heeft een groot probleem ondervonden tijdens het initialiseren.
    Het lijkt erop dat de Ruffle bestanden ontbreken of ongeldig zijn.
    Als je de serverbeheerder bent, kijk dan in de Ruffle wiki voor hulp.
error-wasm-download =
    Ruffle heeft een groot probleem ondervonden tijdens het initialiseren.
    Dit lost zichzelf vaak op als je de bladzijde opnieuw inlaadt.
    Zo niet, neem dan contact op met de websitebeheerder.
error-wasm-disabled-on-edge =
    Ruffle kon het vereiste ".wasm" bestandscomponent niet laden.
    Om dit op te lossen, ga naar je browserinstellingen, klik op "Privacy, zoeken en diensten", scroll omlaag, en schakel "Verbeter je veiligheid op he web" uit.
    Dan kan je browser wel de vereiste ".wasm" bestanden inladen.
    Als het probleem zich blijft voordoen, moet je misschien een andere browser gebruiken.
error-wasm-unsupported-browser =
    De browser die je gebruikt ondersteunt de WebAssembly extensies die Ruffle nodig heeft niet.
    Gebruik alsjeblieft een ondersteunde browser.
    Je kunt een lijst aan ondersteunde browsers vinden op de Wiki.
error-javascript-conflict =
    Ruffle heeft een groot probleem ondervonden tijdens het initialiseren.
    Het lijkt erop dat deze pagina JavaScript code gebruikt die conflicteert met Ruffle.
    Als je de serverbeheerder bent, raden we aan om het bestand op een lege pagina te proberen in te laden.
error-javascript-conflict-outdated = Je kan ook proberen een nieuwe versie van Ruffle te installeren, om om het probleem heen te werken (huidige versie is oud: { $buildDate }).
error-csp-conflict =
    Ruffle heeft een groot probleem ondervonden tijdens het initialiseren.
    Het CSP-beleid staat niet toe dat het vereiste ".wasm" component kan draaien.
    Als je de serverbeheerder bent, kijk dan in de Ruffle wiki voor hulp.
error-unknown =
    Ruffle heeft een groot probleem onderbonden tijdens het weergeven van deze Flash-inhoud.
    { $outdated ->
        [true] Als je de serverbeheerder bent, upload dan een nieuwe versie van Ruffle (huidige versie is oud: { $buildDate }).
       *[false] Dit hoort niet te gebeuren, dus we stellen het op prijs als je de fout aan ons rapporteert!
    }
`,"save-manager.ftl":`save-delete-prompt = Weet je zeker dat je deze opgeslagen data wilt verwijderen?
save-reload-prompt =
    De enige manier om deze opgeslagen data te { $action ->
        [delete] verwijderen
       *[replace] vervangen
    } zonder potentiële problemen is door de inhoud opnieuw te laden. Toch doorgaan?
save-download = Downloaden
save-replace = Vervangen
save-delete = Verwijderen
save-backup-all = Download alle opgeslagen data
`,"volume-controls.ftl":`volume-controls-mute = Dempen
volume-controls-unmute = Dempen opheffen
`},"pl-PL":{"context_menu.ftl":`context-menu-download-swf = Pobierz SWF
context-menu-copy-debug-info = Kopiuj informacje debugowania
context-menu-open-save-manager = Otwórz menadżer zapisów
context-menu-about-ruffle =
    { $flavor ->
        [extension] O rozszerzeniu Ruffle ({ $version })
       *[other] O Ruffle ({ $version })
    }
context-menu-hide = Ukryj to menu
context-menu-exit-fullscreen = Opuść tryb pełnoekranowy
context-menu-enter-fullscreen = Włącz tryb pełnoekranowy
context-menu-volume-controls = Sterowanie głośnością
`,"messages.ftl":`message-cant-embed =
    Ruffle nie było w stanie uruchomić zawartości Flash w tej stronie.
    Możesz spróbować otworzyć plik w nowej karcie, aby uniknąć tego problemu.
message-restored-from-bfcache =
    Twoja przeglądarka przywróciła tę zawartość Flash z poprzedniej sesji.
    Aby zacząć od nowa, odśwież stronę.
panic-title = Coś poszło nie tak :(
more-info = Więcej informacji
run-anyway = Uruchom mimo tego
continue = Kontynuuj
report-bug = Zgłoś błąd
update-ruffle = Zaktualizuj Ruffle
ruffle-demo = Webowe demo
ruffle-desktop = Aplikacja na komputer
ruffle-wiki = Zobacz Wiki Ruffle
enable-hardware-acceleration = Wygląda na to, że akceleracja grafiki jest wyłączona. Chociaż Ruffle może działać, może być bardzo powolny. Możesz dowiedzieć się, jak włączyć akcelerację grafiki, klikając poniższy link:
enable-hardware-acceleration-link = FAQ — Akceleracja Grafiki Chrome
view-error-details = Zobacz szczegóły błędu
open-in-new-tab = Otwórz w nowej karcie
click-to-unmute = Kliknij aby wyłączyć wyciszenie
clipboard-message-title = Kopiowanie i wklejanie w Ruffle
clipboard-message-description =
    { $variant ->
       *[unsupported] Twoja przeglądarka nie obsługuje pełnego dostępu do schowka,
        [access-denied] Odmówiono dostępu do schowka,
    } ale zawsze możesz stosować te skróty klawiszowe:
clipboard-message-copy = { " " } w celu skopiowania
clipboard-message-cut = { " " } w celu wycięcia
clipboard-message-paste = { " " } w celu wklejenia
error-canvas-reload = Nie można ponownie załadować renderera canvas, gdy jest już on używany.
error-file-protocol =
    Wygląda na to, że używasz Ruffle z protokołem "file:".
    To nie działa, ponieważ przeglądarka blokuje wiele funkcji przed działaniem ze względów bezpieczeństwa.
    Zamiast tego zachęcamy do konfiguracji lokalnego serwera lub użycia webowego demo lub aplikacji desktopowej.
error-javascript-config =
    Ruffle napotkał poważny problem z powodu nieprawidłowej konfiguracji JavaScript.
    Jeśli jesteś administratorem serwera, prosimy o sprawdzenie szczegółów błędu, aby dowiedzieć się, który parametr jest błędny.
    Możesz również zapoznać się z wiki Ruffle, aby uzyskać pomoc.
error-wasm-not-found =
    Nie udało się załadować wymaganego komponentu pliku ".wasm".
    Jeśli jesteś administratorem serwera, upewnij się, że plik został poprawnie przesłany.
    Jeśli problem będzie się powtarzał, być może będziesz musiał użyć ustawienia "publicPath": zapoznaj się z wiki Ruffle, aby uzyskać pomoc.
error-wasm-mime-type =
    Ruffle napotkał poważny problem podczas próby zainicjowania.
    Ten serwer nie serwuje plików ".wasm" z poprawnym typem MIME.
    Jeśli jesteś administratorem serwera, zasięgnij pomocy na wiki Ruffle.
error-invalid-swf =
    Ruffle nie może przetworzyć żądanego pliku.
    Prawdopodobnie to nie jest poprawny plik SWF.
error-swf-fetch =
    Nie udało się załadować pliku Flash SWF.
    Najbardziej prawdopodobnym powodem jest to, że plik już nie istnieje, więc Ruffle nie ma co załadować.
    Spróbuj skontaktować się z administratorem witryny, aby uzyskać pomoc.
error-swf-cors =
    Nie udało się załadować pliku Flash SWF.
    Pobieranie zostało prawdopodobnie zablokowane przez politykę CORS.
    Jeśli jesteś administratorem serwera, zasięgnij pomocy na wiki Ruffle.
error-wasm-cors =
    Nie udało się załadować wymaganego komponentu pliku ".wasm".
    Pobieranie zostało prawdopodobnie zablokowane przez politykę CORS.
    Jeśli jesteś administratorem serwera, zasięgnij pomocy na wiki Ruffle.
error-wasm-invalid =
    Ruffle napotkał poważny problem podczas próby zainicjowania.
    Wygląda na to, że ta strona ma brakujące lub nieprawidłowe pliki niezbędne do uruchomienia Ruffle.
    Jeśli jesteś administratorem serwera, zasięgnij pomocy na wiki Ruffle.
error-wasm-download =
    Ruffle napotkał poważny problem podczas próby zainicjowania.
    Ten problem często sam się rozwiązuje, więc możesz spróbować odświeżyć stronę.
    W przeciwnym razie skontaktuj się z administratorem witryny.
error-wasm-disabled-on-edge =
    Ruffle nie udało się załadować wymaganego komponentu pliku ".wasm".
    Aby to naprawić, spróbuj otworzyć ustawienia przeglądarki, klikając "Prywatność, wyszukiwanie i usługi", przewijając w dół i wyłączając "Zwiększ bezpieczeństwo w sieci".
    Pozwoli to przeglądarce załadować wymagane pliki ".wasm".
    Jeśli problem będzie się powtarzał, być może będziesz musiał użyć innej przeglądarki.
error-wasm-unsupported-browser =
    Przeglądarka, której używasz, nie obsługuje rozszerzeń WebAssembly wymaganych do działania Ruffle.
    Proszę użyć obsługiwanej przeglądarki.
    Listę obsługiwanych przeglądarek znajdziesz na Wiki.
error-javascript-conflict =
    Ruffle napotkał poważny problem podczas próby zainicjowania.
    Wygląda na to, że ta strona używa kodu JavaScript, który koliduje z Ruffle.
    Jeśli jesteś administratorem serwera, zapraszamy Cię do ładowania pliku na pustej stronie.
error-javascript-conflict-outdated = Możesz również spróbować przesłać nowszą wersję Ruffle, która może ominąć problem (obecna wersja jest przestarzała: { $buildDate }).
error-csp-conflict =
    Ruffle napotkał poważny problem podczas próby zainicjowania.
    Polityka bezpieczeństwa zawartości tego serwera (CSP) nie zezwala na komponent ".wasm" wymagany do uruchomienia.
    Jeśli jesteś administratorem serwera, zasięgnij pomocy na wiki Ruffle.
error-url-invalid =
    Ruffle nie załadował pliku SWF Flash.
    Najprawdopodobniejszą przyczyną jest przekazanie do Ruffle nieprawidłowego adresu URL pliku SWF.
error-unknown =
    Ruffle napotkał poważny problem podczas próby wyświetlenia tej zawartości Flash.
    { $outdated ->
        [true] Jeśli jesteś administratorem serwera, spróbuj zaktualizować Ruffle (obecna wersja jest przestarzała: { $buildDate }).
       *[false] To nie powinno się wydarzyć, więc bylibyśmy wdzięczni, gdybyś zgłosił błąd!
    }
`,"save-manager.ftl":`save-delete-prompt = Czy na pewno chcesz skasować ten plik zapisu?
save-reload-prompt =
    Jedyną opcją, aby { $action ->
        [delete] usunąć
       *[replace] zamienić
    } ten plik zapisu bez potencjalnych konfliktów jest przeładowanie zawartości. Czy chcesz kontynuować?
save-download = Pobierz
save-replace = Zamień
save-delete = Usuń
save-backup-all = Pobierz wszystkie pliki zapisu
`,"volume-controls.ftl":`volume-controls-mute = Wycisz
volume-controls-unmute = Wyłącz wyciszenie
`},"pt-BR":{"context_menu.ftl":`context-menu-download-swf = Baixar SWF
context-menu-copy-debug-info = Copiar informação de depuração
context-menu-open-save-manager = Abrir o gerenciador de salvamento
context-menu-about-ruffle =
    { $flavor ->
        [extension] Sobre a extensão do Ruffle ({ $version })
       *[other] Sobre o Ruffle ({ $version })
    }
context-menu-hide = Esconder este menu
context-menu-exit-fullscreen = Sair da tela cheia
context-menu-enter-fullscreen = Entrar em tela cheia
context-menu-volume-controls = Controles de volume
`,"messages.ftl":`message-cant-embed =
    Ruffle não conseguiu executar o Flash incorporado nesta página.
    Você pode tentar abrir o arquivo em uma guia separada para evitar esse problema.
message-restored-from-bfcache =
    Seu navegador restaurou este conteúdo Flash de uma sessão anterior.
    Para começar do zero, recarregue a página.
panic-title = Algo deu errado :(
more-info = Mais informação
run-anyway = Executar mesmo assim
continue = Continuar
report-bug = Reportar erro
update-ruffle = Atualizar Ruffle
ruffle-demo = Demo Web
ruffle-desktop = Aplicativo de desktop
ruffle-wiki = Ver guia oficial do Ruffle
enable-hardware-acceleration = Parece que a aceleração de hardware está desabilitada. Embora o Ruffle possa funcionar, ele pode ser muito lento. Você pode descobrir como habilitar a aceleração de hardware seguindo o link abaixo:
enable-hardware-acceleration-link = FAQ — Aceleração de hardware no Chrome
view-error-details = Ver detalhes do erro
open-in-new-tab = Abrir em uma nova guia
click-to-unmute = Clique para ativar o som
clipboard-message-title = Copiando e colando no Ruffle
clipboard-message-description =
    { $variant ->
       *[unsupported] Seu navegador não suporta acesso total à área de transferência,
        [access-denied] O acesso à área de transferência foi negado,
    } mas você sempre pode usar estes atalhos:
clipboard-message-copy = { " " } para copiar
clipboard-message-cut = { " " } para recortar
clipboard-message-paste = { " " } para colar
error-canvas-reload = Não é possível recarregar com o renderizador canvas enquanto ele já está em uso.
error-file-protocol =
    Parece que você está executando o Ruffle no protocolo "file:".
    Isto não funciona como navegadores bloqueiam muitos recursos de funcionar por razões de segurança.
    Ao invés disso, convidamos você a configurar um servidor local ou a usar a demonstração da web, ou o aplicativo de desktop.
error-javascript-config =
    O Ruffle encontrou um grande problema devido a uma configuração incorreta do JavaScript.
    Se você for o administrador do servidor, convidamos você a verificar os detalhes do erro para descobrir qual parâmetro está com falha.
    Você também pode consultar o guia oficial do Ruffle para obter ajuda.
error-wasm-not-found =
    Ruffle falhou ao carregar o componente de arquivo ".wasm" necessário.
    Se você é o administrador do servidor, por favor, certifique-se de que o arquivo foi carregado corretamente.
    Se o problema persistir, você pode precisar usar a configuração "publicPath": por favor consulte o guia oficial do Ruffle para obter ajuda.
error-wasm-mime-type =
    Ruffle encontrou um grande problema ao tentar inicializar.
    Este servidor de web não está servindo ".wasm" arquivos com o tipo MIME correto.
    Se você é o administrador do servidor, por favor consulte o guia oficial do Ruffle para obter ajuda.
error-invalid-swf =
    Ruffle não pode analisar o arquivo solicitado.
    O motivo provável é que o arquivo solicitado não seja um SWF válido.
error-swf-fetch =
    Ruffle falhou ao carregar o arquivo Flash SWF.
    A razão provável é que o arquivo não existe mais, então não há nada para o Ruffle carregar.
    Tente contatar o administrador do site para obter ajuda.
error-swf-cors =
    O Ruffle não conseguiu carregar o arquivo SWF do Flash.
    O acesso à requisição provavelmente foi bloqueado pela política de CORS.
    Se você for o administrador do servidor, consulte o guia oficial do Ruffle para obter ajuda.
error-wasm-cors =
    O Ruffle não conseguiu carregar o componente obrigatório do arquivo “.wasm”.
    O acesso à busca provavelmente foi bloqueado pela política de CORS.
    Se você é o administrador do servidor, consulte o guia oficial do Ruffle para obter ajuda.
error-wasm-invalid =
    O Ruffle encontrou um erro grave ao tentar iniciar.
    Parece que esta página possui arquivos ausentes ou inválidos para executar o Ruffle.
    Se você é o administrador do servidor, consulte o guia oficial do Ruffle para obter assistência.
error-wasm-download =
    O Ruffle encontrou um grande problema ao tentar inicializar.
    Muitas vezes isso pode se resolver sozinho, então você pode tentar recarregar a página.
    Caso contrário, contate o administrador do site.
error-wasm-disabled-on-edge =
    O Ruffle falhou ao carregar o componente de arquivo ".wasm" necessário.
    Para corrigir isso, tente abrir configurações do seu navegador, clicando em "Privacidade, pesquisa e serviços", rolando para baixo e desativando "Melhore sua segurança na web".
    Isso permitirá que seu navegador carregue os arquivos ".wasm" necessários.
    Se o problema persistir, talvez seja necessário usar um navegador diferente.
error-wasm-unsupported-browser =
    O navegador que você está usando não oferece suporte às extensões WebAssembly necessárias para o Ruffle funcionar.
    Por favor, mude para um navegador compatível.
    Você pode encontrar uma lista de navegadores compatíveis no guia oficial.
error-javascript-conflict =
    Ruffle encontrou um grande problema ao tentar inicializar.
    Parece que esta página usa código JavaScript que entra em conflito com o Ruffle.
    Se você for o administrador do servidor, convidamos você a tentar carregar o arquivo em uma página em branco.
error-javascript-conflict-outdated = Você também pode tentar fazer o upload de uma versão mais recente do Ruffle que pode contornar o problema (a compilação atual está desatualizada: { $buildDate }).
error-csp-conflict =
    O Ruffle encontrou um problema grave ao tentar iniciar.
    A Política de Segurança de Conteúdo deste servidor não permite a execução do componente “.wasm” necessário.
    Se você for o administrador do servidor, consulte o guia oficial do Ruffle para obter ajuda.
error-url-invalid =
    O Ruffle não conseguiu carregar o arquivo SWF do Flash.
    O motivo mais provável é que uma URL inválida para o arquivo SWF foi fornecida ao Ruffle.
error-unknown =
    O Ruffle encontrou um grande problema enquanto tentava exibir este conteúdo em Flash.
    { $outdated ->
        [true] Se você é o administrador do servidor, por favor tente fazer o upload de uma versão mais recente do Ruffle (a compilação atual está desatualizada: { $buildDate }).
       *[false] Isso não deveria acontecer, então apreciaríamos muito se você pudesse arquivar um bug!
    }
`,"save-manager.ftl":`save-delete-prompt = Tem certeza que deseja excluir este arquivo de salvamento?
save-reload-prompt =
    A única maneira de { $action ->
        [delete] excluir
       *[replace] substituir
    } este arquivo sem potencial conflito é recarregar este conteúdo. Deseja continuar mesmo assim?
save-download = Baixar
save-replace = Substituir
save-delete = Excluir
save-backup-all = Baixar todos os arquivos de salvamento
`,"volume-controls.ftl":`volume-controls-mute = Silenciar
volume-controls-unmute = Ativar som
`},"pt-PT":{"context_menu.ftl":`context-menu-download-swf = Descarga.swf
context-menu-copy-debug-info = Copiar informações de depuração
context-menu-open-save-manager = Abrir gestor de gravações
context-menu-about-ruffle =
    { $flavor ->
        [extension] Sobre a extensão do Ruffle ({ $version })
       *[other] Sobre o Ruffle ({ $version })
    }
context-menu-hide = Esconder este menu
context-menu-exit-fullscreen = Fechar ecrã inteiro
context-menu-enter-fullscreen = Abrir ecrã inteiro
context-menu-volume-controls = Controlos de volume
`,"messages.ftl":`message-cant-embed =
    O Ruffle não conseguiu abrir o Flash integrado nesta página.
    Para tentar resolver o problema, pode abrir o ficheiro num novo separador.
message-restored-from-bfcache =
    O seu navegador restaurou este conteúdo Flash de uma sessão anterior.
    Para começar do zero, recarregue a página.
panic-title = Algo correu mal :(
more-info = Mais informações
run-anyway = Executar mesmo assim
continue = Continuar
report-bug = Reportar falha
update-ruffle = Atualizar o Ruffle
ruffle-demo = Demonstração web
ruffle-desktop = Aplicação para computador
ruffle-wiki = Ver a wiki do Ruffle
enable-hardware-acceleration = Parece que a aceleração de hardware está desativada. Mesmo que o Ruffle funcione, pode estar demasiado lento. Descubra como ativar a aceleração de hardware seguindo este link:
enable-hardware-acceleration-link = Perguntas Frequentes - Aceleração de Hardware no Chrome
view-error-details = Ver detalhes do erro
open-in-new-tab = Abrir num novo separador
click-to-unmute = Clique para ativar o som
clipboard-message-title = Copiar e colar no Ruffle
clipboard-message-description =
    { $variant ->
       *[unsupported] O seu navegador não suporta acesso total à área de transferência,
        [access-denied] O acesso à área de transferência foi negado,
    } mas pode sempre usar estes atalhos em alternativa:
clipboard-message-copy = { " " } para copiar
clipboard-message-cut = { " " } para cortar
clipboard-message-paste = { " " } para colar
error-canvas-reload = Não é possível recarregar com o renderizador canvas quando este já está em uso.
error-file-protocol =
    Parece que executou o Ruffle no protocolo "file:".
    Isto não funciona porque os navegadores bloqueiam muitas funcionalidades por segurança.
    Em vez disto, experimente configurar um servidor local, ou então a usar a demonstração web ou a aplicação para computador.
error-javascript-config =
    O Ruffle encontrou um problema grave devido a uma configuração de JavaScript incorreta.
    Se é o administrador do servidor, experimente verificar os detalhes do erro para identificar o parâmetro em falha.
    Pode ainda consultar a wiki do Ruffle para obter ajuda.
error-wasm-not-found =
    O Ruffle falhou ao carregar o componente de ficheiro ".wasm" necessário.
    Se é o administrador do servidor, certifique-se de que o ficheiro foi devidamente carregado.
    Se o problema persistir, talvez queira usar a configuração "publicPath": consulte a wiki do Ruffle para obter ajuda.
error-wasm-mime-type =
    O Ruffle encontrou um problema grave ao tentar inicializar.
    Este servidor web não está a servir ficheiros “.wasm” com o tipo MIME correto.
    Se é o administrador do servidor, consulte a wiki do Ruffle para obter ajuda.
error-invalid-swf =
    O Ruffle não consegue analisar o ficheiro solicitado.
    O mais provável é que o ficheiro solicitado não seja um SWF válido.
error-swf-fetch =
    O Ruffle falhou ao carregar o ficheiro Flash SWF.
    O mais provável é que o ficheiro já não exista, daí não haver nada para o Ruffle carregar.
    Tente contactar o administrador do site para obter ajuda.
error-swf-cors =
    O Ruffle falhou ao carregar o ficheiro Flash SWF.
    Obter o ficheiro (fetch) foi provavelmente bloqueado pela política CORS.
    Se é o administrador do servidor, consulte a wiki do Ruffle para obter ajuda.
error-wasm-cors =
    O Ruffle falhou ao carregar o componente de ficheiro ".wasm" necessário.
    Obter o ficheiro (fetch) foi provavelmente bloqueado pela política CORS.
    Se é o administrador do servidor, consulte a wiki do Ruffle para obter ajuda.
error-wasm-invalid =
    O Ruffle encontrou um problema grave ao tentar inicializar.
    Parece que esta página tem ficheiros inválidos ou em falta para executar o Ruffle.
    Se é o administrador do servidor, consulte a wiki do Ruffle para obter ajuda.
error-wasm-download =
    O Ruffle encontrou um problema grave ao tentar inicializar.
    Isto costuma resolver-se sozinho, por isso experimente recarregar a página.
    Se não acontecer, contacte o administrador do site.
error-wasm-disabled-on-edge =
    O Ruffle falhou ao carregar o componente de ficheiro ".wasm" necessário.
    Tente corrigir isto nas definições do navegador; clique em "Privacidade, pesquisa e serviços", deslize para baixo e desative "Melhore a sua segurança na Web".
    Isto permitirá ao navegador carregar os ficheiros ".wasm" necessários.
    Se o problema persistir, talvez precise de usar um navegador diferente.
error-wasm-unsupported-browser =
    O navegador que usa não suporta as extensões WebAssembly de que o Ruffle necessita para executar.
    Deve mudar para um navegador suportado.
    Pode encontrar uma lista de navegadores suportados na Wiki.
error-javascript-conflict =
    O Ruffle encontrou um problema grave ao tentar inicializar.
    Parece que esta página usa código JavaScript que entra em conflito com o Ruffle.
    Se é o administrador do servidor, experimente carregar o ficheiro numa página em branco.
error-javascript-conflict-outdated = Pode ainda tentar carregar uma versão mais recente do Ruffle que talvez contorne o problema (a compilação atual está desatualizada: { $buildDate }).
error-csp-conflict =
    O Ruffle encontrou um problema grave ao tentar inicializar.
    A Política de Segurança de Conteúdos deste servidor web não permite executar o componente ".wasm" necessário.
    Se é o administrador do servidor, consulte a wiki do Ruffle para obter ajuda.
error-url-invalid =
    O Ruffle falhou ao carregar o ficheiro Flash SWF.
    O motivo mais provável é que um URL inválido para o ficheiro SWF tenha sido fornecido ao Ruffle.
error-unknown =
    O Ruffle encontrou um problema grave ao tentar apresentar este conteúdo Flash.
    { $outdated ->
        [true] Se é o administrador do servidor, tente carregar uma versão mais recente do Ruffle (a versão atual está desatualizada: { $buildDate }).
       *[false] Não era suposto ter acontecido, por isso agradecíamos imenso se reportasse a falha!
    }
`,"save-manager.ftl":`save-delete-prompt = Tem a certeza de que quer eliminar esta gravação?
save-reload-prompt =
    A única forma de { $action ->
        [delete] eliminar
       *[replace] substituir
    } esta gravação sem risco de conflito é recarregando este conteúdo. Deseja continuar na mesma?
save-download = Descarregar
save-replace = Substituir
save-delete = Eliminar
save-backup-all = Descarregar todas as gravações
`,"volume-controls.ftl":`volume-controls-mute = Silenciar
volume-controls-unmute = Ativar o som
`},"ro-RO":{"context_menu.ftl":`context-menu-download-swf = Descarcă .swf
context-menu-copy-debug-info = Copiază informațiile de depanare
context-menu-open-save-manager = Deschide managerul de salvări
context-menu-about-ruffle =
    { $flavor ->
        [extension] Despre extensia Ruffle ({ $version })
       *[other] Despre Ruffle ({ $version })
    }
context-menu-hide = Ascunde acest meniu
context-menu-exit-fullscreen = Ieși din ecranul complet
context-menu-enter-fullscreen = Intră în ecran complet
context-menu-volume-controls = Comenzi pentru volum
`,"messages.ftl":`message-cant-embed =
    Ruffle nu a putut să ruleze Flash încorporat în această pagină.
    Poți încerca să deschizi fișierul într-o filă separată, pentru a evita această problemă.
message-restored-from-bfcache =
    Browserul dvs. a restaurat acest conținut Flash dintr-o sesiune anterioară.
    Pentru a începe de la zero, reîncărcați pagina.
panic-title = Ceva a mers prost :(
more-info = Mai multe informații
run-anyway = Rulează oricum
continue = Continuă
report-bug = Raportează un bug
update-ruffle = Actualizează Ruffle
ruffle-demo = Demo web
ruffle-desktop = Aplicație desktop
ruffle-wiki = Vezi wikiul Ruffle
enable-hardware-acceleration = Se pare că accelerarea hardware este dezactivată. Deși Ruffle ar putea funcționa, va fi foarte lent. Puteți afla cum să activați accelerarea hardware accesând linkul de mai jos:
enable-hardware-acceleration-link = Întrebări frecvente - Accelerarea hardware Chrome
view-error-details = Vezi detaliile erorii
open-in-new-tab = Deschide într-o filă nouă
click-to-unmute = Dă click pentru a dezmuți
clipboard-message-title = Copierea și lipirea în Ruffle
clipboard-message-description =
    { $variant ->
       *[unsupported] Browserul dvs. nu acceptă accesul complet către clipboard,
        [access-denied] Accesul la clipboard a fost refuzat,
    } dar puteți oricând să utilizați aceste scurtături:
clipboard-message-copy = { " " } pentru copiere
clipboard-message-cut = { " " } pentru decupare
clipboard-message-paste = { " " } pentru lipire
error-canvas-reload = Nu se poate reîncărca utilizând rendererul canvas atunci când acesta este deja folosit.
error-file-protocol =
    Se pare că rulezi Ruffle pe protocolul „file:”.
    Acesta nu funcționează, deoarece browserele blochează funcționarea multor funcții din motive de securitate.
    În schimb, te invităm să configurezi un server local sau să folosești fie demoul web, fie aplicația desktop.
error-javascript-config =
    Ruffle a întâmpinat o problemă majoră din cauza unei configurări incorecte a JavaScript.
    Dacă ești administratorul serverului, te invităm să verifici detaliile erorii pentru a afla care parametru este defect.
    De asemenea, poți consulta wikiul Ruffle pentru ajutor.
error-wasm-not-found =
    Ruffle a eșuat la încărcarea componentei de fișier „.wasm”.
    Dacă ești administratorul serverului, te rugăm să te asiguri că fișierul a fost încărcat corect.
    Dacă problema persistă, poate fi necesar să folosești setarea „publicPath”: te rugăm să consulți wikiul Ruffle pentru ajutor.
error-wasm-mime-type =
    Ruffle a întâmpinat o problemă majoră în timp ce încerca să se inițializeze.
    Acest server web nu servește fișiere „.wasm” cu tipul MIME corect.
    Dacă ești administratorul serverului, te rugăm să consulți wikiul Ruffle pentru ajutor.
error-invalid-swf =
    Ruffle nu poate analiza fișierul solicitat.
    Cel mai probabil motiv este că fișierul solicitat nu este un SWF valid.
error-swf-fetch =
    Ruffle a eșuat la încărcarea fișierului SWF.
    Motivul cel mai probabil este că fișierul nu mai există, deci Ruffle nu mai are ce să încarce.
    Încearcă să contactezi administratorul site-ului web pentru ajutor.
error-swf-cors =
    Ruffle a eșuat la încărcarea fișierului SWF.
    Accesul de preluare a fost probabil blocat de politica CORS.
    Dacă ești administratorul serverului, te rugăm să consulți wikiul Ruffle pentru ajutor.
error-wasm-cors =
    Ruffle a eșuat la încărcarea componentei de fișier „.wasm”.
    Accesul de preluare a fost probabil blocat de politica CORS.
    Dacă ești administratorul serverului, te rugăm să consulți wikiul Ruffle pentru ajutor.
error-wasm-invalid =
    Ruffle a întâmpinat o problemă majoră în timp ce încerca să se inițializeze.
    Se pare că această pagină are fișiere lipsă sau nevalide pentru a rula Ruffle.
    Dacă ești administratorul serverului, te rugăm să consulți wikiul Ruffle pentru ajutor.
error-wasm-download =
    Ruffle a întâmpinat o problemă majoră în timp ce încerca să inițializeze.
    Acest lucru se poate rezolva adesea de la sine, așa că poți încerca să reîncarci pagina.
    În caz contrar, te rugăm să contactezi administratorul site-ului web.
error-wasm-disabled-on-edge =
    Ruffle a eșuat la încărcarea componentei de fișier „.wasm”.
    Pentru a remedia acest lucru, încearcă să deschizi setările browserului, să faci clic pe „Confidențialitate, căutare și servicii”, să derulezi în jos și să dezactivezi „Îmbunătățiți-vă securitatea pe web”.
    Acest lucru va permite browserului să încarce fișierele „.wasm” necesare.
    Dacă problema persistă, este posibil să trebuiască să folosești un alt browser.
error-wasm-unsupported-browser =
    Browserul pe care îl utilizați nu suportă extensiile WebAssembly pe care Ruffle le solicită pentru a rula.
    Vă rugăm să folosiți un browser compatibil.
    Puteți găsi o listă de browsere compatibile pe Wiki.
error-javascript-conflict =
    Ruffle a întâmpinat o problemă majoră în timp ce încerca să se inițializeze.
    Se pare că această pagină folosește cod JavaScript care intră în conflict cu Ruffle.
    Dacă ești administratorul serverului, te invităm să încerci încărcarea fișierului pe o pagină goală.
error-javascript-conflict-outdated = De asemenea, poți încerca să încarci o versiune mai recentă de Ruffle care ar putea ocoli problema (versiunea actuală este învechită: { $buildDate }).
error-csp-conflict =
    Ruffle a întâmpinat o problemă majoră în timp ce încerca să se inițializeze.
    Politica de securitate a conținutului a acestui server web nu permite rularea componentei „.wasm” necesare.
    Dacă ești administratorul serverului, te rugăm să consulți wikiul Ruffle pentru ajutor.
error-url-invalid =
    Ruffle a eșuat să încarce fișierul Flash SWF.
    Cel mai probabil motiv este că un URL invalid pentru fișierul SWF a fost transmis la Ruffle.
error-unknown =
    Ruffle a întâmpinat o problemă majoră în timp ce încerca să afișeze acest conținut Flash.
    { $outdated ->
        [true] Dacă ești administratorul serverului, te rugăm să încerci să încarci o versiune mai recentă de Ruffle (versiunea actuală este învechită: { $buildDate }).
       *[false] Acest lucru nu ar trebui să se întâmple, așa că am aprecia foarte mult dacă ai putea trimite un bug!
    }
`,"save-manager.ftl":`save-delete-prompt = Sigur vrei să ștergi acest fișier de salvare?
save-reload-prompt =
    Singura cale de a { $action ->
        [delete] șterge
       *[replace] înlocui
    } acest fișier de salvare fără un conflict potențial este de a reîncărca acest conținut. Dorești să continui oricum?
save-download = Descarcă
save-replace = Înlocuiește
save-delete = Șterge
save-backup-all = Descarcă toate fișierele de salvare
`,"volume-controls.ftl":`volume-controls-mute = Mut
volume-controls-unmute = Activare sunet
`},"ru-RU":{"context_menu.ftl":`context-menu-download-swf = Скачать .swf
context-menu-copy-debug-info = Копировать отладочную информацию
context-menu-open-save-manager = Менеджер сохранений
context-menu-about-ruffle =
    { $flavor ->
        [extension] О расширении Ruffle ({ $version })
       *[other] О Ruffle ({ $version })
    }
context-menu-hide = Скрыть это меню
context-menu-exit-fullscreen = Оконный режим
context-menu-enter-fullscreen = Полноэкранный режим
context-menu-volume-controls = Громкость
`,"messages.ftl":`message-cant-embed =
    Ruffle не смог запустить Flash, используемый на этой странице.
    Чтобы обойти эту проблему, вы можете попробовать открыть файл в отдельной вкладке.
message-restored-from-bfcache =
    Ваш браузер восстановил этот Flash-контент с предыдущей сессии.
    Чтобы начать заново, перезагрузите страницу.
panic-title = Что-то пошло не так :(
more-info = Подробнее
run-anyway = Всё равно запустить
continue = Продолжить
report-bug = Сообщить об ошибке
update-ruffle = Обновить Ruffle
ruffle-demo = Веб-демо
ruffle-desktop = Настольное приложение
ruffle-wiki = Открыть вики Ruffle
enable-hardware-acceleration = Похоже, что аппаратное ускорение отключено. Хотя Ruffle может работать, но он может быть очень медленным. Вы можете узнать, как включить аппаратное ускорение, перейдя по ссылке ниже:
enable-hardware-acceleration-link = FAQ - Аппаратное ускорение Chrome
view-error-details = Сведения об ошибке
open-in-new-tab = Открыть в новой вкладке
click-to-unmute = Включить звук
clipboard-message-title = Копирование и вставка в Ruffle
clipboard-message-description =
    { $variant ->
       *[unsupported] Ваш браузер не поддерживает полный доступ к буферу обмена.
        [access-denied]  Доступ к буферу обмена был отклонён.
    } Используйте сочетания клавиш для вырезания, копирования и вставки:
clipboard-message-copy = { " " } копировать
clipboard-message-cut = { " " } вырезать
clipboard-message-paste = { " " } вставить
error-canvas-reload = Невозможно перезагрузить с рендерером canvas, когда рендерер canvas уже используется.
error-file-protocol =
    Похоже, что вы запускаете Ruffle по протоколу "file:".
    Это не работает, поскольку браузеры блокируют работу многих функций по соображениям безопасности.
    Вместо этого мы предлагаем вам использовать настольное приложение, веб-демо или настроить локальный сервер.
error-javascript-config =
    Возникла серьёзная ошибка из-за неправильной конфигурации JavaScript.
    Если вы являетесь администратором сервера, мы предлагаем вам проверить детали ошибки, чтобы выяснить, какой параметр дал сбой.
    Вы также можете обратиться за помощью к вики Ruffle.
error-wasm-not-found =
    Ruffle не удалось запустить необходимый компонент файла ".wasm".
    Если вы администратор сервера, пожалуйста, убедитесь, что файл был загружен правильно.
    Если проблема не устраняется, вам может потребоваться использовать настройку "publicPath": обратитесь к вики Ruffle.
error-wasm-mime-type =
    Ruffle столкнулся с серьёзной проблемой во время инициализации.
    Этот веб-сервер не предоставляет файлы ".wasm" с правильным типом MIME.
    Если вы администратор сервера, обратитесь за помощью к вики Ruffle.
error-invalid-swf =
    Ruffle не удалось обработать запрашиваемый файл.
    Вероятнее всего, данный SWF повреждён или не является таковым.
error-swf-fetch =
    Ruffle не удалось запустить SWF-файл Flash.
    Вероятнее всего, файл больше не существует, поэтому Ruffle нечего загружать.
    Попробуйте связаться с администратором сайта для получения помощи.
error-swf-cors =
    Ruffle не удалось запустить SWF-файл Flash.
    Скорее всего, доступ к файлу был заблокирован политикой CORS.
    Если вы администратор сервера, обратитесь за помощью к вики Ruffle.
error-wasm-cors =
    Ruffle не удалось загрузить необходимый компонент файла ".wasm".
    Скорее всего, доступ к файлу был заблокирован политикой CORS.
    Если вы администратор сервера, обратитесь за помощью к вики Ruffle.
error-wasm-invalid =
    Ruffle столкнулся с серьёзной проблемой во время инициализации.
    Похоже, что на этой странице отсутствуют файлы для запуска Ruffle или они недействительны.
    Если вы администратор сервера, обратитесь за помощью к вики Ruffle.
error-wasm-download =
    Ruffle столкнулся с серьёзной проблемой во время инициализации.
    Чаще всего эта проблема устраняется сама собою, поэтому вы можете просто перезагрузить страницу.
    Если ошибка продолжает появляться, свяжитесь с администратором сайта.
error-wasm-disabled-on-edge =
    Ruffle не удалось загрузить необходимый компонент файла ".wasm".
    Чтобы исправить эту ошибку, попробуйте отключить в настройках браузера дополнительную конфиденциальность. Это позволит браузеру загрузить необходимые WASM-файлы.
    Если проблема осталась, вам может потребоваться другой браузер.
error-wasm-unsupported-browser =
    Ваш браузер не поддерживает расширения WebAssembly, необходимые для запуска Ruffle.
    Пожалуйста, переключитесь на поддерживаемый браузер.
    Список поддерживаемых браузеров вы можете найти в Вики.
error-javascript-conflict =
    Ruffle столкнулся с серьёзной проблемой во время инициализации.
    Похоже, что эта страница использует конфликтующий с Ruffle код JavaScript.
    Если вы являетесь администратором сервера, мы предлагаем вам попробовать запустить файл на пустой странице.
error-javascript-conflict-outdated = Вы также можете попробовать загрузить последнюю версию Ruffle, которая может обойти проблему (текущая версия устарела: { $buildDate }).
error-csp-conflict =
    Ruffle столкнулся с серьёзной проблемой во время инициализации.
    Политика безопасности содержимого этого веб-сервера не позволяет использовать требуемые компоненты для запуска ".wasm".
    Если вы являетесь администратором сервера, обратитесь за помощью к вики Ruffle.
error-unknown =
    Ruffle столкнулся с серьёзной проблемой при попытке отобразить этот Flash-контент.
    { $outdated ->
        [true] Если вы администратор сервера, попробуйте загрузить более новую версию Ruffle (текущая версия устарела: { $buildDate }).
       *[false] Этого не должно происходить, поэтому мы будем очень признательны, если вы сообщите нам об ошибке!
    }
`,"save-manager.ftl":`save-delete-prompt = Удалить этот файл сохранения?
save-reload-prompt =
    Единственный способ { $action ->
        [delete] удалить
       *[replace] заменить
    } этот файл сохранения без потенциального конфликта – перезапустить запущенный контент. Всё равно продолжить?
save-download = Скачать
save-replace = Заменить
save-delete = Удалить
save-backup-all = Скачать все сохранения
`,"volume-controls.ftl":`volume-controls-mute = Без звука
volume-controls-unmute = Включить звук
`},"sk-SK":{"context_menu.ftl":`context-menu-download-swf = Stiahnuť SWF
context-menu-copy-debug-info = Skopírovať debug info
context-menu-open-save-manager = Otvoriť správcu uložení
context-menu-about-ruffle =
    { $flavor ->
        [extension] O Ruffle rozšírení ({ $version })
       *[other] O Ruffle ({ $version })
    }
context-menu-hide = Skryť menu
context-menu-exit-fullscreen = Ukončiť režim celej obrazovky
context-menu-enter-fullscreen = Prejsť do režimu celej obrazovky
context-menu-volume-controls = Ovládanie hlasitosti
`,"messages.ftl":`message-cant-embed =
    Ruffle nemohol spustiť Flash vložený na tejto stránke.
    Môžete sa pokúsiť otvoriť súbor na samostatnej karte, aby ste sa vyhli tomuto problému.
message-restored-from-bfcache =
    Váš prehliadač obnovil tento Flash obsah z predchádzajúcej relácie.
    Ak chcete začať znovu, opätovne načítajte stránku.
panic-title = Niečo sa pokazilo :(
more-info = Viac informácií
run-anyway = Spustiť aj tak
continue = Pokračovať
report-bug = Nahlásiť chybu
update-ruffle = Aktualizovať Ruffle
ruffle-demo = Web Demo
ruffle-desktop = Desktopová aplikácia
ruffle-wiki = Zobraziť Ruffle Wiki
enable-hardware-acceleration = Zdá sa, že hardvérová akcelerácia je vypnutá. Aj keď Ruffle funguje správne, môže byť neprimerane pomalý. Ako povoliť hardvérovú akceleráciu zistíte na tomto odkaze:
enable-hardware-acceleration-link = Časté otázky - Hardvérová akcelerácia Chrome
view-error-details = Zobraziť podrobnosti o chybe
open-in-new-tab = Otvoriť na novej karte
click-to-unmute = Kliknutím zapnete zvuk
clipboard-message-title = Kopírovanie a vkladanie v Ruffle
clipboard-message-description =
    { $variant ->
       *[unsupported] Váš prehliadač nepodporuje plný prístup k schránke,
        [access-denied] Prístup k schránke bol odmietnutý,
    } ale namiesto toho môžete vždy použiť tieto skratky:
clipboard-message-copy = { " " } pre kopírovanie
clipboard-message-cut = { " " } pre vystrihovanie
clipboard-message-paste = { " " } pre vloženie
error-canvas-reload = Nie je možné znova načítať pomocou vykresľovača plátna, keď sa vykresľovanie plátna už používa.
error-file-protocol =
    Zdá sa, že používate Ruffle na protokole "file:".
    To nie je možné, pretože prehliadače blokujú fungovanie mnohých funkcií z bezpečnostných dôvodov.
    Namiesto toho vám odporúčame nastaviť lokálny server alebo použiť web demo či desktopovú aplikáciu.
error-javascript-config =
    Ruffle narazil na problém v dôsledku nesprávnej konfigurácie JavaScriptu.
    Ak ste správcom servera, odporúčame vám skontrolovať podrobnosti o chybe, aby ste zistili, ktorý parameter je chybný.
    Pomoc môžete získať aj na wiki Ruffle.
error-wasm-not-found =
    Ruffle sa nepodarilo načítať požadovaný komponent súboru „.wasm“.
    Ak ste správcom servera, skontrolujte, či bol súbor správne nahraný.
    Ak problém pretrváva, možno budete musieť použiť nastavenie „publicPath“: pomoc nájdete na wiki Ruffle.
error-wasm-mime-type =
    Ruffle narazil na problém pri pokuse o inicializáciu.
    Tento webový server neposkytuje súbory „.wasm“ so správnym typom MIME.
    Ak ste správcom servera, pomoc nájdete na Ruffle wiki.
error-invalid-swf =
    Ruffle nemôže spracovať požadovaný súbor.
    Najpravdepodobnejším dôvodom je, že požadovaný súbor nie je platným súborom SWF.
error-swf-fetch =
    Ruffle sa nepodarilo načítať SWF súbor Flash.
    Najpravdepodobnejším dôvodom je, že súbor už neexistuje, takže Ruffle nemá čo načítať.
    Skúste požiadať o pomoc správcu webovej lokality.
error-swf-cors =
    Ruffle sa nepodarilo načítať SWF súbor Flash.
    Prístup k načítaniu bol pravdepodobne zablokovaný politikou CORS.
    Ak ste správcom servera, pomoc nájdete na Ruffle wiki.
error-wasm-cors =
    Ruffle sa nepodarilo načítať požadovaný komponent súboru „.wasm“.
    Prístup k načítaniu bol pravdepodobne zablokovaný politikou CORS.
    Ak ste správcom servera, pomoc nájdete na Ruffle wiki.
error-wasm-invalid =
    Ruffle narazil na problém pri pokuse o inicializáciu.
    Zdá sa, že na tejto stránke chýbajú alebo sú neplatné súbory na spustenie Ruffle.
    Ak ste správcom servera, pomoc nájdete na Ruffle wiki.
error-wasm-download =
    Ruffle narazil na problém pri pokuse o inicializáciu.
    Problém sa môže vyriešiť aj sám, takže môžete skúsiť stránku načítať znova.
    V opačnom prípade kontaktujte administrátora stránky.
error-wasm-disabled-on-edge =
    Ruffle sa nepodarilo načítať požadovaný komponent súboru „.wasm“.
    Ak chcete tento problém vyriešiť, skúste otvoriť nastavenia prehliadača, kliknite na položku „Ochrana osobných údajov, vyhľadávanie a služby“, prejdite nadol a vypnite možnosť „Zvýšte svoju bezpečnosť na webe“.
    Vášmu prehliadaču to umožní načítať požadované súbory „.wasm“.
    Ak problém pretrváva, možno budete musieť použiť iný prehliadač.
error-wasm-unsupported-browser =
    Prehliadač, ktorý používate, nepodporuje rozšírenie WebAssembly, ktoré Ruffle vyžaduje na spustenie.
    Prejdite na podporovaný prehliadač.
    Zoznam podporovaných prehliadačov nájdete na Wiki.
error-javascript-conflict =
    Ruffle narazil na problém pri pokuse o inicializáciu.
    Zdá sa, že táto stránka používa kód JavaScript, ktorý je v konflikte s Ruffle.
    Ak ste správcom servera, odporúčame vám skúsiť načítať súbor na prázdnu stránku.
error-javascript-conflict-outdated = Môžete sa tiež pokúsiť nahrať novšiu verziu Ruffle, ktorá môže daný problém vyriešiť (aktuálny build je zastaraný: { $buildDate }).
error-csp-conflict =
    Ruffle narazil na problém pri pokuse o inicializáciu.
    Zásady zabezpečenia obsahu tohto webového servera nepovoľujú spustenie požadovaného komponentu „.wasm“.
    Ak ste správcom servera, pomoc nájdete na Ruffle wiki.
error-unknown =
    Ruffle narazil na problém pri pokuse zobraziť tento Flash obsah.
    { $outdated ->
         [true] Ak ste správcom servera, skúste nahrať novšiu verziu Ruffle (aktuálny build je zastaraný: { $buildDate }).
        *[false] Toto by sa nemalo stať, takže by sme naozaj ocenili, keby ste mohli nahlásiť chybu!
    }
`,"save-manager.ftl":`save-delete-prompt = Naozaj chcete odstrániť tento súbor s uloženými pozíciami?
save-reload-prompt =
    Jediný spôsob, ako { $action ->
         [delete] vymazať
        *[replace] nahradiť
    } tento súbor s uloženými pozíciami bez potenciálneho konfliktu je opätovné načítanie tohto obsahu. Chcete napriek tomu pokračovať?
save-download = Stiahnuť
save-replace = Nahradiť
save-delete = Vymazať
save-backup-all = Stiahnuť všetky súbory s uloženými pozíciami
`,"volume-controls.ftl":`volume-controls-mute = Stlmiť
volume-controls-unmute = Zrušiť stlmenie
`},"sl-SI":{"context_menu.ftl":`context-menu-download-swf = Prenesi SWF
context-menu-copy-debug-info = Kopiraj informacije o odpravljanju napak
context-menu-open-save-manager = Odpri upravitelja shranjevanja
context-menu-about-ruffle =
    { $flavor ->
        [extension] O razširitvi Ruffle ({ $version })
       *[other] O Ruffle ({ $version })
    }
context-menu-hide = Skrij ta meni
context-menu-exit-fullscreen = Izhod iz celozaslonskega načina
context-menu-enter-fullscreen = Vstopi v celozaslonski način
context-menu-volume-controls = Nadzor glasnosti
`,"messages.ftl":`message-cant-embed =
    Ruffle ni mogel zagnati Flash vsebine, vgrajene v to stran.
    Lahko poskusite odpreti datoteko v ločenem zavihku, da se izognete tej težavi.
message-restored-from-bfcache =
    Vaš brskalnik je obnovil to Flash vsebino iz prejšnje seje.
    Da bi začeli na novo, ponovno naložite stran.
panic-title = Nekaj je šlo narobe :(
more-info = Več informacij
run-anyway = Vseeno zaženi
continue = Nadaljuj
report-bug = Prijavi napako
update-ruffle = Posodobite Ruffle
ruffle-demo = Spletni demo
ruffle-desktop = Namizna aplikacija
ruffle-wiki = Oglejte si Ruffle Wiki
enable-hardware-acceleration = Zdi se, da je strojna pospešitev onemogočena. Ruffle bo sicer deloval, vendar bo lahko zelo počasen. Kako omogočiti strojno pospešitev, lahko izveste na spodnji povezavi:
enable-hardware-acceleration-link = Pogosta vprašanja – Pospeševanje strojne opreme v brskalniku Chrome
view-error-details = Poglej podrobnosti napake
open-in-new-tab = Odpri v novem zavihku
click-to-unmute = Kliknite za vklop zvoka
clipboard-message-title = Kopiranje in lepljenje v Ruffle
clipboard-message-description =
    { $variant ->
       *[unsupported] Vaš brskalnik ne podpira polnega dostopa do odložišča,
        [access-denied] Dostop do odložišča je bil zavrnjen,
    } vendar lahko namesto tega vedno uporabite te bližnjice:
clipboard-message-copy = { " " } za kopiranje
clipboard-message-cut = { " " } za izrez
clipboard-message-paste = { " " } za lepljenje
error-canvas-reload = Ne morem ponovno naložiti z upodabljalnikom platna, če je upodabljalnik platna že v uporabi.
error-file-protocol =
    Zdi se, da uporabljate Ruffle na protokolu "file:".
    To ne deluje, ker brskalniki iz varnostnih razlogov blokirajo delovanje mnogih funkcij.
    Namesto tega vam priporočamo, da nastavite lokalni strežnik ali uporabite spletno demo ali namizno aplikacijo.
error-javascript-config =
    Ruffle je naletel na večjo težavo zaradi nepravilne konfiguracije JavaScript.
    Če ste skrbnik strežnika, vas prosimo, da preverite podrobnosti napake in ugotovite, kateri parameter je kriv.
    Za pomoč lahko poiščete tudi wiki Ruffle.
error-wasm-not-found =
    Ruffle ni uspel naložiti potrebne datoteke ".wasm".
    Če ste skrbnik strežnika, preverite, ali je datoteka pravilno naložena.
    Če težava še vedno obstaja, boste morda morali uporabiti nastavitev "publicPath": za pomoč si oglejte wiki Ruffle.
error-wasm-mime-type =
    Ruffle je med poskusom inicializacije naletel na večjo težavo.
    Ta spletni strežnik ne servira datotek ".wasm" s pravilnim tipom MIME.
    Če ste skrbnik strežnika, poiščite pomoč v Ruffle wiki.
error-invalid-swf =
    Ruffle ne more razčleniti zahtevane datoteke.
    Najverjetnejši razlog je, da zahtevana datoteka ni veljavna datoteka SWF.
error-swf-fetch =
    Ruffle ni uspel naložiti datoteke Flash SWF.
    Najverjetnejši razlog je, da datoteka ne obstaja več, zato Ruffle nima kaj naložiti.
    Za pomoč se obrnite na skrbnika spletnega mesta.
error-swf-cors =
    Ruffle ni uspel naložiti datoteke Flash SWF.
    Dostop do prenosa je verjetno blokiran s politiko CORS.
    Če ste skrbnik strežnika, poiščite pomoč v Ruffle wiki.
error-wasm-cors =
    Ruffle ni uspel naložiti potrebne datotečne komponente datoteke ".wasm“.
    Dostop do prenosa je verjetno blokiran s politiko CORS.
    Če ste skrbnik strežnika, poiščite pomoč v Ruffle wiki.
error-wasm-invalid =
    Ruffle je med poskusom inicializacije naletel na večjo težavo.
    Zdi se, da na tej strani manjkajo datoteke ali so datoteke za zagon Ruffle neveljavne.
    Če ste skrbnik strežnika, poiščite pomoč v Ruffle wiki.
error-wasm-download =
    Ruffle je med poskusom inicializacije naletel na večjo težavo.
    Ta se pogosto reši sama, zato lahko poskusite ponovno naložiti stran.
    V nasprotnem primeru se obrnite na skrbnika spletnega mesta.
error-wasm-disabled-on-edge =
    Ruffle ni uspel naložiti potrebne datotečne komponente ".wasm".
    Da bi to popravili, odprite nastavitve brskalnika, kliknite "Zasebnost, iskanje in storitve", pomaknite se navzdol in izklopite "Izboljšajte svojo varnost na spletu".
    Tako bo brskalnik lahko naložil potrebne datoteke ".wasm".
    Če težava še vedno obstaja, boste morda morali uporabiti drug brskalnik.
error-wasm-unsupported-browser =
    Brskalnik, ki ga uporabljate, ne podpira razširitev WebAssembly, ki jih Ruffle potrebuje za delovanje.
    Preklopite na podprt brskalnik.
    Seznam podprtih brskalnikov najdete na Wiki.
error-javascript-conflict =
    Ruffle je med poskusom inicializacije naletel na večjo težavo.
    Zdi se, da ta stran uporablja JavaScript kodo, ki je v nasprotju z Ruffle.
    Če ste skrbnik strežnika, vas prosimo, da poskusite naložiti datoteko na prazno stran.
error-javascript-conflict-outdated = Lahko poskusite naložiti novejšo različico Ruffle, ki bo morda odpravila težavo (trenutna različica je zastarela: { $buildDate }).
error-csp-conflict =
    Ruffle je med poskusom inicializacije naletel na večjo težavo.
    Varnostna politika vsebine tega spletnega strežnika ne dovoljuje izvajanja potrebne komponente ".wasm".
    Če ste skrbnik strežnika, poiščite pomoč v Ruffle wiki.
error-url-invalid =
    Ruffle ni uspel naložiti datoteke Flash SWF.
    Najverjetnejši razlog je, da je bil Ruffleju posredovan neveljaven URL za datoteko SWF.
error-unknown =
    Ruffle je naletel na večjo težavo pri prikazovanju te vsebine Flash.
    { $outdated ->
        [true] Če ste skrbnik strežnika, poskusite naložiti novejšo različico Ruffle (trenutna različica je zastarela: { $buildDate }).
       *[false] To se ne bi smelo zgoditi, zato bi bili zelo hvaležni, če bi prijavili napako!
    }
`,"save-manager.ftl":`save-delete-prompt = Ali ste prepričani, da želite izbrisati to shranjeno datoteko?
save-reload-prompt =
    Edini način, da { $action ->
        [delete] izbrišete
       *[replace] zamenjate
    } to shranjeno datoteko brez morebitnega konflikta, je, da ponovno naložite to vsebino. Želite vseeno nadaljevati?
save-download = Prenesi
save-replace = Zamenjaj
save-delete = Izbriši
save-backup-all = Prenesi vse shranjene datoteke
`,"volume-controls.ftl":`volume-controls-mute = Utišaj
volume-controls-unmute = Vklopi zvok
`},"sr-CS":{"context_menu.ftl":`context-menu-download-swf = Preuzmite .swf datoteku
context-menu-copy-debug-info = Kopirajte informacije za otklanjanje grešaka
context-menu-open-save-manager = Otvori menadžer skladišta
context-menu-about-ruffle =
    { $flavor ->
    [extension] O ekstenziji Ruffle ({ $version })
    *[other] O Ruffle ({ $version })
    }
context-menu-hide = Sakrij ovaj meni
context-menu-exit-fullscreen = Izađi iz režima celog ekrana
context-menu-enter-fullscreen = Pređi na ceo ekran
context-menu-volume-controls = Kontrole jačine zvuka
`,"messages.ftl":`message-cant-embed =
    Ruffle nije mogao da pokrene Fleš ugrađen na ovoj stranici.
    Možete pokušati da otvorite datoteku u posebnoj kartici da biste izbegli ovaj problem.
message-restored-from-bfcache =
    Vaš pregledač je vratio ovaj Fleš sadržaj iz prethodne sesije.
    Molimo vas da ponovo učitate stranicu za novi početak.
panic-title = Nešto je pošlo po zlu :(
more-info = Dodatne informacije
run-anyway = Ipak pokreni
continue = Nastavi
report-bug = Prijavi grešku
update-ruffle = Ažurirajte Ruffle
ruffle-demo = Veb demo
ruffle-desktop = Desktop aplikacija
ruffle-wiki = Pogledajte Ruffle Wiki
enable-hardware-acceleration = Izgleda da je hardversko ubrzanje onemogućeno. Iako Ruffle možda radi, može biti veoma spor. Možete saznati kako da omogućite hardversko ubrzanje prateći donju vezu:
enable-hardware-acceleration-link = Česta pitanja - Hardversko ubrzanje u Chrome-u
view-error-details = Prikaži detalje greške
open-in-new-tab = Otvori u novoj kartici
click-to-unmute = Kliknite da biste uključili zvuk
clipboard-message-title = Kopiranje i nalepljivanje u Ruffle-u
clipboard-message-description =
    { $variant ->
    *[unsupported] Vaš pregledač ne podržava potpun pristup međuspremniku,
    [access-denied] Pristup baferu je zabranjen,
    } ali uvek možete koristiti ove prečice:
clipboard-message-copy = { " " } za kopiju
clipboard-message-cut = { " " } za sečenje
clipboard-message-paste = { " " } za lepljenje
error-canvas-reload = Ne može se ponovo učitati renderer za platno kada je renderer za platno već u upotrebi.
error-file-protocol =
    Izgleda da koristite Ruffle na protokolu "file:".
    Ovo ne funkcioniše jer pregledači blokiraju mnoge funkcije iz bezbednosnih razloga.
    Umesto toga, preporučujemo podešavanje lokalnog servera ili korišćenje veb demo verzije ili desktop aplikacije.
error-javascript-config =
    Ruffle je naišao na ozbiljan problem zbog pogrešne konfiguracije JavaSkripta.
    Ako ste administrator servera, preporučujemo vam da proverite detalje greške kako biste saznali koji parametar uzrokuje problem. Takođe možete da konsultujete Ruffleov viki za pomoć.
error-wasm-not-found =
    Ruffle nije uspeo da učita potrebnu komponentu datoteke ".wasm".
    Ako ste administrator servera, proverite da li je datoteka ispravno otpremljena.
    Ako problem i dalje postoji, možda ćete morati da koristite podešavanje "publicPath": pogledajte Ruffleovu viki stranicu za pomoć.
error-wasm-mime-type =
    Ruffle je naišao na ozbiljan problem prilikom pokušaja inicijalizacije.
    Ovaj veb server ne služi ".wasm" datoteke sa ispravnim MIME tipom.
    Ako ste administrator servera, obratite se Ruffleovom vikiju za pomoć.
error-invalid-swf =
    Ruffle ne može da analizira traženu datoteku.
    Najverovatniji razlog je taj što tražena datoteka nije važeći SWF.
error-swf-fetch =
    Ruffle nije uspeo da učita Fleš SWF datoteku.
    Najverovatniji razlog je taj što datoteka više ne postoji, pa Ruffle nema šta da učita.
    Pokušajte da kontaktirate administratora veb stranice za pomoć.
error-swf-cors =
    Ruffle nije uspeo da učita Fleš SWF datoteku.
    Pristup preuzimanju je verovatno blokiran CORS politikom.
    Ako ste administrator servera, pogledajte Ruffleovu viki stranicu za pomoć.
error-wasm-cors =
    Ruffle nije uspeo da učita potrebnu komponentu datoteke ".wasm".
    Pristup preuzimanju je verovatno blokiran CORS politikom.
    Ako ste administrator servera, pogledajte Ruffleovu viki stranicu za pomoć.
error-wasm-invalid =
    Ruffle je naišao na ozbiljan problem prilikom pokušaja inicijalizacije.
    Izgleda da ovoj stranici nedostaju ili su nevažeće datoteke za pokretanje Rufflea.
    Ako ste administrator servera, pogledajte Ruffleov viki za pomoć.
error-wasm-download =
    Ruffle je naišao na ozbiljan problem prilikom pokušaja inicijalizacije.
    Ovo se često može rešiti jednostavnim ponovnim učitavanjem stranice.
    U suprotnom, kontaktirajte administratora sajta.
error-wasm-disabled-on-edge =
    Ruffle nije uspeo da učita potrebnu komponentnu datoteku ".wasm".
    Da biste rešili ovaj problem, pokušajte da otvorite podešavanja pregledača, kliknete na "Privatnost, pretraga i usluge", pomerite se nadole i isključite "Poboljšaj bezbednost veba".
    Ovo će omogućiti vašem pregledaču da učita potrebne ".wasm" datoteke.
    Ako problem i dalje postoji, možda ćete morati da koristite drugi pregledač.
error-wasm-unsupported-browser =
    Pregledač koji koristite ne podržava WebAssembly ekstenzije potrebne za rad Ruffle-a.
    Molimo vas da pređete na podržani pregledač.
    Lista podržanih pregledača može se naći na Viki stranici.
error-javascript-conflict =
    Ruffle je naišao na ozbiljan problem prilikom pokušaja inicijalizacije.
    Izgleda da ova stranica koristi JavaSkript kod koji je u sukobu sa Ruffleom.
    Ako ste administrator servera, pozivamo vas da pokušate da otpremite datoteku na praznu stranicu.
error-javascript-conflict-outdated = Takođe možete pokušati da otpremite noviju verziju programa Ruffle koja bi mogla da reši problem (trenutna verzija je zastarela: { $buildDate }).
error-csp-conflict =
    Ruffle je naišao na ozbiljan problem prilikom pokušaja inicijalizacije.
    Politike bezbednosti sadržaja ovog veb servera ne dozvoljavaju pokretanje potrebne komponente ".wasm".
    Ako ste administrator servera, obratite se Ruffleovom vikiju za pomoć.
error-unknown =
    Ruffle je naišao na ozbiljan problem prilikom pokušaja prikazivanja ovog Fleš sadržaja.
    { $outdated ->
    [true] Ako ste administrator servera, pokušajte da otpremite noviju verziju Rufflea (trenutna verzija je zastarela: { $buildDate }).
    *[false] Ovo ne bi trebalo da se dešava, pa bismo vam bili veoma zahvalni ako biste prijavili grešku!
    }
`,"save-manager.ftl":`save-delete-prompt = Da li ste sigurni da želite da obrišete ovu datoteku za čuvanje?
save-reload-prompt =
    Jedini način da { $action ->
        [delete] obrišete
       *[replace] zamenite
    } ovu sačuvanu datoteku bez mogućih konflikata jeste da ponovo učitate ovaj sadržaj. Da li želite da ipak nastavite?
save-download = Preuzmite
save-replace = Zameni
save-delete = Obriši
save-backup-all = Preuzmi sve sačuvane datoteke
`,"volume-controls.ftl":`volume-controls-mute = Isključi zvuk
volume-controls-unmute = Uključi zvuk
`},"sr-SP":{"context_menu.ftl":`context-menu-download-swf = Преузмите .swf датотеку
context-menu-copy-debug-info = Копирајте информације за отклањање грешака
context-menu-open-save-manager = Отвори менаџер складишта
context-menu-about-ruffle =
    { $flavor ->
    [extension] О екстензији Ruffle ({ $version })
    *[other] О Ruffle ({ $version })
    }
context-menu-hide = Сакриј овај мени
context-menu-exit-fullscreen = Изађи из режима целог екрана
context-menu-enter-fullscreen = Пређи на цео екран
context-menu-volume-controls = Контроле јачине звука
`,"messages.ftl":`message-cant-embed =
    Ruffle није могао да покрене Флеш уграђен на овој страници.
    Можете покушати да отворите датотеку у посебној картици да бисте избегли овај проблем.
message-restored-from-bfcache =
    Ваш прегледач је вратио овај Флеш садржај из претходне сесије.
    Молимо вас да поново учитате страницу за нови почетак.
panic-title = Нешто је пошло по злу :(
more-info = Додатне информације
run-anyway = Ипак покрени
continue = Настави
report-bug = Пријави грешку
update-ruffle = Ажурирајте Ruffle
ruffle-demo = Веб демо
ruffle-desktop = Десктоп апликација
ruffle-wiki = Погледајте Ruffle Wiki
enable-hardware-acceleration = Изгледа да је хардверско убрзање онемогућено. Иако Ruffle можда ради, може бити веома спор. Можете сазнати како да омогућите хардверско убрзање пратећи доњу везу:
enable-hardware-acceleration-link = Честа питања - Хардверско убрзање у Chrome-у
view-error-details = Прикажи детаље грешке
open-in-new-tab = Отвори у новој картици
click-to-unmute = Кликните да бисте укључили звук
clipboard-message-title = Копирање и налепљивање у Ruffle-у
clipboard-message-description =
    { $variant ->
    *[unsupported] Ваш прегледач не подржава потпун приступ међуспремнику,
    [access-denied] Приступ баферу је забрањен,
    } али увек можете користити ове пречице:
clipboard-message-copy = { " " } за копију
clipboard-message-cut = { " " } за сечење
clipboard-message-paste = { " " } за лепљење
error-canvas-reload = Не може се поново учитати рендерер за платно када је рендерер за платно већ у употреби.
error-file-protocol =
    Изгледа да користите Ruffle на протоколу "file:".
    Ово не функционише јер прегледачи блокирају многе функције из безбедносних разлога.
    Уместо тога, препоручујемо подешавање локалног сервера или коришћење веб демо верзије или десктоп апликације.
error-javascript-config =
    Ruffle је наишао на озбиљан проблем због погрешне конфигурације ЈаваСкрипта.
    Ако сте администратор сервера, препоручујемо вам да проверите детаље грешке како бисте сазнали који параметар узрокује проблем. Такође можете да консултујете Ruffleов вики за помоћ.
error-wasm-not-found =
    Ruffle није успео да учита потребну компоненту датотеке ".wasm".
    Ако сте администратор сервера, проверите да ли је датотека исправно отпремљена.
    Ако проблем и даље постоји, можда ћете морати да користите подешавање "publicPath": погледајте Ruffleову вики страницу за помоћ.
error-wasm-mime-type =
    Ruffle је наишао на озбиљан проблем приликом покушаја иницијализације.
    Овај веб сервер не служи ".wasm" датотеке са исправним MIME типом.
    Ако сте администратор сервера, обратите се Ruffleовом викију за помоћ.
error-invalid-swf =
    Ruffle не може да анализира тражену датотеку.
    Највероватнији разлог је тај што тражена датотека није важећи SWF.
error-swf-fetch =
    Ruffle није успео да учита Флеш SWF датотеку.
    Највероватнији разлог је тај што датотека више не постоји, па Ruffle нема шта да учита.
    Покушајте да контактирате администратора веб странице за помоћ.
error-swf-cors =
    Ruffle није успео да учита Флеш SWF датотеку.
    Приступ преузимању је вероватно блокиран CORS политиком.
    Ако сте администратор сервера, погледајте Ruffleову вики страницу за помоћ.
error-wasm-cors =
    Ruffle није успео да учита потребну компоненту датотеке ".wasm".
    Приступ преузимању је вероватно блокиран CORS политиком.
    Ако сте администратор сервера, погледајте Ruffleову вики страницу за помоћ.
error-wasm-invalid =
    Ruffle је наишао на озбиљан проблем приликом покушаја иницијализације.
    Изгледа да овој страници недостају или су неважеће датотеке за покретање Ruffleа.
    Ако сте администратор сервера, погледајте Ruffleов вики за помоћ.
error-wasm-download =
    Ruffle је наишао на озбиљан проблем приликом покушаја иницијализације.
    Ово се често може решити једноставним поновним учитавањем странице.
    У супротном, контактирајте администратора сајта.
error-wasm-disabled-on-edge =
    Ruffle није успео да учита потребну компонентну датотеку ".wasm".
    Да бисте решили овај проблем, покушајте да отворите подешавања прегледача, кликнете на "Приватност, претрага и услуге", померите се надоле и искључите "Побољшај безбедност веба".
    Ово ће омогућити вашем прегледачу да учита потребне ".wasm" датотеке.
    Ако проблем и даље постоји, можда ћете морати да користите други прегледач.
error-wasm-unsupported-browser =
    Прегледач који користите не подржава WebAssembly екстензије потребне за рад Ruffle-а.
    Молимо вас да пређете на подржани прегледач.
    Листа подржаних прегледача може се наћи на Вики страници.
error-javascript-conflict =
    Ruffle је наишао на озбиљан проблем приликом покушаја иницијализације.
    Изгледа да ова страница користи ЈаваСкрипт код који је у сукобу са Ruffleом.
    Ако сте администратор сервера, позивамо вас да покушате да отпремите датотеку на празну страницу.
error-javascript-conflict-outdated = Такође можете покушати да отпремите новију верзију програма Ruffle која би могла да реши проблем (тренутна верзија је застарела: { $buildDate }).
error-csp-conflict =
    Ruffle је наишао на озбиљан проблем приликом покушаја иницијализације.
    Политике безбедности садржаја овог веб сервера не дозвољавају покретање потребне компоненте ".wasm".
    Ако сте администратор сервера, обратите се Ruffleовом викију за помоћ.
error-unknown =
    Ruffle је наишао на озбиљан проблем приликом покушаја приказивања овог Флеш садржаја.
    { $outdated ->
    [true] Ако сте администратор сервера, покушајте да отпремите новију верзију Ruffleа (тренутна верзија је застарела: { $buildDate }).
    *[false] Ово не би требало да се дешава, па бисмо вам били веома захвални ако бисте пријавили грешку!
    }
`,"save-manager.ftl":`save-delete-prompt = Да ли сте сигурни да желите да обришете ову датотеку за чување?
save-reload-prompt =
    Једини начин да { $action ->
        [delete] обришете
       *[replace] замените
    } ову сачувану датотеку без могућих конфликата јесте да поново учитате овај садржај. Да ли желите да ипак наставите?
save-download = Преузмите
save-replace = Замени
save-delete = Обриши
save-backup-all = Преузми све сачуване датотеке
`,"volume-controls.ftl":`volume-controls-mute = Искључи звук
volume-controls-unmute = Укључи звук
`},"sv-SE":{"context_menu.ftl":`context-menu-download-swf = Ladda ned SWF-fil
context-menu-copy-debug-info = Kopiera felsökningsinformation
context-menu-open-save-manager = Öppna sparfilshanteraren
context-menu-about-ruffle =
    { $flavor ->
        [extension] Om Ruffle-tillägget ({ $version })
       *[other] Om Ruffle ({ $version })
    }
context-menu-hide = Dölj den här menyn
context-menu-exit-fullscreen = Avsluta helskärm
context-menu-enter-fullscreen = Aktivera helskärmsläge
context-menu-volume-controls = Ljudkontroller
`,"messages.ftl":`message-cant-embed =
    Ruffle kunde inte köra Flash-innehållet som är inbäddat på den här sidan.
    Du kan försöka kringgå problemet genom att öppna filen på en separat flik.
message-restored-from-bfcache =
    Din webbläsare återställde detta Flash-innehåll från en tidigare session.
    För att börja på nytt, ladda om sidan.
panic-title = Något gick fel :(
more-info = Mer information
run-anyway = Kör ändå
continue = Fortsätt
report-bug = Rapportera fel
update-ruffle = Uppdatera Ruffle
ruffle-demo = Webbdemo
ruffle-desktop = Skrivbordsprogram
ruffle-wiki = Visa Ruffles wiki
enable-hardware-acceleration = Hårdvaruaccelerationen verkar vara avstängd. Ruffle kan fortfarande fungera, men det kan gå mycket långsamt. Följ länken nedan för information om hur du aktiverar hårdvaruacceleration:
enable-hardware-acceleration-link = FAQ – hårdvaruacceleration i Chrome
view-error-details = Visa felinformation
open-in-new-tab = Öppna i en ny flik
click-to-unmute = Klicka för att slå på ljudet
clipboard-message-title = Kopiera och klistra in i Ruffle
clipboard-message-description =
    { $variant ->
       *[unsupported] Din webbläsare har inte fullständig åtkomst till urklippet,
        [access-denied] Urklippsåtkomst har nekats,
    } men du kan använda dessa kortkommandon istället:
clipboard-message-copy = { " " } för att kopiera
clipboard-message-cut = { " " } för att klippa ut
clipboard-message-paste = { " " } för att klistra in
error-canvas-reload = Kan inte ladda om med canvas-renderaren när den redan används.
error-file-protocol =
    Det verkar som att du kör Ruffle via protokollet ”file:”.
    Det fungerar inte eftersom webbläsare av säkerhetsskäl blockerar många nödvändiga funktioner.
    Konfigurera i stället en lokal server eller använd webbdemon eller skrivbordsprogrammet.
error-javascript-config =
    Ruffle har stött på ett allvarligt problem på grund av en felaktig JavaScript-konfiguration.
    Om du är serveradministratör kan du kontrollera felinformationen för att se vilken parameter som orsakar felet.
    Du kan även få hjälp i Ruffles wiki.
error-wasm-not-found =
    Ruffle kunde inte läsa in den nödvändiga ”.wasm”-filen.
    Om du är serveradministratör bör du kontrollera att filen har laddats upp korrekt.
    Om problemet kvarstår kan du behöva använda inställningen ”publicPath”. Mer information finns i Ruffles wiki.
error-wasm-mime-type =
    Ruffle har stött på ett allvarligt problem under initieringen.
    Webbservern levererar inte ”.wasm”-filer med rätt MIME-typ.
    Om du är serveradministratör finns mer information i Ruffles wiki.
error-invalid-swf =
    Ruffle kan inte tolka den begärda filen.
    Den troligaste orsaken är att filen inte är en giltig SWF-fil.
error-swf-fetch =
    Ruffle kunde inte läsa in Flash-SWF-filen.
    Den troligaste orsaken är att filen inte längre finns och därför inte kan läsas in.
    Kontakta webbplatsens administratör för hjälp.
error-swf-cors =
    Ruffle kunde inte läsa in Flash-SWF-filen.
    Hämtningen har troligen blockerats av CORS-policyn.
    Om du är serveradministratör finns mer information i Ruffles wiki.
error-wasm-cors =
    Ruffle kunde inte läsa in den nödvändiga ”.wasm”-filen.
    Hämtningen har troligen blockerats av CORS-policyn.
    Om du är serveradministratör finns mer information i Ruffles wiki.
error-wasm-invalid =
    Ruffle har stött på ett allvarligt problem under initieringen.
    Sidan verkar sakna giltiga filer som krävs för att köra Ruffle.
    Om du är serveradministratör finns mer information i Ruffles wiki.
error-wasm-download =
    Ruffle har stött på ett stort fel under initieringen.
    Detta kan ofta lösas av sig själv så du kan prova att ladda om sidan.
    Kontakta annars vänligen webbplatsens administratör.
error-wasm-disabled-on-edge =
    Ruffle kunde inte läsa in den nödvändiga ”.wasm”-filen.
    Försök åtgärda problemet genom att öppna webbläsarens inställningar, klicka på ”Sekretess, sökning och tjänster”, rulla ned och stänga av ”Förbättra säkerheten på webben”.
    Då kan webbläsaren läsa in de nödvändiga ”.wasm”-filerna.
    Om problemet kvarstår kan du behöva använda en annan webbläsare.
error-wasm-unsupported-browser =
    Webbläsaren stöder inte de WebAssembly-tillägg som krävs för att köra Ruffle.
    Byt till en webbläsare som stöds.
    En lista över kompatibla webbläsare finns i wikin.
error-javascript-conflict =
    Ruffle har stött på ett allvarligt problem under initieringen.
    Sidan verkar använda JavaScript-kod som står i konflikt med Ruffle.
    Om du är serveradministratör kan du försöka läsa in filen på en tom sida.
error-javascript-conflict-outdated = Du kan också försöka ladda upp en nyare version av Ruffle, vilket kan kringgå problemet (nuvarande version är utdaterad: { $buildDate }).
error-csp-conflict =
    Ruffle har stött på ett allvarligt problem under initieringen.
    Webbserverns innehållssäkerhetspolicy tillåter inte att den nödvändiga ”.wasm”-komponenten körs.
    Om du är serveradministratör finns mer information i Ruffles wiki.
error-url-invalid =
    Ruffle kunde inte läsa in Flash-SWF-filen.
    Den troligaste orsaken är att Ruffle fick en ogiltig URL till SWF-filen.
error-unknown =
    Ruffle har stött på ett stort fel medan den försökte visa Flash-innehållet.
    { $outdated ->
        [true] Om du är serveradministratören försök att ladda upp en nyare version av Ruffle (nuvarande version är utdaterad: { $buildDate }).
       *[false] Detta är inte tänkt att hända så vi skulle verkligen uppskatta om du kunde rapportera in en bugg!
    }
`,"save-manager.ftl":`save-delete-prompt = Vill du ta bort den här sparfilen?
save-reload-prompt =
    Det enda sättet att { $action ->
        [delete] ta bort
       *[replace] ersätta
    } den här sparfilen utan risk för konflikt är att läsa in innehållet igen. Vill du fortsätta ändå?
save-download = Ladda ned
save-replace = Ersätt
save-delete = Ta bort
save-backup-all = Ladda ned alla sparfiler
`,"volume-controls.ftl":`volume-controls-mute = Stäng av ljud
volume-controls-unmute = Slå på ljudet
`},"th-TH":{"context_menu.ftl":`context-menu-volume-controls = ปุ่มระดับเสียง
`,"messages.ftl":`ruffle-demo = เว็บตัวอย่าง
ruffle-wiki = ดูวิกิ Ruffle
`,"save-manager.ftl":`save-delete-prompt = คุณแน่ใจหรือว่าจะลบไฟล์นี้?
`,"volume-controls.ftl":`volume-controls-mute = ปิดเสียง
volume-controls-unmute = ใช้เสียง
`},"tr-TR":{"context_menu.ftl":`context-menu-download-swf = .swf'i indir
context-menu-copy-debug-info = Hata ayıklama bilgisini kopyala
context-menu-open-save-manager = Kayıt yöneticisini aç
context-menu-about-ruffle =
    { $flavor ->
        [extension] Ruffle Uzantısı Hakkında ({ $version })
       *[other] Ruffle Hakkında ({ $version })
    }
context-menu-hide = Bu menüyü gizle
context-menu-exit-fullscreen = Tam ekrandan çık
context-menu-enter-fullscreen = Tam ekran yap
context-menu-volume-controls = Ses kontrolleri
`,"messages.ftl":`message-cant-embed =
    Ruffle, bu sayfaya gömülü Flash'ı çalıştıramadı.
    Bu sorunu ortadan kaldırmak için dosyayı ayrı bir sekmede açmayı deneyebilirsiniz.
message-restored-from-bfcache =
    Tarayıcınız bu Flash içeriğini önceki bir oturumdan geri yükledi.
    Sıfırdan başlamak için sayfayı yeniden yükleyin.
panic-title = Bir şeyler yanlış gitti :(
more-info = Daha fazla bilgi
run-anyway = Yine de çalıştır
continue = Devam et
report-bug = Hata bildir
update-ruffle = Ruffle'ı güncelle
ruffle-demo = Ağ Demosu
ruffle-desktop = Masaüstü uygulaması
ruffle-wiki = Ruffle wiki'yi görüntüle
enable-hardware-acceleration = Donanım hızlandırması etkin değil gibi görünüyor. Ruffle çalışabilir ancak çok yavaş olabilir. Donanım hızlandırmasını nasıl etkinleştirebileceğinizi bu linkten öğrenebilirsiniz:
enable-hardware-acceleration-link = SSS - Chrome Donanım Hızlandırması
view-error-details = Hata ayrıntılarını görüntüle
open-in-new-tab = Yeni sekmede aç
click-to-unmute = Sesi açmak için tıklayın
clipboard-message-title = Ruffle'da kopyalama ve yapıştırma
clipboard-message-description =
    { $variant ->
    *[unsupported] Tarayıcınız tam panoya erişimi desteklemiyor,
    [access-denied] Pano erişimi reddedildi,
    } ancak pano yerine her zaman bu kısayolları kullanabilirsiniz:
clipboard-message-copy = { " " } kopyalamak için
clipboard-message-cut = { " " } kesmek için
clipboard-message-paste = { " " } yapıştırmak için
error-canvas-reload = Tuval oluşturucusu kullanımda olduğunda tuval oluşturucusu ile yeniden yükleme yapılamaz.
error-file-protocol =
    Görünüşe göre Ruffle'ı "dosya:" protokolünde çalıştırıyorsunuz.
    Tarayıcılar güvenlik nedenleriyle birçok özelliğin çalışmasını engellediğinden bu işe yaramaz.
    Bunun yerine, sizi yerel bir sunucu kurmaya veya ağın demosunu ya da masaüstü uygulamasını kullanmaya davet ediyoruz.
error-javascript-config =
    Ruffle, yanlış bir JavaScript yapılandırması nedeniyle önemli bir sorunla karşılaştı.
    Sunucu yöneticisiyseniz, hangi parametrenin hatalı olduğunu bulmak için sizi hata ayrıntılarını kontrol etmeye davet ediyoruz.
    Yardım için Ruffle wiki'sine de başvurabilirsiniz.
error-wasm-not-found =
    Ruffle gerekli ".wasm" dosya bileşenini yükleyemedi.
    Sunucu yöneticisi iseniz, lütfen dosyanın doğru bir şekilde yüklendiğinden emin olun.
    Sorun devam ederse, "publicPath" ayarını kullanmanız gerekebilir: yardım için lütfen Ruffle wiki'sine başvurun.
error-wasm-mime-type =
    Ruffle, başlatmaya çalışırken önemli bir sorunla karşılaştı.
    Bu web sunucusu, doğru MIME tipinde ".wasm" dosyaları sunmuyor.
    Sunucu yöneticisiyseniz, yardım için lütfen Ruffle wiki'sine başvurun.
error-invalid-swf =
    Ruffle istenen dosyayı ayrıştıramıyor.
    Bunun en olası nedeni, istenen dosyanın geçerli bir SWF olmamasıdır.
error-swf-fetch =
    Ruffle, Flash SWF dosyasını yükleyemedi.
    Bunun en olası nedeni, dosyanın artık mevcut olmaması ve bu nedenle Ruffle'ın yükleyeceği hiçbir şeyin olmamasıdır.
    Yardım için web sitesi yöneticisiyle iletişime geçmeyi deneyin.
error-swf-cors =
    Ruffle, Flash SWF dosyasını yükleyemedi.
    Getirme erişimi muhtemelen CORS politikası tarafından engellenmiştir.
    Sunucu yöneticisiyseniz, yardım için lütfen Ruffle wiki'sine başvurun.
error-wasm-cors =
    Ruffle gerekli ".wasm" dosya bileşenini yükleyemedi.
    Getirme erişimi muhtemelen CORS politikası tarafından engellenmiştir.
    Sunucu yöneticisiyseniz, yardım için lütfen Ruffle wiki'sine başvurun.
error-wasm-invalid =
    Ruffle, başlatmaya çalışırken önemli bir sorunla karşılaştı.
    Görünüşe göre bu sayfada Ruffle'ı çalıştırmak için eksik veya geçersiz dosyalar var.
    Sunucu yöneticisiyseniz, yardım için lütfen Ruffle wiki'sine başvurun.
error-wasm-download =
    Ruffle, başlatmaya çalışırken önemli bir sorunla karşılaştı.
    Bu genellikle kendi kendine çözülebilir, bu nedenle sayfayı yeniden yüklemeyi deneyebilirsiniz.
    Aksi takdirde, lütfen site yöneticisiyle iletişime geçin.
error-wasm-disabled-on-edge =
    Ruffle gerekli ".wasm" dosya bileşenini yükleyemedi.
    Bunu düzeltmek için tarayıcınızın ayarlarını açın, "Gizlilik, arama ve hizmetler"i tıklayın, aşağı kaydırın ve "Web'de güvenliğinizi artırın"ı kapatmayı deneyin.
    Bu, tarayıcınızın gerekli ".wasm" dosyalarını yüklemesine izin verecektir.
    Sorun devam ederse, farklı bir tarayıcı kullanmanız gerekebilir.
error-wasm-unsupported-browser =
    Kullandığınız tarayıcı, Ruffle'ın çalışması için gereken WebAssembly uzantılarını desteklemiyor.
    Lütfen desteklenen bir tarayıcıya geçin.
    Wiki'de desteklenen tarayıcıların bir listesini bulabilirsiniz.
error-javascript-conflict =
    Ruffle, başlatmaya çalışırken önemli bir sorunla karşılaştı.
    Görünüşe göre bu sayfa, Ruffle ile çakışan JavaScript kodu kullanıyor.
    Sunucu yöneticisiyseniz, sizi dosyayı boş bir sayfaya yüklemeyi denemeye davet ediyoruz.
error-javascript-conflict-outdated = Ayrıca sorunu giderebilecek daha yeni bir Ruffle sürümü yüklemeyi de deneyebilirsiniz (mevcut yapım eskimiş: { $buildDate }).
error-csp-conflict =
    Ruffle, başlatmaya çalışırken önemli bir sorunla karşılaştı.
    Bu web sunucusunun İçerik Güvenliği Politikası, gerekli ".wasm" bileşeninin çalışmasına izin vermiyor.
    Sunucu yöneticisiyseniz, yardım için lütfen Ruffle wiki'sine bakın.
error-url-invalid =
    Ruffle, Flash SWF dosyasını yükleyemedi.
    Bunun en olası nedeni, SWF dosyası için Ruffle'a geçersiz bir URL iletilmiş olmasıdır.
error-unknown =
    Ruffle, bu Flash içeriğini görüntülemeye çalışırken önemli bir sorunla karşılaştı.
    { $outdated ->
        [true] Sunucu yöneticisiyseniz, lütfen Ruffle'ın daha yeni bir sürümünü yüklemeyi deneyin (mevcut yapım eskimiş: { $buildDate }).
       *[false] Bunun olmaması gerekiyor, bu yüzden bir hata bildirebilirseniz çok memnun oluruz!
    }
`,"save-manager.ftl":`save-delete-prompt = Bu kayıt dosyasını silmek istediğinize emin misiniz?
save-reload-prompt =
    Bu kaydetme dosyasını potansiyel çakışma olmadan { $action ->
        [delete] silmenin
       *[replace] değiştirmenin
    } tek yolu, bu içeriği yeniden yüklemektir. Yine de devam etmek istiyor musunuz?
save-download = İndir
save-replace = Değiştir
save-delete = Sil
save-backup-all = Tüm kayıt dosyalarını indir
`,"volume-controls.ftl":`volume-controls-mute = Sustur
volume-controls-unmute = Susturmayı kaldır
`},"tt-RU":{"context_menu.ftl":`context-menu-download-swf = SWF файлны йөкләү
context-menu-copy-debug-info = Дебаг мәгълүматын күчерү
context-menu-open-save-manager = Саклау менеджерын ачу
context-menu-about-ruffle =
    { $flavor ->
        [extension] Ruffle өстәмәсе турында ({ $version })
       *[other] Ruffle турында ({ $version })
    }
context-menu-hide = Бу менюны яшер
context-menu-exit-fullscreen = Тулы экраннан чыгу
context-menu-enter-fullscreen = Тулы экраннан күчү
context-menu-volume-controls = Тавыш көйләүләре
`,"messages.ftl":`panic-title = Нәрсәдер дөрес эшләмәгән :(
more-info = Тулырак
run-anyway = Барыбер эшләт
continue = Дәвам итү
report-bug = Хата турында хәбәр итү
open-in-new-tab = Яңа салынмада ачу
`,"save-manager.ftl":``,"volume-controls.ftl":`volume-controls-mute = Тавышны ябу
volume-controls-unmute = Тавышны ачу
`},"uk-UA":{"context_menu.ftl":`context-menu-download-swf = Завантажити SWF
context-menu-copy-debug-info = Копіювати інформацію про налагодження
context-menu-open-save-manager = Відкрити менеджер збереження
context-menu-about-ruffle =
    { $flavor ->
        [extension] Про розширення Ruffle ({ $version })
       *[other] Про Ruffle ({ $version })
    }
context-menu-hide = Приховати це меню
context-menu-exit-fullscreen = Вийти з повноекранного режиму
context-menu-enter-fullscreen = Перейти в повноекранний режим
context-menu-volume-controls = Елементи керування гучністю
`,"messages.ftl":`message-cant-embed = Ruffle не вдалося запустити Flash, вбудований у цю сторінку. Ви можете спробувати відкрити файл в окремій вкладці, щоб уникнути цієї проблеми.
message-restored-from-bfcache =
    Ваш браузер відновив цей Flash-вміст із попередньої сесії.
    Щоб почати заново, оновіть сторінку.
panic-title = Щось пішло не так :(
more-info = Більше інформації
run-anyway = Запустити все одно
continue = Продовжити
report-bug = Повідомити про помилку
update-ruffle = Оновити Ruffle
ruffle-demo = Вебдемонстрація
ruffle-desktop = Застосунок робочого столу
ruffle-wiki = Переглянути Ruffle Wiki
enable-hardware-acceleration = Схоже, апаратне прискорення вимкнено. Хоча Ruffle може працювати, це може бути дуже повільним. Ви можете дізнатися, як увімкнути апаратне прискорення, перейшовши за посиланням нижче:
enable-hardware-acceleration-link = FAQ - Апаратне прискорення Chrome
view-error-details = Переглянути деталі помилки
open-in-new-tab = Відкрити в новій вкладці
click-to-unmute = Натисніть, щоб увімкнути звук
clipboard-message-title = Копіювання та вставлення в Ruffle
clipboard-message-description =
    { $variant ->
       *[unsupported] Ваш браузер не підтримує повний доступ до буфера обміну,
        [access-denied] У доступі до буфера обміну відмовлено,
    } але ви завжди можете скористатися цими ярликами:
clipboard-message-copy = { " " } для копіювання
clipboard-message-cut = { " " } для вирізання
clipboard-message-paste = { " " } для вставлення
error-canvas-reload = Неможливо оновити з Canvas рендерером, коли Canvas рендерер вже використовується.
error-file-protocol = Здається, ви запускаєте Ruffle за протоколом "file:". Це не працює, оскільки браузери блокують роботу багатьох функцій з міркувань безпеки. Замість цього ми запрошуємо вас налаштувати локальний сервер або скористатися вебдемонстрацією чи застосунком робочого столу.
error-javascript-config = Ruffle зіткнувся з серйозною проблемою через неправильну конфігурацію JavaScript. Якщо ви адміністратор сервера, ми пропонуємо вам перевірити деталі помилки, щоб дізнатися, який параметр є несправним. Ви також можете звернутися за допомогою до Ruffle Wiki.
error-wasm-not-found = Ruffle не вдалося завантажити необхідний файловий компонент ".wasm". Якщо ви адміністратор сервера, переконайтеся, що файл завантажено правильно. Якщо проблема не зникає, можливо, вам знадобиться скористатися налаштуванням "publicPath": будь ласка, зверніться до Ruffle Wiki, щоб отримати допомогу.
error-wasm-mime-type = Ruffle зіткнувся з серйозною проблемою під час спроби ініціалізації. Цей вебсервер не обслуговує файли ".wasm" із правильним типом MIME. Якщо ви адміністратор сервера, зверніться до Ruffle Wiki, щоб отримати допомогу.
error-invalid-swf = Ruffle не може проаналізувати файл запиту. Найімовірніша причина полягає в тому, що файл запиту не є дійсним SWF.
error-swf-fetch = Ruffle не вдалося завантажити файл Flash SWF. Найімовірніша причина полягає в тому, що файл більше не існує, тому Ruffle нема чого завантажити. Спробуйте звернутися по допомогу до адміністратора сайту.
error-swf-cors = Ruffle не вдалося завантажити файл Flash SWF. Можливо, доступ до отримання було заблоковано політикою CORS. Якщо ви адміністратор сервера, зверніться до Ruffle Wiki, щоб отримати допомогу.
error-wasm-cors = Ruffle не вдалося завантажити необхідний файловий компонент ".wasm". Можливо, доступ до отримання було заблоковано політикою CORS. Якщо ви адміністратор сервера, зверніться до Ruffle Wiki, щоб отримати допомогу.
error-wasm-invalid = Ruffle зіткнувся з серйозною проблемою під час спроби ініціалізації. Здається, на цій сторінці відсутні або недійсні файли для запуску Ruffle. Якщо ви адміністратор сервера, зверніться до Ruffle Wiki, щоб отримати допомогу.
error-wasm-download = Ruffle зіткнувся з серйозною проблемою під час спроби ініціалізації. Часто це може вирішитися само собою, тому ви можете спробувати оновити сторінку. В іншому випадку зверніться до адміністратора сайту.
error-wasm-disabled-on-edge = Ruffle не вдалося завантажити необхідний файловий компонент ".wasm". Щоб виправити це, спробуйте відкрити налаштування вашого браузера, натиснути «Конфіденційність, пошук і служби», прокрутити вниз і вимкнути «Підвищити безпеку в інтернеті». Це дозволить вашому браузеру завантажити необхідні файли «.wasm». Якщо проблема не зникає, можливо, вам доведеться скористатися іншим браузером.
error-wasm-unsupported-browser =
    Ваш браузер не підтримує розширення WebAssembly, необхідні для роботи Ruffle.
    Будь ласка, переключіться на підтримуваний браузер.
    Список підтримуваних браузерів можна знайти у Вікі.
error-javascript-conflict = Ruffle зіткнувся з серйозною проблемою під час спроби ініціалізації. Схоже, що ця сторінка використовує код JavaScript, який конфліктує з Ruffle. Якщо ви адміністратор сервера, ми запрошуємо вас спробувати завантажити файл на порожній сторінці.
error-javascript-conflict-outdated = Ви також можете спробувати завантажити новішу версію Ruffle, яка може уникнути проблеми (поточна збірка застаріла: { $buildDate }).
error-csp-conflict = Ruffle зіткнувся з серйозною проблемою під час спроби ініціалізації. Політика безпеки контенту цього вебсервера не дозволяє запускати необхідний компонент ".wasm". Якщо ви адміністратор сервера, зверніться до Ruffle Wiki, щоб отримати допомогу.
error-url-invalid =
    Ruffle не вдалося завантажити Flash SWF-файл.
    Найімовірніше, до Ruffle було передано неправильний URL SWF-файлу.
error-unknown =
    Ruffle зіткнувся з серйозною проблемою під час спроби відобразити цей Flash контент.
    { $outdated ->
        [true] Якщо ви адміністратор сервера, спробуйте завантажити новішу версію Ruffle (поточна збірка застаріла: { $buildDate }).
       *[false] Цього не повинно відбуватися, тому ми будемо дуже вдячні, якщо ви повідомите про помилку!
    }
`,"save-manager.ftl":`save-delete-prompt = Ви впевнені, що хочете видалити цей файл збереження?
save-reload-prompt =
    Єдиний спосіб { $action ->
        [delete] видалити
       *[replace] замінити
    } цей файл збереження без потенційного конфлікту є перезавантаження цього контенту. Ви все одно бажаєте продовжити?
save-download = Завантажити
save-replace = Замінити
save-delete = Видалити
save-backup-all = Завантажити всі файли збереження
`,"volume-controls.ftl":`volume-controls-mute = Вимкнути звук
volume-controls-unmute = Увімкнути звук
`},"vi-VN":{"context_menu.ftl":`context-menu-download-swf = Tải về file SWF
context-menu-copy-debug-info = Sao chép thông tin gỡ lỗi
context-menu-open-save-manager = Mở trình quản lý lưu file
context-menu-about-ruffle =
    { $flavor ->
        [extension] Giới thiệu về phần mở rộng Ruffle ({ $version })
       *[other] Giới thiệu về Ruffle ({ $version })
    }
context-menu-hide = Ẩn menu này
context-menu-exit-fullscreen = Thoát chế độ toàn màn hình
context-menu-enter-fullscreen = Chuyển sang chế độ toàn màn hình
context-menu-volume-controls = Tuỳ chỉnh âm lượng
`,"messages.ftl":`message-cant-embed =
    Ruffle không thể chạy nội dung Flash được nhúng trong trang này.
    Bạn có thể thử mở tệp ở một tab riêng biệt để tránh sự cố này.
message-restored-from-bfcache = Trình duyệt đã khôi phục lại nội dung Flash từ phiên gần nhất. Tải lại trang nếu muốn bắt đầu lại từ đầu.
panic-title = Có lỗi xảy ra :(
more-info = Thông tin thêm
run-anyway = Vẫn khởi chạy
continue = Tiếp tục
report-bug = Báo cáo lỗi
update-ruffle = Cập nhật Ruffle
ruffle-demo = Trang demo
ruffle-desktop = Ứng dụng desktop
ruffle-wiki = Truy cập Ruffle Wiki
enable-hardware-acceleration = Có vẻ như tăng tốc phần cứng đã bị vô hiệu hoá. Mặc dù Ruffle vẫn có thể hoạt động, nhưng nó có thể rất chậm. Bạn có thể tìm cách bật tăng tốc phần cứng bằng cách làm theo hướng dẫn trong đường dẫn bên dưới:
enable-hardware-acceleration-link = Các câu hỏi thường gặp - Tăng tốc phần cứng cho Chrome
view-error-details = Xem chi tiết lỗi
open-in-new-tab = Mở trong thẻ mới
click-to-unmute = Bấm để bật tiếng
clipboard-message-title = Sao chép và dán bên trong Ruffle
clipboard-message-description =
    { $variant ->
       *[unsupported] Trình duyệt của bạn không hỗ trợ đầy đủ truy xuất bộ nhớ tạm,
        [access-denied] Truy xuất bộ nhớ tạm bị từ chối,
    } nhưng bạn luôn có thể sử dụng phím tắt để làm điều đó:
clipboard-message-copy = { " " } để sao chép
clipboard-message-cut = { " " } để cắt
clipboard-message-paste = { " " } để dán
error-canvas-reload = Trình kết xuất đồ hoạ canvas renderer đang được sử dụng nên không thể làm mới.
error-file-protocol =
    Có vẻ như bạn đang chạy Ruffle trên giao thức "file:".
    Điều này không được phép vì trình duyệt chặn nhiều tính năng hoạt động vì lý do bảo mật.
    Thay vào đó, chúng tôi mời bạn thiết lập một máy chủ cục bộ hoặc sử dụng trang demo hoặc ứng dụng desktop.
error-javascript-config =
    Ruffle đã gặp phải sự cố lớn do cấu hình JavaScript không chính xác.
    Nếu bạn là người quản trị máy chủ, chúng tôi mời bạn kiểm tra chi tiết lỗi để tìm ra tham số nào không đúng.
    Bạn cũng có thể tham khảo thông tin trợ giúp từ Ruffle Wiki.
error-wasm-not-found =
    Ruffle không tải được tệp ".wasm" cần thiết.
    Nếu bạn là người quản trị máy chủ, vui lòng đảm bảo tệp đã được tải lên đúng cách.
    Nếu sự cố vẫn tiếp diễn, bạn có thể cần phải sử dụng thiết lập "publicPath": vui lòng tham khảo thông tin trợ giúp từ Ruffle Wiki.
error-wasm-mime-type =
    Ruffle đã gặp phải một vấn đề lớn khi cố gắng khởi tạo.
    Máy chủ web không cung cấp tệp ".wasm" với đúng loại MIME.
    Nếu bạn là quản trị viên máy chủ, vui lòng tham khảo wiki Ruffle để được trợ giúp.
error-invalid-swf =
    Ruffle không thể phân tích tệp được yêu cầu.
    Khả năng lớn nhất là do tệp được yêu cầu không phải là một tệp SWF hợp lệ.
error-swf-fetch =
    Ruffle không tải được tệp Flash SWF.
    Khả năng lớn nhất là do tệp không còn tồn tại nữa, vì vậy không có gì để Ruffle tải.
    Hãy thử liên hệ với quản trị viên trang web để được trợ giúp.
error-swf-cors =
    Ruffle không tải được tệp Flash SWF.
    Quyền truy cập để lấy dữ liệu có thể đã bị chính sách CORS chặn.
    Nếu bạn là quản trị viên máy chủ, vui lòng tham khảo Ruffle Wiki để được trợ giúp.
error-wasm-cors =
    Ruffle không tải được tệp ".wasm" cần thiết.
    Quyền truy cập để lấy dữ liệu có thể đã bị chính sách CORS chặn.
    Nếu bạn là quản trị viên máy chủ, vui lòng tham khảo wiki Ruffle để được trợ giúp.
error-wasm-invalid =
    Ruffle đã gặp phải một vấn đề lớn khi cố gắng khởi tạo.
    Có vẻ như trang này có các tệp bị thiếu hoặc không hợp lệ để chạy Ruffle.
    Nếu bạn là quản trị viên máy chủ, vui lòng tham khảo Ruffle Wiki để được trợ giúp.
error-wasm-download =
    Ruffle đã gặp phải một vấn đề lớn khi cố gắng khởi tạo.
    Vấn đề này thường có thể tự giải quyết, vì vậy bạn có thể thử tải lại trang.
    Nếu không, vui lòng liên hệ với quản trị viên trang web.
error-wasm-disabled-on-edge =
    Ruffle không tải được thành phần tệp ".wasm" cần thiết.
    Để khắc phục sự cố này, hãy thử mở cài đặt của trình duyệt, nhấp vào "Quyền riêng tư, tìm kiếm và dịch vụ", cuộn xuống và tắt "Nâng cao bảo mật trên web".
    Thao tác này sẽ cho phép trình duyệt của bạn tải các tệp ".wasm" cần thiết.
    Nếu sự cố vẫn tiếp diễn, bạn có thể phải sử dụng trình duyệt khác.
error-wasm-unsupported-browser =
    Trình duyệt bạn đang sử dụng không hỗ trợ tiện ích mở rộng WebAssembly cần thiết để chạy Ruffle.
    Vui lòng chuyển sang trình duyệt được hỗ trợ.
    Bạn có thể xem danh sách các trình duyệt được hỗ trợ trên Ruffle Wiki.
error-javascript-conflict =
    Ruffle gặp phải một vấn đề lớn khi cố gắng khởi tạo.
    Có vẻ trang này sử dụng mã JavaScript xung đột với Ruffle.
    Nếu bạn là quản trị viên máy chủ, chúng tôi mời bạn thử tải tệp trên một trang trắng.
error-javascript-conflict-outdated = Bạn cũng có thể thử tải lên phiên bản Ruffle mới hơn để xem sự cố có thể được khắc phục (bản dựng hiện tại đã cũ: { $buildDate }).
error-csp-conflict =
    Ruffle đã gặp phải một vấn đề lớn khi cố gắng khởi tạo.
    Chính sách bảo mật nội dung của máy chủ web này không cho phép chạy thành phần tệp ".wasm" bắt buộc phải có để hoạt động.
    Nếu bạn là quản trị viên máy chủ, vui lòng tham khảo Ruffle Wiki để được trợ giúp.
error-url-invalid =
    Ruffle không tải được tệp Flash SWF.
    Nhiều khả năng là do URL của tệp SWF truyền cho Ruffle không hợp lệ.
error-unknown =
    Ruffle đã gặp phải một vấn đề lớn khi cố gắng hiển thị nội dung Flash này.
    { $outdated ->
        [true] Nếu bạn là quản trị viên máy chủ, vui lòng thử tải lên phiên bản Ruffle mới hơn (bản dựng hiện tại đã cũ: { $buildDate }).
       *[false] Vấn đề này đáng lẽ không nên xảy ra, vì vậy chúng tôi thực sự biết ơn nếu bạn có thể báo cáo lỗi!
    }
`,"save-manager.ftl":`save-delete-prompt = Bạn có chắc chắn muốn xoá tệp đã lưu này không?
save-reload-prompt =
    Cách duy nhất để { $action ->
        [delete] xoá
       *[replace] thay thế
    } tệp đã lưu này mà không có nguy cơ xung đột là tải lại nội dung này. Bạn có muốn tiếp tục không?
save-download = Tải về
save-replace = Thay thế
save-delete = Xoá
save-backup-all = Tải xuống tất cả tệp đã lưu
`,"volume-controls.ftl":`volume-controls-mute = Tắt tiếng
volume-controls-unmute = Bật tiếng
`},"zh-CN":{"context_menu.ftl":`context-menu-download-swf = 下载 SWF
context-menu-copy-debug-info = 复制调试信息
context-menu-open-save-manager = 打开存档管理器
context-menu-about-ruffle =
    { $flavor ->
        [extension] 关于 Ruffle 扩展 ({ $version })
       *[other] 关于 Ruffle ({ $version })
    }
context-menu-hide = 隐藏此菜单
context-menu-exit-fullscreen = 退出全屏
context-menu-enter-fullscreen = 进入全屏
context-menu-volume-controls = 音量控制
`,"messages.ftl":`message-cant-embed =
    Ruffle 无法运行嵌入在此页面中的 Flash。
    您可以尝试在单独的标签页中打开该文件，以回避此问题。
message-restored-from-bfcache =
    您的浏览器从之前的会话中恢复了这个Flash内容。
    若要从头开始播放，请重新加载页面。
panic-title = 出了些问题 :(
more-info = 更多信息
run-anyway = 仍然运行
continue = 继续
report-bug = 反馈问题
update-ruffle = 更新 Ruffle
ruffle-demo = 网页演示
ruffle-desktop = 桌面应用程序
ruffle-wiki = 查看 Ruffle Wiki
enable-hardware-acceleration = 看起来硬件加速已被禁用。虽然Ruffle可能可以运行，但速度可能会非常慢。您可以通过下面的链接了解如何启用硬件加速：
enable-hardware-acceleration-link = 常见问题 - Chrome 硬件加速
view-error-details = 查看错误详情
open-in-new-tab = 在新标签页中打开
click-to-unmute = 点击取消静音
clipboard-message-title = 在Ruffle中复制粘贴
clipboard-message-description =
    { $variant ->
       *[unsupported] 您的浏览器不支持完全剪贴板访问,
        [access-denied] 对剪贴板的访问已被拒绝,
    } 但您仍然可以使用以下快捷键:
clipboard-message-copy = { " " } 复制
clipboard-message-cut = { " " } 剪切
clipboard-message-paste = { " " } 粘贴
error-canvas-reload = Canvas 渲染器已在使用中时，无法使用 Canvas 渲染器重新加载。
error-file-protocol =
    看来您正在 "file:" 协议上使用 Ruffle。
    由于浏览器以安全原因阻止许多功能，因此这不起作用。
    相反我们邀请您设置本地服务器或使用网页演示或桌面应用程序。
error-javascript-config =
    由于错误的 JavaScript 配置，Ruffle 遇到了一个重大问题。
    如果您是服务器管理员，我们邀请您检查错误详细信息，以找出哪个参数有故障。
    您也可以查阅 Ruffle 的 Wiki 获取帮助。
error-wasm-not-found =
    Ruffle 无法加载所需的 “.wasm” 文件组件。
    如果您是服务器管理员，请确保文件已正确上传。
    如果问题仍然存在，您可能需要使用 “publicPath” 设置：请查看 Ruffle 的 Wiki 获取帮助。
error-wasm-mime-type =
    Ruffle 在试图初始化时遇到了一个重大问题。
    该网站服务器没有提供 ".asm” 文件正确的 MIME 类型。
    如果您是服务器管理员，请查阅 Ruffle Wiki 获取帮助。
error-invalid-swf =
    Ruffle无法解析请求的文件。
    最有可能的原因是该请求文件不是一个合法的SWF文件。
error-swf-fetch =
    Ruffle 无法加载 Flash SWF 文件。
    最可能的原因是文件不再存在所以 Ruffle 没有要加载的内容。
    请尝试联系网站管理员寻求帮助。
error-swf-cors =
    Ruffle 无法加载 Flash SWF 文件。
    获取权限可能被 CORS 策略阻止。
    如果您是服务器管理员，请参考 Ruffle Wiki 获取帮助。
error-wasm-cors =
    Ruffle 无法加载所需的“.wasm”文件组件。
    获取权限可能被 CORS 策略阻止。
    如果您是服务器管理员，请查阅 Ruffle Wiki 获取帮助。
error-wasm-invalid =
    Ruffle 在试图初始化时遇到了一个重大问题。
    这个页面似乎缺少文件来运行 Curl。
    如果您是服务器管理员，请查阅 Ruffle Wiki 获取帮助。
error-wasm-download =
    Ruffle 在试图初始化时遇到了一个重大问题。
    这通常可以自行解决，因此您可以尝试重新加载页面。
    否则请联系网站管理员。
error-wasm-disabled-on-edge =
    Ruffle 无法加载所需的 “.wasm” 文件组件。
    要解决这个问题，请尝试打开您的浏览器设置，单击"隐私、搜索和服务"，向下滚动并关闭"增强 Web 安全性"。
    这将允许您的浏览器加载所需的 “.wasm” 文件。
    如果问题仍然存在，您可能必须使用不同的浏览器。
error-wasm-unsupported-browser =
    您使用的浏览器不支持 Ruffle 运行所需的 WebAssembly 扩展。
    请切换到支持的浏览器。
    您可以在 Wiki 上找到支持的浏览器列表。
error-javascript-conflict =
    Ruffle 在试图初始化时遇到了一个重大问题。
    这个页面似乎使用了与 Ruffle 冲突的 JavaScript 代码。
    如果您是服务器管理员，我们建议您尝试在空白页面上加载文件。
error-javascript-conflict-outdated = 您也可以尝试上传可能规避此问题的较新版本的 Ruffle (当前构建版本已过时: { $buildDate })。
error-csp-conflict =
    Ruffle 在试图初始化时遇到了一个重大问题。
    该网站服务器的内容安全策略不允许运行所需的 “.wasm” 组件。
    如果您是服务器管理员，请查阅 Ruffle Wiki 获取帮助。
error-url-invalid =
    Ruffle 无法加载 Flash SWF 文件。
    最有可能的原因是传递给 Ruffle 的 SWF 文件 URL 无效。
error-unknown =
    Ruffle 在试图显示此 Flash 内容时遇到了一个重大问题。
    { $outdated ->
        [true] 如果您是服务器管理员，请尝试上传更新的 Ruffle 版本 (当前版本已过时: { $buildDate }).
       *[false] 这不应该发生，因此如果您可以报告错误，我们将非常感谢！
    }
`,"save-manager.ftl":`save-delete-prompt = 确定要删除此存档吗？
save-reload-prompt =
    为了避免潜在的冲突，{ $action ->
        [delete] 删除
       *[replace] 替换
    } 此存档文件需要重新加载当前内容。是否仍然继续？
save-download = 下载
save-replace = 替换
save-delete = 删除
save-backup-all = 下载所有存档文件
`,"volume-controls.ftl":`volume-controls-mute = 静音
volume-controls-unmute = 取消静音
`},"zh-TW":{"context_menu.ftl":`context-menu-download-swf = 下載SWF檔案
context-menu-copy-debug-info = 複製除錯資訊
context-menu-open-save-manager = 開啟存檔管理器
context-menu-about-ruffle =
    { $flavor ->
        [extension] 關於Ruffle擴充功能 ({ $version })
       *[other] 關於Ruffle ({ $version })
    }
context-menu-hide = 隱藏菜單
context-menu-exit-fullscreen = 退出全螢幕
context-menu-enter-fullscreen = 進入全螢幕
context-menu-volume-controls = 音量控制
`,"messages.ftl":`message-cant-embed =
    Ruffle 無法執行本頁面內嵌的 Flash。
    您可以嘗試在單獨的標籤頁中開啟檔案，以避免此問題。
message-restored-from-bfcache =
    您的瀏覽器從之前的會話中還原了此 Flash 內容。
    若要重新開始，請重新載入頁面。
panic-title = 發生了某些錯誤 :(
more-info = 更多資訊
run-anyway = 直接執行
continue = 繼續
report-bug = 回報BUG
update-ruffle = 更新Ruffle
ruffle-demo = 網頁展示
ruffle-desktop = 桌面應用程式
ruffle-wiki = 查看Ruffle Wiki
enable-hardware-acceleration = 看起來硬體加速已停用。雖然 Ruffle 可以運作，但速度可能很慢。您可以透過以下連結瞭解如何啟用硬體加速：
enable-hardware-acceleration-link = FAQ - Chrome硬體加速
view-error-details = 檢視錯誤詳細資料
open-in-new-tab = 開啟新增分頁
click-to-unmute = 點擊以取消靜音
clipboard-message-title = 在 Ruffle 中複製和貼上
clipboard-message-description =
    { $variant ->
       *[unsupported] 您的瀏覽器不支援完整的剪貼板存取、
        [access-denied] 已拒絕存取剪貼簿、
    } 但您可以使用這些捷徑來代替：
clipboard-message-copy = { " " } 複製
clipboard-message-cut = { " " } 剪下
clipboard-message-paste = { " " } 貼上
error-canvas-reload = 當畫布渲染器已在使用中時，無法使用畫布渲染器重新載入。
error-file-protocol =
    您似乎是在 「file: 」協定上執行 Ruffle。
    這並不可行，因為瀏覽器基於安全理由會阻擋許多功能的運作。
    相反，我們邀請您設定本機伺服器，或使用網頁示範或桌面應用程式。
error-javascript-config =
    由於 JavaScript 設定不正確，Ruffle 遇到了重大問題。
    如果您是伺服器管理員，我們邀請您檢查錯誤細節，找出是哪個參數出了問題。
    您也可以參考 Ruffle wiki 以獲得協助。
error-wasm-not-found =
    Ruffle 未能載入所需的 「.wasm」 檔案元件。
    如果您是伺服器管理員，請確認檔案已正確上傳。
    如果問題仍然存在，您可能需要使用「publicPath」設定：請參閱 Ruffle wiki 以獲得協助。
error-wasm-mime-type =
    Ruffle 在嘗試初始化時遇到重大問題。
    此 Web 伺服器無法提供 MIME 類型正確的 「.wasm 」檔案。
    如果您是伺服器管理員，請參閱 Ruffle wiki 以獲得協助。
error-invalid-swf =
    Ruffle 無法解析請求的檔案。
    最可能的原因是請求的檔案不是有效的 SWF。
error-swf-fetch =
    Ruffle 未能載入 Flash SWF 檔案。
    最可能的原因是該檔案已不存在，因此 Ruffle 無法載入任何內容。
    請嘗試聯絡網站管理員尋求協助。
error-swf-cors =
    Ruffle 未能載入 Flash SWF 檔案。
    訪問 fetch 可能已被 CORS 策略封鎖。
    如果您是伺服器管理員，請參閱 Ruffle wiki 以獲得協助。
error-wasm-cors =
    Ruffle 未能載入所需的 「.wasm」 檔案元件。
    訪問 fetch 可能已被 CORS 策略封鎖。
    如果您是伺服器管理員，請參閱 Ruffle wiki 以獲得協助。
error-wasm-invalid =
    Ruffle 在嘗試初始化時遇到重大問題。
    此頁面似乎有遺失或無效的檔案，無法執行 Ruffle。
    如果您是伺服器管理員，請參閱 Ruffle wiki 以獲得協助。
error-wasm-download =
    Ruffle 在嘗試初始化時遇到重大問題。
    這通常可以自行解決，因此您可以嘗試重新載入頁面。
    否則，請聯絡網站管理員。
error-wasm-disabled-on-edge =
    Ruffle 未能載入所需的「.wasm 」檔案元件。
    要解決這個問題，請嘗試打開瀏覽器的設定，按一下「隱私、搜尋和服務」，向下捲動，然後關閉「加強您在網路上的安全性」。
    這將允許您的瀏覽器載入所需的「.wasm 」檔案。
    如果問題仍然存在，您可能必須使用其他瀏覽器。
error-wasm-unsupported-browser =
    您使用的瀏覽器不支援 Ruffle 執行所需的 WebAssembly 擴充套件。
    請切換到支援的瀏覽器。
    您可以在 Wiki 上找到支援的瀏覽器清單。
error-javascript-conflict =
    Ruffle 在嘗試初始化時遇到重大問題。
    這個頁面似乎使用了與 Ruffle 相衝突的 JavaScript 程式碼。
    如果您是伺服器管理員，請嘗試在空白頁面上載入檔案。
error-javascript-conflict-outdated = 您也可以嘗試上傳較新版本的 Ruffle，可能會避免此問題 (目前的版本已過時：{ $buildDate })。
error-csp-conflict =
    Ruffle 在嘗試初始化時遇到重大問題。
    此網頁伺服器的內容安全政策不允許執行所需的 「.wasm 」元件。
    如果您是伺服器管理員，請參閱 Ruffle wiki 以取得協助。
error-url-invalid =
    Ruffle 無法載入 Flash SWF 檔案。
    最可能的原因是傳遞給 Ruffle 的 SWF 檔案網址無效。
error-unknown =
    Ruffle 在嘗試顯示此 Flash 內容時遇到了重大問題。
    { $outdated ->
        [true]  如果您是伺服器管理員，請嘗試上傳較新版本的 Ruffle (目前的版本已經過時 { $buildDate })。
       *[false] 這不應該發生，所以如果您能提出錯誤，我們會非常感激！
    }
`,"save-manager.ftl":`save-delete-prompt = 你確定要刪除這個存檔嗎？
save-reload-prompt =
    唯一方法只有 { $action ->
        [delete] 刪除
       *[replace] 取代
    } 這個存檔不會完全取代直到重新啟動。 你需要繼續嗎?
save-download = 下載
save-replace = 取代
save-delete = 刪除
save-backup-all = 下載所有存檔檔案。
`,"volume-controls.ftl":`volume-controls-mute = 靜音
volume-controls-unmute = 取消靜音
`}},fr={};for(let[e,t]of Object.entries(dr)){let n=new on(e);if(t){for(let[r,i]of Object.entries(t))if(i)for(let t of n.addResource(new ir(i)))console.error(`Error in text for ${e} ${r}: ${t}`)}fr[e]=n}function pr(e,t,n){let r=fr[e];if(r!==void 0){let e=r.getMessage(t);if(e!==void 0&&e.value)return r.formatPattern(e.value,n)}return null}function O(e,t){let n=ur(navigator.languages,Object.keys(fr),{defaultLocale:`en-US`});for(let r in n){let i=pr(n[r],e,t);if(i)return i}return console.error(`Unknown text key '${e}'`),e}function k(e,t){let n=document.createElement(`div`);return O(e,t).split(`
`).forEach(e=>{let t=document.createElement(`p`);t.innerText=e,n.appendChild(t)}),n}function mr(e,t=O){for(let n of e.querySelectorAll(`[data-i18n-key]`))n.textContent=t(n.dataset.i18nKey);for(let n of e.querySelectorAll(`[data-i18n-title-key]`))n.setAttribute(`title`,t(n.dataset.i18nTitleKey))}var hr=`application/x-shockwave-flash`,gr=`application/futuresplash`,_r=`application/x-shockwave-flash2-preview`,vr=`application/vnd.adobe.flash.movie`;function yr(e,t){let n=function(e){let t=``;try{t=new URL(e,`https://example.com`).pathname}catch{}if(t&&t.length>=4){let e=t.slice(-4).toLowerCase();if(e===`.swf`||e===`.spl`)return!0}return!1}(e);return t?function(e,t){switch(e=e.toLowerCase()){case hr.toLowerCase():case gr.toLowerCase():case _r.toLowerCase():case vr.toLowerCase():return!0;default:if(t)switch(e){case`application/octet-stream`:case`binary/octet-stream`:return!0}}return!1}(t,n):n}function br(e){let t=e.pathname;return t.substring(t.lastIndexOf(`/`)+1)}var xr=null,Sr=!1;try{if(document.currentScript instanceof HTMLScriptElement&&document.currentScript.src!==``){let e=document.currentScript.src;!e.endsWith(`.js`)&&!e.endsWith(`/`)&&(e+=`/`),xr=new URL(`.`,e),Sr=xr.protocol.includes(`extension`)}}catch(e){console.warn(`Unable to get currentScript URL`,e)}var Cr=`https://ruffle.rs`,A=class extends Error{constructor(e,t){super(`Failed to fetch ${e}`),this.swfUrl=e,this.statusNotOk=t,this.swfUrl=e,this.statusNotOk=t}},wr=class extends Error{constructor(e){super(`Not a valid swf: ${e}`)}},Tr=class extends Error{constructor(e){super(`Failed to load Ruffle WASM`),this.cause=e}},Er=class extends Error{constructor(e){super(`Failed to begin SWF load: ${e}`)}},ei=class extends Error{constructor(e){super(`Invalid options: ${e}`)}},ti=e((e=>{Object.defineProperty(e,"__esModule",{value:!0}),e.createRef=e.h=void 0,e.createElement=r;var t=_e(),n=ve();function r(e,r,...i){if(typeof e==`function`)return e({...r,children:i});let{finalTag:a,finalAttrs:o}=(0,n.applyTsxTag)(e,r),s=(0,n.createDomElement)(a,o);return o&&(0,t.setAttributes)(s,o),(0,n.applyChildren)(s,i),s}e.h=r,e.createRef=()=>({current:null})})),ni=e((e=>{Object.defineProperty(e,"__esModule",{value:!0}),e.defineCustomElement=function(e,n,r){return customElements.define(e,n,r),n=>(0,t.jsx)(e,n)};var t=ye()})),ri=e((e=>{Object.defineProperty(e,"__esModule",{value:!0})})),ii=e(((e,t,n)=>{var r=n&&n.__createBinding||(Object.create?(function(e,t,n,r){r===void 0&&(r=n);var i=Object.getOwnPropertyDescriptor(t,n);(!i||(`get`in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}):(function(e,t,n,r){r===void 0&&(r=n),e[r]=t[n]})),i=n&&n.__exportStar||function(e,t){for(var n in e)n!=="default"&&!Object.prototype.hasOwnProperty.call(t,n)&&r(t,e,n)};Object.defineProperty(e,"__esModule",{value:!0}),i(ti(),e),i(ni(),e),i(ye(),e),i(ri(),e)}))();function ai({action:e,showDetails:t,errorArray:n,errorText:r,swfUrl:i}){if(e.type===`show_details`)return(0,E.jsx)(`li`,{children:(0,E.jsx)(`a`,{href:`#`,id:`panic-view-details`,onClick:e=>{e.preventDefault(),t()},children:O(`view-error-details`)})});if(e.type===`open_link`)return(0,E.jsx)(`li`,{children:(0,E.jsx)(`a`,{href:e.url,target:`_top`,children:e.label})});{let e;e=document.location.protocol.includes(`extension`)&&i?i.href:document.location.href,e=e.split(/[?#]/,1)[0];let t=`Error on ${e}`,a=`https://github.com/ruffle-rs/ruffle/issues/new?title=${encodeURIComponent(t)}&template=error_report.md&labels=error-report&body=`,o=encodeURIComponent(r);return n.stackIndex>-1&&String(a+o).length>8195&&(n[n.stackIndex]=null,n.avmStackIndex>-1&&(n[n.avmStackIndex]=null),o=encodeURIComponent(n.join(``))),a+=o,(0,E.jsx)(`li`,{children:(0,E.jsx)(`a`,{href:a,target:`_top`,children:O(`report-bug`)})})}}function oi(){let e=new Date(ce.buildDate),t=new Date;return t.setMonth(t.getMonth()-6),t>e}var j={OpenDemo:{type:`open_link`,url:Cr+`/demo`,label:O(`ruffle-demo`)},DownloadDesktop:{type:`open_link`,url:Cr+`/downloads#desktop-app`,label:O(`ruffle-desktop`)},UpdateRuffle:{type:`open_link`,url:Cr+`/downloads`,label:O(`update-ruffle`)},CreateReport:{type:`create_report`},ShowDetails:{type:`show_details`},createReportOrUpdate(){return oi()?this.UpdateRuffle:this.CreateReport},openWiki(e,t){return{type:`open_link`,url:`https://github.com/ruffle-rs/ruffle/wiki/${e}`,label:t??O(`ruffle-wiki`)}}},si=async()=>WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,5,3,1,0,1,10,14,1,12,0,65,0,65,0,65,0,252,10,0,0,11])),ci=async()=>WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,10,7,1,5,0,208,112,26,11])),li=async()=>WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,10,12,1,10,0,67,0,0,0,0,252,0,26,11])),ui=async()=>WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,10,8,1,6,0,65,0,192,26,11])),di=async()=>WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11]));function fi(e){let t=typeof Function.prototype.toString==`function`?Function.prototype.toString():null;return typeof t==`string`&&t.indexOf(`[native code]`)>=0&&Function.prototype.toString.call(e).indexOf(`[native code]`)>=0}function pi(e){let t=xr?.href??``;return!Sr&&`publicPath`in e&&e.publicPath!==null&&e.publicPath!==void 0&&(t=e.publicPath),t!==``&&!t.endsWith(`/`)&&(t+=`/`),t}var mi=`modulepreload`,hi={},gi={},_i=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},vi=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=function(e,t){return new URL(e,t).href}(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=i.pathname.endsWith(`.css`);return _i(hi,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?gi[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:mi,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete gi[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(gi[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})};async function yi(e){typeof Array.prototype.reduce==`function`&&fi(Array.prototype.reduce)||Object.defineProperty(Array.prototype,"reduce",{value(...e){if(e.length===0&&window.Prototype&&window.Prototype.Version&&window.Prototype.Version<`1.6.1`)return this.length>1?this:this[0];let t=e[0];if(this===null)throw TypeError(`Array.prototype.reduce called on null or undefined`);if(typeof t!=`function`)throw TypeError(`${t} is not a function`);let n=Object(this),r=n.length>>>0,i=0,a;if(e.length>=2)a=e[1];else{for(;i<r&&!(i in n);)i++;if(i>=r)throw TypeError(`Reduce of empty array with no initial value`);a=n[i++]}for(;i<r;)i in n&&(a=t(a,n[i],i,n)),i++;return a}}),typeof Window==`function`&&fi(Window)||typeof window.constructor==`function`&&fi(window.constructor)&&(window.Window=window.constructor),(window.Reflect===void 0||window.Reflect===null)&&(window.Reflect={}),typeof Reflect.get!=`function`&&Object.defineProperty(Reflect,"get",{value(e,t){return e[t]}}),typeof Reflect.set!=`function`&&Object.defineProperty(Reflect,"set",{value(e,t,n){e[t]=n}}),typeof Reflect.has!=`function`&&Object.defineProperty(Reflect,"has",{value(e,t){return t in e}}),typeof Reflect.ownKeys!=`function`&&Object.defineProperty(Reflect,"ownKeys",{value(e){return[...Object.getOwnPropertyNames(e),...Object.getOwnPropertySymbols(e)]}});let t=(await Promise.all([si(),di(),li(),ui(),ci()])).every(Boolean);t||console.log(`Some WebAssembly extensions are NOT available, falling back to the vanilla WebAssembly module`),So.options.onFirstLoad?.(),So.options.onFirstLoad=()=>{};let{default:n,RuffleInstanceBuilder:r,ZipWriter:i}=await(t?vi(()=>import(`./ruffle_web-CCT6noGM.js`),__vite__mapDeps([0,1]),import.meta.url):vi(()=>import(`./ruffle_web-wasm_mvp-CpdA37RN.js`),__vite__mapDeps([2,1]),import.meta.url)),a,o;if(typeof import.meta.url==`string`)o=new URL(t?new URL(`ruffle_web_bg-BoTePRwP.wasm`,import.meta.url).href:new URL(`ruffle_web-wasm_mvp_bg-C72Ab6tm.wasm`,import.meta.url).href,``+import.meta.url);else{let e=new URL(pi(window.RufflePlayer?.config??{}),document.baseURI);o=new URL(t?`./ruffle_web_bg.wasm`:`./ruffle_web-wasm_mvp_bg.wasm`,e)}let s=await fetch(o);if(e&&typeof ReadableStreamDefaultController==`function`){let t=s?.headers?.get(`content-length`)||``,n=0,r=parseInt(t);a=new Response(new ReadableStream({async start(t){let i=s.body?.getReader();if(!i)throw`Response had no body`;for(e(n,r);;){let{done:a,value:o}=await i.read();if(a)break;o?.byteLength&&(n+=o?.byteLength),t.enqueue(o),e(n,r)}t.close()}}),s)}else a=s;return await n({module_or_path:a}),[r,i]}var bi=null;async function xi(e){bi===null&&(bi=yi(e));let t=await bi;return[new t[0],()=>new t[1]]}function Si(e,t){if(e===t)return 0;let n=e.compareDocumentPosition(t);return n&Node.DOCUMENT_POSITION_FOLLOWING?-1:n&Node.DOCUMENT_POSITION_PRECEDING?1:0}function Ci(e){let t=Object.getOwnPropertyDescriptor(Document.prototype,`embeds`);if(!t?.get)return;let n=Symbol(`ruffle_embeds_cache`);Object.defineProperty(Document.prototype,"embeds",{get(){let r=this,i=r[n];if(i)return i;let a=null,o=()=>{let n=t.get.call(this),r=function(e){let t=[`ruffle-embed`];for(let n=1;n<=e;n++)t.push(`ruffle-embed-${n}`);return t.join(`, `)}(e),i=Array.from(this.querySelectorAll(r));return function(e,t,n){let r=[],i=0,a=0;for(;i<e.length&&a<t.length;){let o=e[i],s=t[a];n(o,s)<=0?(r.push(o),i++):(r.push(s),a++)}for(;i<e.length;)r.push(e[i++]);for(;a<t.length;)r.push(t[a++]);return r}(Array.from(n),i,Si)},s=()=>(a===null&&(a=o(),queueMicrotask(()=>{a=null})),a),c=Object.create(HTMLCollection.prototype);Object.defineProperty(c,"length",{enumerable:!0,configurable:!0,get(){return s().length}}),c.item=function(e){return s()[e]??null},c.namedItem=function(e){let t=s();for(let n of t){let t=n;if(e&&(t.getAttribute(`name`)===e||t.id===e))return t}return null},c[Symbol.iterator]=function*(){for(let e of s())yield e};let l=new Proxy(c,{get(e,t,n){if(typeof t==`string`){let r=Number(t);if(!Number.isNaN(r)&&r>=0)return s()[r];if(Reflect.has(e,t))return Reflect.get(e,t,n);let i=e.namedItem(t);if(i)return i}return Reflect.get(e,t,n)},has(e,t){if(typeof t==`string`){let n=Number(t);return!Number.isNaN(n)&&n>=0?n<s().length:Reflect.has(e,t)?!0:e.namedItem(t)!==null}return Reflect.has(e,t)},ownKeys(){let e=s().length,t=[];for(let n=0;n<e;n++)t.push(String(n));return t},getOwnPropertyDescriptor(e,t){if(typeof t==`string`){let e=Number(t);if(!Number.isNaN(e)&&e>=0&&e<s().length)return{enumerable:!0,configurable:!0,writable:!1,value:s()[e]}}return Reflect.getOwnPropertyDescriptor(e,t)}});return l[n]=!0,r[n]=l,l},configurable:!0,enumerable:!0})}var wi=999,Ti={};function Ei(e,t){let n=Ti[e];if(n!==void 0){if(n.class!==t)throw Error(`Internal naming conflict on `+e);return n.name}let r=0;if(window.customElements!==void 0)for(;r<wi;){let n=e;if(r>0&&(n=n+`-`+r),window.customElements.get(n)!==void 0)r+=1;else return window.customElements.define(n,t),e===`ruffle-embed`&&Ci(r),Ti[e]={class:t,name:n,internalName:e},n}throw Error(`Failed to assign custom element `+e)}function M(e){return e!=null}var ea=/^\s*(\d+(\.\d+)?(%)?)/,ta=!1;function na(e){if(e==null)return{};e instanceof URLSearchParams||(e=new URLSearchParams(e));let t={};for(let[n,r]of e)t[n]=r.toString();return t}var ra=class{constructor(e,t){this.x=e,this.y=t}distanceTo(e){let t=e.x-this.x,n=e.y-this.y;return Math.sqrt(t*t+n*n)}},ia=class e{constructor(e,t,n){this.contextMenuForceDisabled=!1,this.isTouch=!1,this.contextMenuSupported=!1,this._suppressContextMenu=!1,this.panicked=!1,this.rendererDebugInfo=``,this.longPressTimer=null,this.pointerDownPosition=null,this.pointerMoveMaxDistance=0,this.onFSCommand=[],this.config={},this.SaveRow=({rowKey:e,solName:t,solData:n})=>(0,E.jsxs)(`tr`,{children:[(0,E.jsx)(`td`,{title:e,children:t}),(0,E.jsx)(`td`,{children:(0,E.jsx)(`span`,{class:`save-option`,id:`download-save`,title:O(`save-download`),onClick:()=>ua(function(e,t){let n=da(e);return new Blob([n],{type:t})}(n,`application/octet-stream`),t+`.sol`)})}),(0,E.jsxs)(`td`,{children:[(0,E.jsx)(`input`,{type:`file`,accept:`.sol`,class:`replace-save`,id:`replace-save-`+e,onChange:t=>this.replaceSOL(t,e)}),(0,E.jsx)(`label`,{for:`replace-save-`+e,class:`save-option`,id:`replace-save`,title:O(`save-replace`)})]}),(0,E.jsx)(`td`,{children:(0,E.jsx)(`span`,{class:`save-option`,id:`delete-save`,title:O(`save-delete`),onClick:()=>this.deleteSave(e)})})]}),this.element=e,this.debugPlayerInfo=t,this.onCallbackAvailable=n,this.shadow=this.element.attachShadow({mode:`open`,delegatesFocus:!0}),this.shadow.appendChild(st.content.cloneNode(!0)),this.dynamicStyles=this.shadow.getElementById(`dynamic-styles`),this.container=this.shadow.getElementById(`container`),this.playButton=this.shadow.getElementById(`play-button`),this.playButton.addEventListener(`click`,()=>this.play()),this.unmuteOverlay=this.shadow.getElementById(`unmute-overlay`),this.splashScreen=this.shadow.getElementById(`splash-screen`),this.virtualKeyboard=this.shadow.getElementById(`virtual-keyboard`),this.virtualKeyboard.addEventListener(`input`,this.virtualKeyboardInput.bind(this)),this.saveManager=this.shadow.getElementById(`save-manager`),this.videoModal=this.shadow.getElementById(`video-modal`),this.hardwareAccelerationModal=this.shadow.getElementById(`hardware-acceleration-modal`),this.volumeControls=this.shadow.getElementById(`volume-controls-modal`),this.clipboardModal=this.shadow.getElementById(`clipboard-modal`),this.addModalJavaScript(this.saveManager),this.addModalJavaScript(this.volumeControls),this.addModalJavaScript(this.videoModal),this.addModalJavaScript(this.hardwareAccelerationModal),this.addModalJavaScript(this.clipboardModal),this.volumeSettings=new aa(!1,100),this.addVolumeControlsJavaScript(this.volumeControls);let r=this.saveManager.querySelector(`.modal-button`);r&&r.addEventListener(`click`,this.backupSaves.bind(this)),this.contextMenuOverlay=this.shadow.getElementById(`context-menu-overlay`),this.contextMenuElement=this.shadow.getElementById(`context-menu`);let i=e=>{e.preventDefault(),e.stopPropagation()};this.contextMenuElement.addEventListener(`contextmenu`,i),this.contextMenuElement.addEventListener(`click`,i),this.localize(),window.addEventListener(`languagechange`,()=>this.localize()),document.documentElement.addEventListener(`pointerdown`,this.checkIfTouch.bind(this)),this.element.addEventListener(`contextmenu`,this.showContextMenu.bind(this)),this.container.addEventListener(`pointerdown`,this.pointerDown.bind(this)),this.container.addEventListener(`pointermove`,this.checkLongPressMovement.bind(this)),this.container.addEventListener(`pointerup`,this.checkLongPress.bind(this)),this.container.addEventListener(`pointercancel`,this.clearLongPressTimer.bind(this)),this.element.addEventListener(`fullscreenchange`,this.fullScreenChange.bind(this)),this.element.addEventListener(`webkitfullscreenchange`,this.fullScreenChange.bind(this)),this.instance=null,this.newZipWriter=null,this._readyState=le.HaveNothing,this.metadata=null,this.lastActivePlayingState=!1,this.backgroundWorker=null,this.setupTabVisibilityHandling()}addFSCommandHandler(e){this.onFSCommand.push(e)}callFSCommand(e,t){if(this.onFSCommand.length===0)return!1;for(let n of this.onFSCommand)n(e,t);return!0}addModalJavaScript(e){let t=e.querySelector(`#video-holder`),n=()=>{e.classList.add(`hidden`),t&&(t.textContent=``)};e.parentNode.addEventListener(`click`,n);let r=e.querySelector(`.modal-area`);r&&r.addEventListener(`click`,e=>e.stopPropagation());let i=e.querySelector(`.close-modal`);i&&i.addEventListener(`click`,n)}addVolumeControlsJavaScript(e){let t=e.querySelector(`#mute-checkbox`),n=e.querySelector(`#volume-mute`),r=[e.querySelector(`#volume-min`),e.querySelector(`#volume-mid`),e.querySelector(`#volume-max`)],i=e.querySelector(`#volume-slider`),a=e.querySelector(`#volume-slider-text`),o=()=>{if(this.volumeSettings.isMuted)n.style.display=`inline`,r.forEach(e=>{e.style.display=`none`});else{n.style.display=`none`;let e=Math.round(this.volumeSettings.volume/50);r.forEach((t,n)=>{t.style.display=n===e?`inline`:`none`})}};t.checked=this.volumeSettings.isMuted,i.disabled=t.checked,i.valueAsNumber=this.volumeSettings.volume,a.textContent=i.value+`%`,o(),t.addEventListener(`change`,()=>{i.disabled=t.checked,this.volumeSettings.isMuted=t.checked,this.instance?.set_volume(this.volumeSettings.get_volume()),o()}),i.addEventListener(`input`,()=>{a.textContent=i.value+`%`,this.volumeSettings.volume=i.valueAsNumber,this.instance?.set_volume(this.volumeSettings.get_volume()),o()})}localize(){mr(this.shadow),this.contextMenuElement.dir=function(){let e,t;try{e=new Intl.Locale(navigator.language)}catch{return`ltr`}if(`getTextInfo`in e&&typeof e.getTextInfo==`function`)t=e.getTextInfo();else if(`textInfo`in e&&typeof e.textInfo==`object`)t=e.textInfo;else return`ltr`;return typeof t==`object`&&`direction`in t&&typeof t.direction==`string`&&t.direction||`ltr`}()}setupTabVisibilityHandling(){document.addEventListener(`visibilitychange`,()=>{if(!this.instance)return;let e=this.loadedConfig?.backgroundExecutionMode??rt.None;document.hidden?(this.lastActivePlayingState=this.instance.is_playing(),e===rt.MainThread?(this.instance.enable_background_tick_mode(),this.lastActivePlayingState&&this.startBackgroundTick()):this.instance.pause()):(e===rt.MainThread&&(this.stopBackgroundTick(),this.instance.restart_animation_loop()),this.lastActivePlayingState&&this.instance.play(),this.instance.audio_context()?.resume())})}startBackgroundTick(){let e=`
            const intervalMs = ${1e3/(this.metadata?.frameRate||24)};
            self.onmessage = () => {
                setTimeout(() => self.postMessage("tick"), intervalMs);
            };
            setTimeout(() => self.postMessage("tick"), intervalMs);
        `;try{let t=new Blob([e],{type:`application/javascript`}),n=URL.createObjectURL(t),r=new Worker(n);URL.revokeObjectURL(n),this.backgroundWorker=r,r.onmessage=()=>{this.backgroundWorker===r&&(this.instance?.tick_for_background(performance.now()),r.postMessage(`ack`))}}catch(e){console.warn(`Unable to create background Worker:`,e),this.instance?.pause()}}stopBackgroundTick(){this.backgroundWorker?.terminate(),this.backgroundWorker=null}updateStyles(){if(this.dynamicStyles.sheet){if(this.dynamicStyles.sheet.cssRules)for(let e=this.dynamicStyles.sheet.cssRules.length-1;e>=0;e--)this.dynamicStyles.sheet.deleteRule(e);let t=this.element.attributes.getNamedItem(`align`);if(t!=null){let e=t.value.toLowerCase(),n=(()=>{switch(e){case`right`:return`vertical-align: top; float: right;`;case`left`:return`vertical-align: top; float: left;`;case`bottom`:return`vertical-align: baseline;`;case`top`:return`vertical-align: top;`;case`center`:return`vertical-align: middle; vertical-align: -moz-middle-with-baseline;`;case`middle`:return`vertical-align: middle; vertical-align: -webkit-baseline-middle; vertical-align: -moz-middle-with-baseline;`;case`absbottom`:return`vertical-align: bottom;`;case`absmiddle`:case`abscenter`:return`vertical-align: middle;`;case`texttop`:return`vertical-align: text-top;`;default:return``}})();n&&this.dynamicStyles.sheet.insertRule(`:host { ${n} }`)}let n=this.element.attributes.getNamedItem(`width`);if(n!=null){let t=e.htmlDimensionToCssDimension(n.value);t!==null&&this.dynamicStyles.sheet.insertRule(`:host { width: ${t}; }`)}let r=this.element.attributes.getNamedItem(`height`);if(r!=null){let t=e.htmlDimensionToCssDimension(r.value);t!==null&&this.dynamicStyles.sheet.insertRule(`:host { height: ${t}; }`)}}}isUnusedFallbackObject(){let e=function(e){let t=Ti[e];return t===void 0?null:{internalName:e,name:t.name,class:t.class}}(`ruffle-object`);if(e!==null){let t=this.element.parentNode;for(;t!==document&&t!==null;){if(t.nodeName===e.name)return!0;t=t.parentNode}}return!1}async ensureFreshInstance(){this.destroy(),this.loadedConfig&&this.loadedConfig.splashScreen!==!1&&this.loadedConfig.preloader!==!1&&this.showSplashScreen(),this.loadedConfig&&this.loadedConfig.preloader===!1&&console.warn(`The configuration option preloader has been replaced with splashScreen. If you own this website, please update the configuration.`),this.loadedConfig&&this.loadedConfig.maxExecutionDuration&&typeof this.loadedConfig.maxExecutionDuration!=`number`&&console.warn(`Configuration: An obsolete format for duration for 'maxExecutionDuration' was used, please use a single number indicating seconds instead. For instance '15' instead of '{secs: 15, nanos: 0}'.`),this.loadedConfig&&typeof this.loadedConfig.contextMenu==`boolean`&&console.warn(`The configuration option contextMenu no longer takes a boolean. Use "on", "off", or "rightClickOnly".`);let[e,t]=await xi(this.onRuffleDownloadProgress.bind(this)).catch(e=>{console.error(`Serious error loading Ruffle: ${e}`);let t=new Tr(e);throw this.panic(t),t});if(this.newZipWriter=t,function(e,t){var n;if(M(t.allowScriptAccess)&&e.setAllowScriptAccess(t.allowScriptAccess),M(t.backgroundColor)&&e.setBackgroundColor(function(e){if(e.startsWith(`#`)&&(e=e.substring(1)),e.length<6)return;let t=0;for(let n=0;n<6;n++){let r=parseInt(e[n],16);isNaN(r)?t<<=4:t=t<<4|r}return t}(t.backgroundColor)),M(t.upgradeToHttps)&&e.setUpgradeToHttps(t.upgradeToHttps),M(t.compatibilityRules)&&e.setCompatibilityRules(t.compatibilityRules),M(t.letterbox)&&e.setLetterbox(t.letterbox.toLowerCase()),M(t.base)&&e.setBaseUrl(t.base),M(t.menu)&&e.setShowMenu(t.menu),M(t.allowFullscreen)&&e.setAllowFullscreen(t.allowFullscreen),M(t.salign)&&e.setStageAlign(t.salign.toLowerCase()),M(t.forceAlign)&&e.setForceAlign(t.forceAlign),M(t.quality)?e.setQuality(t.quality.toLowerCase()):window.orientation!==void 0&&(console.log(`Running on a mobile device; defaulting to low quality`),e.setQuality(`low`)),M(t.scale)&&e.setScale(t.scale.toLowerCase()),M(t.forceScale)&&e.setForceScale(t.forceScale),M(t.frameRate)&&e.setFrameRate(t.frameRate),M(t.wmode)&&e.setWmode(t.wmode),M(t.logLevel)&&e.setLogLevel(t.logLevel),M(t.maxExecutionDuration)&&e.setMaxExecutionDuration(typeof(n=t.maxExecutionDuration)==`number`?n:n.secs),M(t.playerVersion)&&e.setPlayerVersion(t.playerVersion),M(t.preferredRenderer)&&e.setPreferredRenderer(t.preferredRenderer),M(t.openUrlMode)&&e.setOpenUrlMode(t.openUrlMode.toLowerCase()),M(t.allowNetworking)&&e.setAllowNetworking(t.allowNetworking.toLowerCase()),M(t.credentialAllowList)&&e.setCredentialAllowList(t.credentialAllowList),M(t.playerRuntime)&&e.setPlayerRuntime(t.playerRuntime),M(t.socketProxy))for(let n of t.socketProxy)e.addSocketProxy(n.host,n.port,n.proxyUrl);if(M(t.gamepadButtonMapping))for(let[n,r]of Object.entries(t.gamepadButtonMapping))e.addGamepadButtonMapping(n,r);if(M(t.urlRewriteRules))for(let[n,r]of t.urlRewriteRules)if(n instanceof RegExp)e.addUrlRewriteRule(n,r);else{let t=n.replace(/[.*+?^${}()|[\]\\]/g,`\\$&`),i=RegExp(`^${t}$`),a=r.replace(/\$/g,`$$$$`);e.addUrlRewriteRule(i,a)}M(t.scrollingBehavior)&&e.setScrollingBehavior(t.scrollingBehavior),M(t.deviceFontRenderer)&&e.setDeviceFontRenderer(t.deviceFontRenderer)}(e,this.loadedConfig||{}),e.setVolume(this.volumeSettings.get_volume()),this.loadedConfig?.fontSources)for(let t of this.loadedConfig.fontSources)try{let n=await fetch(t);e.addFont(t,new Uint8Array(await n.arrayBuffer()))}catch(e){console.warn(`Couldn't download font source from ${t}`,e)}for(let t in this.loadedConfig?.defaultFonts){let n=this.loadedConfig.defaultFonts[t];n&&e.setDefaultFont(t,n)}this.instance=await e.build(this.container,this).catch(e=>{throw console.error(`Serious error loading Ruffle: ${e}`),this.panic(e),e}),this.rendererDebugInfo=this.instance.renderer_debug_info(),this.rendererDebugInfo.includes(`Adapter Device Type: Cpu`)&&this.container.addEventListener(`mouseover`,this.openHardwareAccelerationModal.bind(this),{once:!0});let n=this.instance.renderer_name(),r=this.instance.constructor;if(console.log(`%cNew Ruffle instance created (Version: `+ce.versionName+` | WebAssembly extensions: `+(r.is_wasm_simd_used()?`ON`:`OFF`)+` | Used renderer: `+(n??``)+`)`,`background: #37528C; color: #FFAD33`),this.audioState()!==`running`&&(this.container.style.visibility=`hidden`,await new Promise(e=>{window.setTimeout(()=>{e()},200)}),this.container.style.visibility=``),this.unmuteAudioContext(),!this.loadedConfig||this.loadedConfig.autoplay===be.On||this.loadedConfig.autoplay!==be.Off&&this.audioState()===`running`){if(this.play(),this.audioState()!==`running`){this.loadedConfig&&this.loadedConfig.unmuteOverlay===Se.Hidden||(this.unmuteOverlay.style.display=`block`),this.container.addEventListener(`click`,this.unmuteOverlayClicked.bind(this),{once:!0});let e=this.instance?.audio_context();e&&(e.onstatechange=()=>{e.state===`running`&&this.unmuteOverlayClicked(),e.onstatechange=null})}}else this.playButton.style.display=`block`}onRuffleDownloadProgress(e,t){let n=this.splashScreen.querySelector(`.loadbar-inner`),r=this.splashScreen.querySelector(`.loadbar`);Number.isNaN(t)?r&&(r.style.display=`none`):n.style.width=`${e/t*100}%`}destroy(){this.instance&&(this.stopBackgroundTick(),this.instance.destroy(),this.instance=null,this.metadata=null,this._readyState=le.HaveNothing,console.log(`Ruffle instance destroyed.`))}checkOptions(e){if(typeof e==`string`)return{url:e};let t=(e,t)=>{if(!e){let e=new ei(t);throw this.panic(e),e}};return t(typeof e==`object`&&!!e,`Argument 0 must be a string or object`),t(`url`in e||`data`in e,"Argument 0 must contain a `url` or `data` key"),t(!(`url`in e)||typeof e.url==`string`,"`url` must be a string"),e}async reload(){if(this.loadedConfig)await this.load(this.loadedConfig);else throw Error(`Cannot reload if load wasn't first called`)}async reloadWithCanvasRenderer(){if(this.loadedConfig&&this.loadedConfig.preferredRenderer!==Te.Canvas){let e={...this.loadedConfig,preferredRenderer:Te.Canvas};await this.load(e)}else if(this.loadedConfig)this.panic(Error(O(`error-canvas-reload`)));else throw Error(`Cannot reload if load wasn't first called`)}async load(e,t=!1){if(e=this.checkOptions(e),!this.element.isConnected||this.isUnusedFallbackObject())console.warn(`Ignoring attempt to play a disconnected or suspended Ruffle element`);else if(!la(this.element))try{this.loadedConfig={...at,...t&&`url`in e?{allowScriptAccess:ha(`samedomain`,e.url)}:{},...window.RufflePlayer?.config??{},...this.config,...e},this.loadedConfig.backgroundColor&&this.loadedConfig.wmode!==we.Transparent&&(this.container.style.backgroundColor=this.loadedConfig.backgroundColor),await this.ensureFreshInstance(),`url`in e?(console.log(`Loading SWF file ${e.url}`),this.swfUrl=new URL(e.url,document.baseURI),this.instance.stream_from(this.swfUrl.href,na(e.parameters))):`data`in e&&(console.log(`Loading SWF data`),delete this.swfUrl,this.instance.load_data(new Uint8Array(e.data),na(e.parameters),e.swfFileName||`movie.swf`))}catch(e){console.error(`Serious error occurred loading SWF file: ${e}`);let t=new Er(e);throw this.panic(t),t}}play(){this.instance&&(this.instance.play(),this.playButton.style.display=`none`)}get isPlaying(){return this.instance?this.instance.is_playing():!1}get volume(){return this.instance?this.instance.volume():1}set volume(e){this.instance&&this.instance.set_volume(e)}get fullscreenEnabled(){return!!(document.fullscreenEnabled||document.webkitFullscreenEnabled)}get isFullscreen(){return(document.fullscreenElement||document.webkitFullscreenElement)===this.element}setFullscreen(e){this.fullscreenEnabled&&e!==this.isFullscreen&&(e?this.enterFullscreen():this.exitFullscreen())}enterFullscreen(){let e={navigationUI:`hide`};this.element.requestFullscreen?this.element.requestFullscreen(e):this.element.webkitRequestFullscreen?this.element.webkitRequestFullscreen(e):this.element.webkitRequestFullScreen&&this.element.webkitRequestFullScreen(e)}exitFullscreen(){document.exitFullscreen?document.exitFullscreen():document.webkitExitFullscreen?document.webkitExitFullscreen():document.webkitCancelFullScreen&&document.webkitCancelFullScreen()}fullScreenChange(){if(this.isFullscreen&&screen.orientation&&typeof screen.orientation.lock==`function`){let e=this.loadedConfig?.fullScreenAspectRatio?.toLowerCase()??``;[`portrait`,`landscape`,`any`].includes(e)&&screen.orientation.lock(e).catch(()=>{})}else try{screen.orientation.unlock()}catch{}this.instance?.set_fullscreen(this.isFullscreen)}checkIfTouch(e){this.isTouch=e.pointerType===`touch`||e.pointerType===`pen`}confirmReloadSave(e,t,n){if(fa(t)&&localStorage[e]){if(!n&&!confirm(O(`save-delete-prompt`)))return;let r=this.swfUrl?this.swfUrl.pathname:``,i=this.swfUrl?this.swfUrl.hostname:document.location.hostname,a=e.split(`/`).slice(1,-1).join(`/`);if(r.includes(a)&&e.startsWith(i)){confirm(O(`save-reload-prompt`,{action:n?`replace`:`delete`}))&&this.loadedConfig&&(this.destroy(),n?localStorage.setItem(e,t):localStorage.removeItem(e),this.reload(),this.populateSaves(),this.saveManager.classList.add(`hidden`));return}n?localStorage.setItem(e,t):localStorage.removeItem(e),this.populateSaves(),this.saveManager.classList.add(`hidden`)}}replaceSOL(e,t){let n=e.target,r=new FileReader;r.addEventListener(`load`,()=>{if(r.result&&typeof r.result==`string`){let e=RegExp(`data:.*;base64,`),n=r.result.replace(e,``);this.confirmReloadSave(t,n,!0)}}),n&&n.files&&n.files.length>0&&n.files[0]&&r.readAsDataURL(n.files[0])}checkSaves(){if(!this.saveManager.querySelector(`#local-saves`))return!1;try{if(localStorage===null)return!1}catch{return!1}return Object.keys(localStorage).some(e=>{let t=e.split(`/`).pop(),n=localStorage.getItem(e);return t&&n&&fa(n)})}deleteSave(e){let t=localStorage.getItem(e);t&&this.confirmReloadSave(e,t,!1)}populateSaves(){if(!this.checkSaves())return;let e=this.saveManager.querySelector(`#local-saves`);e.textContent=``,Object.keys(localStorage).forEach(t=>{let n=t.split(`/`).pop(),r=localStorage.getItem(t);n&&r&&fa(r)&&e.appendChild((0,E.jsx)(this.SaveRow,{rowKey:t,solName:n,solData:r}))})}async backupSaves(){let e=this.newZipWriter(),t=[];Object.keys(localStorage).forEach(n=>{let r=String(n.split(`/`).pop()),i=localStorage.getItem(n);if(i&&fa(i)){let n=da(i),a=t.filter(e=>e===r).length;t.push(r),a>0&&(r+=` (${a+1})`),e.addFile(r+`.sol`,n)}}),ua(new Blob([e.save()],{type:`application/zip`}),`saves.zip`)}openHardwareAccelerationModal(){this.hardwareAccelerationModal.classList.remove(`hidden`)}async openSaveManager(){this.populateSaves(),this.saveManager.classList.remove(`hidden`)}openVolumeControls(){this.volumeControls.classList.remove(`hidden`)}async downloadSwf(){try{if(this.swfUrl){console.log(`Downloading SWF: `+this.swfUrl);let e=await fetch(this.swfUrl.href);if(!e.ok){console.error(`SWF download failed`);return}ua(await e.blob(),br(this.swfUrl))}else console.error(`SWF download failed`)}catch{console.error(`SWF download failed`)}}virtualKeyboardInput(){let e=this.virtualKeyboard,t=e.value;for(let e of t)for(let t of[`keydown`,`keyup`])this.element.dispatchEvent(new KeyboardEvent(t,{key:e,bubbles:!0}));e.value=``}openVirtualKeyboard(){this.instance?.has_focus()?this.virtualKeyboard.focus({preventScroll:!0}):setTimeout(()=>{this.virtualKeyboard.focus({preventScroll:!0})},0)}closeVirtualKeyboard(){this.isVirtualKeyboardFocused()&&this.container.focus({preventScroll:!0})}isVirtualKeyboardFocused(){return this.shadow.activeElement===this.virtualKeyboard}contextMenuItems(){let e=[],t=()=>{e.length>0&&e[e.length-1]!==null&&e.push(null)};return this.instance&&this.isPlaying&&(this.instance.prepare_context_menu().forEach((n,r)=>{n.separatorBefore&&t(),e.push({text:n.caption,onClick:async()=>this.instance?.run_context_menu_callback(r),enabled:n.enabled,checked:n.checked})}),t()),this.fullscreenEnabled&&(this.isFullscreen?e.push({text:O(`context-menu-exit-fullscreen`),onClick:async()=>this.setFullscreen(!1)}):e.push({text:O(`context-menu-enter-fullscreen`),onClick:async()=>this.setFullscreen(!0)})),e.push({text:O(`context-menu-volume-controls`),onClick:async()=>{this.openVolumeControls()}}),this.instance&&this.swfUrl&&this.loadedConfig&&this.loadedConfig.showSwfDownload===!0&&(t(),e.push({text:O(`context-menu-download-swf`),onClick:this.downloadSwf.bind(this)})),navigator.clipboard&&window.isSecureContext&&e.push({text:O(`context-menu-copy-debug-info`),onClick:()=>navigator.clipboard.writeText(this.getPanicData())}),this.checkSaves()&&e.push({text:O(`context-menu-open-save-manager`),onClick:this.openSaveManager.bind(this)}),t(),e.push({text:O(`context-menu-about-ruffle`,{flavor:Sr?`extension`:``,version:ce.versionName}),async onClick(){window.open(Cr,`_blank`)}}),this.isTouch&&(t(),e.push({text:O(`context-menu-hide`),onClick:async()=>{this.contextMenuForceDisabled=!0}})),e}pointerDown(e){this.pointerDownPosition=new ra(e.pageX,e.pageY),this.pointerMoveMaxDistance=0,this.startLongPressTimer()}clearLongPressTimer(){this.longPressTimer&&=(clearTimeout(this.longPressTimer),null)}startLongPressTimer(){this.clearLongPressTimer(),this.longPressTimer=setTimeout(()=>this.clearLongPressTimer(),800)}checkLongPressMovement(e){if(this.pointerDownPosition!==null){let t=new ra(e.pageX,e.pageY),n=this.pointerDownPosition.distanceTo(t);n>this.pointerMoveMaxDistance&&(this.pointerMoveMaxDistance=n)}}checkLongPress(e){this.longPressTimer?this.clearLongPressTimer():!this.contextMenuSupported&&e.pointerType!==`mouse`&&this.pointerMoveMaxDistance<15&&this.showContextMenu(e)}suppressContextMenu(){this._suppressContextMenu=!0}showContextMenu(e){if(this.panicked)return;if(e.type===`contextmenu`&&e.shiftKey){this.hideContextMenu();return}if(e.preventDefault(),this._suppressContextMenu){this._suppressContextMenu=!1;return}if(this.shadow.querySelectorAll(`.modal:not(.hidden)`).length!==0||(e.type===`contextmenu`?(this.contextMenuSupported=!0,document.documentElement.addEventListener(`click`,this.hideContextMenu.bind(this),{once:!0})):(document.documentElement.addEventListener(`pointerup`,this.hideContextMenu.bind(this),{once:!0}),e.stopPropagation()),[!1,C.Off].includes(this.loadedConfig?.contextMenu??C.On)||this.isTouch&&this.loadedConfig?.contextMenu===C.RightClickOnly||this.contextMenuForceDisabled))return;for(;this.contextMenuElement.firstChild;)this.contextMenuElement.removeChild(this.contextMenuElement.firstChild);let t=this.contextMenuItems(),n=t.some(e=>e!==null&&e.checked!==void 0);this.contextMenuElement.classList.toggle(`has-checkmarks`,n);for(let e of t)if(e===null)this.contextMenuElement.appendChild((0,E.jsx)(`li`,{class:`menu-separator`,children:(0,E.jsx)(`hr`,{})}));else{let{text:t,onClick:n,enabled:r,checked:i}=e,a=(0,E.jsx)(`li`,{class:{"menu-item":!0,disabled:r===!1,checked:i===!0},"data-text":t,children:t});if(this.contextMenuElement.appendChild(a),r!==!1){let e=async e=>{e.preventDefault(),e.stopPropagation(),await n(e),this.hideContextMenu()};this.contextMenuSupported?(a.addEventListener(`click`,e),a.addEventListener(`contextmenu`,e)):a.addEventListener(`pointerup`,e)}}this.contextMenuOverlay.classList.remove(`hidden`);let r=this.element.getBoundingClientRect(),i=this.contextMenuElement.getBoundingClientRect(),a=document.scrollingElement||document.body,o=i.width,s=i.height,c=a.clientWidth,l=a.clientHeight,u=e.clientX;u+o>c&&(u=e.clientX-o>=0?e.clientX-o:c-o);let d=e.clientY;d+s>l&&(d=e.clientY-s>=0?e.clientY-s:l-s);let f=u-r.x,p=d-r.y,m=getComputedStyle(this.contextMenuElement).direction===`rtl`;this.contextMenuElement.style.top=`${p}px`,m?(this.contextMenuElement.style.right=`${r.width-f}px`,this.contextMenuElement.style.left=``):(this.contextMenuElement.style.right=``,this.contextMenuElement.style.left=`${f}px`)}hideContextMenu(){this.instance?.clear_custom_menu_items(),this.contextMenuOverlay.classList.add(`hidden`)}pause(){this.instance&&(this.instance.pause(),this.playButton.style.display=`block`)}audioState(){if(this.instance){let e=this.instance.audio_context();return e&&e.state||`running`}return`suspended`}unmuteOverlayClicked(){if(this.instance){if(this.audioState()!==`running`){let e=this.instance.audio_context();e&&e.resume()}this.unmuteOverlay.style.display=`none`}}unmuteAudioContext(){ta||(navigator.maxTouchPoints<1?ta=!0:`audioSession`in navigator?navigator.audioSession.type=`playback`:this.container.addEventListener(`click`,()=>{if(ta)return;let e=this.instance?.audio_context();if(!e)return;let t=new Audio;t.src=(()=>{let t=new ArrayBuffer(10),n=new DataView(t),r=e.sampleRate;return n.setUint32(0,r,!0),n.setUint32(4,r,!0),n.setUint16(8,1,!0),`data:audio/wav;base64,UklGRisAAABXQVZFZm10IBAAAAABAAEA${window.btoa(String.fromCharCode(...new Uint8Array(t))).slice(0,13)}AgAZGF0YQcAAACAgICAgICAAAA=`})(),t.load(),t.play().then(()=>{ta=!0}).catch(e=>{console.warn(`Failed to play dummy sound: ${e}`)})},{once:!0}))}static htmlDimensionToCssDimension(e){if(e){let t=e.match(ea);if(t){let e=t[1];return t[3]||(e+=`px`),e}}return null}callExternalInterface(e,t){return this.instance?.call_exposed_callback(e,t)}getObjectId(){return this.element.getAttribute(`name`)}set traceObserver(e){this.instance?.set_trace_observer(e)}getPanicData(){let e=`
# Player Info
`;if(e+=`Allows script access: ${this.loadedConfig?this.loadedConfig.allowScriptAccess:!1}
`,e+=`${this.rendererDebugInfo}
`,e+=this.debugPlayerInfo(),e+=`
# Page Info
`,e+=`Page URL: ${document.location.href}
`,this.swfUrl&&(e+=`SWF URL: ${this.swfUrl}
`),e+=`
# Browser Info
`,e+=`User Agent: ${window.navigator.userAgent}
`,e+=`Platform: ${window.navigator.platform}
`,e+=`Has touch support: ${window.navigator.maxTouchPoints>0}
`,e+=`
# Ruffle Info
`,e+=`Version: ${ce.versionNumber}
`,e+=`Name: ${ce.versionName}
`,e+=`Channel: ${ce.versionChannel}
`,e+=`Built: ${ce.buildDate}
`,e+=`Commit: ${ce.commitHash}
`,e+=`Is extension: ${Sr}
`,e+=`
# Metadata
`,this.metadata)for(let[t,n]of Object.entries(this.metadata))e+=`${t}: ${n}
`;return e}panic(e){if(this.panicked)return;this.panicked=!0,this.hideSplashScreen();let t=e;if(e instanceof Error&&(e.name===`AbortError`||e.message.includes(`AbortError`)))return;if(e instanceof Tr){let t=this.loadedConfig?.openInNewTab,n=this.loadedConfig&&`url`in this.loadedConfig?new URL(this.loadedConfig.url,document.baseURI):void 0;if(t&&n){this.addOpenInNewTabMessage(t,n);return}e=e.cause}let n=Object.assign([],{stackIndex:-1,avmStackIndex:-1});if(n.push(`# Error Info
`),e instanceof Error){if(n.push(`Error name: ${e.name}
`),n.push(`Error message: ${e.message}
`),e.stack){let t=n.push(`Error stack:
\`\`\`
${e.stack}
\`\`\`
`)-1;e.avmStack&&(n.avmStackIndex=n.push(`AVM2 stack:
\`\`\`
    ${e.avmStack.trim().replace(/\t/g,`    `)}
\`\`\`
`)-1),n.stackIndex=t}}else n.push(`Error: ${e}
`);n.push(this.getPanicData()),function(e,t,n,r){let i=n.join(``),{body:a,actions:o}=function(e){if(e instanceof A)return e.swfUrl&&!e.swfUrl.protocol.includes(`http`)?{body:k(`error-file-protocol`),actions:[j.OpenDemo,j.DownloadDesktop]}:window.location.origin===e.swfUrl?.origin||e.statusNotOk||window.location.protocol.includes(`extension`)?{body:k(`error-swf-fetch`),actions:[j.ShowDetails]}:{body:k(`error-swf-cors`),actions:[j.openWiki(`Using-Ruffle#configure-cors-header`),j.ShowDetails]};if(e instanceof wr)return{body:k(`error-invalid-swf`),actions:[j.ShowDetails]};if(e instanceof Tr){if(window.location.protocol===`file:`)return{body:k(`error-file-protocol`),actions:[j.OpenDemo,j.DownloadDesktop]};let t=String(e.cause.message).toLowerCase();if(t.includes(`mime`))return{body:k(`error-wasm-mime-type`),actions:[j.openWiki(`Using-Ruffle#configure-webassembly-mime-type`),j.ShowDetails]};if(t.includes(`networkerror`)||t.includes(`failed to fetch`)||t.includes(`load failed`))return{body:k(`error-wasm-cors`),actions:[j.openWiki(`Using-Ruffle#configure-cors-header`),j.ShowDetails]};if(t.includes(`disallowed by embedder`))return{body:k(`error-csp-conflict`),actions:[j.openWiki(`Using-Ruffle#configure-wasm-csp`),j.ShowDetails]};if(e.cause.name===`CompileError`&&t.includes(`bad type`))return{body:k(`error-wasm-unsupported-browser`),actions:[j.openWiki(`#web`),j.ShowDetails]};if(e.cause.name===`CompileError`||t.includes(`failed to execute 'compile' on 'webassembly'`))return{body:k(`error-wasm-invalid`),actions:[j.openWiki(`Using-Ruffle#addressing-a-compileerror`),j.ShowDetails]};if((t.includes(`could not download wasm module`)||t.includes(`webassembly compilation aborted`))&&e.cause.name===`TypeError`)return{body:k(`error-wasm-download`),actions:[j.ShowDetails]};if(e.cause.name===`TypeError`){let e=k(`error-javascript-conflict`);return oi()&&e.appendChild(k(`error-javascript-conflict-outdated`,{buildDate:ce.buildDate})),{body:e,actions:[j.createReportOrUpdate(),j.ShowDetails]}}return navigator.userAgent.includes(`Edg`)&&t.includes(`webassembly is not defined`)?{body:k(`error-wasm-disabled-on-edge`),actions:[j.openWiki(`Frequently-Asked-Questions-For-Users#edge-webassembly-error`,O(`more-info`)),j.ShowDetails]}:{body:k(`error-wasm-not-found`),actions:[j.openWiki(`Using-Ruffle#configuration-options`),j.ShowDetails]}}if(e instanceof ei)return{body:k(`error-javascript-config`),actions:[j.openWiki(`Using-Ruffle#javascript-api`),j.ShowDetails]};if(e instanceof Er){let t=String(e.message).toLowerCase();if(t.includes(`is not a valid url`)||t.includes(`invalid url`)||t.includes(`invalid base url`)||t.includes(`cannot be parsed as a url`)){let e;try{new URL(document.baseURI),e=!0}catch{e=!1}return e?{body:k(`error-url-invalid`),actions:[j.ShowDetails]}:{body:k(`error-javascript-conflict`),actions:[j.ShowDetails]}}}return{body:k(`error-unknown`,{buildDate:ce.buildDate,outdated:String(oi())}),actions:[j.createReportOrUpdate(),j.ShowDetails]}}(t),s=(0,ii.createRef)(),c=(0,ii.createRef)(),l=()=>{s.current.classList.remove(`hidden`)};e.textContent=``,e.appendChild((0,E.jsxs)(`div`,{id:`panic`,children:[(0,E.jsx)(`div`,{id:`panic-title`,children:O(`panic-title`)}),(0,E.jsx)(`div`,{id:`panic-body`,children:a}),(0,E.jsx)(`div`,{id:`panic-footer`,children:(0,E.jsx)(`ul`,{children:o.map(e=>ai({action:e,showDetails:l,errorText:i,errorArray:n,swfUrl:r}))})}),(0,E.jsx)(`div`,{id:`panic-details-modal`,class:`hidden`,ref:s,children:(0,E.jsxs)(`div`,{id:`panic-details-content`,children:[(0,E.jsx)(`span`,{class:`panic-copy-button`,title:`Copy to clipboard`,ref:c,onClick:()=>{c.current&&(navigator.clipboard?.writeText(i),c.current.classList.add(`copied`),setTimeout(()=>{c.current?.classList.remove(`copied`)},2e3))}}),(0,E.jsx)(`span`,{class:`close-modal`,onClick:()=>s.current.classList.add(`hidden`)}),(0,E.jsx)(`textarea`,{readOnly:!0,children:i})]})})]}))}(this.container,t,n,this.swfUrl),this.destroy()}addOpenInNewTabMessage(e,t){let n=new URL(t);if(this.loadedConfig?.parameters){let e=na(this.loadedConfig?.parameters);Object.entries(e).forEach(([e,t])=>{n.searchParams.set(e,t)})}this.hideSplashScreen();let r=(0,E.jsxs)(`div`,{children:[k(`message-cant-embed`),(0,E.jsx)(`div`,{children:(0,E.jsx)(`a`,{href:`#`,onClick:()=>e(n),children:O(`open-in-new-tab`)})})]});this.displayMessageOrElement(r,!0)}displayRootMovieDownloadFailedMessage(e,t){let n=this.loadedConfig?.openInNewTab;if(n&&this.swfUrl&&window.location.origin!==this.swfUrl.origin)this.addOpenInNewTabMessage(n,this.swfUrl);else{let n=t.includes(`HTTP Status is not OK:`),r=e?new wr(this.swfUrl):new A(this.swfUrl,n);this.panic(r)}}displayMessageOrElement(e,t){let n=e instanceof HTMLDivElement?e:(0,E.jsx)(`p`,{children:e}),r=t?null:(0,E.jsx)(`div`,{children:(0,E.jsx)(`button`,{id:`continue-btn`,children:O(`continue`)})}),i=(0,E.jsx)(`div`,{id:`message-overlay`,children:(0,E.jsxs)(`div`,{class:`message`,children:[n,r]})});if(this.container.prepend(i),!t){let e=this.container.querySelector(`#continue-btn`);e.onclick=()=>{i.parentNode.removeChild(i)}}}displayMessage(e){this.displayMessageOrElement(e)}displayRestoredFromBfcacheMessage(){if(this.container.querySelector(`#message-overlay`)!==null||this.loadedConfig?.bfcacheBehavior===it.Restore)return;if(this.loadedConfig?.bfcacheBehavior===it.Reload){this.reload();return}let e=k(`message-restored-from-bfcache`);this.displayMessageOrElement(e);let t=this.container.querySelector(`#message-overlay`);(t.scrollWidth>t.offsetWidth||t.scrollHeight>t.offsetHeight)&&t.parentNode.removeChild(t)}displayUnsupportedVideo(e){let t=this.videoModal.querySelector(`#video-holder`);if(t){let n=(0,E.jsx)(`video`,{src:e,autoplay:!0,controls:!0,onContextMenu:e=>e.stopPropagation()});t.textContent=``,t.appendChild(n),this.videoModal.classList.remove(`hidden`)}}displayClipboardModal(e){let t=this.clipboardModal.querySelector(`#clipboard-modal-description`);t&&(t.textContent=O(`clipboard-message-description`,{variant:e?`access-denied`:`unsupported`}),this.clipboardModal.classList.remove(`hidden`))}hideSplashScreen(){this.splashScreen.classList.add(`hidden`),this.container.classList.remove(`hidden`)}showSplashScreen(){this.splashScreen.classList.remove(`hidden`),this.container.classList.add(`hidden`)}setMetadata(t){this.metadata=t,this._readyState=le.Loaded,this.hideSplashScreen(),this.element.dispatchEvent(new CustomEvent(e.LOADED_METADATA)),this.element.dispatchEvent(new CustomEvent(e.LOADED_DATA))}};ia.LOADED_METADATA=`loadedmetadata`,ia.LOADED_DATA=`loadeddata`;var aa=class{constructor(e,t){this.isMuted=e,this.volume=t}get_volume(){return this.isMuted?0:this.volume/100}};function oa(e,t){let n={url:e},r=t(`allowNetworking`);r!==null&&(n.allowNetworking=r);let i=ha(t(`allowScriptAccess`),e);i!==null&&(n.allowScriptAccess=i);let a=t(`bgcolor`);a!==null&&(n.backgroundColor=a);let o=t(`base`);if(o!==null){if(o===`.`){let t=new URL(e,document.baseURI);n.base=new URL(o,t).href}else n.base=o}let s=ma(t(`menu`));s!==null&&(n.menu=s);let c=ma(t(`allowFullScreen`));c!==null&&(n.allowFullscreen=c);let l=t(`flashvars`);l!==null&&(n.parameters=l);let u=t(`quality`);u!==null&&(n.quality=u);let d=t(`salign`);d!==null&&(n.salign=d);let f=t(`scale`);f!==null&&(n.scale=f);let p=t(`wmode`);p!==null&&(n.wmode=p);let m=t(`fullScreenAspectRatio`);return m!==null&&(n.fullScreenAspectRatio=m),n}function sa(e){if(e){let t=``,n=``;try{let r=new URL(e,Cr);t=r.pathname,n=r.hostname}catch{}if(t.startsWith(`/v/`)&&/^(?:www\.|m\.)?youtube(?:-nocookie)?\.com|youtu\.be$/i.test(n))return!0}return!1}function ca(e,t){let n=e.getAttribute(t),r=window.RufflePlayer?.config??{};if(n)try{let i=new URL(n);i.protocol!==`http:`||window.location.protocol!==`https:`||`upgradeToHttps`in r&&r.upgradeToHttps===!1||(i.protocol=`https:`,e.setAttribute(t,i.toString()))}catch{}}function la(e){let t=e.parentElement;for(;t!==null;){switch(t.tagName){case`AUDIO`:case`VIDEO`:return!0}t=t.parentElement}return!1}function ua(e,t){let n=URL.createObjectURL(e),r=document.createElement(`a`);r.href=n,r.download=t,r.click(),URL.revokeObjectURL(n)}function da(e){let t=atob(e);return Uint8Array.from(t,e=>e.charCodeAt(0))}function fa(e){try{return pa(atob(e))}catch{return!1}}function pa(e){return e.charCodeAt(0)===0&&e.charCodeAt(1)===191&&e.slice(6,10)===`TCSO`&&[0,4,0,0,0,0].every((t,n)=>e.charCodeAt(10+n)===t)}function ma(e){switch(e?.toLowerCase()){case`true`:return!0;case`false`:return!1;default:return null}}function ha(e,t){switch(e?.toLowerCase()){case`always`:return!0;case`never`:return!1;case`samedomain`:try{return new URL(window.location.href).origin===new URL(t,window.location.href).origin}catch{return!1}default:return null}}var ga=function(e,t,n,r,i){if(r===`m`)throw TypeError(`Private method is not writable`);if(r===`a`&&!i)throw TypeError(`Private accessor was defined without a setter`);if(typeof t==`function`?e!==t||!i:!t.has(e))throw TypeError(`Cannot write private member to an object whose class did not declare it`);return r===`a`?i.call(e,n):i?i.value=n:t.set(e,n),n},N=function(e,t,n,r){if(n===`a`&&!r)throw TypeError(`Private accessor was defined without a getter`);if(typeof t==`function`?e!==t||!r:!t.has(e))throw TypeError(`Cannot read private member from an object whose class did not declare it`);return n===`m`?r:n===`a`?r.call(e):r?r.value:t.get(e)},P,_a=class{constructor(e){P.set(this,void 0),ga(this,P,e,`f`)}addFSCommandHandler(e){N(this,P,`f`).addFSCommandHandler(e)}get readyState(){return N(this,P,`f`)._readyState}get metadata(){return N(this,P,`f`).metadata}get loadedConfig(){return N(this,P,`f`).loadedConfig??null}async reload(){await N(this,P,`f`).reload()}async load(e,t=!1){await N(this,P,`f`).load(e,t)}resume(){N(this,P,`f`).play()}get isPlaying(){return N(this,P,`f`).isPlaying}get volume(){return N(this,P,`f`).volume}set volume(e){N(this,P,`f`).volume=e}get fullscreenEnabled(){return N(this,P,`f`).fullscreenEnabled}get isFullscreen(){return N(this,P,`f`).isFullscreen}setFullscreen(e){N(this,P,`f`).setFullscreen(e)}requestFullscreen(){N(this,P,`f`).enterFullscreen()}exitFullscreen(){N(this,P,`f`).exitFullscreen()}async downloadSwf(){await N(this,P,`f`).downloadSwf()}displayMessage(e){N(this,P,`f`).displayMessage(e)}suspend(){N(this,P,`f`).pause()}get suspended(){return!N(this,P,`f`).isPlaying}set traceObserver(e){N(this,P,`f`).traceObserver=e}get config(){return N(this,P,`f`).config}set config(e){N(this,P,`f`).config=e}callExternalInterface(e,...t){return N(this,P,`f`).callExternalInterface(e,t)}};P=new WeakMap;var F=function(e,t,n,r){if(n===`a`&&!r)throw TypeError(`Private accessor was defined without a getter`);if(typeof t==`function`?e!==t||!r:!t.has(e))throw TypeError(`Cannot read private member from an object whose class did not declare it`);return n===`m`?r:n===`a`?r.call(e):r?r.value:t.get(e)},va=function(e,t,n,r,i){if(r===`m`)throw TypeError(`Private method is not writable`);if(r===`a`&&!i)throw TypeError(`Private accessor was defined without a setter`);if(typeof t==`function`?e!==t||!i:!t.has(e))throw TypeError(`Cannot write private member to an object whose class did not declare it`);return r===`a`?i.call(e,n):i?i.value=n:t.set(e,n),n},I,ya,ba=class e extends HTMLElement{get onFSCommand(){return F(this,ya,`f`)}set onFSCommand(e){va(this,ya,e,`f`)}get readyState(){return F(this,I,`f`)._readyState}get metadata(){return F(this,I,`f`).metadata}constructor(){super(),I.set(this,void 0),ya.set(this,null),va(this,I,new ia(this,()=>this.debugPlayerInfo(),e=>{try{Object.defineProperty(this,e,{value:(...t)=>F(this,I,`f`).callExternalInterface(e,t),configurable:!0})}catch(t){console.warn(`Error setting ExternalInterface legacy callback for ${e}`,t)}}),`f`),F(this,I,`f`).addFSCommandHandler((e,t)=>{F(this,ya,`f`)?.call(this,e,t)})}ruffle(e){if((e??1)===1)return new _a(F(this,I,`f`));throw Error(`Version ${e} not supported.`)}get loadedConfig(){return F(this,I,`f`).loadedConfig??null}connectedCallback(){F(this,I,`f`).updateStyles()}static get observedAttributes(){return[`width`,`height`,`align`]}attributeChangedCallback(t,n,r){e.observedAttributes.includes(t)&&F(this,I,`f`).updateStyles()}disconnectedCallback(){F(this,I,`f`).destroy()}async reload(){await F(this,I,`f`).reload()}async load(e,t=!1){await F(this,I,`f`).load(e,t)}play(){F(this,I,`f`).play()}get isPlaying(){return F(this,I,`f`).isPlaying}get volume(){return F(this,I,`f`).volume}set volume(e){F(this,I,`f`).volume=e}get fullscreenEnabled(){return F(this,I,`f`).fullscreenEnabled}get isFullscreen(){return F(this,I,`f`).isFullscreen}setFullscreen(e){F(this,I,`f`).setFullscreen(e)}enterFullscreen(){F(this,I,`f`).enterFullscreen()}exitFullscreen(){F(this,I,`f`).exitFullscreen()}async downloadSwf(){await F(this,I,`f`).downloadSwf()}pause(){F(this,I,`f`).pause()}set traceObserver(e){F(this,I,`f`).traceObserver=e}debugPlayerInfo(){return``}PercentLoaded(){return F(this,I,`f`)._readyState===le.Loaded?100:0}get config(){return F(this,I,`f`).config}set config(e){F(this,I,`f`).config=e}displayMessage(e){F(this,I,`f`).displayMessage(e)}};I=new WeakMap,ya=new WeakMap;function xa(e,t){if(e){for(let n of e.attributes)if(n.specified){if(n.name===`title`&&n.value===`Adobe Flash Player`)continue;try{t.setAttribute(n.name,n.value)}catch{console.warn(`Unable to set attribute ${n.name} on Ruffle instance`)}}for(let n of Array.from(e.children))t.appendChild(n)}}var Sa=class e extends ba{connectedCallback(){super.connectedCallback();let e=this.attributes.getNamedItem(`src`);if(e){let t=oa(e.value,e=>this.attributes.getNamedItem(e)?.value??null);this.load(t,!0)}}get nodeName(){return`EMBED`}get src(){return this.attributes.getNamedItem(`src`)?.value}set src(e){if(e){let t=document.createAttribute(`src`);t.value=e,this.attributes.setNamedItem(t)}else this.attributes.removeNamedItem(`src`)}static get observedAttributes(){return[...ba.observedAttributes,`src`]}attributeChangedCallback(e,t,n){if(super.attributeChangedCallback(e,t,n),this.isConnected&&e===`src`){let e=this.attributes.getNamedItem(`src`);if(e){let t=oa(e.value,e=>this.attributes.getNamedItem(e)?.value??null);this.load(t,!0)}}}static isInterdictable(e){let t=e.getAttribute(`src`),n=e.getAttribute(`type`);return!t||la(e)?!1:sa(t)?(ca(e,`src`),!1):yr(t,n)}static fromNativeEmbedElement(t){let n=Ei(`ruffle-embed`,e),r=document.createElement(n);return xa(t,r),r}get height(){return this.getAttribute(`height`)||``}set height(e){this.setAttribute(`height`,e)}get width(){return this.getAttribute(`width`)||``}set width(e){this.setAttribute(`width`,e)}get type(){return this.getAttribute(`type`)||``}set type(e){this.setAttribute(`type`,e)}};function Ca(e){let t={};for(let n of e.children)if(n instanceof HTMLParamElement){let e=n.attributes.getNamedItem(`name`)?.value,r=n.attributes.getNamedItem(`value`)?.value;e&&r&&(t[e]=r)}return t}var wa=class e extends ba{constructor(){super(...arguments),this.params={}}connectedCallback(){super.connectedCallback(),this.params=Ca(this);let e=null;if(this.attributes.getNamedItem(`data`)?e=this.attributes.getNamedItem(`data`)?.value:this.params.movie&&(e=this.params.movie),e){let t=oa(e,e=>function(e,t,n){t=t.toLowerCase();for(let[n,r]of Object.entries(e))if(n.toLowerCase()===t)return r;return n}(this.params,e,this.getAttribute(e)));this.load(t,!0)}}debugPlayerInfo(){let e=`Player type: Object
`,t=null;return this.attributes.getNamedItem(`data`)?t=this.attributes.getNamedItem(`data`)?.value:this.params.movie&&(t=this.params.movie),e+=`SWF URL: ${t}
`,Object.keys(this.params).forEach(t=>{e+=`Param ${t}: ${this.params[t]}
`}),Object.keys(this.attributes).forEach(t=>{e+=`Attribute ${t}: ${this.attributes.getNamedItem(t)?.value}
`}),e}get nodeName(){return`OBJECT`}get data(){return this.getAttribute(`data`)}set data(e){if(e){let t=document.createAttribute(`data`);t.value=e,this.attributes.setNamedItem(t)}else this.attributes.removeNamedItem(`data`)}static isInterdictable(t){if(la(t)||t.getElementsByTagName(`ruffle-object`).length>0||t.getElementsByTagName(`ruffle-embed`).length>0)return!1;let n=t.attributes.getNamedItem(`data`)?.value.toLowerCase(),r=t.attributes.getNamedItem(`type`)?.value??null,i=Ca(t),a;if(n){if(sa(n))return ca(t,`data`),!1;a=n}else if(i&&i.movie){if(sa(i.movie)){let e=t.querySelector(`param[name='movie']`);if(e){ca(e,`value`);let n=e.getAttribute(`value`);n&&t.setAttribute(`data`,n)}return!1}a=i.movie}else return!1;let o=t.attributes.getNamedItem(`classid`)?.value.toLowerCase();return o===`clsid:d27cdb6e-ae6d-11cf-96b8-444553540000`?!Array.from(t.getElementsByTagName(`object`)).some(e.isInterdictable)&&!Array.from(t.getElementsByTagName(`embed`)).some(Sa.isInterdictable):!o&&yr(a,r)}static fromNativeObjectElement(t){let n=Ei(`ruffle-object`,e),r=document.createElement(n);for(let e of Array.from(t.getElementsByTagName(`embed`)))Sa.isInterdictable(e)&&e.remove();for(let n of Array.from(t.getElementsByTagName(`object`)))e.isInterdictable(n)&&n.remove();return xa(t,r),r}get height(){return this.getAttribute(`height`)||``}set height(e){this.setAttribute(`height`,e)}get width(){return this.getAttribute(`width`)||``}set width(e){this.setAttribute(`width`,e)}get type(){return this.getAttribute(`type`)||``}set type(e){this.setAttribute(`type`,e)}},Ta=function(e,t,n,r,i){if(r===`m`)throw TypeError(`Private method is not writable`);if(r===`a`&&!i)throw TypeError(`Private accessor was defined without a setter`);if(typeof t==`function`?e!==t||!i:!t.has(e))throw TypeError(`Cannot write private member to an object whose class did not declare it`);return r===`a`?i.call(e,n):i?i.value=n:t.set(e,n),n},L=function(e,t,n,r){if(n===`a`&&!r)throw TypeError(`Private accessor was defined without a getter`);if(typeof t==`function`?e!==t||!r:!t.has(e))throw TypeError(`Cannot read private member from an object whose class did not declare it`);return n===`m`?r:n===`a`?r.call(e):r?r.value:t.get(e)},Ea,eo,to,no,ro,io,ao,oo,so=class{constructor(e){if(Ea.set(this,void 0),eo.set(this,void 0),Ta(this,Ea,[],`f`),Ta(this,eo,{},`f`),e)for(let t=0;t<e.length;t++)this.install(e[t])}install(e){let t=new co(e),n=L(this,Ea,`f`).length;L(this,Ea,`f`).push(t),L(this,eo,`f`)[e.type]=t,Object.defineProperty(this,t.type,{configurable:!0,enumerable:!1,value:t}),this[n]=t}item(e){return L(this,Ea,`f`)[e>>>0]}namedItem(e){return L(this,eo,`f`)[e]}get length(){return L(this,Ea,`f`).length}[(Ea=new WeakMap,eo=new WeakMap,Symbol.iterator)](){return L(this,Ea,`f`)[Symbol.iterator]()}get[Symbol.toStringTag](){return`MimeTypeArray`}},co=class{constructor(e){to.set(this,void 0),Ta(this,to,e,`f`)}get type(){return L(this,to,`f`).type}get description(){return L(this,to,`f`).description}get suffixes(){return L(this,to,`f`).suffixes}get enabledPlugin(){return L(this,to,`f`).enabledPlugin}get[(to=new WeakMap,Symbol.toStringTag)](){return`MimeType`}},lo=class extends so{constructor(e,t,n){super(),no.set(this,void 0),ro.set(this,void 0),io.set(this,void 0),Ta(this,no,e,`f`),Ta(this,ro,t,`f`),Ta(this,io,n,`f`)}get name(){return L(this,no,`f`)}get description(){return L(this,ro,`f`)}get filename(){return L(this,io,`f`)}get[(no=new WeakMap,ro=new WeakMap,io=new WeakMap,Symbol.toStringTag)](){return`Plugin`}},uo=class{constructor(e){ao.set(this,void 0),oo.set(this,void 0),Ta(this,ao,[],`f`),Ta(this,oo,{},`f`);for(let t=0;t<e.length;t++)this.install(e[t])}install(e){let t=L(this,ao,`f`).length;L(this,ao,`f`).push(e),L(this,oo,`f`)[e.name]=e,Object.defineProperty(this,e.name,{configurable:!0,enumerable:!1,value:e}),this[t]=e}item(e){return L(this,ao,`f`)[e>>>0]}namedItem(e){return L(this,oo,`f`)[e]}refresh(){}[(ao=new WeakMap,oo=new WeakMap,Symbol.iterator)](){return L(this,ao,`f`)[Symbol.iterator]()}get[Symbol.toStringTag](){return`PluginArray`}get length(){return L(this,ao,`f`).length}},fo=new lo(`Shockwave Flash`,`Shockwave Flash 32.0 r0`,`ruffle.js`);fo.install({type:gr,description:`Shockwave Flash`,suffixes:`spl`,enabledPlugin:fo}),fo.install({type:hr,description:`Shockwave Flash`,suffixes:`swf`,enabledPlugin:fo}),fo.install({type:_r,description:`Shockwave Flash`,suffixes:`swf`,enabledPlugin:fo}),fo.install({type:vr,description:`Shockwave Flash`,suffixes:`swf`,enabledPlugin:fo});var po=window.RufflePlayer?.config??{},mo=pi(po)+`ruffle.js`,ho,go;function _o(){try{ho??=document.getElementsByTagName(`object`),go??=document.getElementsByTagName(`embed`);for(let e of Array.from(ho))if(wa.isInterdictable(e)){let t=wa.fromNativeObjectElement(e);e.replaceWith(t)}for(let e of Array.from(go))if(Sa.isInterdictable(e)){let t=Sa.fromNativeEmbedElement(e);e.replaceWith(t)}}catch(e){console.error(`Serious error encountered when polyfilling native Flash elements: ${e}`)}}var vo,yo;function bo(){vo??=document.getElementsByTagName(`iframe`),yo??=document.getElementsByTagName(`frame`),[vo,yo].forEach(e=>{for(let t of e){if(t.dataset.rufflePolyfilled!==void 0)continue;t.dataset.rufflePolyfilled=``;let e=t.contentWindow,n=`Couldn't load Ruffle into ${t.tagName}[${t.src}]: `;try{e.document.readyState===`complete`&&xo(e,n)}catch(e){Sr||console.warn(n+e)}t.addEventListener(`load`,()=>{xo(e,n)},!1)}})}async function xo(e,t){await new Promise(e=>{window.setTimeout(()=>{e()},100)});let n;try{if(!(n=e.document))return}catch(e){Sr||console.warn(t+e);return}if(Sr||n.documentElement.dataset.ruffleOptout===void 0){if(Sr)e.RufflePlayer||={},e.RufflePlayer.config={...po,...e.RufflePlayer.config??{}};else if(!e.RufflePlayer){let t=n.createElement(`script`);t.setAttribute(`src`,mo),t.onload=()=>{e.RufflePlayer={},e.RufflePlayer.config=po},n.head.appendChild(t)}}}var So={version:ce.versionNumber+`+`+ce.buildDate.substring(0,10),polyfill(){!(`favorFlash`in po&&po.favorFlash===!1)&&(navigator.plugins.namedItem(`Shockwave Flash`)?.filename??`ruffle.js`)!==`ruffle.js`||(_o(),bo(),new MutationObserver(function(e){e.some(e=>Array.from(e.addedNodes).some(e=>[`EMBED`,`OBJECT`].includes(e.nodeName)||e instanceof Element&&e.querySelector(`embed, object`)!==null))&&(_o(),bo())}).observe(document,{childList:!0,subtree:!0}))},pluginPolyfill(){(function(e){if(navigator.plugins.namedItem(`Shockwave Flash`))return;`install`in navigator.plugins&&navigator.plugins.install||(Object.defineProperty(window,"PluginArray",{value:uo,configurable:!0}),Object.defineProperty(navigator,"plugins",{value:new uo(navigator.plugins),writable:!1,configurable:!0})),navigator.plugins.install(e),e.length>0&&(!(`install`in navigator.mimeTypes)||!navigator.mimeTypes.install)&&(Object.defineProperty(window,"MimeTypeArray",{value:so,configurable:!0}),Object.defineProperty(window,"MimeType",{value:co,configurable:!0}),Object.defineProperty(navigator,"mimeTypes",{value:new so(navigator.mimeTypes),writable:!1,configurable:!0}));let t=navigator.mimeTypes;for(let n=0;n<e.length;n+=1)t.install(e[n])})(fo)},createPlayer(){let e=Ei(`ruffle-player`,ba);return document.createElement(e)},options:{}};(function(e,t={}){let n;window.RufflePlayer instanceof se?n=window.RufflePlayer:(n=new se(window.RufflePlayer),window.RufflePlayer=n),n.sources[e]=So,So.options=t,(`polyfills`in n.config?n.config.polyfills:!0)!==!1&&So.pluginPolyfill()})(`local`),r.createRoot(document.getElementById(`root`)).render(b.jsx(_.StrictMode,{children:b.jsx(function({ruffleBaseConfig:e,allowUrlLoading:t,allowSampleSwfs:n}){let[r,i]=_.useState(null),[a,o]=_.useState(!1),[s,c]=_.useState(null),[l,u]=_.useState(!1),d=_.useRef(null),f=()=>{o(!a)},p=()=>{d.current?.reload()},m=_.useCallback((e,t)=>{d.current?.loadUrl(e,t)},[]),h=e=>{d.current?.loadFile(e)},g=e=>{e.stopPropagation(),e.preventDefault()},v=e=>{e.stopPropagation(),e.preventDefault(),u(!1)},y=e=>{e.stopPropagation(),e.preventDefault(),u(!0)},te=e=>{e.stopPropagation(),e.preventDefault(),u(!1),e.dataTransfer&&(c(e.dataTransfer.files[0].name),d.current?.loadFile(e.dataTransfer.files[0]))};return b.jsxs(b.Fragment,{children:[b.jsx(S,{allowUrlLoading:t,allowSampleSwfs:n,onToggleMetadata:f,onReloadMovie:p,onSelectUrl:m,onSelectFile:h,selectedFilename:s,setSelectedFilename:c,onFileDragLeave:v,onFileDragOver:y,onFileDragDrop:te}),b.jsxs(`div`,{id:`main`,className:a?`info-container-shown`:``,children:[b.jsx(ee,{id:`player-container`,"aria-label":`Select a demo or drag an SWF`,onLoadedMetadata:i,ref:d,onDragEnter:g,onDragLeave:v,onDragOver:y,onDragDrop:te,baseConfig:e,children:b.jsx(`div`,{id:`overlay`,className:l?`drag`:``})}),b.jsx(ie,{visible:a,metadata:r})]})]})},{ruffleBaseConfig:{autoplay:be.On,unmuteOverlay:Se.Hidden,logLevel:Ce.Warn,letterbox:xe.On,forceScale:!0,forceAlign:!0},allowSampleSwfs:!0,allowUrlLoading:!1})}));