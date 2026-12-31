/* CHWMQ unified page visit + device tracker */
(function () {
  "use strict";
  try { if (window.__CHWMQ_VISIT_JS__) return; window.__CHWMQ_VISIT_JS__ = true; } catch (e) {}
  function loadBusuanzi() {
    try {
      if (window.__CHWMQ_BUSUANZI_LOADED__) return;
      window.__CHWMQ_BUSUANZI_LOADED__ = true;
      if (document.querySelector('script[src*="busuanzi.ibruce.info"]')) return;
      var s = document.createElement("script");
      s.async = true;
      s.src = "https://busuanzi.ibruce.info/busuanzi/2.3/busuanzi.pure.mini.js?t=" + Date.now();
      (document.head || document.documentElement).appendChild(s);
    } catch (e) {}
  }
var DEVICE_API="https://mantledb.sh/v2/chwmq-site-v2-devices/devices";

var DEVICE_KEY_V3="chwmq_device_uuid_v3";

var DEVICE_COUNTED_V3="chwmq_device_counted_v3";

var DEVICE_PENDING_V3="chwmq_device_pending_v3";
var DEVICE_META_V4="chwmq_device_meta_v4";

var DEVICE_IDB_NAME="chwmq_device_v3";

var DEVICE_IDB_STORE="kv";

function fnv1aHex(t,e){for(var n=e>>>0,r=0;r<t.length;r++)n^=t.charCodeAt(r),n=Math.imul(n,16777619);return(n>>>0).toString(16).padStart(8,"0")}

function deviceCanvasSig(){try{var t=document.createElement("canvas");t.width=240;t.height=48;var e=t.getContext("2d");if(!e)return"";e.textBaseline="top",e.font="16px Arial",e.fillStyle="#f60",e.fillRect(0,0,120,24),e.fillStyle="#069",e.fillText("CHWMQ-device-signature",4,6),e.strokeStyle="rgba(102,204,0,0.7)",e.beginPath(),e.arc(180,24,18,0,2*Math.PI),e.stroke();return t.toDataURL().slice(-96)}catch(t){return""}}

function getDeviceId(){var t="";try{t=localStorage.getItem("chwmq_device_id_v2")||""}catch(e){}if(!t){var e=document.cookie.match(/(?:^|;\s*)chwmq_device_id_v2=([^;]+)/);e&&(t=decodeURIComponent(e[1]))}if(t)return t;var n=navigator,r=screen,i="";try{i=Intl.DateTimeFormat().resolvedOptions().timeZone||""}catch(e){}var a=[r.width+"x"+r.height+"x"+(r.colorDepth||0),Math.round(100*(window.devicePixelRatio||1))/100,n.platform||"",n.language||"",(n.languages||[]).join(","),i,n.hardwareConcurrency||0,n.deviceMemory||0,n.maxTouchPoints||0,n.userAgentData&&n.userAgentData.platform||"",deviceCanvasSig()].join("|");return"d"+fnv1aHex(a,2166136261)+fnv1aHex(a.split("").reverse().join(""),2246822519)}

function newDeviceUuid(){try{if(window.crypto&&crypto.randomUUID)return crypto.randomUUID()}catch(e){}try{var a=new Uint8Array(16);crypto.getRandomValues(a);a[6]=a[6]&15|64;a[8]=a[8]&63|128;var h="";for(var i=0;i<16;i++)h+=(a[i]+256).toString(16).slice(1);return h.slice(0,8)+"-"+h.slice(8,12)+"-"+h.slice(12,16)+"-"+h.slice(16,20)+"-"+h.slice(20)}catch(e){}return"u"+Date.now().toString(36)+Math.random().toString(36).slice(2)+Math.random().toString(36).slice(2)}

function readCookie(t){try{var e=document.cookie.match(new RegExp("(?:^|;\\s*)"+t+"=([^;]+)"));return e?decodeURIComponent(e[1]):""}catch(e){return""}}

function writeCookie(t,e){try{document.cookie=t+"="+encodeURIComponent(e)+"; max-age=315360000; path=/; SameSite=Lax"+(location.protocol==="https:"?"; Secure":"")}catch(e){}}

function clearCookie(t){try{document.cookie=t+"=; max-age=0; path=/; SameSite=Lax"+(location.protocol==="https:"?"; Secure":"")}catch(e){}}

function readUuidLocal(){try{var t=localStorage.getItem(DEVICE_KEY_V3);if(t)return t}catch(e){}return readCookie(DEVICE_KEY_V3)}

function saveUuidLocal(t){try{localStorage.setItem(DEVICE_KEY_V3,t)}catch(e){}writeCookie(DEVICE_KEY_V3,t)}

function openIdb(){return new Promise(function(t,e){try{if(!window.indexedDB)return e();var n=indexedDB.open(DEVICE_IDB_NAME,1);n.onupgradeneeded=function(){try{n.result.createObjectStore(DEVICE_IDB_STORE)}catch(e){}};n.onsuccess=function(){t(n.result)};n.onerror=function(){e(n.error)};n.onblocked=function(){e()}}catch(e){e(e)}})}

function readUuidIdb(){return new Promise(function(t){var e=!1;function n(r){e||(e=!0,t(r||""))}try{setTimeout(function(){n("")},800),openIdb().then(function(e){try{var r=e.transaction(DEVICE_IDB_STORE,"readonly").objectStore(DEVICE_IDB_STORE).get("uuid");r.onsuccess=function(){n(r.result||"")};r.onerror=function(){n("")}}catch(e){n("")}}).catch(function(){n("")})}catch(e){n("")}})}

function saveUuidIdb(t){try{openIdb().then(function(e){try{var n=e.transaction(DEVICE_IDB_STORE,"readwrite");n.objectStore(DEVICE_IDB_STORE).put(t,"uuid")}catch(e){}}).catch(function(){})}catch(e){}}

function storageAvailable(){try{var t="__chwmq_t";localStorage.setItem(t,"1");localStorage.removeItem(t);return!0}catch(e){}return!1}

function isCountedV3(t){if(!t)return!1;try{if(localStorage.getItem(DEVICE_COUNTED_V3)===t)return!0}catch(e){}return readCookie(DEVICE_COUNTED_V3)===t}

function markCountedV3(t){try{localStorage.setItem(DEVICE_COUNTED_V3,t),localStorage.removeItem(DEVICE_PENDING_V3)}catch(e){}writeCookie(DEVICE_COUNTED_V3,t)}

function legacyUuid(t){var e="";try{e=localStorage.getItem("chwmq_device_counted_v2")||""}catch(n){}if(!e)e=readCookie("chwmq_device_counted_v2");return e&&e===t?t:""}

function pendingCheck(t){try{var e=(localStorage.getItem(DEVICE_PENDING_V3)||"").split("|"),n=parseInt(e[1]||"0",10);if(e[0]===t&&Date.now()-n<15000)return!0;localStorage.setItem(DEVICE_PENDING_V3,t+"|"+Date.now())}catch(e){}return!1}

function clearPending(){try{localStorage.removeItem(DEVICE_PENDING_V3)}catch(e){}}

async function getDeviceDoc(){var t=await fetch(DEVICE_API,{cache:"no-store"});if(404===t.status)return{ids:[],fps:{},meta:{}};if(!t.ok)throw new Error("bad");var e=await t.json(),n=[],r={},i={};return e&&Array.isArray(e.ids)&&(n=e.ids.filter(function(t){return"string"==typeof t}).slice(0,3000)),e&&e.fps&&"object"==typeof e.fps&&Object.keys(e.fps).forEach(function(t){"string"==typeof e.fps[t]&&(r[t]=e.fps[t])}),e&&e.meta&&"object"==typeof e.meta&&Object.keys(e.meta).forEach(function(t){e.meta[t]&&"object"==typeof e.meta[t]&&(i[t]=e.meta[t])}),{ids:n,fps:r,meta:i}}

function postDeviceDoc(t){return fetch(DEVICE_API,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({ids:t.ids,fps:t.fps,meta:t.meta||{}}),cache:"no-store",keepalive:!0}).then(function(t){if(!t.ok)throw new Error("bad");return t.json().catch(function(){return null})})}

function deviceFetchJson(url,ms){return new Promise(function(resolve,reject){var ctl=null;try{if(window.AbortController)ctl=new AbortController()}catch(e){}var done=false;var timer=setTimeout(function(){if(done)return;done=true;try{ctl&&ctl.abort()}catch(e){}reject(new Error("timeout"))},ms||3000);try{fetch(url,{mode:"cors",cache:"no-store",credentials:"omit",signal:ctl?ctl.signal:undefined}).then(function(r){if(!r.ok)throw new Error("http "+r.status);return r.json()}).then(function(j){if(done)return;done=true;clearTimeout(timer);resolve(j)}).catch(function(e){if(done)return;done=true;clearTimeout(timer);reject(e)})}catch(e){if(!done){done=true;clearTimeout(timer);reject(e)}}})}
function deviceFonts(){try{var bases=["monospace","sans-serif","serif"],list=["Arial","Arial Black","Bahnschrift","Calibri","Cambria","Candara","Comic Sans MS","Consolas","Courier New","DengXian","FangSong","Georgia","Helvetica","Impact","KaiTi","Lucida Grande","Microsoft YaHei","Microsoft YaHei UI","Noto Sans CJK SC","PingFang SC","Roboto","Segoe UI","SimHei","SimSun","Tahoma","Times New Roman","Trebuchet MS","Ubuntu","Verdana"],found=[];var c=document.createElement("canvas"),ctx=c.getContext("2d");if(!ctx)return"";var text="mmmmmmmmmmlliWM@#1";var base={};bases.forEach(function(b){ctx.font="72px "+b;base[b]=ctx.measureText(text).width});list.forEach(function(f){var hit=false;for(var i=0;i<bases.length;i++){ctx.font="72px '"+f+"',"+bases[i];if(Math.abs(ctx.measureText(text).width-base[bases[i]])>0.5){hit=true;break}}if(hit)found.push(f)});return found.join(",").slice(0,320)}catch(e){return""}}
function deviceGpuInfo(){var o={};try{var c=document.createElement("canvas"),gl=c.getContext("webgl")||c.getContext("experimental-webgl");if(!gl)return o;var ext=gl.getExtension("WEBGL_debug_renderer_info");if(ext){var v=gl.getParameter(ext.UNMASKED_VENDOR_WEBGL),r=gl.getParameter(ext.UNMASKED_RENDERER_WEBGL);if(v)o.gpuV=String(v).slice(0,160);if(r)o.gpuR=String(r).slice(0,200)}if(!o.gpuV){var v0=gl.getParameter(gl.VENDOR);if(v0)o.gpuV=String(v0).slice(0,160)}if(!o.gpuR){var r0=gl.getParameter(gl.RENDERER);if(r0)o.gpuR=String(r0).slice(0,200)}var ver=gl.getParameter(gl.VERSION);if(ver)o.glVer=String(ver).slice(0,80);var sl=gl.getParameter(gl.SHADING_LANGUAGE_VERSION);if(sl)o.glsl=String(sl).slice(0,80);var exts=gl.getSupportedExtensions();if(exts)o.glExt=exts.length}catch(e){}return o}
function deviceAudioSig(){return new Promise(function(resolve){var done=false;function finish(v){if(!done){done=true;resolve(v)}}setTimeout(function(){finish("")},1300);try{var AC=window.OfflineAudioContext||window.webkitOfflineAudioContext;if(!AC){finish("");return}var ctx=new AC(1,5000,44100),osc=ctx.createOscillator();osc.type="triangle";osc.frequency.value=10000;var comp=ctx.createDynamicsCompressor();comp.threshold.value=-50;comp.knee.value=40;comp.ratio.value=12;comp.attack.value=0;comp.release.value=0.25;osc.connect(comp);comp.connect(ctx.destination);osc.start(0);ctx.startRendering().then(function(buf){var d=buf.getChannelData(0),sum=0;for(var i=0;i<d.length;i++)sum+=Math.abs(d[i]);finish(fnv1aHex(String(Math.round(sum*1e6)),2166136261)+fnv1aHex(String(d[500]||0),2246822519))}).catch(function(){finish("")})}catch(e){finish("")}})}
function deviceBattery(){return new Promise(function(resolve){var done=false;function finish(v){if(!done){done=true;resolve(v)}}setTimeout(function(){finish("")},700);try{if(!navigator.getBattery){finish("");return}navigator.getBattery().then(function(b){finish(Math.round((b.level||0)*100)+"%|"+(b.charging?"charging":"discharging"))}).catch(function(){finish("")})}catch(e){finish("")}})}
function deviceStorage(){return new Promise(function(resolve){var done=false;function finish(v){if(!done){done=true;resolve(v)}}setTimeout(function(){finish("")},800);try{if(!navigator.storage||!navigator.storage.estimate){finish("");return}navigator.storage.estimate().then(function(e){finish(Math.round((e.quota||0)/1048576)+"/"+Math.round((e.usage||0)/1048576))}).catch(function(){finish("")})}catch(e){finish("")}})}
function deviceUaCh(){return new Promise(function(resolve){var o={};var done=false;function finish(){if(!done){done=true;resolve(o)}}setTimeout(finish,1000);try{var u=navigator.userAgentData;if(!u){finish();return}o.uaMobile=!!u.mobile;if(u.brands&&u.brands.length)o.uaBrands=u.brands.map(function(b){return b.brand+" "+b.version}).join("|").slice(0,180);if(!u.getHighEntropyValues){finish();return}u.getHighEntropyValues(["architecture","bitness","formFactor","model","platformVersion","uaFullVersion","fullVersionList","wow64"]).then(function(h){if(h){if(h.architecture)o.uaArch=h.architecture;if(h.bitness)o.uaBits=h.bitness;if(h.model)o.uaModel=String(h.model).slice(0,80);if(h.platformVersion)o.uaPlatVer=h.platformVersion;if(h.uaFullVersion)o.uaFullVer=h.uaFullVersion;if(h.formFactor)o.uaForm=h.formFactor;if(h.wow64!==undefined)o.uaWow=!!h.wow64;if(h.fullVersionList&&h.fullVersionList.length)o.uaBrands=h.fullVersionList.map(function(b){return b.brand+" "+b.version}).join("|").slice(0,180)}finish()}).catch(finish)}catch(e){finish()}})}
function deviceIpInfo(){return new Promise(function(resolve){var o={},done=false;function finish(){if(done)return;done=true;resolve(o)}setTimeout(finish,4200);deviceFetchJson("https://ipwho.is/",3200).then(function(j){if(!j||j.success===false)throw new Error("bad");if(done)return;o.ip=j.ip||"";o.ipCc=j.country_code||"";o.ipCountry=j.country||"";o.ipRegion=j.region||"";o.ipCity=j.city||"";o.ipCont=j.continent||"";var c=j.connection||{};if(c.asn)o.asn=String(c.asn);if(c.isp)o.isp=String(c.isp).slice(0,120);if(c.org)o.asOrg=String(c.org).slice(0,140);if(c.domain)o.ipDomain=c.domain;if(c.type)o.ipType=c.type;if(c.rir)o.ipRir=c.rir;if(j.timezone&&j.timezone.id)o.ipTz=j.timezone.id;finish()}).catch(function(){deviceFetchJson("https://ipinfo.io/json",3000).then(function(j){if(done||!j)return;o.ip=j.ip||"";o.ipCc=j.country||"";o.ipRegion=j.region||"";o.ipCity=j.city||"";o.ipTz=j.timezone||"";var org=j.org||"";var m=org.match(/^(AS\d+)\s*(.*)$/i);if(m){o.asn=m[1].replace(/^AS/i,"");o.isp=(m[2]||org).slice(0,120);o.asOrg=org.slice(0,140)}else if(org){o.isp=org.slice(0,120)}finish()}).catch(finish)})})}
function isMetaV4(n){try{if(localStorage.getItem(DEVICE_META_V4)===n)return true}catch(e){}return readCookie(DEVICE_META_V4)===n}
function markMetaV4(n){try{localStorage.setItem(DEVICE_META_V4,n)}catch(e){}writeCookie(DEVICE_META_V4,n)}
function isDeviceTestEnv(){try{var ua=navigator.userAgent||"";if(/HeadlessChrome/i.test(ua))return true;if(navigator.webdriver===true)return true}catch(e){}return false}
async function getDeviceMeta(){
  var t={time:Date.now(),sigv:4};
  try{t.tz=Intl.DateTimeFormat().resolvedOptions().timeZone||""}catch(e){}
  try{t.platform=navigator.userAgentData&&navigator.userAgentData.platform||navigator.platform||"",t.platformRaw=navigator.platform||""}catch(e){}
  try{t.lang=navigator.language||"",t.langs=(navigator.languages||[]).slice(0,5).join(",")}catch(e){}
  try{t.screen=screen.width+"×"+screen.height,t.dpr=Math.round(100*(window.devicePixelRatio||1))/100,t.vp=window.innerWidth+"×"+window.innerHeight,t.avail=screen.availWidth+"×"+screen.availHeight,t.depth=(screen.colorDepth||0)+"/"+(screen.pixelDepth||0);if(screen.orientation&&screen.orientation.type)t.orient=screen.orientation.type+(screen.orientation.angle!==undefined?"@"+screen.orientation.angle:"")}catch(e){}
  try{t.touch=navigator.maxTouchPoints||0,t.cpu=navigator.hardwareConcurrency||0,t.mem=navigator.deviceMemory||0}catch(e){}
  try{t.ua=(navigator.userAgent||"").slice(0,300)}catch(e){}
  try{t.tzOff=new Date().getTimezoneOffset();var ro=Intl.DateTimeFormat().resolvedOptions();if(ro.calendar)t.cal=ro.calendar;if(ro.hourCycle)t.hourCycle=ro.hourCycle}catch(e){}
  try{t.cookie=!!navigator.cookieEnabled;t.online=!!navigator.onLine;if("pdfViewerEnabled" in navigator)t.pdf=!!navigator.pdfViewerEnabled;t.dnt=navigator.doNotTrack||window.doNotTrack||"";if(navigator.webdriver!==undefined)t.wd=!!navigator.webdriver;t.plugins=(navigator.plugins?navigator.plugins.length:0)+"/"+(navigator.mimeTypes?navigator.mimeTypes.length:0)}catch(e){}
  try{var mq=function(q){try{return matchMedia(q).matches}catch(e){return false}};t.ptr=(mq("(pointer: coarse)")?"coarse":mq("(pointer: fine)")?"fine":"none")+"/"+(mq("(any-pointer: coarse)")?"coarse":mq("(any-pointer: fine)")?"fine":"none");t.hover=mq("(hover: hover)")?"hover":"none";t.scheme=mq("(prefers-color-scheme: dark)")?"dark":"light";t.motion=mq("(prefers-reduced-motion: reduce)")?"reduce":"normal";t.gamut=mq("(color-gamut: rec2020)")?"rec2020":mq("(color-gamut: p3)")?"p3":mq("(color-gamut: srgb)")?"srgb":"";t.hdr=mq("(dynamic-range: high)")?"high":"standard";t.forced=mq("(forced-colors: active)")?"active":"none"}catch(e){}
  try{var c=navigator.connection||navigator.mozConnection||navigator.webkitConnection;if(c){if(c.type)t.connType=c.type;if(c.effectiveType)t.net=c.effectiveType;if(c.downlink!=null)t.dl=Math.round(100*c.downlink)/100;if(c.rtt!=null)t.rtt=c.rtt;if(c.saveData!==undefined)t.save=!!c.saveData}}catch(e){}
  try{var g=deviceGpuInfo();for(var k in g)if(g[k]!==undefined&&g[k]!=="")t[k]=g[k]}catch(e){}
  try{var f=deviceFonts();if(f)t.fonts=f}catch(e){}
  try{var cs=deviceCanvasSig();if(cs)t.canvas=(fnv1aHex(cs,2166136261)+fnv1aHex(cs,2246822519)).slice(0,16)}catch(e){}
  var asyncRes=await Promise.all([deviceUaCh().catch(function(){return{}}),deviceAudioSig().catch(function(){return""}),deviceBattery().catch(function(){return""}),deviceStorage().catch(function(){return""}),deviceIpInfo().catch(function(){return{}})]);
  try{var u=asyncRes[0]||{};for(var k1 in u)if(u[k1]!==undefined&&u[k1]!=="")t[k1]=u[k1]}catch(e){}
  try{if(asyncRes[1])t.audio=asyncRes[1]}catch(e){}
  try{if(asyncRes[2])t.bat=asyncRes[2]}catch(e){}
  try{if(asyncRes[3])t.stg=asyncRes[3]}catch(e){}
  try{var ip=asyncRes[4]||{};for(var k2 in ip)if(ip[k2]!==undefined&&ip[k2]!=="")t[k2]=String(ip[k2]).slice(0,160)}catch(e){}
  return t
}

async function countUniqueDevice(){
  if(isDeviceTestEnv())return;
  var t=getDeviceId(),e=storageAvailable(),n=readUuidLocal();
  if(!n){try{n=await readUuidIdb()}catch(r){}n&&e&&saveUuidLocal(n)}
  if(!n){n=legacyUuid(t),n&&e&&(saveUuidLocal(n),saveUuidIdb(n))}
  if(!n){if(e){n=newDeviceUuid(),saveUuidLocal(n),saveUuidIdb(n)}else n=t}
  if(!n||pendingCheck(n))return;
  if(isCountedV3(n)){
    if(isMetaV4(n))return;
    try{
      var a=await getDeviceDoc(),idx=a.ids.indexOf(n);
      if(idx<0&&(n===t||!e)&&a.ids.indexOf(t)>=0){n=t;e&&(saveUuidLocal(n),saveUuidIdb(n));idx=a.ids.indexOf(n)}
      if(idx>=0){
        a.meta||(a.meta={});
        if(a.meta[n]&&a.meta[n].sigv===4){markMetaV4(n);return}
        if(a.meta[n]||Object.keys(a.meta).length<180){a.meta[n]=await getDeviceMeta();await postDeviceDoc(a)}
      }
      markMetaV4(n);
    }catch(e){}
    return;
  }

  var r=!1;

  try{

    for(var o=0;o<3&&!r;o++){

      var a=await getDeviceDoc();

      if(a.ids.indexOf(n)>=0){r=!0,markCountedV3(n);break}

      if((n===t||!e)&&a.ids.indexOf(t)>=0){n=t,e&&(saveUuidLocal(n),saveUuidIdb(n)),r=!0,markCountedV3(n);break}

      if(a.ids.length>=3000){r=!0,markCountedV3(n);break}

      a.ids.push(n),a.fps[n]=t,a.meta||(a.meta={}),Object.keys(a.meta).length<180&&!a.meta[n]&&(a.meta[n]=await getDeviceMeta()),await postDeviceDoc(a);

      var i=await getDeviceDoc();

      if(i.ids.indexOf(n)>=0){r=!0,markCountedV3(n),markMetaV4(n);break}

      a=i

    }

  }catch(o){}

  r||clearPending()

}

countUniqueDevice();
  try { if (!isDeviceTestEnv()) loadBusuanzi(); } catch (e) {}
})();
