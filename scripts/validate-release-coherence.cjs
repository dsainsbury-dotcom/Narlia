'use strict';
const fs=require('node:fs'),vm=require('node:vm'),zlib=require('node:zlib'),assert=require('node:assert/strict');
const read=p=>fs.readFileSync(p,'utf8');
const main=read('index.html'),secondary=read('launch-20260825.html'),build=main.match(/const build='([^']+)'/)[1],version=build.match(/-v(\d+\.\d+\.\d+)(?:-|$)/)[1];
assert.equal(secondary.match(/const build='([^']+)'/)[1],build);
for(const html of [main,secondary]){
 assert.equal((html.match(/src="litter-tracker\.js\?v=/g)||[]).length,1);
 assert.equal((html.match(/src="version-badge\.js\?v=/g)||[]).length,1);
 assert(html.includes('window.NARLIA_APP_VERSION=window.NARLIA_RELEASE.version'));
 assert(html.includes('window.NARLIA_RELEASE=Object.freeze('));
}
for(const f of ['katkin-tracker.js','cat-profiles.js','cat-gps-embedded.js','live-bindings.js','version-badge.js']){
 const s=read(f);assert(!/NARLIA_APP_VERSION\s*=/.test(s),f+' overrides version');
 assert(!/1\.0\.47/.test(s),f+' hard-codes stale release');
 assert(!/script\.src\s*=\s*['"](?:litter-tracker|version-badge)\.js/.test(s),f+' inserts duplicate script');
}
async function verifyLauncher(html){
 let output;const scripts=Array.from(html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)).map(x=>x[1]).filter(x=>x.includes('const build='));
 assert.equal(scripts.length,1);
 const context={fetch:async u=>({ok:true,text:async()=>read(u.split('?')[0]),json:async()=>JSON.parse(read(u.split('?')[0]))}),window:{pako:{ungzip:bin=>zlib.gunzipSync(bin)}},pako:{ungzip:bin=>zlib.gunzipSync(bin)},atob:s=>Buffer.from(s,'base64').toString('binary'),Uint8Array,TextDecoder,URLSearchParams,location:{search:''},document:{open(){},write(x){output=x},close(){},getElementById(){return {set innerHTML(x){throw new Error(x)}}}}};
 vm.createContext(context);await vm.runInContext(scripts[0],context);
 assert(output);const releaseScript=Array.from(output.matchAll(/<script>([\s\S]*?)<\/script>/gi)).map(x=>x[1]).find(x=>x.startsWith('window.NARLIA_RELEASE='));
 assert(releaseScript);vm.runInContext(releaseScript,context);assert.equal(context.window.NARLIA_APP_VERSION,version);assert.equal(context.window.NARLIA_RELEASE.build,build);
 assert.equal((output.match(/src="litter-tracker\.js\?v=/g)||[]).length,1);
 assert.equal((output.match(/src="version-badge\.js\?v=/g)||[]).length,1);
 return context.window.NARLIA_RELEASE
}
(async()=>{
 const release=await verifyLauncher(main);await verifyLauncher(secondary);
 const timers=[],pages=[];let badge;const heading={textContent:"Narlia's World",querySelector(){return badge||null},appendChild(x){badge=x}};
 const win={NARLIA_RELEASE:release,NARLIA_APP_VERSION:release.version,showPage(){}};
 const context={window:win,URLSearchParams,Intl,Date,location:{search:'',hash:'#litter-tray'},document:{readyState:'complete',body:{dataset:{}},head:{append(){}},getElementById(){return null},querySelector(s){if(s==='main'||s==='nav')return {append(){}};return null},querySelectorAll(s){return s==='header h1'?[heading]:[]},createElement(t){const e={dataset:{},innerHTML:'',style:{},textContent:'',querySelector(){return {}},setAttribute(){}};if(t==='section')pages.push(e);return e},addEventListener(){}},setTimeout(fn){timers.push(fn)},setInterval(){}};
 vm.createContext(context);for(const f of ['version-badge.js','katkin-tracker.js','litter-tracker.js'])vm.runInContext(read(f),context);for(const fn of timers)fn();assert.equal(win.NARLIA_APP_VERSION,version);assert.equal(badge.textContent,'v'+version);
 const tracker=win.NARLIA_LITTER_TRACKER;assert.equal(tracker.litterUsage.previous.totalGrams,14400);assert.equal(tracker.litterUsage.current.gramsPerBag,4500);assert.equal(tracker.litterUsage.current.initialRefillGrams,4500);assert.equal(tracker.refillStock.spareBottles,3);assert.equal(tracker.waterFilterStock.sparePacks,4);assert.equal(tracker.waterFilterStock.date,'2027-01-02');for(const key of ['waterClean','pumpCharge','waterFilters']){const stats=tracker.summarize(tracker.logs[key],'2027-01-02');assert.equal(stats.latest,'2027-01-02');assert.equal(stats.recordCount,1);assert.equal(stats.elapsedDays,0);assert.equal(stats.averageDays,null);}assert.equal(tracker.refillStock.date,'2027-01-02');assert.equal(tracker.summarize(tracker.logs.fullReplacement,'2027-01-02').grams,4500);assert.equal(tracker.logs.fullReplacement.length,1);assert.equal(tracker.logs.bin.filter(r=>r.date==='2027-01-02').length,1);assert.equal(tracker.summarize(tracker.logs.litter,'2027-01-02').grams,3600);assert.equal(tracker.summarize(tracker.logs.bin,'2027-01-02').latest,'2027-01-02');assert.equal(tracker.summarize(tracker.logs.deepClean,'2027-01-02').latest,'2027-01-02');assert.equal(tracker.summarize(tracker.logs.fullReplacement,'2027-01-02').latest,'2027-01-02');
 assert(pages.find(x=>x.id==='litter-tray').innerHTML.includes('14.4 kg'));assert(pages.find(x=>x.id==='litter-tray').innerHTML.includes('4.5 kg (one full bag)'));assert(pages.find(x=>x.id==='litter-tray').innerHTML.includes('3 × 50 ml'));for(const label of ['Water bowl cleaning','Pump recharge','Water filter changes','4 filter packs'])assert(pages.find(x=>x.id==='litter-tray').innerHTML.includes(label));
 console.log('Release metadata, both decoded launchers, single script loads, delayed callbacks, badge and litter history verified:',version)
})().catch(e=>{console.error(e);process.exitCode=1});
