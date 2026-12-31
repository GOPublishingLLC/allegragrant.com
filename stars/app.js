{
const $=i=>document.getElementById(i),G=i=>String.fromCharCode(0xE000+i),EL={fire:'#ff7a63',earth:'#5fd67a',air:'#ffd43b',water:'#6aa8ff'};
const PG=window.PLANET_GLYPH={Moon:13,Mercury:14,Venus:15,Mars:16,Jupiter:17,Saturn:18,Uranus:19,Neptune:20,Pluto:21};
// Symbol font: 0 to 11 are the signs, 13 to 21 are the Moon through Pluto. The Sun is drawn as a circle and dot.
const MON=['January','February','March','April','May','June','July','August','September','October','November','December'];
const mod=(x,n)=>((x%n)+n)%n,sinr=a=>Math.sin(a*Math.PI/180),cosr=a=>Math.cos(a*Math.PI/180);
const sym=(i,x,y,s)=>`<text x="${(x-MID[i][0]*s).toFixed(1)}" y="${(y+MID[i][1]*s).toFixed(1)}" class="g" font-size="${s}" fill="#1a1550">${G(i)}</text>`;
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');

// ---------- the wheel ----------
function spread(lons,gap){ // nudge planets apart so none overlap
  const o=lons.map((l,i)=>({l,i,p:l})).sort((a,b)=>a.l-b.l),n=o.length;
  for(let k=0;k<200;k++){let m=false;for(let i=0;i<n;i++){const a=o[i],b=o[(i+1)%n],d=mod(b.p-a.p+180,360)-180;if(d<gap-.01){const q=(gap-d)/2;a.p-=q;b.p+=q;m=true}}if(!m)break}
  const r=[];o.forEach(x=>r[x.i]=x.p);return r;
}
window.wheelShape=(lons,rise,riseSign)=>{
  const base=riseSign==null?0:riseSign*30,at=(l,r)=>{const a=180+l-base;return[300+r*cosr(a),300-r*sinr(a)]};
  return{at,base,pos:spread(lons,17),lons,rise,riseSign};
};
const DOTS=Array.from({length:46},(_,i)=>{const a=i*137.5,r=104+(i*47)%112;return`<circle cx="${(300+r*cosr(a)).toFixed(1)}" cy="${(300+r*sinr(a)).toFixed(1)}" r="${i%5?1.5:2.8}" fill="${i%3?'#8f86f0':'#ffe98a'}"/>`}).join('');
function draw(lons,rise,riseSign,still){
  const w=wheelShape(lons,rise,riseSign),f=n=>n.toFixed(1),P=(l,r)=>w.at(l,r).map(f).join(' ');let h='<circle cx="300" cy="300" r="222" fill="#2a1f8f"/>'+DOTS;
  for(let i=0;i<12;i++){const a=i*30,[x,y]=w.at(a+10.5,255),[u,v]=w.at(a+23.5,257);
    h+=`<path d="M${P(a,294)}A294 294 0 0 0 ${P(a+30,294)}L${P(a+30,217)}A217 217 0 0 1 ${P(a,217)}Z" fill="${EL[SIGNS[i].e]}" stroke="#1a1550" stroke-width="5" stroke-linejoin="round"/>`+ART.g(i,x,y,64)+sym(i,u,v,30);
    h+=`<path d="M${P(a,84)}L${P(a,217)}" stroke="#5a4fd0" stroke-width="2.5"/>`;
    if(riseSign!=null){const[u,v]=w.at(a+15,104);h+=`<text x="${f(u)}" y="${f(v)}" font-size="21" text-anchor="middle" dominant-baseline="central" fill="#fff" font-family="Lilita">${mod(i-riseSign,12)+1}</text>`}}
  h+='<circle cx="300" cy="300" r="84" fill="#58d0ff" stroke="#1a1550" stroke-width="5"/><path d="M300 228L320 270L366 276L332 308L341 354L300 331L259 354L268 308L234 276L280 270Z" fill="#ffd43b" stroke="#1a1550" stroke-width="5" stroke-linejoin="round"/><circle cx="286" cy="293" r="5.500" fill="#1a1550"/><circle cx="314" cy="293" r="5.500" fill="#1a1550"/><path d="M288 308Q300 321 312 308" fill="none" stroke="#1a1550" stroke-width="4.500" stroke-linecap="round"/>';
  if(rise!=null)h+=`<path d="M${P(rise,286)}L${P(rise+5.5,322)}L${P(rise-5.5,322)}Z" fill="#ff4fa3" stroke="#1a1550" stroke-width="5" stroke-linejoin="round"/>`;
  StarMath.BODIES.forEach((n,i)=>{const[x,y]=w.at(w.pos[i],166),t=w.at(lons[i],217),s=w.at(lons[i],203);
    h+=`<path d="M${f(t[0])} ${f(t[1])}L${f(s[0])} ${f(s[1])}L${f(x)} ${f(y)}" fill="none" stroke="#ffd43b" stroke-width="3.5" stroke-linejoin="round"/><circle cx="${f(t[0])}" cy="${f(t[1])}" r="5" fill="#ffd43b" stroke="#1a1550" stroke-width="2"/>`});
  StarMath.BODIES.forEach((n,i)=>{const[x,y]=w.at(w.pos[i],166);h+=`<g data-i="${i}"><g ${still?'':`class="bob" style="animation-delay:-${i*.7}s"`}><circle cx="${f(x)}" cy="${f(y)}" r="27" fill="#fff" fill-opacity="0"/>${ART.g(n,x,y,n==='Pluto'?48:56)}</g></g>`});
  $('wheel').innerHTML=h;
}
const HOME='This is the sky right now. Tap a planet to say hi, or add your birthday to see your sky.';$('cap').textContent=HOME;
$('wheel').addEventListener('click',e=>{const g=e.target.closest('[data-i]');if(!g||!shown)return;const i=+g.dataset.i,n=StarMath.BODIES[i],b=last?.bodies[i],s=b?or(b):SIGNS[Math.floor(mod(shown[i],360)/30)].n;
  $('cap').textContent=`${/Sun|Moon/.test(n)?'The '+n:n}! ${b?'Yours is':'Right now it’s'} in ${s}. It’s in charge of ${PLANETS[i].a}.`.replace(/\.\.$/,'.');
  const k=g.firstElementChild;k.style.transformBox='fill-box';k.style.transformOrigin='center';k.setAttribute('class','pop');k.style.animationDelay='0s';setTimeout(()=>k.setAttribute('class','bob'),500)});
function party(){ // a burst of stars when the planets land
  const col=['#ffd43b','#ff4fa3','#5fd67a','#ffffff','#ff7a63'];
  $('wheel').insertAdjacentHTML('beforeend',Array.from({length:22},(_,i)=>{const a=i*360/22,r=230+(i%3)*50;return`<g transform="translate(300 300)"><path class="fly" style="--x:${(r*cosr(a)).toFixed()}px;--y:${(r*sinr(a)).toFixed()}px" d="M0 -15L4 -5L15 -4L7 3L9 14L0 8L-9 14L-7 3L-15 -4L-4 -5Z" fill="${col[i%5]}" stroke="#1a1550" stroke-width="2.500"/></g>`}).join(''));
  setTimeout(()=>document.querySelectorAll('.fly').forEach(x=>x.parentNode.remove()),1100)}
let last=null;
let shown=StarMath.positions(new Date()),turn=null;
draw(shown,null,null);
function glide(lons,rise,rs){ // planets travel from where they are now to where they were then
  cancelAnimationFrame(turn);const from=shown.slice(),t0=performance.now(),ms=matchMedia('(prefers-reduced-motion:reduce)').matches?0:1100;shown=lons;
  const step=t=>{const k=ms?Math.min(1,(t-t0)/ms):1,q=1-(1-k)**3;if(k<1){draw(from.map((a,i)=>a+(mod(lons[i]-a+180,360)-180)*q),null,rs,true);turn=requestAnimationFrame(step)}else{draw(lons,rise,rs);if(ms&&last)party()}};step(performance.now());
}

// ---------- city search ----------
const fold=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’‘'`.]/g,'').replace(/[-\s]+/g,' ').trim().toLowerCase();
const names=new Intl.DisplayNames(['en'],{type:'region'});let list=null,hits=[],sel=0,city=null;
const cities=()=>list??=CITIES.split('\n').map(l=>{const[n,r,c,la,lo,z]=l.split('|');return{n,r,c,la:+la,lo:+lo,z:+z,k:fold(n)}});
const STATES={AL:'Alabama',AK:'Alaska',AZ:'Arizona',AR:'Arkansas',CA:'California',CO:'Colorado',CT:'Connecticut',DE:'Delaware',DC:'District of Columbia',FL:'Florida',GA:'Georgia',HI:'Hawaii',ID:'Idaho',IL:'Illinois',IN:'Indiana',IA:'Iowa',KS:'Kansas',KY:'Kentucky',LA:'Louisiana',ME:'Maine',MD:'Maryland',MA:'Massachusetts',MI:'Michigan',MN:'Minnesota',MS:'Mississippi',MO:'Missouri',MT:'Montana',NE:'Nebraska',NV:'Nevada',NH:'New Hampshire',NJ:'New Jersey',NM:'New Mexico',NY:'New York',NC:'North Carolina',ND:'North Dakota',OH:'Ohio',OK:'Oklahoma',OR:'Oregon',PA:'Pennsylvania',RI:'Rhode Island',SC:'South Carolina',SD:'South Dakota',TN:'Tennessee',TX:'Texas',UT:'Utah',VT:'Vermont',VA:'Virginia',WA:'Washington',WV:'West Virginia',WI:'Wisconsin',WY:'Wyoming'};
const place=c=>[c.c==='US'?STATES[c.r]||c.r:c.r,names.of(c.c)].filter(Boolean).join(', ');
function find(q){
  const[a,...rest]=q.split(',').map(fold),b=rest.join(' ').trim(),out=[],late=[];if(a.length<2)return out;
  const words=a.split(' ');
  for(const c of cities()){
    if(c.k.startsWith(a)){if(!b||fold(place(c)+' '+c.r+' '+c.c).split(' ').some((w,i,all)=>all.slice(i).join(' ').startsWith(b)))out.push(c)}
    else if(!b&&words.length>1&&late.length<7){ // "charlotte nc" with no comma
      for(let i=words.length-1;i>0;i--){const n=words.slice(0,i).join(' '),r=words.slice(i).join(' ');if(c.k===n&&(fold(c.r)===r||fold(place(c)).startsWith(r)||fold(names.of(c.c)).startsWith(r))){late.push(c);break}}}
    if(out.length>40)break;
  }
  out.sort((x,y)=>(y.k===a)-(x.k===a));return out.concat(late).slice(0,7);
}
function show(){
  $('places').innerHTML=hits.map((c,i)=>`<li id="p${i}" role="option" aria-selected="${i===sel}">${esc(c.n)}<span>, ${esc(place(c))}</span></li>`).join('')||'<li role="option" aria-disabled="true">No match yet. Check the spelling, or try a bigger city nearby.</li>';
  $('places').hidden=false;$('c').setAttribute('aria-expanded','true');hits.length?$('c').setAttribute('aria-activedescendant','p'+sel):$('c').removeAttribute('aria-activedescendant');
}
const shut=()=>{$('places').hidden=true;$('c').setAttribute('aria-expanded','false');$('c').removeAttribute('aria-activedescendant')};
const pick=i=>{city=hits[i];$('c').value=city.n+', '+place(city);shut()};
$('c').addEventListener('input',e=>{city=null;sel=0;if(fold(e.target.value).length<2)return shut();hits=find(e.target.value);show()});
$('c').addEventListener('keydown',e=>{if($('places').hidden)return;if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(hits.length){sel=mod(sel+(e.key==='ArrowDown'?1:-1),hits.length);show();$('p'+sel).scrollIntoView({block:'nearest'})}}else if(e.key==='Enter'&&hits.length){e.preventDefault();pick(sel)}else if(e.key==='Escape')shut()});
$('places').addEventListener('pointerdown',e=>{e.preventDefault()});
$('places').addEventListener('click',e=>{const l=e.target.closest('li[id]');if(l)pick(+l.id.slice(1))});
$('c').addEventListener('blur',()=>setTimeout(()=>{if(!city&&hits.length&&!$('places').hidden&&fold($('c').value)===hits[0].k&&hits.filter(h=>h.k===hits[0].k).length===1)pick(0);shut()},120));

// ---------- the form ----------
$('mo').insertAdjacentHTML('beforeend',MON.map((m,i)=>`<option value="${i+1}">${m}</option>`).join(''));
$('h').insertAdjacentHTML('beforeend',[12,1,2,3,4,5,6,7,8,9,10,11].map(h=>`<option>${h}</option>`).join(''));
const lock=()=>{for(const e of $('time').children)e.disabled=$('no').checked;$('time').style.opacity=$('no').checked?.4:1;$('nohint').textContent=$('no').checked?'No problem. You’ll still get your signs and planets. The rising sign and houses need a birth time, so we’ll leave those blank.':'Check your birth certificate or baby book, or ask a grown-up.'};
$('no').addEventListener('change',lock);
function read(){
  const bad=(id,m)=>{throw{id,m}},num=v=>/^\d+$/.test(v.trim())?+v:NaN,now=new Date(),mo=+$('mo').value,d=num($('d').value),y=num($('y').value);
  if(!mo)bad('mo','Pick the month you were born.');if(!(d>=1&&d<=31))bad('d','Add the day you were born, like 14.');
  if(!(y>=1900&&y<=now.getFullYear()))bad('y','Add the year you were born, with all four numbers.');
  if(new Date(Date.UTC(y,mo-1,d)).getUTCDate()!==d)bad('d',`${MON[mo-1]} ${y} doesn’t have a day ${d}. Check the date.`);
  let h=null,mi=0;
  if(!$('no').checked){if(!$('h').value)bad('h','Add your birth time, or check “I don’t know my birth time.”');mi=$('mi').value.trim()===''?0:num($('mi').value);if(!(mi>=0&&mi<60))bad('mi','Minutes go from 0 to 59.');h=+$('h').value%12+ +$('ap').value}
  if(!city)bad('c','Type your city, then pick it from the list.');
  const b={y,mo,d,h,mi,lat:city.la,lon:city.lo,tz:ZONES[city.z]};
  if(StarMath.toUTC(y,mo,d,h??0,mi,b.tz)>now)bad('y','That date hasn’t happened yet. Check the year.');return b;
}
const glideTo=(i,block)=>$(i).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block});
$('more').addEventListener('click',()=>{$('out').focus({preventScroll:true});glideTo('out','start')});
$('f').addEventListener('input',()=>{$('err').hidden=true});
$('f').addEventListener('submit',e=>{
  e.preventDefault();$('err').hidden=true;let b;
  try{b=read()}catch(x){if(!x.m)throw x;$('err').textContent=x.m;$('err').hidden=false;$(x.id).focus();return}
  last=StarMath.chart(b);render(last);glide(last.bodies.map(o=>o.lon),last.rise?.lon,last.rise?.sign);
  $('cap').textContent=last.timed?'Your sky! The pink arrow points to your rising sign, and the numbers are your houses. Tap a planet to meet it.':'Your sky! It’s drawn for noon because we don’t have your birth time. Tap a planet to meet it.';
  $('out').hidden=false;$('more').hidden=false;$('more').focus({preventScroll:true});glideTo('wheel','center');
});
$('clear').addEventListener('click',()=>{$('f').reset();city=null;hits=[];last=null;lock();$('out').hidden=true;$('more').hidden=true;for(const i of['three','mix','planets','houses','sub','mixsay','housesay','pdfmsg'])$(i).textContent='';$('cap').textContent=HOME;glide(StarMath.positions(new Date()),null,null);scrollTo(0,0);$('mo').focus({preventScroll:true})});

// ---------- the results ----------
const or=b=>b.alt==null?SIGNS[b.sign].n:SIGNS[b.sign].n+' or '+SIGNS[b.alt].n;
window.mixOf=c=>{const m={fire:0,earth:0,air:0,water:0};let n=0;for(const s of[...c.bodies.filter(b=>b.alt==null).map(b=>b.sign),...(c.rise?[c.rise.sign]:[])]){m[SIGNS[s].e]++;n++}
  const top=Math.max(...Object.values(m)),win=Object.keys(m).filter(k=>m[k]===top);
  return{m,n,win,say:win.length===1?`You’re mostly ${win[0]}. ${ELEMENTS[win[0]]}`:`You’re a tie between ${win.slice(0,-1).join(', ')} and ${win.at(-1)}. ${win.map(w=>ELEMENTS[w]).join(' ')}`}};
window.lineOf=(b,p)=>`${p.a[0].toUpperCase()+p.a.slice(1)}. ${b.alt==null&&LINES[b.n]?LINES[b.n][b.sign]:b.alt==null?`The ${SIGNS[b.sign].n} way: ${SIGNS[b.sign].way}`:`${/Sun|Moon/.test(b.n)?'The ':''}${b.n} changed signs that day, so it depends on what time you were born.`}`;
window.nameOf=or;
const ball=(k,v)=>Array.from({length:v||1},()=>`<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="17" fill="${v?EL[k]:'#fff'}" stroke="#1a1550" stroke-width="3" ${v?'':'stroke-dasharray="5 5"'}/>${v?'<circle cx="14" cy="18" r="2.600" fill="#1a1550"/><circle cx="26" cy="18" r="2.600" fill="#1a1550"/><path d="M13 24q7 7 14 0" fill="none" stroke="#1a1550" stroke-width="2.600" stroke-linecap="round"/>':''}</svg>`).join('');
function render(c){
  const[su,mn]=c.bodies,card=(t,s,txt,note)=>`<article style="--c:var(--${SIGNS[s].e})"><b>${t}</b>${ART.svg(s)}<h3>${SIGNS[s].n} <span class="g" aria-hidden="true">${G(s)}</span></h3><p>${txt}</p>${note?`<p class="note">${note}</p>`:''}</article>`;
  const flip=(b,k)=>b.alt==null?'':`The ${b.n} moved into ${SIGNS[b.alt].n} later that day, so you could be a ${SIGNS[b.alt].n} ${b.n} instead. Your birth time would settle it. ${SIGNS[b.alt].n}: ${SIGNS[b.alt][k]}`;
  $('sub').textContent=`${or(su)} Sun, ${or(mn)} Moon${c.rise?`, ${SIGNS[c.rise.sign].n} rising`:''}. Those are the big ones, so let’s start there.`;
  $('three').innerHTML=card('Your Sun sign: who you are',su.sign,SIGNS[su.sign].sun,flip(su,'sun'))+card('Your Moon sign: how you feel',mn.sign,SIGNS[mn.sign].moon,flip(mn,'moon'))+
    (c.rise?card('Your rising sign: how people meet you',c.rise.sign,SIGNS[c.rise.sign].rising,c.rise.near==null?'':`This one’s close! A few minutes’ difference would make it ${SIGNS[c.rise.near].n}, so double-check your birth time.`)
     :`<article style="--c:#fff"><b>Your rising sign: how people meet you</b><svg viewBox="-53 -53 106 106" aria-hidden="true"><circle r="42" fill="#d9c2ff" stroke="#1a1550" stroke-width="4"/><text y="25" font-size="70" text-anchor="middle" font-family="Lilita" fill="#1a1550">?</text></svg><h3>Still a mystery</h3><p>Your rising sign changes about every two hours, so we need your birth time to find it. If you track it down, come back and we’ll fill this in.</p></article>`);
  const x=mixOf(c);
  $('mix').innerHTML=Object.entries(x.m).map(([k,v])=>`<div style="--c:var(--${k})"><h3>${k[0].toUpperCase()+k.slice(1)}: ${v}</h3><div aria-hidden="true">${ball(k,v)}</div></div>`).join('');$('mixsay').textContent=x.say;
  $('planets').innerHTML=c.bodies.map((b,i)=>`<li>${ART.svg(b.n)}<div><b>${b.n} in ${or(b)}</b><p>${lineOf(b,PLANETS[i])}${PLANETS[i].g?' You share this one with most people around your age.':''}</p></div></li>`).join('');
  $('housesay').textContent=c.rise?'The houses are twelve parts of life. When a planet sits in one, that part of life gets some extra attention. An empty house is totally normal.':'The houses are twelve parts of life, and they depend on your rising sign. Once you know your birth time, come back and we’ll fill them in.';
  $('houses').innerHTML=c.rise?HOUSES.map((t,i)=>{const s=mod(c.rise.sign+i,12),who=c.bodies.filter(b=>b.house===i+1).map(b=>b.n);return`<li style="--c:var(--${SIGNS[s].e})"><span class="num">${i+1}</span><div><b>${SIGNS[s].n}</b><p>${t[0].toUpperCase()+t.slice(1)}.</p>${who.length?`<p class="who">${who.map(x=>ART.svg(x)).join('')} ${who.join(', ')}</p>`:''}</div></li>`}).join(''):'';
}
const dl=window.claude?.use?window.claude.use('downloads'):null; // only used inside the private preview
document.querySelectorAll('.pdf').forEach(b=>b.addEventListener('click',async()=>{
  if(!last)return;const say=t=>$('pdfmsg').textContent=t;
  try{const blob=await makePDF(last),n=dl&&await dl;
    if(n)await n.save({filename:'my-star-chart.pdf',data:blob});
    else{const a=document.createElement('a'),u=URL.createObjectURL(blob);a.href=u;a.download='my-star-chart.pdf';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),6e4)}
    say('Your PDF is ready. Look for “my-star-chart” in your downloads.')}
  catch(e){console.error(e);say('The PDF didn’t save. Try again, or ask a grown-up to check that downloads are allowed.')}
}));
}
