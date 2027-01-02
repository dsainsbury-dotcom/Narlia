(()=>{
'use strict';
const release=window.NARLIA_RELEASE;
if(!release)return;
const V=release.version;
function add(){
 const h=[...document.querySelectorAll('header h1')].find(x=>x.textContent.includes("Narlia's World"));if(!h)return;
 let b=h.querySelector('[data-narlia-version]');
 if(!b){b=document.createElement('span');b.dataset.narliaVersion='';b.style.cssText='display:inline-block;vertical-align:middle;margin-left:.55em;padding:.22em .5em;border:1px solid #3b5a72;border-radius:999px;background:#12283a;color:#b8d4e7;font:700 .48em/1.2 system-ui,sans-serif;letter-spacing:.04em';h.appendChild(b);}
 b.textContent='v'+V;b.setAttribute('aria-label','App version '+V);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',add,{once:true});else add();
setTimeout(add,1200);
})();
