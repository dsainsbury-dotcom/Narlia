(()=>{
'use strict';
if(new URLSearchParams(location.search).get('embedded')==='1')return;
// Record confirmed maintenance separately from explicitly planned work.
// Unknown quantities never contribute to measured totals.
const records=Object.freeze([
 Object.freeze({date:'2026-11-06',type:'installed',label:'First deodorizer installed'}),
 Object.freeze({date:'2026-12-06',type:'replaced',label:'Deodorizer replaced'}),
 Object.freeze({date:'2027-01-02',type:'replaced',label:'Tray deodorizer liquid replaced'})
]);
// A confirmed full clean and complete litter replacement on the same date
// also confirms a bin empty/change. Keep one bin emptying per such date.
const deepCleans=Object.freeze([Object.freeze({date:'2027-01-02',type:'deep-clean',label:'Deep clean of PETKIT PuraMax 2',status:'completed'})]);
const fullReplacements=Object.freeze([Object.freeze({date:'2027-01-02',type:'full-replacement',label:'All old litter removed and replaced with fresh KatKin Scoop litter',status:'completed',brand:'KatKin Scoop',grams:4500,bags:1})]);
const binRecords=Object.freeze([Object.freeze({date:'2026-12-08',type:'emptied',label:'Poo bin emptied'}),Object.freeze({date:'2026-12-21',type:'emptied',label:'Poo bin emptied'}),Object.freeze({date:'2026-12-27',type:'emptied',label:'Poo bin emptied (full)'}),Object.freeze({date:'2026-12-31',type:'emptied',label:'Poo bin emptied'})]);
function withFullCleanBinChanges(bin,cleans,replacements){
 const out=[...bin];
 const dates=new Set(cleans.filter(r=>r.status==='completed').map(r=>r.date));
 for(const r of replacements){
  if(r.status==='completed'&&dates.has(r.date)&&!out.some(b=>b.date===r.date&&b.status!=='planned'&&b.type==='emptied'))out.push(Object.freeze({date:r.date,type:'emptied',label:'Poo bin emptied / changed during full clean',status:'completed'}));
 }
 return Object.freeze(out);
}
// Owner-confirmed aggregate, not another individual refill or top-up.
const litterUsage=Object.freeze({
 previous:Object.freeze({brand:'PETKIT Clump+ Tofu Mixed',bags:6,gramsPerBag:2400,totalGrams:14400,through:'2027-01-02',note:'Owner reported rapid use and clumping a little too well.'}),
 current:Object.freeze({brand:'KatKin Scoop',switchDate:'2027-01-02',gramsPerBag:4500,initialRefillGrams:4500,initialRefillBags:1})
});
const refillStock=Object.freeze({date:"2027-01-02",product:"PETKIT air-purifying liquid refill",spareBottles:3,mlPerBottle:50});
const waterFilterStock=Object.freeze({date:"2027-01-02",sparePacks:4});
const logs=Object.freeze({
 deodorizer:records,
 bin:withFullCleanBinChanges(binRecords,deepCleans,fullReplacements),
 litter:Object.freeze([Object.freeze({date:'2026-12-08',type:'top-up',label:'Litter topped up',grams:1200}),Object.freeze({date:'2026-12-21',type:'top-up',label:'Litter topped up'}),Object.freeze({date:'2026-12-22',type:'top-up',label:'Litter topped up',grams:2400})]),
 freshener:Object.freeze([Object.freeze({date:'2026-12-03',type:'replaced',label:'Poo-bin freshener changed'}),Object.freeze({date:'2027-01-02',type:'replaced',label:'Waste-bin deodorizer replaced'})]),
 deepClean:deepCleans,
 fullReplacement:fullReplacements,
 waterClean:Object.freeze([Object.freeze({date:"2027-01-02",type:"cleaned",label:"Water bowl cleaned",status:"completed"})]),
 pumpCharge:Object.freeze([Object.freeze({date:"2027-01-02",type:"recharged",label:"Water bowl pump recharged",status:"completed"})]),
 waterFilters:Object.freeze([Object.freeze({date:"2027-01-02",type:"replaced",label:"Water bowl filters changed",status:"completed"})])
});
const day=s=>Date.parse(s+'T00:00:00Z');
const fmt=s=>new Date(day(s)).toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'});
const days=n=>n+' '+(n===1?'day':'days');
const kg=n=>new Intl.NumberFormat('en-GB',{maximumFractionDigits:3}).format(n/1000)+' kg';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function londonToday(){const p=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/London',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date()).map(x=>[x.type,x.value]));return `${p.year}-${p.month}-${p.day}`;}
function summarize(events,today=londonToday()){
 const sorted=events.filter(r=>r.status!=='planned').sort((a,b)=>a.date.localeCompare(b.date));
 const intervals=sorted.slice(1).map((r,i)=>(day(r.date)-day(sorted[i].date))/86400000);
 const latest=sorted.at(-1)?.date??null;
 const measured=sorted.filter(r=>Number.isFinite(r.grams)&&r.grams>0);
 return {today,latest,elapsedDays:latest?Math.max(0,Math.floor((day(today)-day(latest))/86400000)):null,intervals,completedIntervals:intervals.length,averageDays:intervals.length?intervals.reduce((a,b)=>a+b,0)/intervals.length:null,recordCount:sorted.length,measuredCount:measured.length,grams:measured.reduce((s,r)=>s+r.grams,0),nextReplacementDate:null};
}
const summary=(today=londonToday())=>summarize(records,today);
const trackerInfo=[
 {id:'bin',title:'Poo bin',description:'For the tray shared by Dante and Amara. Confirmed full cleans with complete litter replacement also log a bin change, once per date. Liner replacement can still be logged separately.',empty:'No bin activity recorded yet.'},
 {id:'litter',title:'Litter top-ups',description:'Log a top-up whenever the litter gets low. Include the amount if you know it; an unmeasured top-up still gets a date.',empty:'No litter top-ups recorded yet.'},
 {id:'deepClean',title:'Deep cleans',description:'Full dismantling, washing and reassembly of the PETKIT PuraMax 2. Planned cleans do not count until confirmed.',empty:'No deep cleans recorded yet.'},
 {id:'fullReplacement',title:'Full litter replacements',description:'Track complete changes of litter separately from top-ups. Record the fresh litter amount if measured.',empty:'No full litter replacements recorded yet.'},
 {id:'freshener',title:'Poo-bin freshener',description:'Log changes to the freshener used for the waste bin. This is separate from the tray deodorizer.',empty:'No poo-bin freshener changes recorded yet.'},
 {id:'deodorizer',title:'Tray deodorizer',description:'The tray does not tell us when the deodorizer ran out. These intervals measure the time between recorded changes.',empty:'No deodorizer changes recorded yet.'}
];
const waterTrackerInfo=[
 {id:"waterClean",title:"Water bowl cleaning",description:"Record each completed water bowl clean.",empty:"No water bowl cleans recorded yet."},
 {id:"pumpCharge",title:"Pump recharge",description:"Track how long the pump lasts between reported recharges.",empty:"No pump recharges recorded yet."},
 {id:"waterFilters",title:"Water filter changes",description:"Record replacement dates; do not assume a specific filter count or service interval.",empty:"No filter changes recorded yet."}
];
function renderTracker(meta){
 const items=[...logs[meta.id]].sort((a,b)=>a.date.localeCompare(b.date));
 const s=summarize(items);
 const avg=s.averageDays===null?'After two entries':days(Math.round(s.averageDays*10)/10);
 const completed=items.filter(r=>r.status!=='planned');
 const history=items.length?`<ol class="lt-history">${items.map(r=>{
  const i=completed.indexOf(r),pending=r.status==='planned';
  const quantity=meta.id==='litter'||meta.id==='fullReplacement';
  return `<li><time datetime="${esc(r.date)}">${fmt(r.date)}</time><strong>${esc(r.label)}</strong>${pending?'<p class="cat-muted lt-note"><b>Planned — awaiting completion confirmation</b></p>':quantity?'<p class="cat-muted lt-note">'+(Number.isFinite(r.grams)&&r.grams>0?kg(r.grams)+' added':'Amount not measured')+'</p>':''}${i>0?`<p class="cat-muted lt-note">${s.intervals[i-1]===0?'Same day as the previous entry':days(s.intervals[i-1])+' since the previous entry'}</p>`:''}</li>`;
 }).reverse().join('')}</ol>`:`<p class="cat-muted lt-empty">${meta.empty}</p>`;
 const measure=(meta.id==='litter'||meta.id==='fullReplacement')?`<div class="cat-line"><span>Measured litter added</span><b>${s.measuredCount?kg(s.grams):'None measured'}</b></div>${s.measuredCount<s.recordCount?`<p class="cat-muted lt-note">Total excludes ${s.recordCount-s.measuredCount} unmeasured change(s).</p>`:''}`:'';
 const gap=meta.id==='deodorizer'&&s.completedIntervals===1?'First recorded interval':'Average gap';
 return `<section class="cat-panel lt-tracker" id="litter-${meta.id}" aria-labelledby="litter-${meta.id}-title"><h3 id="litter-${meta.id}-title">${meta.title}</h3><p>${meta.description}</p><div class="cat-line"><span>${meta.id==='deepClean'||meta.id==='fullReplacement'?'Last completed':'Last logged'}</span><b>${s.latest?fmt(s.latest):'Not recorded'}</b></div><div class="cat-line"><span>Time since last entry</span><b>${s.elapsedDays===null?'Not yet known':days(s.elapsedDays)}</b></div><div class="cat-line"><span>${gap}</span><b>${avg}</b></div>${measure}<h4>History</h4>${history}</section>`;
}
window.NARLIA_LITTER_TRACKER={records,logs,summary,summarize,withFullCleanBinChanges,litterUsage,refillStock,waterFilterStock};
function init(){
 if(document.getElementById('litter-tray'))return;
 const main=document.querySelector('main'),nav=document.querySelector('nav');
 if(!main||!nav||typeof window.showPage!=='function')return;
 const show=window.showPage;
 window.showPage=function(id){document.body.dataset.litterActive=String(id==='litter-tray');return show.apply(this,arguments);};
 const style=document.createElement('style');
 style.textContent=`body[data-litter-active="true"] #cat-gps-navigation{display:none!important}#litter-tray{max-width:1450px}#litter-tray .lt-metrics{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin:20px 0}#litter-tray .lt-value{font-size:clamp(1.35rem,3vw,2rem);font-weight:750;color:#eaf5ff;margin:10px 0}#litter-tray .lt-layout{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;margin:18px 0}#litter-tray p{line-height:1.65}#litter-tray .lt-history{list-style:none;margin:0;padding:0}#litter-tray .lt-history li{padding:18px 0 18px 20px;border-left:3px solid #5aa9d4;position:relative;margin-left:5px}#litter-tray .lt-history li:before{content:'';position:absolute;left:-7px;top:23px;width:11px;height:11px;border-radius:50%;background:#81caff}#litter-tray .lt-history time{display:block;color:#81caff;font-size:1rem;font-weight:700;margin-bottom:8px}#litter-tray .lt-history strong{display:block;font-size:1.1rem}#litter-tray .lt-note{margin:8px 0 0}#litter-tray .cat-kicker{color:#81caff}#litter-tray .cat-line{font-size:1rem;flex-wrap:wrap}#litter-tray .lt-layout .cat-panel{height:100%;min-width:0}#litter-tray .lt-tracker h4{margin:18px 0 10px}#litter-tray .lt-entry-help{margin:20px 0}@media(max-width:800px){#litter-tray .lt-layout{grid-template-columns:1fr}}@media(max-width:600px){#litter-tray .lt-metrics{grid-template-columns:1fr}}`;
 document.head.append(style);
 const page=document.createElement('section');page.id='litter-tray';page.className='page';main.append(page);
 const button=document.createElement('button');button.type='button';button.className='tab';button.dataset.page='litter-tray';button.textContent='Litter & water';button.onclick=()=>window.showPage('litter-tray');nav.append(button);
 const overview=document.createElement('section');overview.className='cat-panel';overview.style.marginTop='18px';
 overview.innerHTML='<h3>Litter and water care</h3><p>Litter maintenance, supplies, deep cleans, water bowl cleaning, pump charges and filter changes.</p><button class="cat-button" type="button">Open litter and water trackers</button>';
 overview.querySelector('button').onclick=()=>window.showPage('litter-tray');document.querySelector('#cats .cat-cards')?.after(overview);
 function render(){
  page.dataset.day=londonToday();
  page.innerHTML=`<div class="cat-kicker">Household care · Dante &amp; Amara</div><h2 class="cat-head">Litter and water trackers</h2><p class="cat-lede">Separate logs for litter maintenance, water bowl care, supplies and cleaning intervals. Planned actions are kept separate from completed history.</p><section class="cat-panel"><h3>Litter brand and consumption</h3><div class="cat-line"><span>Previous litter</span><b>${esc(litterUsage.previous.brand)}</b></div><div class="cat-line"><span>Owner-confirmed total used through ${fmt(litterUsage.previous.through)}</span><b>${kg(litterUsage.previous.totalGrams)} · ${litterUsage.previous.bags} × ${kg(litterUsage.previous.gramsPerBag)}</b></div><p class="cat-muted lt-note">${esc(litterUsage.previous.note)} This aggregate includes prior logged top-ups; it is not added again to measured-refill totals.</p><div class="cat-line"><span>Current litter since ${fmt(litterUsage.current.switchDate)}</span><b>${esc(litterUsage.current.brand)}</b></div><div class="cat-line"><span>Bag weight</span><b>${kg(litterUsage.current.gramsPerBag)}</b></div><p class="cat-muted lt-note">Confirmed full refill on ${fmt(litterUsage.current.switchDate)}: <b>${kg(litterUsage.current.initialRefillGrams)} (one full bag)</b>. Use one 4.5 kg bag as the planning allowance for a full deep-clean refill, while staying below the machine MAX line.</p></section><section class="cat-panel"><h3>Air-purifying liquid refill stock</h3><div class="cat-line"><span>Spare bottles (reported ${fmt(refillStock.date)})</span><b>${refillStock.spareBottles} × ${refillStock.mlPerBottle} ml</b></div><p class="cat-muted lt-note">Three spare refills after the latest liquid change. At the recorded replacement interval of about a month, roughly three months of spare stock; actual use may vary. Update the stock count when refills are used or purchased.</p></section><div class="lt-layout">${trackerInfo.map(renderTracker).join('')}</div><h2 class="cat-head" id="water-bowl-care">Water bowl &amp; pump care</h2><p class="cat-lede">Cleaning, battery charging and filter changes have separate histories. Averages appear after two recorded events.</p><section class="cat-panel"><h3>Water pump filter stock</h3><div class="cat-line"><span>Spare packs (reported ${fmt(waterFilterStock.date)})</span><b>${waterFilterStock.sparePacks} filter packs</b></div><p class="cat-muted lt-note">Pack count confirmed after the latest filter change. Contents per pack not recorded; update stock when used or purchased.</p></section><div class="lt-layout">${waterTrackerInfo.map(renderTracker).join('')}</div><section class="cat-panel lt-entry-help" id="litter-cleaning-guide"><h3>PETKIT PuraMax 2 · deep-clean guide</h3><p><a href="https://www.youtube.com/watch?v=3hx0biUujkM" target="_blank" rel="noopener noreferrer">Official PETKIT cleaning video</a> · <a href="https://instructions.petkit.com/App%20Manual/T4-2/20260202/T4-2_User%20Manual_EN_V1.3_20260202.pdf#page=18" target="_blank" rel="noopener noreferrer">Illustrated manual, pages 18–25</a></p><ol><li>Keep cats away; install the magnetic litter remover and run Empty litter in the app. Remove the litter remover afterwards. Switch off and unplug before taking the unit apart.</li><li>Turn the side cover anticlockwise, flex the sifter free, and pull out the litter pad by its handle. Lift off the magnetic side cover, undo the cylinder buckle and lift out the drum.</li><li>Brush and rinse the drum and sifter. Clean the litter pad with water and a soft cloth; avoid hard scrubbing. Wipe the base with a damp paper towel and the proximity sensor with a soft cloth. Never rinse or soak the powered base.</li><li>Avoid alcohol, disinfectants, bleach and non-neutral cleaners. Allow all parts to dry completely before reassembling.</li><li>Replace and latch the drum. Fit the pad into its grooves with the arrows aligned and green edge fully hidden; fit both ends of the sifter as shown in the manual. Refit the covers. Add fresh litter below MAX and level it; check the device functions correctly while cats are away.</li></ol><p class="cat-muted lt-note">Manufacturer guidance: cats under six months or below 1.5 kg are not recommended to use this device; keep automatic cleaning disabled with kitten mode and supervise manual cycles. Source: PETKIT manual, sections 4.6, 5 and 9.</p></section><section class="cat-panel lt-entry-help"><h3>Log the next change</h3><p>Tell Linda in chat what you did and when. For a litter top-up or complete replacement, include the amount if measured. Confirm completed deep cleans and replacements to start their elapsed-day history. A completed full clean and complete litter replacement also logs a poo-bin change automatically. Tell Linda when the water bowl is cleaned, the pump is recharged or the filters are changed; each is tracked separately.</p></section>`;
 }
 render();
 document.addEventListener('visibilitychange',()=>{if(!document.hidden&&summary().today!==page.dataset.day)render();});
 setInterval(()=>{if(summary().today!==page.dataset.day)render();},60000);
 if(location.hash==='#litter-tray')window.showPage('litter-tray');
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();setTimeout(init,250);
})();
