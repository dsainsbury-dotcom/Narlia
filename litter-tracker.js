(()=>{
'use strict';
if(new URLSearchParams(location.search).get('embedded')==='1')return;
const records=Object.freeze([
 Object.freeze({date:'2026-11-06',type:'installed',label:'First deodorizer installed'}),
 Object.freeze({date:'2026-12-06',type:'replaced',label:'Deodorizer replaced'})
]);
const day=s=>Date.parse(s+'T00:00:00Z');
const fmt=s=>new Date(day(s)).toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'});
function londonToday(){const p=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/London',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date()).map(x=>[x.type,x.value]));return `${p.year}-${p.month}-${p.day}`;}
function summary(today=londonToday()){
 const intervals=records.slice(1).map((r,i)=>(day(r.date)-day(records[i].date))/86400000);
 const latest=records[records.length-1];
 return {today,latest:latest.date,elapsedDays:Math.max(0,Math.floor((day(today)-day(latest.date))/86400000)),intervals,completedIntervals:intervals.length,averageDays:intervals.length?intervals.reduce((a,b)=>a+b,0)/intervals.length:null,nextReplacementDate:null};
}
window.NARLIA_LITTER_TRACKER={records,summary};
function init(){
 if(document.getElementById('litter-tray'))return;
 const main=document.querySelector('main'),nav=document.querySelector('nav');
 if(!main||!nav||typeof window.showPage!=='function')return;
 const show=window.showPage;
 window.showPage=function(id){document.body.dataset.litterActive=String(id==='litter-tray');return show.apply(this,arguments);};
 const style=document.createElement('style');
 style.textContent=`body[data-litter-active="true"] #cat-gps-navigation{display:none!important}#litter-tray{max-width:1450px}#litter-tray .lt-metrics{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin:20px 0}#litter-tray .lt-value{font-size:clamp(1.35rem,3vw,2rem);font-weight:750;color:#eaf5ff;margin:10px 0}#litter-tray .lt-layout{display:grid;grid-template-columns:1.2fr 1fr;gap:16px;margin:18px 0}#litter-tray p{line-height:1.65}#litter-tray .lt-history{list-style:none;margin:0;padding:0}#litter-tray .lt-history li{padding:18px 0 18px 20px;border-left:3px solid #5aa9d4;position:relative;margin-left:5px}#litter-tray .lt-history li:before{content:'';position:absolute;left:-7px;top:23px;width:11px;height:11px;border-radius:50%;background:#81caff}#litter-tray .lt-history time{display:block;color:#81caff;font-size:1rem;font-weight:700;margin-bottom:8px}#litter-tray .lt-history strong{display:block;font-size:1.1rem}#litter-tray .lt-note{margin:8px 0 0}#litter-tray .cat-kicker{color:#81caff}#litter-tray .cat-line{font-size:1rem;flex-wrap:wrap}#litter-tray .lt-layout .cat-panel{height:fit-content}@media(max-width:800px){#litter-tray .lt-layout{grid-template-columns:1fr}}@media(max-width:600px){#litter-tray .lt-metrics{grid-template-columns:1fr}}`;
 document.head.append(style);
 const page=document.createElement('section');page.id='litter-tray';page.className='page';main.append(page);
 const button=document.createElement('button');button.type='button';button.className='tab';button.dataset.page='litter-tray';button.textContent='Litter tray';button.onclick=()=>window.showPage('litter-tray');nav.append(button);
 const overview=document.createElement('section');overview.className='cat-panel';overview.style.marginTop='18px';
 overview.innerHTML='<h3>Litter tray · deodorizer log</h3><p>Replacement dates and the time between changes. First recorded interval: 30 days.</p><button class="cat-button" type="button">Open litter-tray log</button>';
 overview.querySelector('button').onclick=()=>window.showPage('litter-tray');document.querySelector('#cats .cat-cards')?.after(overview);
 function render(){
  const s=summary();page.dataset.day=s.today;
  page.innerHTML=`<div class="cat-kicker">Household care · Narlia, Dante &amp; Amara</div><h2 class="cat-head">Litter tray · deodorizer log</h2><p class="cat-lede">A record of each change, so we can learn how long a deodorizer lasts in your tray.</p>
  <div class="lt-metrics"><div class="cat-panel"><div class="cat-kicker">Last replaced</div><div class="lt-value">${fmt(s.latest)}</div><p class="cat-muted lt-note">Current deodorizer installed</p></div><div class="cat-panel"><div class="cat-kicker">Time since replacement</div><div class="lt-value">${s.elapsedDays} ${s.elapsedDays===1?'day':'days'}</div><p class="cat-muted lt-note">Calendar days · not a level indicator</p></div><div class="cat-panel"><div class="cat-kicker">First recorded interval</div><div class="lt-value">${s.intervals[0]} days</div><p class="cat-muted lt-note">6 November to 6 December 2026</p></div></div>
  <div class="lt-layout"><section class="cat-panel"><h3>Installation &amp; replacement history</h3><ol class="lt-history">${records.map((r,i)=>`<li><time datetime="${r.date}">${fmt(r.date)}</time><strong>${r.label}</strong><p class="cat-muted lt-note">${i?`${s.intervals[i-1]} days after the previous installation.`:'Starting point for the replacement log.'}</p></li>`).join('')}</ol><p class="cat-muted">Dates confirmed by Darren on 6 December 2026.</p></section>
  <section class="cat-panel"><h3>What we know so far</h3><div class="cat-line"><span>Completed intervals</span><b>${s.completedIntervals}</b></div><div class="cat-line"><span>Next replacement</span><b>Not set</b></div><p>The tray does not indicate when the deodorizer is empty. The 30-day interval tells us when it was changed; it does not establish the day it ran out.</p><p>One interval is a starting point. More replacements will help establish the usual range and average time between changes.</p><h3>Record the next replacement</h3><p>Tell me the replacement date in our chat. I’ll add it to this history, calculate the new interval and update the saved Google Drive log.</p></section></div>`;
 }
 render();
 document.addEventListener('visibilitychange',()=>{if(!document.hidden&&summary().today!==page.dataset.day)render();});
 setInterval(()=>{if(summary().today!==page.dataset.day)render();},60000);
 if(location.hash==='#litter-tray')window.showPage('litter-tray');
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();setTimeout(init,250);
})();
