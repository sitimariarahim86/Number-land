// ===== Original illustrations (drawn with code) — Safaa Safiyyah Word Wonderland =====
const K='#4b2e83',W='#ffffff',PK='#ff8fc7',LPK='#ffd3ea',PU='#9b6bd6',LP='#e3d3ff',Y='#ffd84d',O='#ffa94d',G='#86d67a',DG='#3fa65a',B='#7cc8ff',DB='#4f8fd8',BR='#b07a4a',DBR='#7b4f2c',SK='#f7cfa6',RD='#ff6b6b',GR='#cfcfdc',DGR='#8c8ca3',TL='#5ed6c8',CR='#fff3d6',INK='#2d1b4e';
const NS='stroke="none"';
const C=(x,y,r,f,a='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${a}/>`;
const E=(x,y,rx,ry,f,a='')=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${a}/>`;
const R=(x,y,w,h,f,rx=0,a='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" ${a}/>`;
const P=(d,f='none',a='')=>`<path d="${d}" fill="${f}" ${a}/>`;
const Ln=(x1,y1,x2,y2,a='')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" ${a}/>`;
const eyes=(a,b,y,r=3.4)=>[a,b].map(x=>C(x,y,r,INK,NS)+C(x+r*.3,y-r*.35,r*.36,W,NS)).join('');
const smile=(x,y,w,a='')=>P(`M${x-w} ${y}Q${x} ${y+w*.9} ${x+w} ${y}`,'none',a);
const blush=(a,b,y)=>E(a,y,4.5,3,PK,'stroke="none" opacity=".55"')+E(b,y,4.5,3,PK,'stroke="none" opacity=".55"');
const T=(x,y,s,inner)=>`<g transform="translate(${x} ${y}) scale(${s})">${inner}</g>`;
const rot=(a,cx,cy,inner)=>`<g transform="rotate(${a} ${cx} ${cy})">${inner}</g>`;
// union of circles: outline first, then fill (no inner lines)
const blob=(items,f)=>items.map(i=>C(i[0],i[1],i[2],f,'stroke-width="5"')).join('')+items.map(i=>C(i[0],i[1],i[2],f,NS)).join('');
const star=(cx,cy,R1,r1,f=Y,a='')=>{let p=[];for(let i=0;i<10;i++){const ang=-Math.PI/2+i*Math.PI/5,r=i%2?r1:R1;p.push((cx+r*Math.cos(ang)).toFixed(1)+' '+(cy+r*Math.sin(ang)).toFixed(1));}return P('M'+p.join('L')+'Z',f,a);};
const ART={};

// ---------- BODY PARTS ----------
// ===== Number Land illustrations (all drawn in code, original) =====
const face=(x,y,s=1)=>eyes(x-8*s,x+8*s,y,3*s)+P(`M${x-4*s} ${y+6*s}Q${x} ${y+10*s} ${x+4*s} ${y+6*s}`,'none','stroke-width="2"');
// ---------- OBJECTS (story sums, weights) ----------
ART.apple=()=>P('M50 30Q20 22 16 54Q14 84 40 90Q50 94 60 90Q86 84 84 54Q80 22 50 30Z',RD)+P('M50 30Q48 18 56 10','none','stroke="#7b4f2c" stroke-width="4"')+P('M54 22Q70 8 82 20Q66 32 54 22Z',G)+E(34,50,6,10,'#ff9a9a','stroke="none" transform="rotate(20 34 50)"');
ART.ball=()=>C(50,50,38,PK)+P('M50 12Q30 50 50 88','none')+P('M12 50Q50 70 88 50','none')+P('M18 28Q50 44 82 28','none')+C(36,32,5,W,'stroke="none" opacity=".6"');
ART.balloon=()=>P('M50 8Q18 10 20 44Q22 68 50 78Q78 68 80 44Q82 10 50 8Z',PK)+P('M44 78L50 86L56 78Z',PK)+P('M50 86Q40 92 52 98','none','stroke-width="2.5"')+E(36,32,6,10,W,'stroke="none" opacity=".6" transform="rotate(20 36 32)"');
ART.flower=()=>[0,72,144,216,288].map(a=>rot(a,50,42,E(50,22,13,17,PK))).join('')+C(50,42,12,Y)+P('M50 56L50 94','none','stroke="#3fa65a" stroke-width="5"')+P('M50 80Q66 70 76 76Q66 90 50 80Z',G);
ART.fish=()=>P('M78 50L96 32L96 68Z',O)+E(46,50,36,24,B)+P('M30 50Q46 40 62 50','none','stroke-width="2"')+eyes(32,32,46,3.6)+P('M24 58Q28 62 32 58','none','stroke-width="2.2"')+P('M52 30Q62 20 68 34','none');
ART.car=()=>P('M8 62L8 50Q8 44 16 44L28 44L38 28Q40 26 44 26L64 26Q68 26 70 29L80 44L88 46Q94 48 94 54L94 62Z',PK)+P('M36 44L44 32L62 32L72 44Z',LP,'stroke-width="2.2"')+C(28,66,11,K)+C(28,66,4.5,W,NS)+C(74,66,11,K)+C(74,66,4.5,W,NS);
ART.book=()=>R(14,18,72,66,PU,8)+R(22,18,64,60,'#fff',4,'stroke-width="2.4"')+R(14,18,12,66,'#7a4fc0',6)+P('M36 36L74 36M36 48L74 48M36 60L62 60','none','stroke="#cdb4f6" stroke-width="4"');
ART.cupcake=()=>P('M24 56L32 92L68 92L76 56Z',Y)+P('M38 58L42 92M50 58L50 92M62 58L58 92','none','stroke-width="1.8"')+P('M20 56Q14 36 34 34Q36 14 52 18Q70 12 70 34Q88 36 80 56Z',PK)+C(50,20,6,RD);
ART.duck=()=>E(46,68,34,22,Y)+C(60,36,22,Y)+P('M76 36L94 42L76 48Z',O)+eyes(64,64,32,3.4)+P('M20 62Q14 46 28 52','none')+P('M30 70Q46 80 62 68','none','stroke-width="2"')+blush(0,64,42);
ART.star=()=>star(50,52,44,19,Y)+face(50,52,1);
ART.watermelon=()=>P('M8 40Q50 112 92 40Z',DG)+P('M16 42Q50 100 84 42Z',RD)+P('M8 40L92 40','none','stroke="#fff" stroke-width="3"')+[[34,56],[50,66],[66,56],[50,50]].map(p=>E(p[0],p[1],2.6,4,K,NS)).join('');
ART.feather=()=>P('M20 86Q10 40 56 14Q92 8 88 36Q80 76 24 88','#cde9ff')+P('M20 88L74 30','none','stroke-width="2.6"')+P('M40 66L58 62M50 52L70 46M32 76L46 74','none','stroke-width="2"');
ART.pencil=()=>rot(40,50,50,R(40,6,20,66,Y,3)+P('M40 72L60 72L50 94Z',SK)+P('M45 86L55 86L50 94Z',K,NS)+R(40,6,20,12,PK,3)+Ln(50,18,50,72,'stroke-width="1.8"'));
ART.cup=()=>P('M20 24L28 86Q50 96 72 86L80 24Z',TL)+P('M80 36Q98 36 92 58Q88 68 76 66','none','stroke-width="5"')+E(50,24,30,7,'#9ef0e6')+P('M30 50Q50 58 70 50','none','stroke="#fff" stroke-width="3"');
ART.gift=()=>R(14,38,72,52,PK,6)+R(10,26,80,16,PU,5)+R(44,26,12,64,Y,0,'stroke-width="2.4"')+P('M50 26Q30 6 26 22Q30 28 50 26Q70 28 74 22Q70 6 50 26Z',Y);
ART.clip=()=>P('M30 62L30 30Q30 14 46 14Q62 14 62 30L62 70Q62 82 50 82Q38 82 38 70L38 36','none','stroke="#7a4fc0" stroke-width="7"');
ART.cube=()=>R(18,28,64,64,B,10)+P('M30 44L70 44','none','stroke="#fff" stroke-width="4"');
ART.kite=()=>P('M50 6L82 38L50 74L18 38Z',PK)+P('M50 6L50 74M18 38L82 38','none','stroke-width="2"')+P('M50 74Q40 84 52 90Q60 94 56 100','none','stroke-width="2.4"')+P('M44 84L50 82L52 90Z',Y,'stroke-width="2"');
// ---------- TOPIC ICONS ----------
const numTile=(x,y,s,txt,f,rotA=0)=>`<g transform="rotate(${rotA} ${x+s/2} ${y+s/2})">${R(x,y,s,s,f,10)}<text x="${x+s/2}" y="${y+s*0.74}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="${s*0.7}" fill="${K}" stroke="none">${txt}</text></g>`;
ART.iseq=()=>numTile(6,34,28,'1',LPK,-6)+numTile(36,34,28,'2',Y)+numTile(66,34,28,'3',B,6)+P('M20 82L80 82M72 76L82 82L72 88','none','stroke="#ff6fae" stroke-width="4"');
ART.ishape=()=>C(22,50,15,PK)+P('M50 34L66 66L34 66Z',Y)+R(70,36,26,26,TL,5);
ART.iword=()=>R(8,26,84,48,'#fff',12)+`<text x="50" y="62" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="30" fill="${PU}" stroke="none">one</text>`+P('M20 82L80 82','none','stroke="#ff8fc7" stroke-width="4"');
ART.igreat=()=>`<text x="50" y="76" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="76" fill="${PK}" stroke="${K}" stroke-width="3" paint-order="stroke">&gt;</text>`+star(20,24,12,5,Y,'stroke-width="2"')+C(82,24,6,B);
ART.imore=()=>C(30,36,15,PK)+C(30,70,15,PK)+C(70,36,15,B)+C(70,70,15,B)+C(52,52,8,W,NS)+`<text x="50" y="58" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="22" fill="${K}" stroke="none"></text>`;
ART.ipat=()=>numTile(4,32,28,'2',PK)+numTile(36,32,28,'5',Y)+numTile(68,32,28,'2',PK)+P('M20 82L80 82M72 76L82 82L72 88','none','stroke="#9b6bd6" stroke-width="4"');
ART.iord=()=>[0,1,2,3].map(i=>C(18+i*21,56-i*2,9,[PK,Y,B,G][i])).join('')+`<text x="50" y="34" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="26" fill="${K}" stroke="none">1st</text>`+P('M10 76L90 76','none','stroke-width="3"');
ART.isort=()=>R(10,58,16,30,PK,4)+R(34,44,16,44,Y,4)+R(58,28,16,60,B,4)+P('M8 20L86 20M76 12L88 20L76 28','none','stroke="#9b6bd6" stroke-width="4.5"');
ART.ieo=()=>C(30,50,24,PK)+C(70,50,24,B)+`<text x="30" y="60" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="30" fill="${K}" stroke="none">2</text><text x="70" y="60" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="30" fill="${K}" stroke="none">3</text>`;
ART.iclock=()=>C(50,50,40,'#fff')+C(50,50,3.5,K)+P('M50 50L50 24','none','stroke-width="5"')+P('M50 50L68 50','none','stroke-width="5"')+[0,3,6,9].map(h=>{const a=h*Math.PI/6;return C(50+32*Math.sin(a),50-32*Math.cos(a),2.4,K,NS);}).join('');
ART.ilen=()=>R(8,34,84,26,Y,6)+[22,38,54,70,86].map(x=>Ln(x,34,x,46,'stroke-width="3"')).join('')+P('M10 78L90 78M18 72L8 78L18 84M82 72L92 78L82 84','none','stroke="#ff6fae" stroke-width="3.6"');
ART.iscale=()=>P('M50 84L50 28','none','stroke-width="5"')+P('M30 90L70 90','none','stroke-width="6"')+P('M14 36L86 24','none','stroke-width="5"')+P('M8 40L34 40L30 56Q20 62 12 56Z',PK)+P('M70 28L96 28L92 44Q82 50 74 44Z',B)+C(50,26,6,Y);
ART.ibar=()=>P('M12 12L12 88L92 88','none','stroke-width="4"')+R(22,56,14,32,PK,3)+R(42,30,14,58,Y,3)+R(62,44,14,44,B,3);
ART.ibond=()=>C(50,26,17,Y)+C(26,74,17,PK)+C(74,74,17,B)+P('M42 40L32 58M58 40L68 58','none','stroke-width="3.5"');
ART.istory=()=>R(14,14,72,72,'#fff',12)+P('M30 36L70 36M30 50L70 50M30 64L56 64','none','stroke="#cdb4f6" stroke-width="5"')+C(76,76,16,PK)+`<text x="76" y="86" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="26" fill="#fff" stroke="none">+</text>`;
ART.imix=()=>star(50,52,46,20,Y)+face(50,50,1.2)+blush(34,66,62);
// ---------- shape pieces for patterns (drawn centred in 100x100) ----------
const SH={
 circle:c=>C(50,50,32,c),
 square:c=>R(20,20,60,60,c,8),
 triangle:c=>P('M50 14L88 82L12 82Z',c),
 star:c=>star(50,52,42,18,c),
 heart:c=>P('M50 86Q10 56 12 34Q14 14 32 14Q46 14 50 30Q54 14 68 14Q86 14 88 34Q90 56 50 86Z',c),
 diamond:c=>P('M50 10L86 50L50 90L14 50Z',c),
 hexagon:c=>P('M50 10L84 30L84 70L50 90L16 70L16 30Z',c),
 oval:c=>E(50,50,40,26,c)
};
