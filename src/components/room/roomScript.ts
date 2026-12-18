/* eslint-disable */
// @ts-nocheck
// Brings the room to life: time of day in Colombo, the screen, light, parallax. Ported from the approved preview.
export function initRoom(root: HTMLElement, go: (href: string) => void): () => void {
const __timers=[];const __si=(f,t)=>{const id=setInterval(f,t);__timers.push(id);return id};

const still=typeof matchMedia!=='function'||matchMedia('(prefers-reduced-motion: reduce)').matches;
const S=root.querySelector('[data-stage]');
/* shelf books */
const BK=[['Argus','#a8c8ff','#06305f',92,1],['DeepLens','#b6f2c3','#0b3a1c',78],['Hush','#f8d8fe','#3b1a42',70],['QR','#ffd97a','#3d2c00',84],['Auto typer','#ffb68f','#4a1d05',88],['Life Hub','#d9e3f8','#1c2740',94],['Helios','#c9b8ff','#2a1a5c',74],['Tracker','#ffb4ab','#690005',80],['Cashly','#b6f2c3','#0b3a1c',68]];
const sh=root.querySelector('.shelf');BK.forEach((b,i)=>{const d=document.createElement('span');d.className='bk';d.style.cssText=`height:${b[3]}%;width:${2.6+(i%3)*.5}cqw;background:${b[1]};color:${b[2]}`+(i===BK.length-1?';rotate:10deg;transform-origin:bottom left;margin-left:.6cqw':'');d.innerHTML=`<span>${b[0]}</span>`+(b[4]?'<i class="rib"></i>':'');sh.appendChild(d)});
/* stars */
const win=root.querySelector('.win');for(let i=0;i<14;i++){const s=document.createElement('span');s.className='star';s.style.left=(5+((i*37)%90))+'%';s.style.top=(5+((i*23)%55))+'%';s.style.animationDelay=(-i*.4)+'s';win.appendChild(s)}
/* calendar */
const now=new Date();root.querySelector('[data-mon]').textContent=now.toLocaleString('en-GB',{month:'short',timeZone:'Asia/Colombo'});root.querySelector('[data-day]').textContent=now.toLocaleString('en-GB',{day:'numeric',timeZone:'Asia/Colombo'});
/* modes */
const cHour=()=>+new Intl.DateTimeFormat('en-GB',{hour:'numeric',hourCycle:'h23',timeZone:'Asia/Colombo'}).format(new Date());
const cDay=()=>new Intl.DateTimeFormat('en-GB',{weekday:'short',timeZone:'Asia/Colombo'}).format(new Date());
const tm=()=>new Intl.DateTimeFormat('en-US',{hour:'numeric',minute:'2-digit',timeZone:'Asia/Colombo'}).format(new Date()).toLowerCase();
const M={
 morning:{h:7.5,cls:'',sky:'#f2c59b',hill:'#3f7a4f',st:'<b>Morning coffee</b>Reading before work',scr:'morning'},
 work:{h:13,cls:'work',sky:'#8fb6e8',hill:'#2f7a47',st:'<b>At work</b>Back at the desk at 7 pm',scr:'lock'},
 evening:{h:20,cls:'',sky:'#3b3f6e',hill:'#24394a',st:'<b>At the desk</b>Building Argus',scr:'dash'},
 gaming:{h:21,cls:'',sky:'#2a2450',hill:'#1c2a3a',st:'<b>Gaming</b>A few rounds before bed',scr:'game'},
 night:{h:2,cls:'night',sky:'#0e1426',hill:'#121c28',st:'<b>Asleep</b>Leave a note in the tray',scr:'off'}};
const CG=()=>{let h='';for(let i=0;i<72;i++){const r=(i*7919)%11;h+='<i style="--l:'+(r<3?0:r<6?1:r<9?2:3)+';animation-delay:'+(i*18)+'ms"></i>'}return h};
const SCR={
 dash:()=>'<div class="dash"><div class="dh"><span class="k">argus</span><span class="mu">this week</span><span class="live"><i></i>live</span></div><svg class="spark" viewBox="0 0 100 28" preserveAspectRatio="none"><path d="M0 24 L10 21 L20 23 L30 14 L40 17 L50 9 L60 12 L70 6 L80 8 L90 3 L100 5"/></svg><div class="cg">'+CG()+'</div><div class="ok">phone app 1.12 released</div></div>',
 morning:()=>'<div class="dash"><div class="dh"><span class="k">reading list</span><span class="mu">morning</span></div><div class="rl"><i style="width:90%"></i><i style="width:70%"></i><i style="width:82%"></i><i style="width:55%"></i></div><div class="mu">3 saved articles</div></div>',
 lock:()=>'<div class="lock"><b>'+tm().replace(/ ?[ap]m/,'')+'</b><span>Locked</span></div>',
 off:()=>'<div class="lock off"><span>Sleeping</span></div>'};
const DATE=()=>new Intl.DateTimeFormat('en-GB',{weekday:'long',day:'numeric',month:'long',timeZone:'Asia/Colombo'}).format(new Date());
const WALL='<span class="wall2"><i style="left:30%;top:-40%;width:90%;height:150%"></i><i style="left:-30%;top:40%;width:80%;height:110%"></i></span>';
const LOCK=(dim)=>'<span class="'+(dim?'dimS':'')+'" style="position:absolute;inset:0">'+WALL+'<span class="lockT">'+tm().replace(/ ?[ap]m/,'')+'</span><span class="lockD">'+DATE()+'</span><span class="lockW">'+(dim?'Asleep · back tomorrow':'At work · back at 7 pm')+'</span></span>';
const CODE=()=>{const C=['#a8c8ff','#f8d8fe','#b6f2c3','#ffd97a','#8e909c'];let h='<span class="code">';for(let i=0;i<9;i++){h+='<div><em>'+(i+1)+'</em><b style="width:'+(i%3)*1.2+'cqw"></b>';for(let j=0;j<1+(i*5)%3;j++)h+='<b style="width:'+(1.2+((i+j)*7)%4)+'cqw;background:'+C[(i+j)%5]+'"></b>';if(i===6)h+='<span class="cur"></span>';h+='</div>'}return h+'</span>'};
const ED=()=>'<span class="amap"><span class="mp"><svg viewBox="0 0 100 60" preserveAspectRatio="none"><path class="riv" d="M-5 48 C 20 40, 30 56, 55 44 S 90 30, 105 36"/><g class="sts"><path d="M0 14 H100"/><path d="M0 30 H100"/><path d="M18 0 V60"/><path d="M46 0 V60"/><path d="M74 0 V60"/><path d="M0 52 L40 0"/></g><rect class="park" x="50" y="16" width="20" height="11" rx="2"/><rect class="park" x="4" y="34" width="12" height="9" rx="2"/><path class="rt" d="M12 50 L18 30 L46 30 L46 14 L70 14"/></svg><span class="me"></span><span class="pin"><i></i></span><span class="tagm">Home</span><span class="mv"></span></span><span class="ap"><b class="ah">Argus</b><span class="ac"><i class="g"></i>Phone · at home<small>82%</small></span><span class="ac"><i class="g"></i>Desktop · online</span><span class="ac"><i class="b"></i>Network · safe</span><span class="ac"><i class="p"></i>3 jobs running<svg viewBox="0 0 40 10" preserveAspectRatio="none"><path d="M0 8 L6 6 L12 7 L18 3 L24 5 L30 2 L40 4"/></svg></span></span></span>';
const GAME=()=>'<span class="race"><span class="sk1"></span><span class="sk2"></span><span class="sunR"></span><span class="hl1"></span><span class="hl2"></span><span class="grass"></span><span class="track"><span class="rd"></span><span class="dsh" style="animation-delay:0.00s"></span><span class="dsh" style="animation-delay:-0.25s"></span><span class="dsh" style="animation-delay:-0.50s"></span><span class="dsh" style="animation-delay:-0.75s"></span></span><span class="tr l" style="animation-delay:0.0s"><i></i></span><span class="tr r" style="animation-delay:-0.3s"><i></i></span><span class="tr l" style="animation-delay:-0.6s"><i></i></span><span class="tr r" style="animation-delay:-0.9s"><i></i></span><span class="tr l" style="animation-delay:-1.2s"><i></i></span><span class="tr r" style="animation-delay:-1.5s"><i></i></span><span class="tr l" style="animation-delay:-1.8s"><i></i></span><span class="tr r" style="animation-delay:-2.1s"><i></i></span><span class="sl" style="top:30%"></span><span class="sl" style="top:55%;animation-delay:-.3s"></span><span class="sl r" style="top:40%;animation-delay:-.15s"></span><span class="sl r" style="top:65%;animation-delay:-.45s"></span><span class="car3"><b class="smk"></b><b class="smk s2"></b><i></i><i></i></span><span class="hud"><b>1st</b> · Lap 2/3</span><span class="gauge"><i></i><b>5</b></span><span class="kmh">243<small> km/h</small></span></span>';
const FPS=()=>'<span class="fps"><span class="world"><span class="blk" style="left:2%;width:24%;height:38%"></span><span class="blk" style="left:30%;width:12%;height:26%;background:#3a4a6a"></span><span class="tgt"><i></i></span><span class="blk" style="left:46%;width:10%;height:18%;background:#4a5a7c"></span><span class="blk" style="left:64%;width:30%;height:44%"></span><span class="flr"></span></span><span class="xh"><i></i><i></i><i></i><i></i></span><span class="hit"><i></i><i></i></span><span class="gun"><i></i><b class="flash"></b></span><span class="mm"><i></i></span><span class="hp"><i></i></span><span class="ammo"><span data-ammo>24</span><small> / 120</small></span><span class="feed">+1 elimination</span></span>';
const GAMES=[['Valorant',FPS],['Forza Horizon 6',()=>GAME()],['Apex Legends',FPS]];let gi=0,gT=0;
const BR=()=>'<span class="br"><span class="url"><span>thesasgrid.com</span></span><span class="pg"><span><small>Newest on the shelf</small><b>Argus<br><em>0.10.1</em></b><p>Phone app 1.12 is out. Hush and DeepLens are next.</p></span><span class="bsh">'+['#a8c8ff','#b6f2c3','#f8d8fe','#ffd97a','#ffb68f','#d9e3f8'].map((c,i)=>'<i style="background:'+c+';height:'+[92,74,84,66,88,78][i]+'%"></i>').join('')+'</span></span></span>';
const pick=h=>{const d=cDay();const wk=d!=='Sat'&&d!=='Sun';if(h>=23||h<7)return'night';if(h<9)return'morning';if(h<18&&wk)return'work';return(['Fri','Sat'].includes(d)&&h>=20)?'gaming':'evening'};
let cur='now';
const BEAM={morning:[34,10,'#ffcf8f',.13],work:[10,4,'#fff1c4',.1],evening:[46,14,'#ff9f6e',.07],night:[20,6,'#a8c8ff',.05],gaming:[44,12,'#8f7bd6',.05]};const beam=root.querySelector('[data-beam]');
function apply(k){cur=k;const key=k==='now'?pick(cHour()):k;const m=M[key];
 S.classList.remove('night','work','morning','evening','gaming');S.classList.add(key);if(m.cls)S.classList.add(m.cls);
 const B=BEAM[key];beam.style.clipPath=`polygon(4% 9%,23% 9%,${23+B[0]+B[1]}% 100%,${4+B[0]}% 100%)`;beam.style.setProperty('--bc',B[2]);beam.style.setProperty('--bo',B[3]);
 win.style.setProperty('--sky',m.sky);win.querySelectorAll('.hill').forEach(x=>x.style.setProperty('--hill',m.hill));
 const h=k==='now'?cHour():m.h;const day=h>=6&&h<19;const t=day?(h-6)/13:((h+24-19)%24)/11;
 const orb=win.querySelector('.orb');orb.style.setProperty('--ox',(8+t*70)+'%');orb.style.setProperty('--oy',(55-Math.sin(t*Math.PI)*42)+'%');
 root.querySelector('[data-st]').innerHTML=m.st+(k==='now'?' · Colombo, '+tm():'');
 root.querySelector('[data-scr]').innerHTML=key==='work'?LOCK(false):key==='night'?LOCK(true):key==='evening'?ED():key==='gaming'?GAMES[gi][1]():BR();
 clearInterval(gT);if(key==='gaming'){const show=()=>{root.querySelector('[data-scr]').innerHTML=GAMES[gi][1]();const am=root.querySelector('[data-ammo]');if(am&&!still){let a=24;const t0=setTimeout(()=>{const iv=__si(()=>{a--;am.textContent=a;if(a<=15)clearInterval(iv)},140)},2900)}root.querySelector('[data-st]').innerHTML='<b>Gaming</b>Playing '+GAMES[gi][0]};show();if(!still)gT=__si(()=>{gi=(gi+1)%GAMES.length;show()},7000)}
 root.querySelectorAll('[data-m]').forEach(b=>b.classList.toggle('on',b.dataset.m===k))}
root.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>apply(b.dataset.m));apply('now');
/* parallax */
if(!still){S.addEventListener('pointermove',e=>{const b=S.getBoundingClientRect();S.style.setProperty('--px',((e.clientX-b.left)/b.width-.5)*-1.4);S.style.setProperty('--py',((e.clientY-b.top)/b.height-.5)*-0.9)});S.addEventListener('pointerleave',()=>{S.style.setProperty('--px',0);S.style.setProperty('--py',0)})}
/* phone buzz */
const ph=root.querySelector('.phone');if(!still)__si(()=>{if(S.classList.contains('night'))return;ph.classList.remove('buzz');void ph.offsetWidth;ph.classList.add('buzz')},7000);

/* the lamp switches day and night; links navigate without a full reload */
const lamp=root.querySelector('[data-o="lamp"]');if(lamp)lamp.addEventListener('click',()=>{apply(S.classList.contains('night')?'evening':'night');dispatchEvent(new CustomEvent('lib:avatar'))});
const onClick=e=>{const a=e.target.closest&&e.target.closest('a[href]');if(!a||e.metaKey||e.ctrlKey||e.shiftKey||e.button!==0)return;e.preventDefault();go(a.getAttribute('href'))};
root.addEventListener('click',onClick);
return ()=>{__timers.forEach(clearInterval);clearInterval(gT);root.removeEventListener('click',onClick)};
}
