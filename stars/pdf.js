// Draws the PDF on the reader's own device. White paper with bright shapes, plus a black-and-white page to color in.
window.makePDF=async c=>{
  const D=new window.jspdf.jsPDF({unit:'pt',format:'letter',compress:true}),mod=(x,n)=>((x%n)+n)%n,INK='#1a1550',SOFT='#4b4780',PINK='#ff4fa3',EL={fire:'#ff9a87',earth:'#8be39d',air:'#ffe06b',water:'#94c0ff'},G=i=>String.fromCharCode(0xE000+i),pics={};
  const pic=async(k,plain)=>{const im=new Image(),px=plain?300:260;im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(ART.svg(k,plain,px));await im.decode();const v=document.createElement('canvas');v.width=v.height=px;v.getContext('2d').drawImage(im,0,0,px,px);return v.toDataURL('image/png')};
  for(const plain of[false,true])for(const k of[...StarMath.BODIES,...Array(12).keys()])pics[k+(plain?'w':'')]=await pic(k,plain);
  const put=(k,x,y,s,plain)=>{const id=k+(plain?'w':'');D.addImage(pics[id],'PNG',x-s/2,y-s/2,s,s,id,'FAST')};
  for(const[k,f,s]of[['lilita','Li','normal'],['nu400','Nu','normal'],['nu800','Nu','bold'],['glyphs','Gl','normal']]){D.addFileToVFS(k+'.ttf',PDF_FONTS[k]);D.addFont(k+'.ttf',f,s)}
  D.setProperties({title:'My star chart',creator:'allegragrant.com/stars'});
  const T=(t,x,y,o={})=>{D.setFont(o.f||'Nu',o.b?'bold':'normal').setFontSize(o.s||11).setTextColor(o.c||INK);const l=o.w?D.splitTextToSize(t,o.w):[t];D.text(l,x,y,{align:o.a||'left',lineHeightFactor:o.lh||1.3});return y+l.length*(o.s||11)*(o.lh||1.3)};
  const line=(x,y,x2,y2,c='#8d89bd',w=1)=>{D.setDrawColor(c).setLineWidth(w).line(x,y,x2,y2)};
  const head=(t,col)=>{D.setFillColor(col).setDrawColor(INK).setLineWidth(2.5).roundedRect(40,30,532,56,16,16,'FD');T(t,306,69,{f:'Li',s:32,a:'center'})};
  const foot=n=>T(`Page ${n} of 4. For fun and for thinking about yourself, never for predicting the future. Made at allegragrant.com/stars`,306,768,{s:9,c:SOFT,a:'center'});
  const sym=(i,x,y,s)=>T(G(i),x-MID[i][0]*s,y+MID[i][1]*s,{f:'Gl',s});
  const shape=(p,style)=>D.lines(p.slice(1).map((q,j)=>[q[0]-p[j][0],q[1]-p[j][1]]),p[0][0],p[0][1],[1,1],style,true);
  const w=wheelShape(c.bodies.map(b=>b.lon),c.rise?.lon,c.rise?.sign);
  const wheel=(X,Y,K,plain)=>{
    const at=(l,r)=>{const[x,y]=w.at(l,r);return[X+(x-300)*K,Y+(y-300)*K]};
    for(let i=0;i<12;i++){
      const p=[];for(let k=0;k<=12;k++)p.push(at(i*30+k*2.5,294));for(let k=12;k>=0;k--)p.push(at(i*30+k*2.5,217));
      D.setFillColor(plain?'#ffffff':EL[SIGNS[i].e]).setDrawColor(INK).setLineWidth(2).setLineJoin('round');shape(p,'FD');
      const a=at(i*30+10.5,255),g=at(i*30+23.5,257);put(i,...a,66*K,plain);sym(i,...g,30*K);
      line(...at(i*30,84),...at(i*30,217),'#b9b5e6',1);
      if(c.rise){const h=at(i*30+15,104);T(String(mod(i-c.rise.sign,12)+1),h[0],h[1]+4,{f:'Li',s:20*K,a:'center'})}
    }
    D.setDrawColor(INK).setLineWidth(2).setFillColor(plain?'#ffffff':'#c4eeff').circle(X,Y,84*K,'FD');
    D.setFillColor(plain?'#ffffff':'#ffd43b');shape([[0,-72],[20,-30],[66,-24],[32,8],[41,54],[0,31],[-41,54],[-32,8],[-66,-24],[-20,-30]].map(q=>[X+q[0]*K,Y+q[1]*K]),'FD');
    D.setFillColor(INK).circle(X-14*K,Y-7*K,5.5*K,'F').circle(X+14*K,Y-7*K,5.5*K,'F');D.setLineCap('round').lines([[8*K,9*K,16*K,9*K,24*K,0]],X-12*K,Y+8*K,[1,1],'S');
    if(c.rise){const r=c.rise.lon;D.setFillColor(plain?'#ffffff':PINK).setDrawColor(INK).setLineWidth(1.8).triangle(...at(r,286),...at(r+5.5,322),...at(r-5.5,322),'FD')}
    c.bodies.forEach((b,i)=>{const p=at(w.pos[i],166),t=at(b.lon,217),s=at(b.lon,203);line(...t,...s,INK,1.3);line(...s,...p,INK,1.3);D.setFillColor(INK).circle(...t,2,'F')});
    c.bodies.forEach((b,i)=>put(b.n,...at(w.pos[i],166),(b.n==='Pluto'?50:58)*K,plain));
  };

  // page 1: wheel and big three
  head('My star chart','#ffd43b');
  const blank=(t,x,y,x2)=>{T(t,x,y,{b:1,s:11});line(x+D.getTextWidth(t)+5,y+2,x2,y+2)};
  blank('This chart belongs to',44,112,330);blank('Birthday',344,112,568);blank('Birth time',44,136,240);blank('Birthplace',254,136,568);
  wheel(306,337,.61);
  T(c.rise?'The pink arrow points to your rising sign. The numbers are your houses.':'Drawn for noon, because the birth time was left blank.',306,541,{s:10,c:SOFT,a:'center'});
  [['Sun sign',c.bodies[0],'sun'],['Moon sign',c.bodies[1],'moon'],['Rising sign',c.rise&&{sign:c.rise.sign,alt:null},'rising']].forEach(([t,b,k],i)=>{
    const x=40+i*181,two=b&&b.alt!=null;D.setFillColor(b?EL[SIGNS[b.sign].e]:'#e9e0ff').setDrawColor(INK).setLineWidth(2).roundedRect(x,554,170,54,14,14,'FD');
    T(t,x+12,573,{b:1,s:10.5});T(b?nameOf(b):'Needs a birth time',x+12,596,{f:'Li',s:!b||two?14:21});if(b&&!two)put(b.sign,x+142,581,46);
    T(b?(two?`It changed signs that day, so your birth time decides. ${SIGNS[b.sign].n}: ${SIGNS[b.sign].k}. ${SIGNS[b.alt].n}: ${SIGNS[b.alt].k}.`:SIGNS[b.sign][k]):'It changes about every two hours. If you find out your birth time, make a new chart to see it.',x+4,628,{s:11,w:164})});
  foot(1);

  // page 2: planets and elements
  D.addPage();head('My planets','#58d0ff');T('Each planet is in charge of a different part of life. The sign it’s in shows how you do that part.',306,106,{s:11,c:SOFT,a:'center'});
  c.bodies.forEach((b,i)=>{const y=134+i*53;put(b.n,66,y+4,46);T(`${b.n} in ${nameOf(b)}`,100,y,{f:'Li',s:15});if(b.house)T(`House ${b.house}`,568,y,{b:1,s:10.5,c:SOFT,a:'right'});T(lineOf(b,PLANETS[i])+(PLANETS[i].g?' Most people your age share it.':''),100,y+14,{s:10.5,w:468,lh:1.22})});
  const m=mixOf(c);T('My element mix',44,684,{f:'Li',s:20});
  Object.entries(m.m).forEach(([k,v],i)=>{const x=44+i*134;T(`${k[0].toUpperCase()+k.slice(1)}: ${v}`,x,703,{b:1,s:11.5});for(let j=0;j<Math.max(v,1);j++)D.setFillColor(v?EL[k]:'#ffffff').setDrawColor(INK).setLineWidth(1.2).circle(x+6+(j%8)*14.5,714+Math.floor(j/8)*13,5.4,'FD')});
  T(m.say,44,742,{s:10.5,w:524,lh:1.15});foot(2);

  // page 3: houses and notes
  D.addPage();head('My houses','#ff8cc6');let y;
  if(c.rise){T('Houses are twelve parts of life. A planet gives its house extra attention. Empty ones are totally normal.',306,106,{s:11,c:SOFT,a:'center'});
    HOUSES.forEach((t,i)=>{const s=mod(c.rise.sign+i,12),yy=128+i*33,who=c.bodies.filter(b=>b.house===i+1).map(b=>b.n);D.setFillColor(EL[SIGNS[s].e]).setDrawColor(INK).setLineWidth(1.5).circle(58,yy+4,12.5,'FD');T(String(i+1),58,yy+8.5,{f:'Li',s:13,a:'center'});T(SIGNS[s].n,82,yy+8,{f:'Li',s:13});T(t[0].toUpperCase()+t.slice(1),162,yy+8,{s:11});who.reverse().forEach((n,j)=>put(n,554-j*30,yy+4,28));if(i<11)line(44,yy+20.5,568,yy+20.5,'#dcd9f5')});y=556}
  else y=T('Your houses depend on your rising sign, so they need a birth time. If you find yours, go back to the site and make a new chart. Here’s some extra room to write in the meantime.',44,112,{s:12,w:524})+34;
  T('My notes',44,y,{f:'Li',s:20});
  for(const q of['The part that sounds the most like me:','The part that doesn’t sound like me at all:','Someone I want to compare charts with:']){y+=26;T(q,44,y,{b:1,s:11.5});y+=27;line(44,y,568,y);if(!c.rise){y+=28;line(44,y,568,y);y+=28;line(44,y,568,y);y+=14}}
  foot(3);

  // page 4: the same wheel to color in
  D.addPage();head('Color your sky','#ffffff');wheel(306,392,.88,true);
  T('Fire signs are usually red or orange, earth signs green, air signs yellow and water signs blue. Or make up your own!',306,690,{s:12,w:440,a:'center'});
  foot(4);return D.output('blob');
};
