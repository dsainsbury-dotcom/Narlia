// Use the existing dashboard renderer with only this cat's verified data.
(()=>{
 'use strict';
 window.NARLIA_APP_VERSION='1.0.38';
 const params=new URLSearchParams(location.search),cat=params.get('tracker');
 if(!['dante','amara'].includes(cat)||typeof DATA==='undefined')return;
 const heat=window.L?.HeatLayer?.prototype;
 if(heat&&!heat._catVisibilityGuard){const redraw=heat._redraw;heat._redraw=function(){const container=this._map?.getContainer();if(!container?.clientWidth||!container?.clientHeight||!this._canvas?.width||!this._canvas?.height){this._frame=null;return this;}return redraw.apply(this,arguments);};heat._catVisibilityGuard=true;}
 const style=document.createElement('style');
 style.textContent='header,body>nav,#cat-gps-navigation{display:none!important}html,body{margin:0;overflow-x:hidden}main{padding-top:8px!important}';document.head.append(style);
 const show=window.showPage;let started=false;
 window.showPage=function(id){show(id);if(started)parent.postMessage({type:'cat-gps-view',view:id},location.origin);setTimeout(size,200)};
 function size(){parent.postMessage({type:'cat-gps-height',height:Math.ceil(document.documentElement.scrollHeight)},location.origin)}
 function patch(){
  document.querySelectorAll('.logo,.petavatar').forEach(image=>{if(image.tagName==='IMG')image.src='media/'+cat+'-portrait-20261101.webp';else if(!image.querySelector('img')){const img=document.createElement('img');img.src='media/'+cat+'-portrait-20261101.webp';img.alt=DATA.cat;img.style.cssText='width:100%;height:100%;object-fit:cover;border-radius:50%';image.replaceChildren(img);}image.setAttribute('aria-label',DATA.cat);});
  const latest=DATA.days.at(-1),bestDistance=DATA.records?.best_distance||latest,bestRange=DATA.records?.best_range||latest;
  const vals={'Impossible fixes removed':DATA.noise_removed,'Jitter fixes smoothed':DATA.jitter_smoothed,'Overlapping timestamps merged':DATA.latest_upload.overlap_timestamps,'New timestamped fixes added':DATA.latest_upload.new_timestamps_added,'Biggest movement':bestDistance.distance_km.toFixed(2)+' km','Furthest-ranging day':DATA.furthest_m+' m','Top distance date':bestDistance.label,'Top range date':bestRange.label};
  document.querySelectorAll('.tele-row').forEach(row=>{const label=row.querySelector('span')?.textContent.trim(),b=row.querySelector('b');if(b&&Object.hasOwn(vals,label))b.textContent=vals[label];});
  const story=document.querySelector('#story');
  story?.querySelectorAll('.card').forEach(card=>{if(card.querySelector('.kicker')?.textContent.trim()==='GPS processing'){card.querySelector('.value').textContent=DATA.noise_removed+' removed';card.querySelector('.note').textContent='Steps below 4 m and gaps above 30 minutes excluded from distance';}});
  story?.querySelectorAll('.storyline').forEach(card=>{const title=card.querySelector('strong')?.textContent,note=card.querySelector('.note');if(!note)return;if(title==='Biggest movement day')note.textContent=bestDistance.label+' · '+bestDistance.distance_km.toFixed(2)+' km recorded.';if(title==='Furthest-ranging day')note.textContent=bestRange.label+' · '+bestRange.max_range_m+' m from home.';if(title==='GPS quality')note.textContent=DATA.noise_removed+' suspect fixes removed. Tiny steps and long gaps are not counted as travel.';if(title==='Latest merge')note.textContent=DATA.points+' clean fixes from '+DATA.latest_upload.file+'. No points from other cats are included.';});
  // Use this cat's latest tracked day in the highlight.
  const highlight=document.querySelector('#infographic .tele-button')?.closest('.tele-card');
  if(highlight){const big=highlight.querySelector('.story-big');if(big)big.textContent=DATA.days.at(-1).label;highlight.querySelectorAll('.tele-row').forEach(row=>{const label=row.querySelector('span')?.textContent.trim(),b=row.querySelector('b');if(!b)return;if(label==='Distance')b.textContent=DATA.days.at(-1).distance_km.toFixed(2)+' km';if(label==='Max from home')b.textContent=latest.max_range_m+' m';});const b=highlight.querySelector('button');if(b)b.onclick=()=>openDay(DATA.days.at(-1).date);}
  const ring=document.querySelector('.ring-score');if(ring)ring.innerHTML=DATA.days.at(-1).adventure+'<small>/5</small>';
  document.querySelectorAll('.storyline-text').forEach(el=>el.textContent='Tracking started '+DATA.start+' · '+DATA.tracked_days+' tracked '+(DATA.tracked_days===1?'day':'days'));
  if(DATA.days.length<2){const summary=document.getElementById('trendSummary');if(summary)summary.textContent='Tracking started '+DATA.start+'. More tracked days are needed to compare activity over time.';}
  size();
 }
 function init(){window.showPage(params.get('view')||'infographic');started=true;patch();[400,1500,3000].forEach(ms=>setTimeout(patch,ms));if(window.ResizeObserver)new ResizeObserver(size).observe(document.querySelector('main'));}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
 window.CAT_GPS_ACTIVE={cat,trackerId:DATA.tracker};
})();
