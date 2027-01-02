(()=>{
const cats=window.NARLIA_CAT_PROFILES;if(!cats)return;
const photo=id=>cats[id]?.photo||'';
const familyTreePdf='media/dante-and-amara-family-tree.pdf?v=1.0.3';

const dateValue=s=>new Date(String(s||'').split('T')[0]+'T12:00:00Z');
const fmt=s=>Number.isFinite(dateValue(s).getTime())?dateValue(s).toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'Europe/London'}):'Date not recorded';
function age(s){const [y,m,d]=s.split('-').map(Number),n=new Date();let mo=(n.getFullYear()-y)*12+n.getMonth()-m+1;if(n.getDate()<d)mo--;const a=new Date(y,m-1+mo,d);const days=Math.round((Date.UTC(n.getFullYear(),n.getMonth(),n.getDate())-Date.UTC(a.getFullYear(),a.getMonth(),a.getDate()))/86400000);return mo+' month'+(mo===1?'':'s')+(days?', '+days+' day'+(days===1?'':'s'):'');}function ageWeeks(s){const [y,m,d]=s.split('-').map(Number),n=new Date();const days=Math.floor((Date.UTC(n.getFullYear(),n.getMonth(),n.getDate())-Date.UTC(y,m-1,d))/86400000),weeks=Math.floor(days/7);return weeks+' week'+(weeks===1?'':'s');}
const css=`
img[src="media/dante-woven-bed-2026-12-21.webp"]{object-position:center 25%}
img[src="media/amara-clear-perch-2026-12-21.webp"]{object-position:center 35%}

img[src="media/dante-bed-portrait-2026-12-21.webp"]{object-position:center 28%}
img[src="media/dante-paw-over-bed-2026-12-21.webp"]{object-position:75% 40%}
img[src="media/kittens-looking-up-together-2026-12-21.webp"]{object-position:60% 50%}

img[src="media/kittens-resting-together-2026-12-21.webp"]{object-position:center 25%}
#cats,#dante,#amara,#narlia-profile{--cl:#294158}
.cat-head{font-size:clamp(24px,3vw,32px);margin:5px 0 12px}.cat-lede{color:var(--muted);line-height:1.6;margin-bottom:20px}
.cat-cards,.cat-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:13px;margin:14px 0}
.cat-card,.cat-panel{background:linear-gradient(150deg,#15283b,#0c1927);border:1px solid var(--cl);border-radius:14px;padding:19px;min-width:0}
.cat-card h3{font-size:24px;margin:8px 0}.cat-card p{color:var(--muted);line-height:1.7;font-size:14px}
.cat-kicker{font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:#85c9f6;font-weight:800}
.cat-number{font-size:24px;font-weight:800;margin:9px 0}.cat-muted{font-size:13px;color:var(--muted);line-height:1.6}
.cat-button{background:#183650;color:#fff;border:1px solid #35658a;border-radius:8px;padding:10px 14px;font-weight:700;cursor:pointer}
.cat-button:hover,.cat-button:focus-visible{background:#245275;outline:2px solid #71b8e7}
.cat-layout{display:grid;grid-template-columns:minmax(0,1fr) minmax(250px,.9fr);gap:14px;margin:15px 0}
.cat-panel h3{margin:0 0 12px}.cat-line{display:flex;justify-content:space-between;gap:12px;border-bottom:1px solid var(--cl);padding:12px 0;font-size:14px}
.cat-line:last-child{border:0}.cat-line span{color:var(--muted)}.cat-line b{text-align:right}
.cat-photo{width:100%;max-height:330px;object-fit:cover;border-radius:10px}
.cat-portrait{display:block;width:100%;height:205px;object-fit:cover;border-radius:12px;margin-bottom:12px}
.cat-feature{display:block;width:100%;max-width:360px;aspect-ratio:1/1;object-fit:cover;border-radius:12px;margin-bottom:14px}
.cat-gallery{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:14px;margin:14px 0}
.cat-gallery figure{margin:0;padding:9px;background:#122539;border:1px solid #294158;border-radius:12px}
.cat-gallery img{display:block;width:100%;height:200px;object-fit:cover;border-radius:8px}
.cat-gallery figcaption{color:var(--muted);font-size:12px;line-height:1.5;margin-top:8px}
.cat-gallery figure.special-photo{border-color:#d8ae61;background:linear-gradient(145deg,#382c1c,#122539);box-shadow:0 0 0 1px #d8ae6140}.cat-gallery .special-photo-label{display:inline-block;color:#f1cd82;font-size:10px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;margin:2px 0 8px}

.cat-growth-chart{display:block;width:100%;height:auto;max-height:560px;object-fit:contain;border-radius:10px;background:#fff}
.cat-journal{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px;margin:14px 0}
.cat-journal-entry{background:#122539;border:1px solid var(--cl);border-radius:12px;overflow:hidden}
.cat-journal-entry img{display:block;width:100%;height:180px;object-fit:cover}
.cat-journal-weight{display:grid;place-items:center;height:120px;background:#0c1927;color:#b7ddf7;font-size:25px;font-weight:800}
.cat-journal-copy{padding:12px}.cat-journal-copy strong{display:block}.cat-journal-copy span{display:block;color:var(--muted);font-size:12px;margin-top:3px}.cat-journal-copy p{color:var(--muted);font-size:12px;line-height:1.5;margin:8px 0 0}
@media(max-width:720px){.cat-layout{grid-template-columns:1fr}.cat-card,.cat-panel{padding:15px}}

.cat-family-download{display:inline-block}
.cat-family-pages{display:grid;gap:16px;margin-top:16px}
.cat-family-pages img{display:block;width:100%;height:auto;border-radius:12px}

`;
function go(id){showPage(id==='narlia'?'infographic':id);if(id==='dante'||id==='amara')document.querySelector('[data-page="cats"]')?.classList.add('active');}
function socialLinks(c){if(c&&!['Dante','Amara'].includes(c.name))return '';const links=window.NARLIA_SOCIAL_LINKS;if(!links)return '';const esc=v=>String(v||'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));const items=[['facebook','Facebook'],['instagram','Instagram']].filter(([key])=>links[key]);return `<section class="cat-panel cat-social-links" style="margin:18px 0"><h3>Follow The Purrmese Pair</h3><p class="cat-muted">Dante &amp; Amara’s photos and adventures on social media.</p><div style="display:flex;gap:12px;flex-wrap:wrap">${items.map(([key,label])=>`<a class="cat-button" style="display:inline-block;text-decoration:none" href="${esc(links[key])}" target="_blank" rel="noopener noreferrer" aria-label="The Purrmese Pair on ${label}">${label} ↗</a>`).join('')}</div></section>`;}
function card(id){const c=cats[id],kit=id!=='narlia';return `<article class="cat-card"><div class="cat-kicker">${kit?'Kitten profile':'GPS tracker IAJVTCCE'}</div>${photo(id)?`<img class="cat-portrait" src="${photo(id)}" alt="Portrait of ${c.name}" loading="lazy">`:''}<h3>🐈 ${c.name}</h3><p>${kit?'Born '+fmt(c.born)+' · '+c.sex+'<br>Home since '+fmt(c.joined)+'<br>Last reported: '+c.lastWeightKg.toFixed(1)+' kg':'GPS maps, daily explorer and lifetime history'}</p><button type="button" class="cat-button" data-cat="${kit?id:'narlia-profile'}">View ${c.name}</button></article>`;}
function gallery(c){const items=(c.gallery||[]).map(g=>'<figure'+(g.special?' class="special-photo"':'')+'>'+(g.special?'<span class="special-photo-label">A special moment</span>':'')+'<img src="'+g.src+'" alt="'+g.caption+'" loading="lazy"><figcaption>'+g.caption+'</figcaption></figure>').join('');return `<div class="cat-panel cat-gallery-panel" id="${c.name.toLowerCase()}-photos"><h3>📷 ${c.name}'s photo album · ${(c.gallery||[]).length} photos</h3><p class="cat-muted">Photos selected from the full Auto Photos library${c.name==='Dante'||c.name==='Amara'?'. Shared pictures of Dante and Amara appear in both galleries.':'.'}</p><div class="cat-gallery">${items}</div></div>`;}
function identification(c){if(!c.insurance&&!c.microchipLast4&&!c.finderTag)return '';return `<section class="cat-panel" style="margin:18px 0"><h3>Insurance &amp; identification</h3>${c.insurance?`<div class="cat-line"><span>Insurance</span><b>${c.insurance.provider} · ${c.insurance.status}</b></div><div class="cat-line"><span>Policy ending</span><b>•••• ${c.insurance.policyLast4}</b></div>`:''}${c.microchipLast4?`<div class="cat-line"><span>Microchip ending</span><b>•••• ${c.microchipLast4}</b></div>`:''}${c.finderTag?`<div class="cat-line"><span>${c.finderTag.provider} finder tag</span><b>${c.finderTag.code}</b></div>`:''}<p class="cat-muted">Policy and microchip numbers show only their last four digits.${c.finderTag?' Finder tag codes are public.':''}</p></section>`;}
function parasiteCare(c){const t=c.parasiteCare;if(!t)return '';const safe=v=>String(v||'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));return `<section class="cat-panel" style="margin:18px 0"><h3>Parasite treatments</h3><div class="cat-line"><span>Last given</span><b>${safe(t.product)} · ${fmt(t.lastGivenDate)}</b></div><div class="cat-line"><span>Reported amount</span><b>${safe(t.amountReported)}</b></div><div class="cat-line"><span>Reported strength</span><b>${safe(t.strengthReported)}</b></div><div class="cat-line"><span>Routine</span><b>${safe(t.routine)}</b></div><div class="cat-line"><span>Provisional next review</span><b>${fmt(t.nextReviewDate)}</b></div><p class="cat-muted">${safe(t.reviewNote)}</p></section>`;}
function birthdayCelebration(c){const b=c.celebrationBirthday;if(!b)return '';const parts=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/London',year:'numeric',month:'numeric',day:'numeric'}).formatToParts(new Date()).map(p=>[p.type,p.value]));let year=Number(parts.year);if(Number(parts.month)>b.month||Number(parts.month)===b.month&&Number(parts.day)>b.day)year++;const age=b.ageAtAnchor+year-b.anchorYear,date=year+'-'+String(b.month).padStart(2,'0')+'-'+String(b.day).padStart(2,'0');return `<section class="cat-panel" style="margin:18px 0"><h3>Birthday celebrations</h3><div class="cat-line"><span>Chosen birthday</span><b>23 January · estimated</b></div><div class="cat-line"><span>Next celebration</span><b>${age} on ${fmt(date)}</b></div><p class="cat-muted">Her exact birthday is unknown. We chose this date to celebrate her 16th on 23 January 2027, alongside the kittens reaching six months.</p></section>`;}
function narliaProfile(){const c=cats.narlia,s=document.createElement('section');s.id='narlia-profile';s.className='page';s.innerHTML=`<button type="button" class="cat-button" data-cat="cats">← Our Cats</button><div class="cat-kicker" style="margin-top:20px">Narlia · GPS tracker IAJVTCCE</div><h2 class="cat-head">Narlia's Story</h2><p class="cat-lede">Our tabby explorer, with her own GPS history, maps and records.</p><p class="cat-muted">App version 1.0.47 · updated 26 December 2026</p><img class="cat-feature" src="${photo('narlia')}" alt="Narlia, the tabby cat" loading="lazy"><button type="button" class="cat-button" data-cat="infographic">🗺️ Open Narlia's GPS dashboard</button><button type="button" class="cat-button" data-scroll-gallery="narlia">📷 View ${c.gallery.length} photo</button><div class="cat-stats"><div class="cat-card"><div class="cat-kicker">Tracking</div><div class="cat-number">GPS active</div><div class="cat-muted">Tracker IAJVTCCE</div></div><div class="cat-card"><div class="cat-kicker">Exploration history</div><div class="cat-number">On the dashboard</div><div class="cat-muted">Infographic, Lifetime Story, Daily Explorer, Records and Trends</div></div></div>${c.weights?.length?`<div class="cat-layout" style="margin-top:18px"><div class="cat-panel"><h3>Weight history</h3>${c.weights.slice().sort((a,b)=>a.date.localeCompare(b.date)).map(w=>`<div class="cat-line"><span>${fmt(w.date)}</span><b>${w.kg.toFixed(1)} kg</b></div>`).join('')}<p class="cat-muted">${c.weightTrendNote||''}</p></div><div class="cat-panel"><h3>Weight chart</h3><img class="cat-growth-chart" src="${c.growthChart}" alt="Narlia weight history chart" loading="lazy"></div></div>`:''}${identification(c)}${parasiteCare(c)}${socialLinks(c)}${birthdayCelebration(c)}${c.events?.length?`<section class="cat-panel" style="margin-top:18px"><h3>Health timeline</h3>${journal({...c,weights:[],gallery:[]})}</section>`:''}${gallery(c)}`;return s;}
function journalAgeWeeks(born,date){const start=dateValue(born),end=dateValue(date);if(!Number.isFinite(start.getTime())||!Number.isFinite(end.getTime()))return null;const weeks=Math.floor((end-start)/604800000);return weeks+' week'+(weeks===1?'':'s');}
function journal(c){
 const entries=[...(c.weights||[]).map(w=>({date:w.date,weight:w.kg})),...(c.gallery||[]).filter(p=>p.capturedAt).map(p=>({date:p.capturedAt,photo:p})),...(c.events||[]).map(event=>({date:event.date,event}))].sort((a,b)=>b.date.localeCompare(a.date)||(a.weight!=null?-1:1));
 const safe=value=>String(value||'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
 return '<div class="cat-journal">'+entries.map(e=>{const weeks=journalAgeWeeks(c.born,e.date),weight=e.weight!=null,photo=e.photo,event=e.event;
 const media=photo?'<img src="'+photo.src+'" alt="'+safe(photo.caption)+'" loading="lazy">':event?'<div class="cat-journal-weight">🩺 '+safe(event.title)+'</div>':'<div class="cat-journal-weight">⚖️ '+e.weight.toFixed(1)+' kg</div>';
 const text=event?safe(event.status)+(event.time?' · '+safe(event.time)+' (UK time)':'')+'<br>'+safe(event.note):weight?'Weigh-in · '+e.weight.toFixed(1)+' kg'+(e.date===c.weightDate&&c.weightTrendNote?' · '+c.weightTrendNote:''):safe(photo.caption);
 return '<article class="cat-journal-entry">'+media+'<div class="cat-journal-copy"><strong>'+fmt(e.date)+'</strong>'+(c.born?'<span>'+(weeks?weeks+' old':'Age not recorded')+'</span>':'')+'<p>'+text+'</p></div></article>';
 }).join('')+'</div>';
}
function detail(id){const c=cats[id],s=document.createElement('section');s.className='page';s.id=id;s.innerHTML=`<button type="button" class="cat-button" data-cat="cats">← Our Cats</button><div class="cat-kicker" style="margin-top:20px">${c.name} · kitten profile</div><p class="cat-muted">Registered pedigree name: <b>${c.pedigreeName}</b> · ${c.pedigreeNote}</p><h2 class="cat-head">${c.name}'s Story</h2><p class="cat-lede">Born ${fmt(c.born)} · ${c.sex} · Joined the family ${fmt(c.joined)}</p><img class="cat-feature" src="${photo(id)}" alt="Portrait of ${c.name}" loading="lazy"><button type="button" class="cat-button" data-cat="family-tree">🌳 Family Tree</button><button type="button" class="cat-button" data-scroll-gallery="${id}">📷 View ${c.gallery.length} photos</button><div class="cat-stats"><div class="cat-card"><div class="cat-kicker">Age today</div><div class="cat-number">${age(c.born)} (${ageWeeks(c.born)})</div></div><div class="cat-card"><div class="cat-kicker">Last reported weight</div><div class="cat-number">${c.lastWeightKg.toFixed(1)} kg</div><div class="cat-muted">Weighed ${fmt(c.weightDate)}</div></div><div class="cat-card"><div class="cat-kicker">Came home</div><div class="cat-number" style="font-size:20px">${fmt(c.joined)}</div></div></div>${identification(c)}${parasiteCare(c)}${socialLinks(c)}${c.vaccinations?`<div class="cat-panel" style="margin-bottom:18px"><h3>Vaccinations</h3><div class="cat-line"><span>Last inoculation</span><b>${fmt(c.vaccinations.lastDate)}</b></div><div class="cat-line"><span>Annual booster due</span><b>${fmt(c.vaccinations.nextDueDate)}</b></div></div>`:''}<div class="cat-layout"><div class="cat-panel"><h3>Weight history</h3>${(c.weights||[]).slice().sort((a,b)=>a.date.localeCompare(b.date)).map(w=>`<div class="cat-line"><span>${fmt(w.date)}</span><b>${w.kg.toFixed(1)} kg · ${journalAgeWeeks(c.born,w.date)}</b></div>`).join('')}${c.weightTrendNote?`<p class="cat-muted">${c.weightTrendNote}</p>`:''}</div><div class="cat-panel"><h3>Growth chart</h3><img class="cat-growth-chart" src="${c.growthChart}" alt="${c.name} growth chart" loading="lazy"><p class="cat-muted">Weight by age, with the recorded weigh-ins marked on the chart.</p></div></div><div class="cat-panel"><h3>Milestones</h3><div class="cat-line"><span>Born</span><b>${fmt(c.born)}</b></div><div class="cat-line"><span>Sex</span><b>${c.sex}</b></div><div class="cat-line"><span>Joined the family</span><b>${fmt(c.joined)}</b></div><div class="cat-line"><span>GPS history</span><b>${c.gps&&c.tracker?'Tracking active':'Not tracked yet'}</b></div><p class="cat-muted">${c.gps&&c.tracker?'Tracker '+c.tracker+' · '+c.name+' has a separate GPS history.':c.name+" has no GPS history yet."}</p>${c.gps&&c.tracker?`<button type="button" class="cat-button" data-cat="gps-${id}">Open ${c.name}’s GPS dashboard</button>`:''}</div><section class="cat-panel"><h3>Growth &amp; memories journal</h3><p class="cat-muted">Dated weigh-ins and photos, with age shown in weeks at the time of each entry.</p>${journal(c)}</section>${gallery(c)}`;return s;}

function familyTreePage(){
  const section=document.createElement('section');
  section.id='family-tree';
  section.className='page';
  section.innerHTML=`<button type="button" class="cat-button" data-cat="cats">← Our Cats</button>
    <div class="cat-panel">
      <h2 class="cat-head">Dante &amp; Amara’s Family Tree</h2>
      <p class="cat-muted">Meet the five littermates, then follow four generations through Midas’s and Tilly’s family branches.</p>
      <a class="cat-button cat-family-download" href="${familyTreePdf}" download>Download PDF</a>
      <div class="cat-family-pages">
        <img src="media/dante-and-amara-family-tree.webp?v=20261118-burmese-history-v1" alt="Page 1 of 3. Dante, Amara and their littermates, with their parents and grandparents." width="1250" height="763">
        <img src="media/dante-and-amara-family-tree-midas.webp?v=1.0.3" alt="Page 2 of 3. Midas’s family branch, showing the kittens’ paternal ancestry." width="1250" height="763" loading="lazy">
        <img src="media/dante-and-amara-family-tree-tily.webp?v=1.0.3" alt="Page 3 of 3. Tilly’s family branch, showing the kittens’ maternal ancestry." width="1250" height="763" loading="lazy">
      </div>
    </div>`;
  return section;
}

function burmeseHistoryPage(){
  const s=document.createElement('section');
  s.className='page';
  s.id='burmese-history';
  s.setAttribute('aria-labelledby','burmese-title');
  s.innerHTML=`<style>
  #burmese-history{padding:16px 12px 42px;color:#f7f0e6}
  #burmese-history.page.active{position:static!important;inset:auto!important;z-index:auto;width:auto;height:auto;min-height:0;overflow:visible;overscroll-behavior:auto;-webkit-overflow-scrolling:auto;box-sizing:border-box;padding:12px 0 calc(env(safe-area-inset-bottom) + 26px);background:transparent}
  body.narlia-burmese-history-active header{position:static;backdrop-filter:none}
  #burmese-history .bh-dialog-bar{position:relative;top:auto;z-index:4;display:flex;align-items:center;justify-content:space-between;gap:12px;max-width:1180px;margin:0 auto 12px;padding:8px 10px;border:1px solid #29445a;border-radius:12px;background:#07111df2;backdrop-filter:blur(12px)}
  #burmese-history .bh-close{padding:9px 13px;border:1px solid #526d83;border-radius:9px;background:#18324a;color:#eef6fb;font:700 13px system-ui,sans-serif;cursor:pointer}
  #burmese-history .bh-close:hover,#burmese-history .bh-close:focus-visible{background:#244967;outline:2px solid #d8b66f;outline-offset:2px}
  #burmese-history .bh-dialog-hint{color:#b8c5d0;font-size:11px}
  #burmese-history .bh-story{--bh-ink:#f8f2e9;--bh-muted:#b8c5d0;--bh-card:#122437;--bh-line:#29445a;--bh-gold:#e1bd79;--bh-choc:#a8795b;--bh-lilac:#c2afc4;box-sizing:border-box;max-width:1180px;margin:0 auto;font-family:system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}
  #burmese-history .bh-story *{box-sizing:border-box}
  #burmese-history .bh-hero{display:grid;grid-template-columns:1.05fr .95fr;gap:26px;align-items:center;padding:clamp(20px,4vw,42px);border:1px solid #3b4b56;border-radius:22px;background:radial-gradient(circle at 95% 5%,#392d42 0,transparent 34%),linear-gradient(135deg,#1b2b38,#0d1924 70%);box-shadow:0 16px 50px #0004}
  #burmese-history .bh-eyebrow,#burmese-history .bh-label{color:var(--bh-gold);font-size:11px;font-weight:850;letter-spacing:.13em;text-transform:uppercase}
  #burmese-history .bh-title{max-width:610px;margin:10px 0 14px;font-size:clamp(34px,5vw,64px);line-height:.98;letter-spacing:-.045em}
  #burmese-history .bh-title span{color:#d6b5cf}
  #burmese-history .bh-deck{max-width:590px;color:#d0d9e0;font-size:clamp(15px,1.65vw,19px);line-height:1.65;margin:0}
  #burmese-history .bh-tagline{display:inline-flex;gap:8px;align-items:center;margin-top:20px;padding:8px 12px;border:1px solid #516270;border-radius:999px;color:#e7d8bb;background:#ffffff08;font-size:12px;font-weight:700}
  #burmese-history .bh-tagline i{display:inline-block;width:8px;height:8px;border-radius:50%;background:#e1bd79;box-shadow:0 0 12px #e1bd79}
  #burmese-history .bh-pair{display:grid;grid-template-columns:1fr 1fr;gap:12px;align-items:end}
  #burmese-history .bh-cat{margin:0;overflow:hidden;border:1px solid #526171;border-radius:17px;background:#09131d;box-shadow:0 12px 30px #0005}
  #burmese-history .bh-cat:first-child{transform:translateY(14px)}
  #burmese-history .bh-cat img{display:block;width:100%;height:clamp(175px,23vw,300px);object-fit:cover;object-position:center 35%}
  #burmese-history .bh-cat figcaption{padding:12px 14px 14px}
  #burmese-history .bh-cat strong{display:block;margin-top:4px;font-size:19px}
  #burmese-history .bh-cat .bh-coat{color:#d8c6a6;font-size:10px;font-weight:850;letter-spacing:.12em;text-transform:uppercase}
  #burmese-history .bh-cat:nth-child(2) .bh-coat{color:#d8c5dc}
  #burmese-history .bh-intro{display:grid;grid-template-columns:150px 1fr;gap:20px;align-items:center;margin:18px 0;padding:20px 24px;border:1px solid var(--bh-line);border-radius:16px;background:linear-gradient(120deg,#142638,#101d2a)}
  #burmese-history .bh-intro-mark{color:#e5c684;font:700 13px/1.4 Georgia,serif;letter-spacing:.04em;text-transform:uppercase}
  #burmese-history .bh-intro p{margin:0;color:#d5dce2;font-size:15px;line-height:1.65}
  #burmese-history .bh-section{margin:24px 0}
  #burmese-history .bh-section-head{display:flex;justify-content:space-between;gap:20px;align-items:end;margin:0 2px 13px}
  #burmese-history .bh-section-head h3{margin:5px 0 0;font-size:clamp(22px,3vw,31px);letter-spacing:-.025em}
  #burmese-history .bh-section-head p{max-width:420px;margin:0;color:var(--bh-muted);font-size:13px;line-height:1.55}
  #burmese-history .bh-timeline{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:11px}
  #burmese-history .bh-milestone{position:relative;min-width:0;padding:17px 15px 18px;border:1px solid var(--bh-line);border-radius:15px;background:linear-gradient(155deg,#152a3d,#0d1a26)}
  #burmese-history .bh-year{display:inline-block;margin-bottom:12px;padding:5px 9px;border-radius:999px;background:#26394a;color:#f0cd85;font-size:11px;font-weight:850;letter-spacing:.03em}
  #burmese-history .bh-milestone h4{margin:0 0 8px;font-size:16px;line-height:1.25;color:#fff4e4}
  #burmese-history .bh-milestone p{margin:0;color:#bdc9d3;font-size:12px;line-height:1.58}
  #burmese-history .bh-colours{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:10px}
  #burmese-history .bh-colour-card{min-width:0;margin:0;overflow:hidden;border:1px solid var(--bh-line);border-radius:13px;background:#111f2d;box-shadow:0 8px 24px #0002}
  #burmese-history .bh-colour-card.ours{border-color:#c6a765;background:linear-gradient(160deg,#302a25,#111f2d);box-shadow:0 0 0 1px #d3b06a22,0 8px 24px #0003}
  #burmese-history .bh-colour-image{aspect-ratio:1/1;overflow:hidden;background:#132538}
  #burmese-history .bh-colour-image img{display:block;width:100%;height:100%;object-fit:cover;object-position:center 32%}
  #burmese-history .bh-colour-image.bh-sheet{background-image:url('media/burmese-colour-contact-sheet-20261118-v2.webp?v=20261118-v1.0.10-burmese-tortie-contrast-1');background-repeat:no-repeat;background-size:400% 200%;background-position:var(--sheet-x) var(--sheet-y)}
  #burmese-history .bh-colour-card figcaption{display:flex;min-height:47px;align-items:center;justify-content:space-between;gap:7px;padding:8px 9px}
  #burmese-history .bh-colour-card b{font-size:12px;line-height:1.2}
  #burmese-history .bh-colour-card small{color:#aebdca;font-size:9px;line-height:1.2;text-align:right}
  #burmese-history .bh-colour-card.ours small{color:#e5cf9b}
  #burmese-history .bh-ours-note{margin:11px 2px 0;color:#c7d1da;font-size:12px;line-height:1.5}
  #burmese-history .bh-lower{display:grid;grid-template-columns:1.1fr .9fr;gap:14px;margin-top:19px}
  #burmese-history .bh-personality,#burmese-history .bh-sources{padding:20px;border:1px solid var(--bh-line);border-radius:16px;background:linear-gradient(145deg,#162b3d,#0d1a26)}
  #burmese-history .bh-personality h3{margin:6px 0 8px;font-size:22px}
  #burmese-history .bh-personality p{margin:0;color:#c7d1da;font-size:13px;line-height:1.65}
  #burmese-history .bh-personality .bh-quote{margin-top:14px;padding:12px 14px;border-left:3px solid #d8b66f;border-radius:0 9px 9px 0;background:#ffffff08;color:#eee0c4;font:italic 14px/1.55 Georgia,serif}
  #burmese-history .bh-sources h3{margin:6px 0 10px;font-size:18px}
  #burmese-history .bh-links{display:grid;gap:7px}
  #burmese-history .bh-links a{color:#b8dcf6;font-size:12px;line-height:1.45;text-decoration:none}
  #burmese-history .bh-links a:hover{text-decoration:underline}
  #burmese-history .bh-footer{display:flex;justify-content:space-between;gap:12px;align-items:center;margin-top:16px;padding:0 2px;color:#91a4b5;font-size:11px}
  #burmese-history .bh-print{padding:9px 13px;border:1px solid #69829a;border-radius:9px;background:#18324a;color:#eef6fb;font-weight:750;cursor:pointer}
  #burmese-history .bh-print:hover{background:#244967}
  @media(max-width:900px){#burmese-history .bh-timeline{grid-template-columns:repeat(2,minmax(0,1fr))}#burmese-history .bh-colours{grid-template-columns:repeat(4,minmax(0,1fr))}}
  @media(max-width:700px){#burmese-history{padding:8px 4px 28px}#burmese-history .bh-hero{grid-template-columns:1fr;gap:24px;padding:21px}#burmese-history .bh-cat img{height:210px}#burmese-history .bh-cat:first-child{transform:none}#burmese-history .bh-intro{grid-template-columns:1fr;gap:7px;padding:17px}#burmese-history .bh-section-head{display:block}#burmese-history .bh-section-head p{margin-top:8px}#burmese-history .bh-lower{grid-template-columns:1fr}#burmese-history .bh-colours{grid-template-columns:repeat(2,minmax(0,1fr))}#burmese-history .bh-footer{align-items:flex-start;flex-direction:column}}
  @page{size:A4 landscape;margin:9mm}
  @media print{html,body{background:#fff!important}body *{visibility:hidden!important}#burmese-history,#burmese-history *{visibility:visible!important}#burmese-history .bh-dialog-bar{display:none!important}#burmese-history{position:absolute!important;inset:0!important;display:block!important;padding:0!important;background:#fff!important;color:#1a2026!important}#burmese-history .bh-story{max-width:none!important;color:#1a2026!important}#burmese-history .bh-hero{grid-template-columns:1.05fr .95fr;padding:10px 13px!important;gap:12px!important;box-shadow:none!important}#burmese-history .bh-title{font-size:30px!important}#burmese-history .bh-deck,#burmese-history .bh-intro p,#burmese-history .bh-milestone p,#burmese-history .bh-personality p,#burmese-history .bh-ours-note{color:#26323b!important}#burmese-history .bh-cat img{height:105px!important}#burmese-history .bh-cat figcaption{padding:5px 8px!important}#burmese-history .bh-intro{margin:7px 0;padding:8px 12px!important;grid-template-columns:105px 1fr}#burmese-history .bh-section{margin:9px 0!important}#burmese-history .bh-section-head{margin-bottom:6px!important}#burmese-history .bh-section-head h3{font-size:17px!important}#burmese-history .bh-section-head p{font-size:9px!important}#burmese-history .bh-timeline{grid-template-columns:repeat(5,minmax(0,1fr))!important;gap:6px!important}#burmese-history .bh-milestone{padding:7px 8px!important}#burmese-history .bh-year{margin-bottom:5px!important;padding:3px 6px!important;font-size:8px!important}#burmese-history .bh-milestone h4{font-size:10px!important;margin-bottom:4px!important}#burmese-history .bh-milestone p{font-size:8px!important;line-height:1.35!important}#burmese-history .bh-colours{grid-template-columns:repeat(5,minmax(0,1fr))!important;gap:5px!important}#burmese-history .bh-colour-card{background:#fff!important;border-color:#d4dbe1!important}#burmese-history .bh-colour-image{height:68px!important;aspect-ratio:auto!important}#burmese-history .bh-colour-card figcaption{min-height:0!important;padding:3px 5px!important}#burmese-history .bh-colour-card b{font-size:8px!important}#burmese-history .bh-colour-card small{font-size:7px!important}#burmese-history .bh-lower{grid-template-columns:1.1fr .9fr!important;gap:7px!important;margin-top:7px!important}#burmese-history .bh-personality,#burmese-history .bh-sources{padding:8px!important}#burmese-history .bh-personality h3,#burmese-history .bh-sources h3{font-size:12px!important;margin:3px 0!important}#burmese-history .bh-personality p,#burmese-history .bh-links a{font-size:8px!important;line-height:1.3!important}#burmese-history .bh-personality .bh-quote{margin-top:5px!important;padding:5px!important;font-size:8px!important}#burmese-history .bh-print{display:none!important}#burmese-history .bh-footer{margin-top:5px!important;font-size:7px!important}#burmese-history .bh-milestone,#burmese-history .bh-colour,#burmese-history .bh-personality,#burmese-history .bh-sources{break-inside:avoid!important}}
  </style>
  <div class="bh-dialog-bar"><button class="bh-close" type="button" data-burmese-close>← Back to the app</button><span class="bh-dialog-hint">A pictorial history of the Burmese</span></div>
  <article class="bh-story">
    <header class="bh-hero">
      <div>
        <div class="bh-eyebrow">Narlia’s World · a breed story</div>
        <h2 class="bh-title" id="burmese-title">The Burmese<br><span>small cat, big presence</span></h2>
        <p class="bh-deck">A short history of the breed behind two very important little characters: Dante, our chocolate Burmese, and Amara, our lilac.</p>
        <div class="bh-tagline"><i aria-hidden="true"></i> From Wong Mau to our home</div>
      </div>
      <div class="bh-pair">
        <figure class="bh-cat"><img src="media/dante-portrait-20261101.webp" alt="Dante, chocolate Burmese" loading="lazy"><figcaption><span class="bh-coat">Chocolate · warm and deep</span><strong>Dante</strong></figcaption></figure>
        <figure class="bh-cat"><img src="media/amara-portrait-20261101.webp" alt="Amara, lilac Burmese" loading="lazy"><figcaption><span class="bh-coat">Lilac · soft dove-grey</span><strong>Amara</strong></figcaption></figure>
      </div>
    </header>
    <div class="bh-intro"><div class="bh-intro-mark">A long way<br>from one cat</div><p>Burmese cats have a long history across Southeast Asia. The modern breed took shape around Wong Mau, then travelled from early British breeding lines into the many rich coat colours we know today.</p></div>
    <section class="bh-section" aria-labelledby="bh-history-heading">
      <div class="bh-section-head"><div><div class="bh-label">01 · The story</div><h3 id="bh-history-heading">Five turning points</h3></div><p>Each step helped shape the Burmese cats now found in homes, pedigrees and show rings.</p></div>
      <div class="bh-timeline">
        <article class="bh-milestone"><span class="bh-year">Before 1930</span><h4>Old Southeast Asian roots</h4><p>Burmese cats were known in Burma, Thailand and Malaya. In late-1800s England, similar yellow-eyed cats were called “Chocolate Siamese”; the British line later faded.</p></article>
        <article class="bh-milestone"><span class="bh-year">1930</span><h4>Wong Mau arrives</h4><p>Dr Joseph C. Thompson brought a small brown cat, Wong Mau, to San Francisco. Her kittens with a Siamese included the darker brown type that became known as Burmese.</p></article>
        <article class="bh-milestone"><span class="bh-year">1949–52</span><h4>A British beginning</h4><p>Three foundation cats arrived in Britain from 1949. GCCF recognition followed in 1952, once the required three-generation pedigree had been established.</p></article>
        <article class="bh-milestone"><span class="bh-year">1955–57</span><h4>The Blue Surprise</h4><p>A pale blue kitten named Sealcoat Blue Surprise was born in 1955. In 1957, a British Blue Burmese became the first champion in that colour.</p></article>
        <article class="bh-milestone"><span class="bh-year">1970–76</span><h4>A broader palette</h4><p>Chocolate kittens were born in Britain in 1970; the first lilac followed in 1971. Chocolate Tortie, the final colour, appeared in 1976.</p></article>
      </div>
    </section>
    <section class="bh-section" aria-labelledby="bh-colours-heading">
      <div class="bh-section-head"><div><div class="bh-label">02 · The palette</div><h3 id="bh-colours-heading">Ten colours, side by side</h3></div><p>The Burmese palette spans warm, cool and beautifully blended coats.</p></div>
      <div class="bh-colours" aria-label="The ten GCCF Burmese colours">
        <figure class="bh-colour-card"><div class="bh-colour-image bh-sheet" role="img" aria-label="Colour example: brown Burmese" style="--sheet-x:0%;--sheet-y:0%"></div><figcaption><b>Brown</b><small>Colour example</small></figcaption></figure>
        <figure class="bh-colour-card"><div class="bh-colour-image bh-sheet" role="img" aria-label="Colour example: blue Burmese" style="--sheet-x:33.333%;--sheet-y:0%"></div><figcaption><b>Blue</b><small>Colour example</small></figcaption></figure>
        <figure class="bh-colour-card ours"><div class="bh-colour-image"><img src="media/dante-portrait-20261101.webp" alt="Dante, our chocolate Burmese cat" loading="lazy"></div><figcaption><b>Chocolate</b><small>Dante · our cat</small></figcaption></figure>
        <figure class="bh-colour-card ours"><div class="bh-colour-image"><img src="media/amara-portrait-20261101.webp" alt="Amara, our lilac Burmese cat" loading="lazy"></div><figcaption><b>Lilac</b><small>Amara · our cat</small></figcaption></figure>
        <figure class="bh-colour-card"><div class="bh-colour-image bh-sheet" role="img" aria-label="Colour example: red Burmese" style="--sheet-x:66.667%;--sheet-y:0%"></div><figcaption><b>Red</b><small>Colour example</small></figcaption></figure>
        <figure class="bh-colour-card"><div class="bh-colour-image bh-sheet" role="img" aria-label="Colour example: cream Burmese" style="--sheet-x:100%;--sheet-y:0%"></div><figcaption><b>Cream</b><small>Colour example</small></figcaption></figure>
        <figure class="bh-colour-card"><div class="bh-colour-image bh-sheet" role="img" aria-label="Colour example: brown tortie Burmese" style="--sheet-x:0%;--sheet-y:100%"></div><figcaption><b>Brown Tortie</b><small>Colour example</small></figcaption></figure>
        <figure class="bh-colour-card"><div class="bh-colour-image bh-sheet" role="img" aria-label="Colour example: blue tortie Burmese" style="--sheet-x:33.333%;--sheet-y:100%"></div><figcaption><b>Blue Tortie</b><small>Colour example</small></figcaption></figure>
        <figure class="bh-colour-card"><div class="bh-colour-image bh-sheet" role="img" aria-label="Colour example: chocolate tortie Burmese" style="--sheet-x:66.667%;--sheet-y:100%"></div><figcaption><b>Chocolate Tortie</b><small>Colour example</small></figcaption></figure>
        <figure class="bh-colour-card"><div class="bh-colour-image bh-sheet" role="img" aria-label="Colour example: lilac tortie Burmese" style="--sheet-x:100%;--sheet-y:100%"></div><figcaption><b>Lilac Tortie</b><small>Colour example</small></figcaption></figure>
      </div>
      <p class="bh-ours-note">Dante and Amara’s portraits are the real cats. The other portraits are colour examples; tortie coats blend two shades.</p>
    </section>
    <div class="bh-lower">
      <section class="bh-personality" aria-labelledby="bh-personality-heading"><div class="bh-label">03 · Life with a Burmese</div><h3 id="bh-personality-heading">Curious, close and part of everything</h3><p>The breed clubs describe Burmese as playful, bright, energetic and intensely social. They love people and tend to join in with family life, rather than quietly watching it from across the room.</p><div class="bh-quote">That mix of silky coat, lively mind and affectionate company is a big part of the Burmese charm.</div></section>
      <section class="bh-sources" aria-labelledby="bh-sources-heading"><div class="bh-label">Further reading</div><h3>The clubs’ own histories</h3><div class="bh-links"><a href="https://burmesecatclub.com/history-of-burmese/" target="_blank" rel="noopener">Burmese Cat Club · breed history ↗</a><a href="https://www.burmesecatsociety.org.uk/the-history-of-the-burmese-cat/" target="_blank" rel="noopener">Burmese Cat Society · history ↗</a><a href="https://burmesecatclub.com/the-burmese-cat/" target="_blank" rel="noopener">Burmese Cat Club · character and colours ↗</a><a href="https://burmesecatclub.com/ems-colours/" target="_blank" rel="noopener">GCCF EMS colour names ↗</a></div></section>
    </div>
    <div class="bh-footer"><span>Made for Dante, Amara and the story behind their breed.</span><button class="bh-print" type="button" data-burmese-print>Print this one-pager</button></div>
  </article>`;
  s.querySelector('[data-burmese-print]')?.addEventListener('click',()=>window.print());
  s.querySelector('[data-burmese-close]')?.addEventListener('click',()=>{document.body.classList.remove('narlia-burmese-history-active');const y=window.NARLIA_BURMESE_RETURN_SCROLL||0;window.showPage(window.NARLIA_BURMESE_RETURN_PAGE||'cats');window.scrollTo(0,y);});
  return s;
}


function init(){if(document.getElementById('cats'))return;const nav=document.querySelector('nav'),main=document.querySelector('main');if(!nav||!main)return;const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);const b=document.createElement('button');b.className='tab';b.dataset.page='cats';b.textContent='Our Cats';(nav.querySelector('[data-page="infographic"]')||nav.lastElementChild).after(b);b.onclick=()=>go('cats');const h=document.createElement('button');h.className='tab';h.dataset.page='burmese-history';h.textContent='Burmese History';b.after(h);h.onclick=()=>{const current=document.querySelector('.page.active')?.id||'cats';if(current!=='burmese-history'){window.NARLIA_BURMESE_RETURN_PAGE=current;window.NARLIA_BURMESE_RETURN_SCROLL=window.scrollY;}document.body.classList.add('narlia-burmese-history-active');showPage('burmese-history');window.scrollTo(0,0);};nav.addEventListener('click',e=>{const tab=e.target.closest('.tab');if(tab&&tab.dataset.page!=='burmese-history')document.body.classList.remove('narlia-burmese-history-active');});const s=document.createElement('section');s.id='cats';s.className='page';s.innerHTML=`<div class="cat-kicker">Narlia · Dante · Amara</div><h2 class="cat-head">Our Cats</h2><p class="cat-lede">Three separate stories. Narlia keeps her own GPS history, while Dante and Amara now have dedicated pages for weights and milestones.</p><div class="cat-cards">${card('narlia')}${card('dante')}${card('amara')}</div>${socialLinks()}<div class="cat-panel"><h3>🌳 Dante &amp; Amara’s Family Tree</h3><p class="cat-muted">All five siblings, their parents Midas and Tilly, grandmother Tink and four generations of documented ancestors. Includes pedigree registration numbers and champion titles.</p><button type="button" class="cat-button" data-cat="family-tree">🌳 View the Illustrated Family Tree</button></div><div class="cat-layout"><div class="cat-panel"><h3>Welcome home, Dante and Amara</h3><div class="cat-line"><span>Born</span><b>${fmt(cats.dante.born)}</b></div><div class="cat-line"><span>Arrived</span><b>${fmt(cats.dante.joined)}</b></div><div class="cat-line"><span>Dante's last weight</span><b>${cats.dante.lastWeightKg.toFixed(1)} kg</b></div><div class="cat-line"><span>Amara's last weight</span><b>${cats.amara.lastWeightKg.toFixed(1)} kg</b></div><p class="cat-muted">Latest weights recorded ${fmt(cats.dante.weightDate)}. Dante: ${cats.dante.weightTrendNote} Amara: ${cats.amara.weightTrendNote}</p></div><div class="cat-panel"><h3>From their early days</h3><img class="cat-photo" src="media/2026-08-25-amara-dante-with-mum.webp" alt="Existing photo of Dante and Amara with their mum" loading="lazy"><p class="cat-muted">Dante and Amara with mum · 25 August 2026</p></div></div>`;main.append(s,narliaProfile(),detail('dante'),detail('amara'),familyTreePage(),burmeseHistoryPage());main.addEventListener('click',e=>{const photoButton=e.target.closest('[data-scroll-gallery]');if(photoButton){document.getElementById(photoButton.dataset.scrollGallery+'-photos')?.scrollIntoView({behavior:'smooth',block:'start'});return;}const b=e.target.closest('[data-cat]');if(b)go(b.dataset.cat);});window.NARLIA_CATS_BUILD='20261118-burmese-colour-mosaic-v2';}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();setTimeout(init,250);
})();
(()=>{if(!document.head||document.querySelector('script[data-narlia-version-loader]'))return;const s=document.createElement('script');s.dataset.narliaVersionLoader='';s.src='version-badge.js?v=20270102-v1.0.53-deepclean-complete';document.head.appendChild(s)})();
