(() => {
  if (typeof DATA === 'undefined') return;
  const BUILD = '20261206-v1.0.17-three-trackers-1';
  const sourceAudit = {"cat": "narlia", "trackerId": "IAJVTCCE", "file": "export (27) Narlia.gpx", "points_in_file": 149, "unique_timestamps": 149, "excluded_fixes": 24, "noise_fixes_removed": 0, "latest_timestamp": "2026-12-06T14:50:31Z", "latest_included_timestamp": "2026-12-06T14:50:31Z"};
  const rawRows = [[51.281944, -1.079854, "2026-12-01T02:14:56Z"], [51.281944, -1.079854, "2026-12-01T14:14:56Z"], [51.281944, -1.079854, "2026-12-03T04:13:24Z"], [51.281944, -1.079854, "2026-12-03T10:22:46Z"], [51.281944, -1.079854, "2026-12-03T10:24:37Z"], [51.281944, -1.079854, "2026-12-03T16:13:24Z"], [51.281944, -1.079854, "2026-12-03T18:37:22Z"], [51.281944, -1.079854, "2026-12-03T19:52:36Z"], [51.281944, -1.079854, "2026-12-03T20:02:36Z"], [51.281944, -1.079854, "2026-12-03T20:12:36Z"], [51.281944, -1.079854, "2026-12-03T20:14:29Z"], [51.281944, -1.079854, "2026-12-03T20:20:47Z"], [51.281944, -1.079854, "2026-12-03T20:30:47Z"], [51.281944, -1.079854, "2026-12-03T20:40:47Z"], [51.281944, -1.079854, "2026-12-03T20:50:47Z"], [51.281944, -1.079854, "2026-12-03T21:00:47Z"], [51.281944, -1.079854, "2026-12-03T21:10:47Z"], [51.281944, -1.079854, "2026-12-03T21:20:47Z"], [51.281944, -1.079854, "2026-12-03T21:30:47Z"], [51.281944, -1.079854, "2026-12-03T21:40:47Z"], [51.281944, -1.079854, "2026-12-03T21:50:47Z"], [51.281944, -1.079854, "2026-12-03T22:00:47Z"], [51.281944, -1.079854, "2026-12-03T22:10:47Z"], [51.281944, -1.079854, "2026-12-03T22:20:47Z"], [51.281944, -1.079854, "2026-12-03T22:30:47Z"], [51.281944, -1.079854, "2026-12-03T22:40:47Z"], [51.281944, -1.079854, "2026-12-03T22:50:47Z"], [51.281944, -1.079854, "2026-12-03T23:00:47Z"], [51.281944, -1.079854, "2026-12-03T23:10:47Z"], [51.281944, -1.079854, "2026-12-03T23:20:47Z"], [51.281944, -1.079854, "2026-12-03T23:30:47Z"], [51.281944, -1.079854, "2026-12-03T23:40:47Z"], [51.281944, -1.079854, "2026-12-03T23:50:47Z"], [51.281944, -1.079854, "2026-12-04T00:00:47Z"], [51.281944, -1.079854, "2026-12-04T00:10:47Z"], [51.281944, -1.079854, "2026-12-04T00:20:47Z"], [51.281944, -1.079854, "2026-12-04T00:30:47Z"], [51.281944, -1.079854, "2026-12-04T00:40:47Z"], [51.281944, -1.079854, "2026-12-04T00:50:47Z"], [51.281944, -1.079854, "2026-12-04T01:00:47Z"], [51.281944, -1.079854, "2026-12-04T01:10:47Z"], [51.281944, -1.079854, "2026-12-04T01:20:47Z"], [51.281944, -1.079854, "2026-12-04T01:30:47Z"], [51.281944, -1.079854, "2026-12-04T01:40:47Z"], [51.281944, -1.079854, "2026-12-04T01:50:47Z"], [51.281944, -1.079854, "2026-12-04T02:00:47Z"], [51.281944, -1.079854, "2026-12-04T02:10:47Z"], [51.281944, -1.079854, "2026-12-04T02:20:47Z"], [51.281944, -1.079854, "2026-12-04T02:30:47Z"], [51.281944, -1.079854, "2026-12-04T02:40:47Z"], [51.281944, -1.079854, "2026-12-04T02:50:47Z"], [51.281944, -1.079854, "2026-12-04T03:00:47Z"], [51.281944, -1.079854, "2026-12-04T03:10:47Z"], [51.281944, -1.079854, "2026-12-04T03:20:47Z"], [51.281944, -1.079854, "2026-12-04T03:30:47Z"], [51.281944, -1.079854, "2026-12-04T03:40:47Z"], [51.281944, -1.079854, "2026-12-04T03:50:47Z"], [51.281944, -1.079854, "2026-12-04T04:00:47Z"], [51.281944, -1.079854, "2026-12-04T04:10:47Z"], [51.281944, -1.079854, "2026-12-04T04:20:47Z"], [51.281944, -1.079854, "2026-12-04T04:30:47Z"], [51.281944, -1.079854, "2026-12-04T04:40:47Z"], [51.281944, -1.079854, "2026-12-04T04:50:47Z"], [51.281944, -1.079854, "2026-12-04T05:00:47Z"], [51.281944, -1.079854, "2026-12-04T05:10:47Z"], [51.281944, -1.079854, "2026-12-04T05:20:47Z"], [51.281944, -1.079854, "2026-12-04T05:30:47Z"], [51.281944, -1.079854, "2026-12-04T05:40:47Z"], [51.281944, -1.079854, "2026-12-04T05:50:47Z"], [51.281944, -1.079854, "2026-12-04T06:00:47Z"], [51.281944, -1.079854, "2026-12-04T06:10:47Z"], [51.281944, -1.079854, "2026-12-04T06:20:47Z"], [51.281944, -1.079854, "2026-12-04T06:30:47Z"], [51.281944, -1.079854, "2026-12-04T06:40:47Z"], [51.281944, -1.079854, "2026-12-04T06:50:47Z"], [51.281944, -1.079854, "2026-12-04T07:00:47Z"], [51.281944, -1.079854, "2026-12-04T07:10:47Z"], [51.281944, -1.079854, "2026-12-04T07:20:47Z"], [51.281944, -1.079854, "2026-12-04T07:30:47Z"], [51.281944, -1.079854, "2026-12-04T07:40:47Z"], [51.281944, -1.079854, "2026-12-04T07:50:47Z"], [51.281944, -1.079854, "2026-12-04T08:00:47Z"], [51.281944, -1.079854, "2026-12-04T08:10:47Z"], [51.281944, -1.079854, "2026-12-04T08:20:47Z"], [51.281944, -1.079854, "2026-12-04T08:30:47Z"], [51.281944, -1.079854, "2026-12-04T08:40:47Z"], [51.281944, -1.079854, "2026-12-04T08:50:47Z"], [51.281944, -1.079854, "2026-12-04T09:00:47Z"], [51.281944, -1.079854, "2026-12-04T09:10:47Z"], [51.281944, -1.079854, "2026-12-04T09:20:47Z"], [51.281944, -1.079854, "2026-12-04T09:30:47Z"], [51.281944, -1.079854, "2026-12-04T09:40:47Z"], [51.281944, -1.079854, "2026-12-04T09:47:00Z"], [51.281944, -1.079854, "2026-12-04T10:01:57Z"], [51.281944, -1.079854, "2026-12-04T13:36:03Z"], [51.283181, -1.077466, "2026-12-04T13:36:18Z"], [51.285559, -1.062297, "2026-12-04T13:38:35Z"], [51.280247, -1.049225, "2026-12-04T13:41:05Z"], [51.280132, -1.048965, "2026-12-04T13:43:50Z"], [51.280374, -1.049294, "2026-12-04T13:46:12Z"], [51.280206, -1.048763, "2026-12-04T13:48:39Z"], [51.280074, -1.048819, "2026-12-04T13:51:11Z"], [51.280181, -1.048988, "2026-12-04T13:56:47Z"], [51.280096, -1.048966, "2026-12-04T13:58:38Z"], [51.280202, -1.049188, "2026-12-04T14:01:03Z"], [51.280536, -1.04933, "2026-12-04T14:03:35Z"], [51.283063, -1.060966, "2026-12-04T14:06:06Z"], [51.283417, -1.061148, "2026-12-04T14:08:36Z"], [51.281763, -1.071219, "2026-12-04T14:11:09Z"], [51.282036, -1.07977, "2026-12-04T14:13:38Z"], [51.281944, -1.079854, "2026-12-04T14:16:03Z"], [51.281944, -1.079854, "2026-12-04T14:31:03Z"], [51.281944, -1.079854, "2026-12-05T02:31:03Z"], [51.281944, -1.079854, "2026-12-05T10:01:10Z"], [51.281944, -1.079854, "2026-12-05T10:20:33Z"], [51.281944, -1.079854, "2026-12-05T14:31:03Z"], [51.281944, -1.079854, "2026-12-05T18:08:00Z"], [51.281944, -1.079854, "2026-12-05T18:09:30Z"], [51.281944, -1.079854, "2026-12-06T02:31:03Z"], [51.281944, -1.079854, "2026-12-06T12:22:31Z"], [51.281944, -1.079854, "2026-12-06T12:27:21Z"], [51.281944, -1.079854, "2026-12-06T14:31:03Z"], [51.281944, -1.079854, "2026-12-06T14:38:53Z"], [51.281944, -1.079854, "2026-12-06T14:44:52Z"], [51.281944, -1.079854, "2026-12-06T14:50:31Z"]];
  const exclusions = [{date:'2026-12-02',reason:'Vet visit with owner; exclude the whole day from GPS analytics.'}];
  const excludedDates = new Set([...(DATA.gps_excluded_dates || []), ...exclusions.map(item => item.date)]);
  const knownNoise = new Set(['2026-11-06T16:58:59Z','2026-11-06T17:01:13Z','2026-11-06T17:43:42Z','2026-11-14T11:54:40Z']);
  const originalPoints = DATA.full_timestamped_points || [];
  const originalTimes = new Set(originalPoints.map(point => point.t));
  const unique = new Map();
  for (const row of rawRows) {
    const point = {lat:row[0],lon:row[1],t:row[2]};
    if (Number.isFinite(point.lat) && Number.isFinite(point.lon) && Number.isFinite(Date.parse(point.t))) unique.set(point.t,point);
  }
  const incoming = [...unique.values()].sort((a,b) => a.t.localeCompare(b.t));
  const merged = new Map(originalPoints.map(point => [point.t,point]));
  let added = 0;
  for (const point of incoming) {
    if (excludedDates.has(point.t.slice(0,10)) || knownNoise.has(point.t)) continue;
    if (!merged.has(point.t)) {merged.set(point.t,point); added++;}
  }
  const accepted = [...merged.values()].filter(point => !excludedDates.has(point.t.slice(0,10)) && !knownNoise.has(point.t)).sort((a,b) => a.t.localeCompare(b.t));
  const home = DATA.home;
  const radians = value => value * Math.PI / 180;
  function distance(a,b) {
    const p1=radians(a[0]),p2=radians(b[0]),dp=p2-p1,dl=radians(b[1]-a[1]);
    const h=Math.sin(dp/2)**2+Math.cos(p1)*Math.cos(p2)*Math.sin(dl/2)**2;
    return 12742000*Math.asin(Math.sqrt(Math.min(1,h)));
  }
  const formatDate = day => new Date(day+'T12:00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'Europe/London'});
  const label = day => new Date(day+'T12:00:00Z').toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short',timeZone:'Europe/London'});
  const time = stamp => new Date(stamp).toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit',hour12:false,timeZone:'Europe/London'});
  function daily(day,points) {
    let metres=0,segment=[],segments=[];
    points.forEach((point,index) => {
      const prior=points[index-1],gap=prior?Date.parse(point.t)-Date.parse(prior.t):0;
      if (index && gap>1800000) {if(segment.length>1)segments.push(segment);segment=[];}
      if (prior && gap<=1800000) {
        const step=distance([prior.lat,prior.lon],[point.lat,point.lon]);
        if(step>=4)metres+=step;
      }
      segment.push([point.lat,point.lon]);
    });
    if(segment.length>1)segments.push(segment);
    const range=Math.round(Math.max(...points.map(point=>distance(home,[point.lat,point.lon]))));
    const km=+(metres/1000).toFixed(2);
    return {date:day,label:label(day),distance_km:km,max_core_m:range,max_range_m:range,start:time(points[0].t),end:time(points.at(-1).t),start_time:time(points[0].t),end_time:time(points.at(-1).t),fixes:points.length,points:points.map(p=>[p.lat,p.lon]),segments,adventure:km>=.4||range>=60?3:km>=.1||range>=30?2:1};
  }
  const affected = new Set(incoming.map(point=>point.t.slice(0,10)));
  for(const point of originalPoints)if(knownNoise.has(point.t))affected.add(point.t.slice(0,10));
  const grouped=new Map();
  for(const point of accepted) {
    const day=point.t.slice(0,10);
    if(!affected.has(day))continue;
    if(!grouped.has(day))grouped.set(day,[]);
    grouped.get(day).push(point);
  }
  const days=(DATA.days||[]).filter(day=>!affected.has(day.date)&&!excludedDates.has(day.date));
  for(const [day,points]of grouped)days.push(daily(day,points));
  days.sort((a,b)=>a.date.localeCompare(b.date));
  DATA.full_timestamped_points=accepted;
  DATA.days=days;
  DATA.end=formatDate(accepted.at(-1).t.slice(0,10));
  DATA.total_km=+days.reduce((sum,day)=>sum+Number(day.distance_km||0),0).toFixed(2);
  DATA.furthest_m=Math.max(...days.map(day=>Number(day.max_range_m||0)),0);
  DATA.points_count=DATA.points=accepted.length;
  DATA.tracked_days=days.length;
  DATA.all_points=accepted.map(point=>[point.lat,point.lon]);
  DATA.all_segments=days.flatMap(day=>day.segments||[]);
  DATA.gps_excluded_dates=[...excludedDates].sort();
  DATA.gps_exclusions=exclusions;
  const latest=accepted.at(-1).t.slice(0,10),end=new Date(latest+'T12:00:00Z'),weekDates=[];
  for(let offset=6;offset>=0;offset--) {const date=new Date(end);date.setUTCDate(date.getUTCDate()-offset);weekDates.push(date.toISOString().slice(0,10));}
  const week=days.filter(day=>weekDates.includes(day.date)),total=+week.reduce((sum,day)=>sum+day.distance_km,0).toFixed(2);
  DATA.infographic_week={start:formatDate(weekDates[0]),end:formatDate(weekDates[6]),days:week,all_points:week.flatMap(day=>day.points),tracked_days:week.length,total_km:total,max_range_m:Math.max(...week.map(day=>day.max_range_m),0),fixes:week.reduce((sum,day)=>sum+day.fixes,0),avg_daily_km:+(total/7).toFixed(2),latest_day:week.at(-1)};
  DATA.latest_upload={file:'export (27) Narlia.gpx',points_in_file:sourceAudit.points_in_file,unique_timestamps_in_file:sourceAudit.unique_timestamps,overlap_timestamps:incoming.filter(point=>originalTimes.has(point.t)).length,noise_fixes_removed:incoming.filter(point=>knownNoise.has(point.t)).length,excluded_fixes:sourceAudit.excluded_fixes+incoming.filter(point=>excludedDates.has(point.t.slice(0,10))).length,excluded_dates:[...excludedDates],new_timestamps_added:added,clean_new_fixes:added,latest_timestamp:sourceAudit.latest_timestamp,latest_included_timestamp:accepted.at(-1).t};
  try {renderDays();} catch(error) {}
  try {renderRecords();} catch(error) {}
  try {renderTrends();} catch(error) {}
  try {renderInfoBars();} catch(error) {}
  window.NARLIA_GPX_BUILD=BUILD;
  window.dispatchEvent(new Event('narlia:data-updated'));
})();
