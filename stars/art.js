// Original character art for the ten planets and twelve signs. Each one is drawn around 0,0 and fits in a 100 x 100 box.
{
const K='#1a1550',W='#ffffff',n=v=>+v.toFixed(1);
const C=(x,y,r,f,w=4)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"${w?` stroke="${K}" stroke-width="${w}"`:''}/>`;
const E=(x,y,a,b,f,w=4,t=0)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}"${w?` stroke="${K}" stroke-width="${w}"`:''}${t?` transform="rotate(${t} ${x} ${y})"`:''}/>`;
const P=(d,f,w=4)=>`<path d="${d}" fill="${f}" stroke="${K}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
const L=(d,w=4,c=K)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
const eyes=(x=13,y=-3,r=5,cx=0)=>[-1,1].map(s=>C(cx+s*x,y,r,K,0)+C(n(cx+s*x+r*.35),n(y-r*.4),n(r*.36),W,0)).join('');
const smile=(w=9,y=8,cx=0)=>L(`M${cx-w} ${y}Q${cx} ${y+w*1.1} ${cx+w} ${y}`);
const grin=(w=11,y=7,cx=0)=>P(`M${cx-w} ${y}H${cx+w}Q${cx+w-1} ${y+14} ${cx} ${y+14}Q${cx-w+1} ${y+14} ${cx-w} ${y}Z`,W,3.5);
const blush=(x=22,y=7,c='#ff9fb8',cx=0)=>E(cx-x,y,5,3.5,c,0)+E(cx+x,y,5,3.5,c,0);
const heart=(x,y,s,f)=>P(`M${x} ${y+s}C${x-s*1.7} ${y-s*.1} ${x-s} ${y-s*1.3} ${x} ${y-s*.4}C${x+s} ${y-s*1.3} ${x+s*1.7} ${y-s*.1} ${x} ${y+s}Z`,f,3);
const rays=(k,R,r,f)=>P('M'+Array.from({length:k*2},(_,i)=>{const a=i*Math.PI/k-Math.PI/2,q=i%2?r:R;return n(q*Math.cos(a))+' '+n(q*Math.sin(a))}).join('L')+'Z',f);
const band=(a,b,r,f)=>{const x=n(Math.sqrt(r*r-a*a)),z=n(Math.sqrt(r*r-b*b));return`<path d="M${-x} ${a}Q0 ${a+7} ${x} ${a}L${z} ${b}Q0 ${b+7} ${-z} ${b}Z" fill="${f}"/>`};
const ring=(r,f=K,w=4)=>`<circle cx="0" cy="0" r="${r}" fill="none" stroke="${f}" stroke-width="${w}"/>`;

const PL={
Sun:()=>rays(12,49,37,'#ff9a2e')+C(0,0,34,'#ffd43b')+eyes()+blush(22,7,'#ff9a5e')+grin(),
Moon:()=>C(0,0,37,'#fff3c4')+C(-20,-21,6,'#ecd998',0)+C(22,-16,4,'#ecd998',0)+C(19,24,6,'#ecd998',0)+L('M-20 -2Q-13 5 -6 -2M6 -2Q13 5 20 -2')+blush(24,9)+smile(6,12),
Mercury:()=>P('M-28 -14Q-46 -34 -49 -16Q-51 0 -30 4Z',W)+P('M28 -14Q46 -34 49 -16Q51 0 30 4Z',W)+C(0,0,34,'#c5b6f2')+C(-12,-24,5,'#a893e3',0)+C(17,-21,3.5,'#a893e3',0)+eyes(12,-3,5)+grin(10,7),
Venus:()=>C(0,2,36,'#ff8cc6')+eyes(13,0,5)+L('M-19 -5L-25 -9M19 -5L25 -9M-16 -8L-19 -13M16 -8L19 -13',3)+blush(23,11,'#ff5fa8')+smile(8,12)+heart(0,-35,9,'#ff4d6d'),
Mars:()=>C(0,0,37,'#ff5c4d')+C(-23,17,5,'#e03e35',0)+C(24,-20,5,'#e03e35',0)+eyes(13,-1,5)+L('M-22 -15L-7 -9M22 -15L7 -9',4.5)+grin(11,10),
Jupiter:()=>C(0,0,42,'#ffbd73',0)+band(-28,-17,42,'#f2803c')+band(-6,2,42,'#ffdcae')+band(17,27,42,'#f2803c')+E(25,24,8,5,'#d9462f',0)+ring(42)+eyes(15,-5,5.5)+grin(12,6),
Neptune:()=>P('M-26 -22Q-24 -46 -4 -42Q-10 -36 -4 -33Q4 -50 22 -40Q12 -36 16 -30Q30 -36 34 -24L24 -16Z','#8fe0ff')+C(0,3,35,'#4d8dff')+E(-12,21,9,3,'#8fbaff',0)+eyes(13,0,5)+blush(22,10,'#ff9fd0')+smile(9,10),
Pluto:()=>C(0,2,31,'#d9c2ff')+heart(12,20,8,'#fff3c4')+eyes(11,-4,6)+blush(20,6)+smile(5,6,-4)
};
const saturnBack=()=>`<g transform="rotate(-12)">${E(0,2,49,14,'#ff8cc6')}</g>`;
PL.Saturn=()=>saturnBack()+C(0,-2,30,'#ffd97a')+`<g transform="rotate(-12)">${P('M-30 2H-49A49 14 0 0 0 49 2H30A30 6 0 0 1 -30 2Z','#ff8cc6')}</g>`+eyes(11,-12,4.8)+smile(6,-6);
PL.Uranus=()=>`<g transform="rotate(38)">${E(0,2,49,11,'#ffd43b')}</g>`+C(0,-1,32,'#6fe8dd')+`<g transform="rotate(38)">${P('M-32 2H-49A49 11 0 0 0 49 2H32A32 5 0 0 1 -32 2Z','#ffd43b')}</g>`+`<g transform="rotate(8)">${eyes(10,-15,4.6,6)+L('M-3 -6Q6 1 15 -6',3.5)+P('M5 -3V1Q9 7 13 1V-5Z','#ff6f8f',2.5)}</g>`;

const claw=(x,y,s,f)=>`<g transform="translate(${x} ${y}) scale(${s} 1)">${P('M0 12Q-15 4 -10 -10Q-7 -17 1 -17L-1 -6L10 -14Q16 4 0 12Z',f)}</g>`;
const SG=[
()=>[-1,1].map(s=>C(s*29,-4,17,'#ffc861')+L(`M${s*29} 6A10 10 0 1 1 ${s*37} -5A6 6 0 1 1 ${s*28} -6`,3)).join('')+P('M-24 -12Q-26 40 0 42Q26 40 24 -12Z','#ffe9d1')+C(-14,-22,11,W)+C(14,-22,11,W)+C(0,-27,13,W)+C(0,-19,10,W,0)+eyes(10,3,4.6)+E(0,21,6,4.5,'#ff8fa3',3)+smile(6,29),
()=>P('M-22 -22Q-46 -22 -40 -44Q-30 -34 -14 -34Z','#fff3c4')+P('M22 -22Q46 -22 40 -44Q30 -34 14 -34Z','#fff3c4')+E(-34,-9,13,8,'#b8703f',4,18)+E(34,-9,13,8,'#b8703f',4,-18)+P('M-25 -20Q0 -38 25 -20L22 22H-22Z','#b8703f')+eyes(12,-5,5)+E(0,24,26,17,'#ffd0b5')+C(-9,20,3,K,0)+C(9,20,3,K,0)+smile(8,28),
()=>`<g transform="rotate(-9 -21 0)">${C(-20,2,25,'#ffd43b')+P('M-42 -10Q-38 -34 -16 -31Q2 -30 3 -10Q-18 -8 -24 -20Q-28 -10 -42 -10Z','#ff7a3d')+eyes(8,3,4,-21)+smile(6,11,-21)}</g><g transform="rotate(9 21 0)">${C(20,2,25,'#ffd43b')+P('M42 -10Q38 -34 16 -31Q-2 -30 -3 -10Q18 -8 24 -20Q28 -10 42 -10Z','#2fc4b2')+eyes(8,3,4,21)+smile(6,11,21)}</g>`,
()=>L('M-26 24L-38 34M-20 30L-28 42M26 24L38 34M20 30L28 42',5)+L('M-30 6L-37 -8M30 6L37 -8',6)+claw(-36,-19,1,'#ff5c4d')+claw(36,-19,-1,'#ff5c4d')+L('M-11 -6V-19M11 -6V-19',4)+E(0,14,34,22,'#ff5c4d')+C(-11,-20,8,W,3.5)+C(11,-20,8,W,3.5)+C(-10,-19,3.6,K,0)+C(10,-19,3.6,K,0)+blush(21,14,'#ffa294')+grin(11,11),
()=>Array.from({length:12},(_,i)=>C(n(33*Math.cos(i*Math.PI/6)),n(33*Math.sin(i*Math.PI/6)),13,'#ff8a2e')).join('')+C(0,0,34,'#ff8a2e',0)+C(-18,-22,8,'#ffd43b')+C(18,-22,8,'#ffd43b')+C(0,1,27,'#ffd43b')+eyes(10,-4,4.6)+P('M-5 6H5L0 12Z','#c2453a',3)+L('M0 12Q-4 19 -10 15M0 12Q4 19 10 15',3.5)+blush(18,8,'#ffa75e'),
()=>P('M-34 40Q-42 -38 0 -38Q42 -38 34 40Q0 30 -34 40Z','#6b3320')+C(0,2,27,'#d99a6c')+P('M-27 0Q-22 -24 2 -26Q26 -22 27 0Q8 -4 0 -16Q-10 -3 -27 0Z','#6b3320')+eyes(10,5,4.4)+blush(17,13,'#f27f78')+smile(6,14)+[[-24,-27,'#ff8cc6'],[0,-37,'#ffd43b'],[24,-27,'#ff8cc6']].map(([x,y,f])=>[0,1,2,3,4].map(i=>C(n(x+7*Math.sin(i*1.257)),n(y-7*Math.cos(i*1.257)),5,f,2.5)).join('')+C(x,y,4,W,2)).join(''),
()=>L('M0 -12V36',7)+P('M-20 44Q0 28 20 44Z','#ffd43b')+L('M-37 -16Q0 -28 37 -16',7)+L('M-37 -16L-48 12M-37 -16L-26 12M37 -16L26 12M37 -16L48 12',3)+P('M-50 12H-24Q-26 28 -37 28Q-48 28 -50 12Z','#ff8cc6')+P('M50 12H24Q26 28 37 28Q48 28 50 12Z','#6fe8dd')+C(0,-22,21,'#ffd43b')+eyes(8,-25,4)+smile(6,-17),
()=>L('M12 20Q48 26 40 -8Q36 -28 18 -28',15)+L('M12 20Q48 26 40 -8Q36 -28 18 -28',8,'#b06bff')+P('M22 -36L2 -30L20 -20Z','#ffd43b')+L('M-24 32L-32 42M-12 36L-16 46M4 36L4 46',4.5)+L('M-32 6L-38 -6',6)+claw(-38,-18,1,'#b06bff')+claw(-6,-20,-1,'#b06bff')+L('M-10 0V-10',6)+E(-8,18,29,21,'#b06bff')+eyes(10,13,4.8,-10)+smile(7,23,-10),
()=>L('M-24 -38Q40 -34 38 26',12)+L('M-24 -38Q40 -34 38 26',5,'#ff7a3d')+L('M-24 -38L38 26',2.5)+L('M-40 40L30 -30',9)+L('M-40 40L30 -30',3,'#fff3c4')+P('M44 -44L38 -18L18 -38Z','#ff5c4d')+P('M-32 32L-46 32L-50 46L-46 50L-32 46Z','#6fe8dd')+`<g transform="translate(-3 3) scale(.62)">${rays(5,46,27,'#ffd43b')+eyes(10,-3,6)+smile(8,7)}</g>`,
()=>P('M-8 -26Q-14 -48 -36 -46Q-24 -38 -22 -20Z','#a88b6a')+P('M8 -26Q14 -48 36 -46Q24 -38 22 -20Z','#a88b6a')+E(-33,-8,13,7,'#dfe6ff',4,20)+E(33,-8,13,7,'#dfe6ff',4,-20)+P('M-9 34Q-6 50 0 50Q6 50 9 34Z',W)+P('M-24 -20Q0 -36 24 -20Q22 10 15 30Q0 44 -15 30Q-22 10 -24 -20Z','#dfe6ff')+P('M-9 -28Q0 -14 9 -28Q0 -36 -9 -28Z',W,3)+eyes(12,-4,4.8)+E(0,20,7,5,'#ff8fa3',3)+smile(6,28),
()=>P('M-50 40Q-41 28 -32 36Q-22 28 -14 36Q-4 28 6 36Q16 28 26 36Q36 28 48 40V48H-50Z','#4da6ff')+P('M-20 -30Q-44 -22 -40 34L-26 32Q-30 -10 -14 -18Z','#4da6ff')+`<g transform="rotate(-24 6 -4)">${L('M30 -16Q50 -10 30 14',11)+L('M30 -16Q50 -10 30 14',4,'#ff8cc6')+P('M-12 -36H26L20 -24Q42 4 24 28H-10Q-28 4 -6 -24Z','#ff8cc6')+eyes(9,0,4.6,7)+blush(16,9,'#ff5fa8',7)+smile(6,8,7)}</g>`,
()=>[['#2fc4b2',-22,0],['#ff8a5c',22,180]].map(([f,y,t])=>`<g transform="translate(0 ${y}) ${t?'scale(-1 1)':''}">${P('M22 0L46 -16Q40 0 46 16Z',f)+P('M-10 -16Q4 -28 14 -13Z',f)+E(-8,0,35,18,f)+C(-26,-4,4.6,K,0)+C(-24.500,-6,1.700,W,0)+L('M-36 6Q-30 11 -25 6',3.500)+L('M-8 -8Q-2 0 -8 8M6 -8Q12 0 6 8',3)}</g>`).join('')
];
const bw=s=>s.replace(/fill="#(?!1a1550|ffffff)[0-9a-f]{6}"/g,'fill="#ffffff"').replace(/stroke="#(?!1a1550)[0-9a-f]{6}"/g,'stroke="#ffffff"');
const get=(k,plain)=>{const s=typeof k==='number'?SG[k]():PL[k]();return plain?bw(s):s};
const memo={};
window.ART={
  g:(k,x,y,size,plain)=>`<g transform="translate(${n(x)} ${n(y)}) scale(${(size/100).toFixed(3)})">${memo[k+!!plain]??=get(k,plain)}</g>`,
  svg:(k,plain,px=100)=>`<svg xmlns="http://www.w3.org/2000/svg" width="${px}" height="${px}" viewBox="-53 -53 106 106" aria-hidden="true">${get(k,plain)}</svg>`
};
}
