// A map can be removed while Leaflet's zoom transition callback is queued.
// Ignore that callback after remove() has deleted its pane.
(()=>{const proto=window.L?.Map?.prototype;if(!proto||proto._narliaRemovedMapZoomGuard)return;const finish=proto._onZoomTransitionEnd;if(typeof finish!=='function')return;proto._onZoomTransitionEnd=function(){if(!this._mapPane){this._animatingZoom=false;return;}return finish.apply(this,arguments);};proto._narliaRemovedMapZoomGuard=true;})();
(()=>{
  const BUILD='20260830-ui-fixes-6';
  function hideHotspots(){
    document.querySelectorAll('[data-page="places"]').forEach(el=>{
      el.style.display='none';
      el.setAttribute('aria-hidden','true');
    });
    window.NARLIA_UI_FIXES_BUILD=BUILD;
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',hideHotspots,{once:true}); else hideHotspots();
  [100,500,1500,4000].forEach(ms=>setTimeout(hideHotspots,ms));
})();
