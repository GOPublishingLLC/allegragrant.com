// The star math. Runs entirely in the browser. Uses Astronomy Engine (MIT).
// Signs: tropical zodiac. Houses: whole sign (the rising sign is the 1st house).
(function(root){
const A=root.Astronomy, R=Math.PI/180, mod=(x,n)=>((x%n)+n)%n;
const BODIES=['Sun','Moon','Mercury','Venus','Mars','Jupiter','Saturn','Uranus','Neptune','Pluto'];
function longitude(body,t){
  if(body==='Sun')return A.SunPosition(t).elon;
  if(body==='Moon')return A.EclipticGeoMoon(t).lon;
  return A.Ecliptic(A.GeoVector(body,t,true)).elon;
}
function rising(t,lat,lon){
  const ramc=mod(A.SiderealTime(t)*15+lon,360)*R, e=A.e_tilt(t).tobl*R, p=lat*R;
  return mod(Math.atan2(Math.cos(ramc),-(Math.sin(ramc)*Math.cos(e)+Math.tan(p)*Math.sin(e)))/R,360);
}
const parts={};
function wall(ms,tz){ // what a clock on the wall in tz says at this instant
  const f=parts[tz]??=new Intl.DateTimeFormat('en-US',{timeZone:tz,hourCycle:'h23',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric',second:'numeric'});
  const o={};for(const q of f.formatToParts(new Date(ms)))o[q.type]=+q.value;
  return Date.UTC(o.year,o.month-1,o.day,o.hour,o.minute,o.second);
}
function toUTC(y,mo,d,h,mi,tz){ // local clock time to an instant, daylight saving included
  const want=Date.UTC(y,mo-1,d,h,mi);let t=want;
  for(let i=0;i<3;i++)t+=want-wall(t,tz);
  return new Date(t);
}
function positions(date){const t=A.MakeTime(date);return BODIES.map(b=>longitude(b,t));}
function chart(b){ // b: {y,mo,d,h,mi,lat,lon,tz}; leave h out when the birth time is unknown
  const sign=x=>Math.floor(mod(x,360)/30);
  if(b.h==null){
    const a=positions(toUTC(b.y,b.mo,b.d,0,0,b.tz)),z=positions(toUTC(b.y,b.mo,b.d,23,59,b.tz)),m=positions(toUTC(b.y,b.mo,b.d,12,0,b.tz));
    return {timed:false,rise:null,bodies:BODIES.map((n,i)=>({n,lon:m[i],sign:sign(a[i]),alt:sign(a[i])===sign(z[i])?null:sign(z[i]),house:null}))};
  }
  const when=toUTC(b.y,b.mo,b.d,b.h,b.mi,b.tz),t=A.MakeTime(when),r=rising(t,b.lat,b.lon),rs=sign(r),q=mod(r,30);
  return {timed:true,when,rise:{lon:r,sign:rs,near:q<1.5?mod(rs-1,12):q>28.5?mod(rs+1,12):null},
    bodies:positions(when).map((l,i)=>({n:BODIES[i],lon:l,sign:sign(l),alt:null,house:mod(sign(l)-rs,12)+1}))};
}
root.StarMath={chart,positions,toUTC,rising,BODIES};
})(typeof window!=='undefined'?window:globalThis);
