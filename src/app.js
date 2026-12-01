// ===== Safaa Safiyyah Number Land — game logic =====
const LOGO='icons/logo.webp';
const logoImg=(c='')=>`<img class="logo ${c}" src="${LOGO}" alt="The Safaa Safiyyah Publication">`;
const $app=document.getElementById('app');
const S={theme:null,level:null,view:'home',qs:[],i:0,stars:0};
let Q={};
const t=k=>UI[k];
const getTheme=id=>THEMES.find(x=>x.id===id);
const svgIcon=(k,c='')=>`<svg class="art ${c}" viewBox="0 0 100 100" aria-hidden="true"><g stroke="#4b2e83" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">${ART[k]()}</g></svg>`;
const star$=(on=true,c='')=>`<svg class="st ${c}" viewBox="0 0 100 100" aria-hidden="true"><g stroke="#4b2e83" stroke-width="5" stroke-linejoin="round">${star(50,52,46,20,on?Y:'#efe6fb')}</g></svg>`;
const store={get(k){try{return localStorage.getItem(k);}catch(e){return null;}},set(k,v){try{localStorage.setItem(k,v);}catch(e){}}};
const bestKey=(th,lv)=>`ssnl-${th}-${lv}`;
function render(html){ $app.innerHTML=`<div class="screen">${html}</div>`; window.scrollTo(0,0); }

// ---------- screens ----------
function showHome(){
  S.view='home';
  const cols=['#ff6fae','#9b6bd6','#ffb020','#3ec7b8','#ff8a3d'];let ci=0;
  const title=['Number','Land'].map(w=>`<span class="w">${w.split('').map(ch=>`<b style="color:${cols[ci++%5]}">${ch}</b>`).join('')}</span>`).join(' ');
  render(`<div class="home">
    <div class="mascot">${logoImg()}</div>
    <div class="brand1">Safaa Safiyyah</div>
    <h1 class="brand2">${title}</h1>
    <p class="sub">Maths fun for little learners</p>
    <div class="langs"><button class="btn big pink" data-a="play"><span>Let's Play!</span></button></div>
    <button class="btn small gold install" id="inst" data-a="install" hidden>Install app</button>
    <p class="iosnote" id="iosnote" hidden>To install: tap <b>Share</b>, then <b>Add to Home Screen</b></p></div>`);
  refreshInstall();
}
function topbar(title){
  return `<div class="topbar"><button class="back" data-a="back" aria-label="Back">‹</button><div class="ttl">${title}</div><span class="sp"></span></div>`;
}
function showThemes(){
  S.view='themes';
  const all=[...THEMES,{id:'mix',icon:'imix',col:'#ffd84d',name:t('mix')}];
  render(`${topbar(t('theme'))}<div class="grid">${all.map(x=>`<button class="card" style="--c:${x.col}" data-a="theme" data-v="${x.id}">${svgIcon(x.icon)}<span>${x.name}</span></button>`).join('')}</div>`);
}
function showLevels(){
  S.view='levels';
  const th=S.theme==='mix'?{icon:'imix',name:t('mix'),d:t('mixD')}:getTheme(S.theme);
  const lv=[['easy','pink',1],['mid','purple',2],['adv','gold',3]];
  render(`${topbar(t('level'))}
   <div class="lvhead">${svgIcon(th.icon,'sm')}<span>${th.name}</span></div>
   <div class="levels">${lv.map(([k,c,n])=>{const b=store.get(bestKey(S.theme,k));return `<button class="btn lv ${c}" data-a="level" data-v="${k}">
      <span class="stars">${[1,2,3].map(i=>star$(i<=n)).join('')}</span>
      <span class="lt">${t(k)}</span><span class="ld">${th.d[k]}</span>
      ${b!==null?`<span class="bst">${t('best')}: ${b}/10</span>`:''}</button>`;}).join('')}</div>`);
}

// ---------- game ----------
function startGame(){
  const ids=S.theme==='mix'?sample(TOPICIDS,10):Array.from({length:10},()=>S.theme);
  S.qs=ids; S.i=0; S.stars=0; nextQ();
}
function frame(inner){
  S.view='game';
  const n=S.qs.length;
  render(`<div class="topbar"><button class="back" data-a="back" aria-label="Back">‹</button>
    <div class="prog"><div class="bar"><i style="width:${(S.i/n)*100}%"></i></div><small>${t('q')} ${S.i+1} ${t('of')} ${n}</small></div>
    <div class="sc">${star$(true,'sm')}<b id="sc">${S.stars}</b></div></div>${inner}<div id="toast"></div>`);
}
function toast(msg,kind){
  const el=document.getElementById('toast'); if(!el)return;
  el.className=kind; el.innerHTML=`<span>${msg}</span>`;
  el.style.animation='none'; void el.offsetWidth; el.style.animation='';
}
function good(){
  if(Q.locked)return; Q.locked=true;
  if(Q.tries===0&&!Q.hinted)S.stars++;
  const sc=document.getElementById('sc'); if(sc)sc.textContent=S.stars;
  document.querySelector('.qvis')?.classList.add('yay');
  toast(pick(t('cheers')),'ok');
  setTimeout(()=>{S.i++;nextQ();},1300);
}
function reveal(text){
  Q.locked=true; toast(`${t('reveal')}: ${text}`,'no'); setTimeout(()=>{S.i++;nextQ();},2400);
}
function nextQ(){
  if(S.i>=S.qs.length)return showEnd();
  const sp=GEN[S.qs[S.i]](S.level); Q={sp,tries:0,hinted:false,locked:false,val:''};
  let ans='';
  if(sp.ui==='opts')ans=`<div class="opts ${sp.layout}">${sp.opts.map(o=>`<button class="opt ${sp.layout}" data-a="opt" data-v="${o.k}">${o.html}</button>`).join('')}</div>`;
  else if(sp.ui==='keypad')ans=`<div id="kdisp" class="kdisp"><span class="ph">?</span></div><div class="keys">${[1,2,3,4,5,6,7,8,9].map(n=>`<button class="key" data-a="key" data-v="${n}">${n}</button>`).join('')}<button class="key clr" data-a="key" data-v="del" aria-label="Clear">⌫</button><button class="key" data-a="key" data-v="0">0</button><button class="key go" data-a="go" aria-label="Check">✓</button></div>`;
  else if(sp.ui==='order'){
    Q.placed=[];Q.tiles=shuffle(sp.items).map((v,k)=>({v,k,used:false}));
    ans=`<div id="slots" class="slots"></div><div class="tiles num"></div>`;
  }
  else if(sp.ui==='letters'){
    const cs=Array.from(sp.word),idx=cs.map((c,i)=>/[a-z]/.test(c)?i:-1).filter(i=>i>=0),n=idx.length,nb=n<=4?1:n<=8?2:3;
    const blanks=shuffle(idx).slice(0,nb).sort((a,b)=>a-b),need=blanks.map(i=>cs[i]);
    const present=new Set(cs),extra=shuffle(Array.from('abcdefghijklmnopqrstuvwxyz').filter(a=>!present.has(a))).slice(0,3);
    Q.cs=cs;Q.blanks=blanks;Q.filled=new Set();Q.bubs=shuffle([...need,...extra]).map((l,k)=>({l,k,used:false}));
    ans=`<div id="wordline" class="wordline"></div><div class="bubs"></div>`;
  }
  else if(sp.ui==='typed'){
    Q.cs=Array.from(sp.word);Q.reveal=0;
    ans=`<div id="dash" class="dash"></div><input id="ans" class="ans" type="text" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="${t('ph')}">
     <div class="row"><button class="btn small purple" data-a="hint">${t('hint')}</button><button class="btn small pink" data-a="check">${t('check')} ✓</button></div>`;
  }
  frame(`<div class="prompt">${sp.prompt}</div><div class="qvis">${sp.vis||''}</div>${ans}`);
  if(sp.ui==='order')drawOrder();
  if(sp.ui==='letters')drawLetters();
  if(sp.ui==='typed'){drawDash();const inp=document.getElementById('ans');inp.addEventListener('keydown',e=>{if(e.key==='Enter')A.check();});setTimeout(()=>inp.focus(),50);}
}

// ----- choice answers -----
function optClick(v,el){
  if(Q.locked)return;
  if(String(v)===String(Q.sp.ans)){el.classList.add('ok');$app.querySelectorAll('.opt').forEach(b=>b.disabled=true);good();}
  else{Q.tries++;el.classList.add('bad');el.disabled=true;toast(t('try'),'no');}
}
// ----- keypad -----
function keyClick(v){
  if(Q.locked)return;
  Q.val=v==='del'?Q.val.slice(0,-1):(Q.val.length<2?Q.val+v:Q.val);
  document.getElementById('kdisp').innerHTML=Q.val?Q.val:'<span class="ph">?</span>';
}
function goClick(){
  if(Q.locked||!Q.val)return;
  const d=document.getElementById('kdisp');
  if(+Q.val===Q.sp.ans){d.classList.add('okk');good();return;}
  Q.tries++;d.classList.add('bad');setTimeout(()=>d.classList.remove('bad'),500);
  if(Q.tries>=3){reveal(Q.sp.ans);return;}
  Q.val='';d.innerHTML='<span class="ph">?</span>';toast(t('try'),'no');
}
// ----- order numbers -----
function drawOrder(){
  const n=Q.sp.items.length;
  document.getElementById('slots').innerHTML=Array.from({length:n},(_,i)=>`<div class="slot ${Q.placed[i]!==undefined?'f':''}">${Q.placed[i]!==undefined?Q.placed[i]:''}</div>`).join('');
  document.querySelector('.tiles').innerHTML=Q.tiles.map(x=>`<button class="tile" ${x.used?'disabled':''} data-a="tile" data-v="${x.k}">${x.v}</button>`).join('');
}
function tileClick(k,el){
  if(Q.locked)return;const tl=Q.tiles[+k];if(!tl||tl.used)return;
  if(tl.v===Q.sp.exp[Q.placed.length]){
    tl.used=true;Q.placed.push(tl.v);drawOrder();
    if(Q.placed.length===Q.sp.exp.length){document.getElementById('slots').classList.add('done');good();}
  }else{Q.tries++;el.classList.add('bad');toast(t('try'),'no');setTimeout(()=>el.classList.remove('bad'),500);}
}
// ----- missing letters -----
function drawLetters(){
  let out='',run='';const flush=()=>{if(run){out+=`<span class="run">${run}</span>`;run='';}};
  Q.cs.forEach((c,i)=>{if(Q.blanks.includes(i)&&!Q.filled.has(i)){flush();out+='<span class="blank"></span>';}else run+=c;});
  flush();
  const n=Q.cs.length,fs=n>7?` style="font-size:${Math.max(32,Math.floor(430/n))}px"`:'';
  const wl=document.getElementById('wordline');wl.innerHTML=out;wl.setAttribute('style',fs?fs.slice(8,-1):'');
  document.querySelector('.bubs').innerHTML=Q.bubs.map(b=>`<button class="bub" ${b.used?'disabled':''} data-a="bub" data-v="${b.k}">${b.l}</button>`).join('');
}
function bubClick(k,el){
  if(Q.locked)return;const b=Q.bubs[+k];if(!b||b.used)return;
  const pos=Q.blanks.find(i=>!Q.filled.has(i)&&Q.cs[i]===b.l);
  if(pos===undefined){Q.tries++;el.classList.add('bad');toast(t('try'),'no');setTimeout(()=>el.classList.remove('bad'),500);return;}
  Q.filled.add(pos);b.used=true;drawLetters();
  if(Q.blanks.every(i=>Q.filled.has(i))){document.getElementById('wordline').classList.add('done');good();}
}
// ----- typed word -----
function drawDash(){
  let r=0;const L=c=>/[a-z]/.test(c);
  document.getElementById('dash').innerHTML=Q.cs.map(c=>L(c)?(r++<Q.reveal?`<u class="f">${c}</u>`:'<u></u>'):'<em>-</em>').join('');
}
const norm=s=>s.toLowerCase().replace(/[^a-z]/g,'');
function checkTyped(){
  if(Q.locked)return;const inp=document.getElementById('ans'),v=norm(inp.value);if(!v)return;
  if(v===norm(Q.sp.word)){inp.classList.add('okk');inp.disabled=true;good();return;}
  Q.tries++;inp.classList.add('bad');setTimeout(()=>inp.classList.remove('bad'),500);
  if(Q.tries>=3){inp.disabled=true;Q.reveal=99;drawDash();reveal(Q.sp.word);}else toast(t('try'),'no');
}
function hintTyped(){
  if(Q.locked)return;Q.hinted=true;const total=Q.cs.filter(c=>/[a-z]/.test(c)).length;if(Q.reveal<total-1)Q.reveal++;drawDash();
}

// ---------- end ----------
function showEnd(){
  S.view='end';
  const n=S.qs.length,sc=S.stars,ratio=sc/n,big=ratio>=.8?3:ratio>=.5?2:1;
  const key=bestKey(S.theme,S.level),prev=+store.get(key)||0;if(sc>prev)store.set(key,String(sc));
  render(`<div class="end"><div class="mascot big">${logoImg()}</div>
   <div class="bigstars">${[1,2,3].map(i=>star$(i<=big,'xl')).join('')}</div>
   <h2>${t('end')[big-1]}</h2><div class="score">${sc} / ${n}</div>
   <div class="endbtns"><button class="btn big pink" data-a="again"><span>${t('again')}</span></button>
   <button class="btn big purple" data-a="themes"><span>${t('theme')}</span></button>
   <button class="btn big gold" data-a="home"><span>${t('home')}</span></button></div></div><div class="confetti"></div>`);
  const cf=document.querySelector('.confetti'),cols=['#ff6fae','#9b6bd6','#ffd84d','#5ed6c8','#ffa94d','#7cc8ff'];
  cf.innerHTML=Array.from({length:42},()=>`<i style="left:${Math.random()*100}%;background:${pick(cols)};animation-delay:${Math.random()*1.6}s;animation-duration:${2.6+Math.random()*2}s;transform:rotate(${Math.random()*360}deg)"></i>`).join('');
}

// ---------- install (PWA) ----------
let deferredPrompt=null;
const standalone=()=>window.matchMedia('(display-mode: standalone)').matches||window.navigator.standalone===true;
function refreshInstall(){
  const b=document.getElementById('inst'),n=document.getElementById('iosnote');if(!b||!n)return;
  if(standalone()){b.hidden=true;n.hidden=true;return;}
  b.hidden=!deferredPrompt;
  n.hidden=!(/iphone|ipad|ipod/i.test(navigator.userAgent)&&!window.MSStream&&deferredPrompt===null);
}
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredPrompt=e;refreshInstall();});
window.addEventListener('appinstalled',()=>{deferredPrompt=null;refreshInstall();});
async function doInstall(){
  if(!deferredPrompt)return;
  deferredPrompt.prompt();
  try{await deferredPrompt.userChoice;}catch(e){}
  deferredPrompt=null;refreshInstall();
}

// ---------- actions ----------
const A={
  play(){showThemes();},
  theme(v){S.theme=v;showLevels();},
  level(v){S.level=v;startGame();},
  back(){if(S.view==='levels')showThemes();else if(S.view==='themes')showHome();else if(S.view==='game')showLevels();else showHome();},
  home(){showHome();},themes(){showThemes();},again(){startGame();},
  opt(v,el){optClick(v,el);},key(v){keyClick(v);},go(){goClick();},
  bub(v,el){bubClick(v,el);},tile(v,el){tileClick(v,el);},
  check(){checkTyped();},hint(){hintTyped();},install(){doInstall();}
};
$app.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;A[b.dataset.a]?.(b.dataset.v,b);});
showHome();
