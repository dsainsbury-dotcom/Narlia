(()=>{
'use strict';
if(new URLSearchParams(location.search).get('embedded')==='1')return;
const cats=window.NARLIA_CAT_PROFILES;if(!cats)return;
const ids=['narlia','dante','amara'],DAY=86400000;
const esc=v=>String(v??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const stamp=s=>/^\d{4}-\d{2}-\d{2}$/.test(s||'')?Date.parse(s+'T00:00:00Z'):NaN;
const fmt=s=>Number.isFinite(stamp(s))?new Date(stamp(s)).toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}):'Not recorded';
const dayLabel=n=>n+' '+(n===1?'day':'days');
function londonToday(){const p=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/London',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date()).map(x=>[x.type,x.value]));return `${p.year}-${p.month}-${p.day}`;}
// Read the same owner-reported model used by the profile cards and journals.
// Future dated administrations belong in each cat's complete treatmentHistory array; preserve earlier rows.
const records=Object.freeze(ids.flatMap(catId=>{
 const c=cats[catId],t=c.parasiteCare;if(Array.isArray(c.treatmentHistory))return c.treatmentHistory.map(r=>Object.freeze({...r,catId}));if(!t)return [];
 const event=(c.events||[]).find(e=>e.date===t.lastGivenDate&&/^(milbemax-|felpreva-)/.test(e.id));
 if(!event)return [];
 return [Object.freeze({id:event.id,catId,date:t.lastGivenDate,product:t.product,type:t.product==='Milbemax'?'pill':'spot-on',amount:t.amountReported,strength:t.strengthReported,details:event.note,status:event.status,routine:t.routine,reviewDate:t.nextReviewDate,reviewProvisional:true,reviewNote:t.reviewNote})];
}));
function filterRecords(cat='all',type='all'){return records.filter(r=>(cat==='all'||r.catId===cat)&&(type==='all'||r.type===type));}
function summarize(items,today=londonToday()){
 const sorted=[...items].sort((a,b)=>a.date.localeCompare(b.date)||a.id.localeCompare(b.id));const latest=sorted.at(-1)||null;
 // Split portions of one administration stay one record. Never mix cats or routes.
 const group=latest?sorted.filter(r=>r.catId===latest.catId&&r.type===latest.type):[];
 const dates=[...new Set(group.map(r=>r.date))];const intervals=dates.slice(1).map((date,i)=>(stamp(date)-stamp(dates[i]))/DAY);
 return {today,count:sorted.length,latest,elapsedDays:latest?Math.max(0,Math.floor((stamp(today)-stamp(latest.date))/DAY)):null,intervals,averageGapDays:intervals.length?intervals.reduce((a,b)=>a+b,0)/intervals.length:null,daysUntilReview:latest?.reviewDate?Math.round((stamp(latest.reviewDate)-stamp(today))/DAY):null};
}
function reviewLabel(r,today=londonToday()){
 if(!r?.reviewDate)return 'Review not scheduled';const n=Math.round((stamp(r.reviewDate)-stamp(today))/DAY);
 return n===0?'Review today':n>0?dayLabel(n)+' until review':'Review date passed '+dayLabel(-n)+' ago';
}
window.NARLIA_TREATMENT_TRACKER={records,filterRecords,summarize,londonToday,reviewLabel};
function init(){
 if(document.getElementById('treatments'))return;
 const nav=document.querySelector('nav'),main=document.querySelector('main');if(!nav||!main||typeof window.showPage!=='function')return;
 const style=document.createElement('style');style.textContent=`
body[data-treatments-active="true"] #cat-gps-navigation{display:none!important}
#treatments{max-width:1450px}#treatments p{line-height:1.65}#treatments .tr-metrics,#treatments .tr-cats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:15px;margin:20px 0}
#treatments .tr-value{font-size:clamp(1.7rem,3vw,2.2rem);font-weight:750;margin:8px 0;color:#eaf5ff}
#treatments .tr-filter{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin:22px 0}#treatments .tr-filter label{color:#b7cbdc;font-weight:700}#treatments .tr-filter select{font:inherit;color:#eaf5ff;background:#102335;border:1px solid #456780;border-radius:8px;padding:10px;max-width:100%}
#treatments .tr-filter .cat-button[aria-pressed="true"]{background:#245275;border-color:#81caff;box-shadow:inset 0 0 0 1px #81caff}
#treatments .tr-cat-head{display:flex;align-items:center;gap:12px;margin-bottom:18px}#treatments .tr-cat-head img{height:56px;width:56px;object-fit:cover;border-radius:50%;border:2px solid #81caff}#treatments .tr-cat-head h3{margin:0 0 5px}
#treatments .tr-product{font-size:1.25rem;font-weight:750;color:#eaf5ff;margin:8px 0}#treatments .tr-badge{display:inline-block;padding:5px 9px;border-radius:8px;font-size:.8rem;color:#ecd6a5;border:1px solid #80673b;background:#2d281d;margin:8px 0}#treatments .cat-line{flex-wrap:wrap}#treatments .cat-line b{overflow-wrap:anywhere}#treatments .tr-days{font-size:1.45rem;font-weight:750;color:#81caff;margin:16px 0 4px}#treatments .tr-note{padding:12px;border-left:3px solid #a58a51;background:#2b271d;border-radius:4px;color:#e8d9b8;font-size:.9rem;line-height:1.6}#treatments .tr-secondary{margin-top:15px;padding-top:12px;border-top:1px solid #294158}
#treatments .tr-section{margin:20px 0}#treatments .tr-reviews{list-style:none;margin:0;padding:0}#treatments .tr-reviews li{display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;padding:16px 0;border-bottom:1px solid #294158}#treatments .tr-reviews li:last-child{border:0}#treatments .tr-reviews strong{display:block;margin-bottom:6px}#treatments .tr-reviews time{color:#81caff;font-weight:750}
#treatments .tr-history{display:grid;gap:12px}#treatments .tr-entry{padding:16px;background:#102335;border:1px solid #294158;border-radius:10px}#treatments .tr-entry-top{display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:10px}#treatments .tr-entry time{color:#81caff}#treatments .tr-entry p{margin:8px 0}#treatments details{margin-top:12px}#treatments summary{cursor:pointer;color:#b7ddf7;font-weight:700}#treatments .tr-empty{padding:20px 0;color:#b7cbdc}#treatments [data-tr-profile]{margin-top:14px}
@media(max-width:950px){#treatments .tr-cats{grid-template-columns:1fr}}@media(max-width:600px){#treatments .tr-metrics{grid-template-columns:1fr}#treatments .tr-filter{align-items:stretch}#treatments .tr-filter label{display:grid;gap:7px;width:100%}}
`;document.head.append(style);
 const page=document.createElement('section');page.id='treatments';page.className='page';main.append(page);
 const button=document.createElement('button');button.type='button';button.className='tab';button.dataset.page='treatments';button.textContent='Pills & flea';button.onclick=()=>window.showPage('treatments');nav.append(button);
 const show=window.showPage;window.showPage=function(id){document.body.dataset.treatmentsActive=String(id==='treatments');if(id==='treatments'&&page.dataset.day!==londonToday())render();return show.apply(this,arguments);};
 const overview=document.createElement('section');overview.className='cat-panel';overview.style.marginTop='18px';overview.innerHTML='<h3>Pills &amp; flea treatment tracker</h3><p>Last treatments, days since, planned reviews and separate histories for all three cats.</p><button class="cat-button" type="button">Open treatment tracker</button>';overview.querySelector('button').onclick=()=>window.showPage('treatments');document.querySelector('#cats .cat-cards')?.after(overview);
 for(const id of ids){const profile=document.getElementById(id==='narlia'?'narlia-profile':id);const panel=[...(profile?.querySelectorAll('.cat-panel')||[])].find(el=>el.querySelector('h3')?.textContent==='Parasite treatments');if(panel){const b=document.createElement('button');b.type='button';b.className='cat-button';b.textContent='Open '+cats[id].name+'’s treatment tracker';b.onclick=()=>{state.cat=id;state.type='all';render();window.showPage('treatments');};panel.append(b);}}
 const state={cat:'all',type:'all'};
 function catCard(id,today){
  const c=cats[id],s=summarize(filterRecords(id,state.type),today),r=s.latest;
  const pills=filterRecords(id,'pill'),spots=filterRecords(id,'spot-on');
  const other=state.type==='all'?`<p class="cat-muted tr-secondary">${!pills.length?'No pill treatment recorded. ':''}${!spots.length?'No flea/spot-on treatment recorded.':''}</p>`:'';
  return `<article class="cat-panel tr-cat" data-tr-cat="${id}"><div class="tr-cat-head"><img src="${esc(c.photo)}" alt="${esc(c.name)}" loading="lazy"><div><h3>${esc(c.name)}</h3><div class="cat-muted">${s.count} ${s.count===1?'record':'records'}${state.type==='all'?'':' in this view'}</div></div></div>${r?`<div class="cat-kicker">Last treatment given</div><div class="tr-product">${esc(r.product)}</div><div class="cat-muted">${fmt(r.date)} · ${r.type==='pill'?'Pill':'Flea / spot-on'}</div><div class="tr-days">${dayLabel(s.elapsedDays)}</div><div class="cat-muted">since this treatment</div><div class="cat-line"><span>Amount reported</span><b>${esc(r.amount)}</b></div><div class="cat-line"><span>Strength / size</span><b>${esc(r.strength)}</b></div><div class="cat-line"><span>Owner’s routine</span><b>${esc(r.routine)}</b></div><div class="cat-line"><span>Next review</span><b>${fmt(r.reviewDate)}</b></div><span class="tr-badge">${r.reviewProvisional?'Provisional review':'Review scheduled'} · ${reviewLabel(r,today)}</span><p class="tr-note">${esc(r.reviewNote)}</p><div class="cat-line"><span>Observed treatment gap</span><b>${s.averageGapDays===null?'After another dated treatment':dayLabel(Math.round(s.averageGapDays*10)/10)}</b></div>${other}`:`<p class="tr-empty">No ${state.type==='pill'?'pill':state.type==='spot-on'?'flea/spot-on':'treatment'} record yet. Dates and amounts have not been assumed.</p>`}<button type="button" class="cat-button" data-tr-profile="${id==='narlia'?'narlia-profile':id}">View ${esc(c.name)}’s profile</button></article>`;
 }
 function render(){
  const today=londonToday(),filtered=filterRecords(state.cat,state.type),visible=ids.filter(id=>state.cat==='all'||state.cat===id);
  // A planned review belongs to the latest record for each cat and route.
  const latest=new Map();for(const r of [...filtered].sort((a,b)=>a.date.localeCompare(b.date)))latest.set(r.catId+':'+r.type,r);
  const reviews=[...latest.values()].filter(r=>r.reviewDate).sort((a,b)=>a.reviewDate.localeCompare(b.reviewDate)||cats[a.catId].name.localeCompare(cats[b.catId].name));
  const history=[...filtered].sort((a,b)=>b.date.localeCompare(a.date)||cats[a.catId].name.localeCompare(cats[b.catId].name));
  page.dataset.day=today;
  page.innerHTML=`<div class="cat-kicker">Household care · Narlia, Dante &amp; Amara</div><h2 class="cat-head">Pills &amp; flea treatment tracker</h2><p class="cat-lede">See what was given, how long it has been and which routine reviews are coming up.</p><div class="tr-metrics" aria-label="Household totals"><div class="cat-panel"><div class="cat-kicker">Dated treatment records</div><div class="tr-value">${records.length}</div><div class="cat-muted">One record per cat and treatment; split portions count once</div></div><div class="cat-panel"><div class="cat-kicker">Pill records</div><div class="tr-value">${filterRecords('all','pill').length}</div><div class="cat-muted">Owner-reported tablet treatments</div></div><div class="cat-panel"><div class="cat-kicker">Flea / spot-on records</div><div class="tr-value">${filterRecords('all','spot-on').length}</div><div class="cat-muted">Owner-reported spot-on treatments</div></div></div>
  <div class="tr-filter" aria-label="Treatment filters"><div role="group" aria-label="Filter by cat">${['all',...ids].map(id=>`<button class="cat-button" type="button" data-tr-filter="${id}" aria-pressed="${state.cat===id}">${id==='all'?'All cats':esc(cats[id].name)}</button>`).join(' ')}</div><label>Treatment <select id="treatment-type"><option value="all"${state.type==='all'?' selected':''}>All treatments</option><option value="pill"${state.type==='pill'?' selected':''}>Pills</option><option value="spot-on"${state.type==='spot-on'?' selected':''}>Flea / spot-on</option></select></label></div>
  <div class="tr-cats">${visible.map(id=>catCard(id,today)).join('')}</div>
  <section class="cat-panel tr-section"><h3>Planned reviews</h3><p class="cat-muted">These are review dates based on the reported routines. A countdown is not an instruction to administer a dose or a measure of protection.</p>${reviews.length?`<ul class="tr-reviews">${reviews.map(r=>`<li><div><strong>${esc(cats[r.catId].name)} · ${esc(r.product)}</strong><span class="cat-muted">${reviewLabel(r,today)} · ${r.reviewProvisional?'provisional':'scheduled'}</span></div><time datetime="${r.reviewDate}">${fmt(r.reviewDate)}</time></li>`).join('')}</ul>`:'<p class="tr-empty">No review recorded for this filter.</p>'}</section>
  <section class="cat-panel tr-section"><h3>Treatment history</h3><p class="cat-muted" role="status">${history.length} ${history.length===1?'record':'records'} shown · amounts and dates reported by you</p><div class="tr-history">${history.length?history.map(r=>`<article class="tr-entry" data-tr-record="${esc(r.id)}-${r.catId}"><div class="tr-entry-top"><strong>${esc(cats[r.catId].name)} · ${esc(r.product)}</strong><time datetime="${r.date}">${fmt(r.date)}</time></div><p>${esc(r.amount)} · ${r.type==='pill'?'Pill':'Flea / spot-on'}</p><p class="cat-muted">${esc(r.strength)}</p><p class="cat-muted">${esc(r.status)}</p><details><summary>View recorded notes</summary><p>${esc(r.details)}</p></details></article>`).join(''):'<p class="tr-empty">No treatment recorded for this selection.</p>'}</div></section>
  <section class="cat-panel tr-section"><h3>Log the next treatment</h3><p>Tell Linda in chat which cat, the product and strength, how much was given and the date. Include the next review date if your vet has confirmed one. We’ll add it to the history and update the tracker.</p><p class="cat-muted">Only completed treatments are logged. Future plans and missing details stay separate from doses already given.</p></section>`;
 }
 page.addEventListener('click',e=>{const filter=e.target.closest('[data-tr-filter]');if(filter){const id=filter.dataset.trFilter;state.cat=id;render();page.querySelector('[data-tr-filter="'+id+'"]').focus();return;}const profile=e.target.closest('[data-tr-profile]');if(profile)window.showPage(profile.dataset.trProfile);});
 page.addEventListener('change',e=>{if(e.target.id==='treatment-type'){state.type=e.target.value;render();page.querySelector('#treatment-type').focus();}});
 render();document.addEventListener('visibilitychange',()=>{if(!document.hidden&&page.dataset.day!==londonToday())render();});setInterval(()=>{if(page.dataset.day!==londonToday())render();},60000);
 if(location.hash==='#treatments')window.showPage('treatments');
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();setTimeout(init,250);
})();
