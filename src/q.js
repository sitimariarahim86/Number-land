// ===== Question generators — Safaa Safiyyah Number Land =====
const LV={easy:[1,10],mid:[11,30],adv:[31,50]};
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const pick=a=>a[Math.floor(Math.random()*a.length)];
const sample=(a,n)=>shuffle(a).slice(0,n);
const ONES=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'];
const TENS={20:'twenty',30:'thirty',40:'forty',50:'fifty'};
const NW=n=>n<20?ONES[n]:(n%10===0?TENS[n]:TENS[n-n%10]+'-'+ONES[n%10]);
const OO=['','first','second','third','fourth','fifth','sixth','seventh','eighth','ninth','tenth','eleventh','twelfth','thirteenth','fourteenth','fifteenth','sixteenth','seventeenth','eighteenth','nineteenth'];
const ORDW=n=>n<20?OO[n]:(n===20?'twentieth':n===30?'thirtieth':TENS[n-n%10]+'-'+OO[n%10]);
const ord=n=>{const m=n%100;if(m>=11&&m<=13)return n+'th';return n+({1:'st',2:'nd',3:'rd'}[n%10]||'th');};
const NAMES={apple:'apple',ball:'ball',balloon:'balloon',flower:'flower',fish:'fish',car:'car',book:'book',cupcake:'cupcake',duck:'duck',star:'star',watermelon:'watermelon',feather:'feather',pencil:'pencil',cup:'cup',gift:'box'};
const PLURAL={fish:'fish'};
const plu=(k,n)=>n===1?NAMES[k]:(PLURAL[k]||NAMES[k]+'s');
const COLS=[PK,Y,B,G,O,PU,TL];

// ----- drawing helpers -----
const art=(k,x,y,size)=>{const s=size/100;return `<g transform="translate(${x} ${y}) scale(${s})"><g stroke="${K}" stroke-width="${(2.3/s).toFixed(2)}" stroke-linejoin="round" stroke-linecap="round">${ART[k]()}</g></g>`;};
const shp=(nm,c,x,y,size)=>{const s=size/100;return `<g transform="translate(${x} ${y}) scale(${s})"><g stroke="${K}" stroke-width="${(2.8/s).toFixed(2)}" stroke-linejoin="round" stroke-linecap="round">${SH[nm](c)}</g></g>`;};
const sv=(vb,inner,cls='')=>`<svg class="${cls}" viewBox="${vb}" aria-hidden="true">${inner}</svg>`;
const txt=(x,y,s,t,f=K,a='')=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="${s}" fill="${f}" ${a}>${t}</text>`;
const tileN=(v,c='')=>`<div class="tl ${c}">${v}</div>`;
const ARR_R='<svg class="arr" viewBox="0 0 120 24" aria-hidden="true"><path d="M4 12L112 12M98 3L112 12L98 21" fill="none" stroke="#ff6fae" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const ARR_L='<svg class="arr" viewBox="0 0 120 24" aria-hidden="true"><path d="M116 12L8 12M22 3L8 12L22 21" fill="none" stroke="#ff6fae" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const dirbar=(label,left=false)=>`<div class="dirbar">${left?ARR_L:''}<span>${label}</span>${left?'':ARR_R}</div>`;
const arrowBar=(l1,l2)=>`<div class="dirbar two"><span>${l1}</span>${sv('0 0 120 24','<path d="M4 12L112 12M98 3L112 12L98 21" fill="none" stroke="#ff6fae" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>','arr')}<span>${l2}</span></div>`;
function numAns(ans,lv,lo,hi){
  if(lv==='adv')return {ui:'keypad',ans};
  const n=lv==='easy'?3:4,set=new Set([ans]);let g=0;
  if(lo===undefined){lo=lv==='easy'?0:5;hi=lv==='easy'?12:36;}
  while(set.size<n&&g++<300){const d=rnd(-4,4),v=ans+d;if(d&&v>=lo&&v<=hi)set.add(v);}
  return {ui:'opts',layout:'num',opts:shuffle([...set]).map(v=>({k:v,html:String(v)})),ans};
}
const trow=(items)=>`<div class="trow" style="--n:${items.length>7?Math.ceil(items.length/2):items.length}">${items.join('')}</div>`;
const qtile='<div class="tl q">?</div>';

const GEN={};
// 1 ---- number sequencing
GEN.seq=lv=>{
  const [lo,hi]=LV[lv],len=lv==='adv'?6:5,desc=lv!=='easy'&&Math.random()<.5;
  const s=desc?rnd(lo+len-1,hi):rnd(lo,hi-len+1);
  const arr=Array.from({length:len},(_,i)=>desc?s-i:s+i),h=rnd(1,len-2);
  return {prompt:'What number is missing?',vis:trow(arr.map((v,i)=>i===h?qtile:tileN(v)))+dirbar(desc?'counting down':'counting up'),...numAns(arr[h],lv)};
};
// 2 ---- shape patterns
const SHN=Object.keys(SH);
GEN.shapes=lv=>{
  const unitP=lv==='easy'?['AB']:lv==='mid'?['AAB','ABB','ABC']:['ABCD','AABB','ABBC','AABC'];
  const u=pick(unitP),letters=[...new Set(u)],shapes=sample(SHN,letters.length),cols=sample(COLS,letters.length);
  const tok={};letters.forEach((l,i)=>tok[l]={s:shapes[i],c:cols[i]});
  const ul=u.length,len=ul*2+(ul>2?0:1),seq=Array.from({length:len+1},(_,i)=>tok[u[i%ul]]);
  const ans=seq[len],show=seq.slice(0,len);
  const key=t=>t.s+t.c;let opts=[ans];
  const others=letters.map(l=>tok[l]).filter(t=>key(t)!==key(ans));
  shuffle(others).forEach(t=>{if(opts.length<(lv==='easy'?3:4)&&!opts.some(o=>key(o)===key(t)))opts.push(t);});
  let g=0;while(opts.length<(lv==='easy'?3:4)&&g++<100){const t=lv==='adv'&&Math.random()<.5?{s:ans.s,c:pick(COLS)}:{s:pick(SHN),c:pick(COLS)};if(!opts.some(o=>key(o)===key(t)))opts.push(t);}
  const cell=t=>sv('0 0 100 100',shp(t.s,t.c,0,0,100),'shp');
  return {prompt:'What comes next?',vis:trow(show.map(t=>`<div class="tl shape">${cell(t)}</div>`).concat(['<div class="tl shape q">?</div>']))+dirbar('keep going'),
    ui:'opts',layout:'shapes',opts:shuffle(opts).map(t=>({k:key(t),html:cell(t)})),ans:key(ans)};
};
// 3 ---- spelling for numbers
GEN.words=lv=>{
  const [lo,hi]=LV[lv],n=rnd(lv==='easy'?1:lo,hi),w=NW(n);
  const card=`<div class="numcard">${n}</div>`;
  if(lv==='easy'){
    const pool=new Set();for(let d=-3;d<=3;d++)if(d&&n+d>=1&&n+d<=12)pool.add(n+d);
    const conf={13:30,14:40,15:50,30:13,40:14,50:15};if(conf[n]&&conf[n]<=50)pool.add(conf[n]);
    const ds=sample([...pool],2);
    return {prompt:'Which word spells this number?',vis:card,ui:'opts',layout:'words',opts:shuffle([n,...ds]).map(v=>({k:v,html:NW(v)})),ans:n};
  }
  if(lv==='mid')return {prompt:'Tap the missing letters',vis:card,ui:'letters',word:w};
  return {prompt:'Type the number word',vis:card,ui:'typed',word:w};
};
// 4 ---- greater or smaller
GEN.greater=lv=>{
  const [lo,hi]=LV[lv];
  if(lv==='easy'){
    let a=rnd(lo,hi),b;do{b=rnd(lo,hi);}while(b===a);const big=Math.random()<.5;
    return {prompt:big?'Which number is greater?':'Which number is smaller?',vis:'',ui:'opts',layout:'cards',opts:[a,b].map(v=>({k:v,html:String(v)})),ans:big?Math.max(a,b):Math.min(a,b)};
  }
  if(lv==='mid'){
    const set=new Set();while(set.size<3)set.add(rnd(lo,hi));const arr=[...set],big=Math.random()<.5;
    return {prompt:big?'Which number is the greatest?':'Which number is the smallest?',vis:'',ui:'opts',layout:'cards',opts:arr.map(v=>({k:v,html:String(v)})),ans:big?Math.max(...arr):Math.min(...arr)};
  }
  const same=Math.random()<.15;let a=rnd(lo,hi),b=same?a:rnd(lo,hi);if(!same)while(b===a)b=rnd(lo,hi);
  const sign=a>b?'gt':a<b?'lt':'eq';
  return {prompt:'Which sign is correct?',vis:`<div class="cmp"><b>${a}</b><i>?</i><b>${b}</b></div>`,ui:'opts',layout:'signs',opts:[{k:'gt',html:'&gt;'},{k:'lt',html:'&lt;'},{k:'eq',html:'='}],ans:sign};
};
// 5 ---- more or less
GEN.more=lv=>{
  const more=Math.random()<.5;
  if(lv==='easy'){
    const item=pick(['apple','ball','flower','cupcake','duck','balloon','fish']);let a=rnd(1,10),b;do{b=rnd(1,10);}while(b===a);
    const grp=n=>sv('0 0 200 90',Array.from({length:n},(_,i)=>art(item,6+(i%5)*38,(i<5?4:46),34)).join(''),'grp');
    return {prompt:more?'Which group has MORE?':'Which group has LESS?',vis:'',ui:'opts',layout:'groups',opts:[a,b].map(n=>({k:n,html:grp(n)})),ans:more?Math.max(a,b):Math.min(a,b)};
  }
  const [lo,hi]=LV[lv];let m,d;
  if(more){d=rnd(2,lv==='mid'?6:9);m=rnd(lo,hi-d);}else{d=rnd(2,lv==='mid'?6:9);m=rnd(lo+d,hi);}
  const ans=more?m+d:m-d,col=more?'#2fa85a':'#ff6fae';
  const up=sv('0 0 40 40',more?`<path d="M20 34L20 8M8 20L20 8L32 20" fill="none" stroke="${col}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`:`<path d="M20 6L20 32M8 20L20 32L32 20" fill="none" stroke="${col}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`,'upd');
  return {prompt:more?'Find the number that is MORE':'Find the number that is LESS',vis:`<div class="stmt"><b class="d">${d}</b> ${more?'more':'less'} than <b>${m}</b> ${up}<i>?</i></div>`,...numAns(ans,lv,lv==='easy'?0:Math.max(1,lo-6),hi+6)};
};
// 6 ---- number patterns (repeating, no skip counting)
GEN.numpat=lv=>{
  const [lo,hi]=LV[lv];
  const unitP=lv==='easy'?['AB','AB','ABC']:lv==='mid'?['AAB','ABB','ABC','AB']:['ABCD','AABB','ABBC','ABC'];
  const u=pick(unitP),letters=[...new Set(u)],nums=sample(Array.from({length:hi-lo+1},(_,i)=>lo+i),letters.length),tok={};
  letters.forEach((l,i)=>tok[l]=nums[i]);
  const ul=u.length,len=ul*2+(ul>2?0:1),seq=Array.from({length:len+1},(_,i)=>tok[u[i%ul]]);
  return {prompt:'What number comes next?',vis:trow(seq.slice(0,len).map(v=>tileN(v)).concat([qtile]))+dirbar('the pattern repeats'),...numAns(seq[len],lv,Math.max(0,lo-2),hi+2)};
};
// 7 ---- ordinal numbers
GEN.ordinal=lv=>{
  const [lo,hi]=LV[lv];
  if(lv==='easy'){
    const k=rnd(1,10),cs=shuffle([PK,Y,B,G,O,PU,TL,PK,Y,B]);
    const orb=c=>sv('0 0 100 100',`<g stroke="${K}" stroke-width="3">${C(50,52,38,c)}${face(50,54,1.5)}</g>`,'shp');
    return {prompt:`Tap the ${ord(k)} one`,vis:`<div class="startnote">Count from here <svg class="arr" viewBox="0 0 120 24"><path d="M4 12L112 12M98 3L112 12L98 21" fill="none" stroke="#ff6fae" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg></div>`,ui:'opts',layout:'orbs',opts:cs.map((c,i)=>({k:i+1,html:orb(c)})),ans:k};
  }
  if(lv==='mid'){
    const n=rnd(lo,hi),set=new Set([n]);while(set.size<3){const v=rnd(lo,hi);set.add(v);}
    return {prompt:`Which one is the ${ORDW(n)}?`,vis:`<div class="numcard small">${ORDW(n)}</div>`,ui:'opts',layout:'num',opts:shuffle([...set]).map(v=>({k:v,html:ord(v)})),ans:n};
  }
  const before=Math.random()<.5,n=rnd(lo+1,hi-1),ans=before?n-1:n+1,set=new Set([ans]);
  while(set.size<3){const v=n+rnd(-3,3);if(v!==n&&v>=lo-1&&v<=hi+1)set.add(v);}
  return {prompt:`What comes ${before?'BEFORE':'AFTER'} ${ord(n)}?`,vis:`<div class="numcard small">${ord(n)}</div>`+dirbar(before?'before':'after',before),ui:'opts',layout:'num',opts:shuffle([...set]).map(v=>({k:v,html:ord(v)})),ans};
};
// 8 ---- arranging numbers
GEN.sort=lv=>{
  const [lo,hi]=LV[lv],cnt=lv==='easy'?4:lv==='mid'?5:6,asc=Math.random()<.5,set=new Set();
  while(set.size<cnt)set.add(rnd(lo,hi));const arr=[...set];
  const exp=arr.slice().sort((a,b)=>asc?a-b:b-a);
  return {prompt:asc?'Tap the numbers from smallest to biggest':'Tap the numbers from biggest to smallest',
    vis:`<div class="dirbar two big"><span>${asc?'smallest':'biggest'}</span>${sv('0 0 120 24','<path d="M4 12L112 12M98 3L112 12L98 21" fill="none" stroke="#ff6fae" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>','arr')}<span>${asc?'biggest':'smallest'}</span></div>`,ui:'order',items:arr,exp};
};
// 9 ---- even and odd
GEN.evenodd=lv=>{
  const [lo,hi]=LV[lv];
  if(lv==='mid'){
    const even=Math.random()<.5,want=even?0:1,ans=(()=>{let v;do{v=rnd(lo,hi);}while(v%2!==want);return v;})(),set=new Set([ans]);
    while(set.size<3){const v=rnd(lo,hi);if(v%2!==want)set.add(v);}
    return {prompt:even?'Which number is EVEN?':'Which number is ODD?',vis:'',ui:'opts',layout:'cards',opts:shuffle([...set]).map(v=>({k:v,html:String(v)})),ans};
  }
  const n=rnd(lo,hi);
  return {prompt:'Is this number even or odd?',vis:`<div class="numcard">${n}</div>`,ui:'opts',layout:'eo',opts:[{k:'even',html:'Even'},{k:'odd',html:'Odd'}],ans:n%2?'odd':'even'};
};
// 10 ---- time (o'clock)
const clockSvg=h=>{let t='';for(let i=1;i<=12;i++){const a=i*Math.PI/6;t+=`<text x="${(50+36*Math.sin(a)).toFixed(1)}" y="${(50-36*Math.cos(a)+3.8).toFixed(1)}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="11" fill="${K}">${i}</text>`;}
  const a=h*Math.PI/6;
  return `<svg class="clk" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="47" fill="#fff" stroke="${K}" stroke-width="3"/><circle cx="50" cy="50" r="43" fill="none" stroke="${LP}" stroke-width="2"/>${t}<line x1="50" y1="50" x2="50" y2="27" stroke="${PU}" stroke-width="3.4" stroke-linecap="round"/><line x1="50" y1="50" x2="${(50+18*Math.sin(a)).toFixed(1)}" y2="${(50-18*Math.cos(a)).toFixed(1)}" stroke="${PK}" stroke-width="5.4" stroke-linecap="round"/><circle cx="50" cy="50" r="4" fill="${K}"/></svg>`;};
const hr=h=>((h-1)%12+12)%12+1;
GEN.time=lv=>{
  const h=rnd(1,12),oc=x=>`${x} o'clock`;
  if(lv==='easy'){
    const set=new Set([h]);while(set.size<3)set.add(rnd(1,12));
    return {prompt:'What time is it?',vis:`<div class="clkbox">${clockSvg(h)}</div>`,ui:'opts',layout:'words',opts:shuffle([...set]).map(v=>({k:v,html:oc(v)})),ans:h};
  }
  if(lv==='mid'){
    const set=new Set([h]);while(set.size<3)set.add(rnd(1,12));
    return {prompt:`Which clock shows ${oc(h)}?`,vis:`<div class="numcard small">${oc(h)}</div>`,ui:'opts',layout:'clocks',opts:shuffle([...set]).map(v=>({k:v,html:clockSvg(v)})),ans:h};
  }
  const d=rnd(1,4),later=Math.random()<.6,ans=hr(later?h+d:h-d),set=new Set([ans]);
  while(set.size<4){const v=hr(h+rnd(-5,5));if(v!==h)set.add(v);}
  return {prompt:`What time is it ${d} hour${d>1?'s':''} ${later?'LATER':'BEFORE'}?`,vis:`<div class="clkbox">${clockSvg(h)}</div><div class="stmt">${later?'':''}<b>${d}</b> hour${d>1?'s':''} ${later?'later':'before'}</div>`,ui:'opts',layout:'words',opts:shuffle([...set]).map(v=>({k:v,html:oc(v)})),ans};
};
// 11 ---- length
const ribbon=(x,y,w,c)=>`<rect x="${x}" y="${y}" width="${w}" height="26" rx="13" fill="${c}" stroke="${K}" stroke-width="3"/><rect x="${x+10}" y="${y+6}" width="${Math.max(10,w-30)}" height="5" rx="2.5" fill="#fff" opacity=".5"/>`;
const clipRow=(x,y,u,n)=>Array.from({length:n},(_,i)=>{const cx=x+i*u;return `<rect x="${cx+3}" y="${y}" width="${u-6}" height="18" rx="9" fill="none" stroke="#7a4fc0" stroke-width="3.4"/><rect x="${cx+9}" y="${y+5}" width="${u-14}" height="8" rx="4" fill="none" stroke="#7a4fc0" stroke-width="2.6"/>`;}).join('');
const carRow=(x,y,u,n)=>Array.from({length:n},(_,i)=>art('car',x+i*u-3,y-4,u+6)).join('');
GEN.length=lv=>{
  if(lv==='easy'){
    const longer=Math.random()<.5,cs=sample([PK,B,Y,G,O,PU],2);let w1=rnd(90,340),w2;do{w2=rnd(90,340);}while(Math.abs(w1-w2)<45);
    const rb=(w,c)=>sv('0 0 380 36',ribbon(8,5,w,c),'rib');
    return {prompt:longer?'Tap the LONGER ribbon':'Tap the SHORTER ribbon',vis:'',ui:'opts',layout:'stack',opts:[{k:'a',html:rb(w1,cs[0])},{k:'b',html:rb(w2,cs[1])}],ans:(w1>w2)===longer?'a':'b'};
  }
  if(lv==='mid'){
    const n=rnd(2,10),u=34;
    return {prompt:'How many clips long is the ribbon?',vis:`<div class="scene">${sv('0 0 400 76',ribbon(20,6,n*u,pick([PK,B,G,O]))+clipRow(20,40,u,n))}</div>`,...numAns(n,'mid',1,12)};
  }
  const n1=rnd(2,8);let n2;do{n2=rnd(2,8);}while(n2===n1);const u=44,cs=sample([PK,B,G,O],2),big=Math.max(n1,n2);
  return {prompt:'How many cars longer is the longer ribbon?',vis:`<div class="scene">${sv('0 0 400 190',ribbon(20,6,n1*u,cs[0])+carRow(20,36,u,n1)+ribbon(20,100,n2*u,cs[1])+carRow(20,130,u,n2))}</div>`,ui:'keypad',ans:Math.abs(n1-n2)};
};
// 12 ---- weight (balance scale)
const WT={feather:1,pencil:2,cup:3,apple:4,ball:5,book:6,gift:7,watermelon:9};
function scaleSvg(l,r,heavy,small){
  const ang=heavy==='L'?-14:14,rad=ang*Math.PI/180,px=150,py=64,half=100;
  const lx=px-half*Math.cos(rad),ly=py-half*Math.sin(rad),rx=px+half*Math.cos(rad),ry=py+half*Math.sin(rad);
  const pan=(x,y,k)=>`<line x1="${x}" y1="${y}" x2="${x-30}" y2="${y+40}" stroke="${K}" stroke-width="2.6"/><line x1="${x}" y1="${y}" x2="${x+30}" y2="${y+40}" stroke="${K}" stroke-width="2.6"/><path d="M${x-40} ${y+40}Q${x} ${y+66} ${x+40} ${y+40}Z" fill="${TL}" stroke="${K}" stroke-width="3" stroke-linejoin="round"/>${art(k,x-26,y-10,52)}`;
  return sv('0 0 300 150',`<path d="M126 140L174 140L162 120L138 120Z" fill="${PU}" stroke="${K}" stroke-width="3" stroke-linejoin="round"/><rect x="144" y="64" width="12" height="62" fill="${LP}" stroke="${K}" stroke-width="3"/>${pan(lx,ly,l)}${pan(rx,ry,r)}<line x1="${lx}" y1="${ly}" x2="${rx}" y2="${ry}" stroke="${K}" stroke-width="8" stroke-linecap="round"/><line x1="${lx}" y1="${ly}" x2="${rx}" y2="${ry}" stroke="${Y}" stroke-width="3.4" stroke-linecap="round"/><circle cx="${px}" cy="${py}" r="9" fill="${Y}" stroke="${K}" stroke-width="3"/>`,small?'scl small':'scl');
}
const itemBtn=k=>sv('0 0 100 100',art(k,0,0,100),'wi')+`<span class="wn">${NAMES[k]}</span>`;
GEN.weight=lv=>{
  const keys=Object.keys(WT);
  if(lv==='adv'){
    const [lt,md,hv]=sample(keys,3).sort((a,b)=>WT[a]-WT[b]);
    const heavy=Math.random()<.5,sc=(hi,lo)=>{const hl=Math.random()<.5;return hl?scaleSvg(hi,lo,'L',true):scaleSvg(lo,hi,'R',true);};
    return {prompt:heavy?'Which one is the HEAVIEST?':'Which one is the LIGHTEST?',vis:`<div class="scales">${sc(hv,md)}${sc(md,lt)}</div>`,ui:'opts',layout:'items',opts:shuffle([lt,md,hv]).map(k=>({k,html:itemBtn(k)})),ans:heavy?hv:lt};
  }
  let a,b;do{[a,b]=sample(keys,2);}while(Math.abs(WT[a]-WT[b])<(lv==='easy'?4:2));
  const heavyAsk=lv==='easy'?true:Math.random()<.4,hv=WT[a]>WT[b]?a:b,lt=hv===a?b:a;
  const leftHeavy=Math.random()<.5,L=leftHeavy?hv:lt,R=leftHeavy?lt:hv;
  return {prompt:heavyAsk?'Which one is HEAVIER?':'Which one is LIGHTER?',vis:`<div class="scales">${scaleSvg(L,R,leftHeavy?'L':'R')}</div>`,ui:'opts',layout:'items2',opts:shuffle([a,b]).map(k=>({k,html:itemBtn(k)})),ans:heavyAsk?hv:lt};
};
// 13 ---- bar graphs
const BCOL=[PK,Y,B,G,O];
function barSvg(items,vals,ymax){
  const x0=44,y0=190,top=12,step=(y0-top)/ymax,n=items.length,slot=(330-x0)/n,bw=Math.min(52,slot*.58);
  let s='';
  for(let i=0;i<=ymax;i++){const y=y0-i*step;s+=`<line x1="${x0}" y1="${y}" x2="332" y2="${y}" stroke="${i?LP:K}" stroke-width="${i?1.6:3}"/>`+txt(28,y+5.5,16,i,K);}
  s+=`<line x1="${x0}" y1="${top-4}" x2="${x0}" y2="${y0}" stroke="${K}" stroke-width="3"/>`;
  items.forEach((k,i)=>{const cx=x0+slot*(i+.5),h=vals[i]*step;s+=`<rect x="${cx-bw/2}" y="${y0-h}" width="${bw}" height="${h}" rx="6" fill="${BCOL[i%5]}" stroke="${K}" stroke-width="3"/>`+art(k,cx-24,y0+6,48);});
  return sv('0 0 340 246',s,'bar');
}
GEN.bar=lv=>{
  const cnt=lv==='easy'?3:lv==='mid'?4:5,ymax=lv==='easy'?6:lv==='mid'?8:10;
  const items=sample(['apple','ball','flower','fish','car','cupcake','duck','book','balloon'],cnt);
  let vals;
  const gen=()=>Array.from({length:cnt},()=>rnd(1,ymax));
  const uniq=a=>new Set(a).size===a.length;
  do{vals=gen();}while(lv==='easy'&&!uniq(vals));
  const chart=`<div class="chart">${barSvg(items,vals,ymax)}</div>`;
  const mk=()=>{const t=lv==='easy'?pick(['most','least','count']):lv==='mid'?pick(['count','count','morethan','most','least']):pick(['morethan','total','fewer','morethan']);return t;};
  let t=mk(),guard=0;
  if(t==='most'||t==='least'){while(!(()=>{const m=t==='most'?Math.max(...vals):Math.min(...vals);return vals.filter(v=>v===m).length===1;})()&&guard++<200)vals=gen();}
  const ch=`<div class="chart">${barSvg(items,vals,ymax)}</div>`;
  if(t==='most'||t==='least'){
    const m=t==='most'?Math.max(...vals):Math.min(...vals),idx=vals.indexOf(m);
    return {prompt:t==='most'?'Which one has the MOST?':'Which one has the LEAST?',vis:ch,ui:'opts',layout:'items',opts:items.map(k=>({k,html:sv('0 0 100 100',art(k,0,0,100),'wi')})),ans:items[idx]};
  }
  if(t==='count'){const i=rnd(0,cnt-1);return {prompt:`How many ${plu(items[i],2)}?`,vis:ch,...numAns(vals[i],lv==='adv'?'mid':lv,0,ymax+3)};}
  const [i,j]=sample([...Array(cnt).keys()],2);
  if(t==='morethan'){
    if(vals[i]===vals[j]){vals[i]=Math.min(ymax,vals[j]+rnd(1,3));if(vals[i]===vals[j])vals[j]=Math.max(1,vals[i]-2);}
    const a=vals[i]>vals[j]?i:j,b=a===i?j:i,ch2=`<div class="chart">${barSvg(items,vals,ymax)}</div>`;
    return {prompt:`How many more ${plu(items[a],2)} than ${plu(items[b],2)}?`,vis:ch2,...numAns(vals[a]-vals[b],lv==='adv'?'adv':'mid',0,ymax)};
  }
  if(t==='fewer'){
    if(vals[i]===vals[j]){vals[i]=Math.min(ymax,vals[j]+rnd(1,3));if(vals[i]===vals[j])vals[j]=Math.max(1,vals[i]-2);}
    const a=vals[i]<vals[j]?i:j,b=a===i?j:i,ch2=`<div class="chart">${barSvg(items,vals,ymax)}</div>`;
    return {prompt:`How many fewer ${plu(items[a],2)} than ${plu(items[b],2)}?`,vis:ch2,ui:'keypad',ans:vals[b]-vals[a]};
  }
  return {prompt:`How many ${plu(items[i],2)} and ${plu(items[j],2)} altogether?`,vis:ch,ui:'keypad',ans:vals[i]+vals[j]};
};
// 14 ---- number bonds
GEN.bond=lv=>{
  const [lo,hi]=LV[lv],whole=rnd(lv==='easy'?2:lo,hi),p1=rnd(1,whole-1),p2=whole-p1,hid=Math.random()<.2?'w':Math.random()<.5?'a':'b';
  const nd=(x,y,v,c,h)=>h?`<circle cx="${x}" cy="${y}" r="38" fill="#fff" stroke="#ff6fae" stroke-width="5" stroke-dasharray="9 8"/>`+txt(x,y+14,44,'?','#ff6fae'):`<circle cx="${x}" cy="${y}" r="38" fill="${c}" stroke="${K}" stroke-width="4"/>`+txt(x,y+13,38,v,K);
  const svg_=sv('0 0 300 226',`<line x1="130" y1="82" x2="92" y2="130" stroke="${K}" stroke-width="5" stroke-linecap="round"/><line x1="170" y1="82" x2="208" y2="130" stroke="${K}" stroke-width="5" stroke-linecap="round"/>`+nd(150,46,whole,Y,hid==='w')+nd(78,170,p1,PK,hid==='a')+nd(222,170,p2,B,hid==='b'),'bond');
  const ans=hid==='w'?whole:hid==='a'?p1:p2;
  return {prompt:hid==='w'?'Put the two parts together':'Find the missing part',vis:`<div class="chart">${svg_}</div>`,...numAns(ans,lv,lv==='easy'?0:Math.max(1,lo-8),hi)};
};
// 15 ---- story sums
const GIRLS=['Safaa','Safiyyah','Aisha','Hana','Maryam','Zara','Amina'],BOYS=['Amir','Ali','Yusuf','Omar','Adam','Hamza','Zayd'];
GEN.story=lv=>{
  const [lo,hi]=LV[lv],item=pick(['apple','ball','balloon','flower','fish','car','book','cupcake','duck']);
  const girl=Math.random()<.5,n1=pick(girl?GIRLS:BOYS),n2=pick(Math.random()<.5?GIRLS:BOYS),pr=girl?'She':'He';
  const kind=pick(['join','together','take','take']);
  let a,b,ans;
  if(kind==='join'||kind==='together'){
    if(lv==='easy'){a=rnd(1,8);b=rnd(1,10-a);}else if(lv==='mid'){a=rnd(5,24);b=rnd(Math.max(2,11-a),30-a);}else{a=rnd(12,40);b=rnd(Math.max(3,31-a),50-a);}
    ans=a+b;
  }else{
    if(lv==='easy'){a=rnd(3,10);b=rnd(1,a-1);}else if(lv==='mid'){a=rnd(12,30);b=rnd(2,Math.min(a-1,15));}else{a=rnd(31,50);b=rnd(3,Math.min(a-1,25));}
    ans=a-b;
  }
  let n2b=n2;while(n2b===n1)n2b=pick(BOYS.concat(GIRLS));
  const t=kind==='join'?`${n1} has <b>${a}</b> ${plu(item,a)}. ${pr} gets <b>${b}</b> more. How many ${plu(item,2)} does ${n1} have now?`
    :kind==='together'?`${n1} has <b>${a}</b> ${plu(item,a)}. ${n2b} has <b>${b}</b> ${plu(item,b)}. How many ${plu(item,2)} do they have altogether?`
    :`${n1} has <b>${a}</b> ${plu(item,a)}. ${pr} gives <b>${b}</b> to ${n2b}. How many ${plu(item,2)} are left?`;
  let pic;
  if(lv==='easy'){
    const sm=(n,fade)=>Array.from({length:n},(_,i)=>art(item,i*34,0,32)).join('');
    if(kind==='take')pic=sv(`0 0 ${a*34} 36`,Array.from({length:a},(_,i)=>`<g opacity="${i>=a-b?.28:1}">${art(item,i*34,2,32)}</g>`).join(''),'row');
    else pic=sv(`0 0 ${a*34+(b?b*34+16:0)} 36`,Array.from({length:a},(_,i)=>art(item,i*34,2,32)).join('')+Array.from({length:b},(_,i)=>art(item,(a)*34+10+i*34,2,32)).join('')+txt(a*34+4,27,28,'+',PU),'row');
    pic=`<div class="pic-row">${pic}</div>`;
  } else pic=`<div class="story-pic">${sv('0 0 100 100',art(item,0,0,100),'art')}</div>`;
  return {prompt:'Read and solve',vis:`${pic}<div class="storytxt">${t}</div>`,...numAns(ans,lv,lv==='easy'?0:Math.max(1,lo-8),hi+4)};
};
const TOPICIDS=['seq','shapes','words','greater','more','numpat','ordinal','sort','evenodd','time','length','weight','bar','bond','story'];
