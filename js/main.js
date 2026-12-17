(function(){
const D=window.DATA, A=window.ART;
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const fmt=n=>n.toLocaleString('en-US');
['upd1','upd2','upd3'].forEach(id=>{const e=document.getElementById(id);if(e)e.textContent=id==='upd3'?D.updated:'DEC 2026'});

/* ================= شاشة الإقلاع ================= */
(function boot(){
 const lines=['SILICON BIOS v2.026  ·  (C) Mohammed Hussein','Detecting CPU ............ <span class="ok">8 Cores / 16 Threads OK</span>','Memory test .............. <span class="ok">32768 MB OK</span>','GPU ...................... <span class="ok">PCIe 5.0 x16 OK</span>','NVMe boot drive .......... <span class="ok">FOUND</span>','Loading Arabic interface . <span class="ok">ar-SA</span>','Starting encyclopedia...'];
 const box=$('#bootlines'), bar=$('#bootbar'), el=$('#boot');
 let seen=false;try{seen=sessionStorage.getItem('si_boot')==='1'}catch(e){}
 const finish=()=>{if(el.classList.contains('done'))return;el.classList.add('done');try{sessionStorage.setItem('si_boot','1')}catch(e){}setTimeout(()=>{$('#hero').classList.add('go');el.style.display='none'},900)};
 $('#bootskip').onclick=finish;
 if(seen||RM){el.style.display='none';$('#hero').classList.add('go');return}
 let i=0;const step=()=>{if(i<lines.length){box.insertAdjacentHTML('beforeend','<div>'+lines[i]+'</div>');i++;bar.style.width=(i/lines.length*100)+'%';setTimeout(step,i===lines.length?380:230)}else finish()};
 setTimeout(step,250);
})();

/* ================= خلفية الدوائر ================= */
(function circuit(){
 const c=$('#bgfx'),x=c.getContext('2d');let W,H,dpr,traces=[],pulses=[],run=true;
 const G=44;
 function build(){dpr=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;c.width=W*dpr;c.height=H*dpr;c.style.width=W+'px';c.style.height=H+'px';x.setTransform(dpr,0,0,dpr,0,0);
  traces=[];const n=Math.round(W*H/26000);
  for(let k=0;k<n;k++){let px=Math.floor(Math.random()*W/G)*G,py=Math.floor(Math.random()*H/G)*G;const pts=[[px,py]];let dir=Math.floor(Math.random()*4);const segs=2+Math.floor(Math.random()*4);
   for(let s=0;s<segs;s++){const len=G*(1+Math.floor(Math.random()*4));if(Math.random()<.5)dir=(dir+(Math.random()<.5?1:3))%4;px+=[len,0,-len,0][dir];py+=[0,len,0,-len][dir];pts.push([px,py])}
   let L=0;for(let s=1;s<pts.length;s++)L+=Math.abs(pts[s][0]-pts[s-1][0])+Math.abs(pts[s][1]-pts[s-1][1]);
   traces.push({pts,L,hue:[190,255,330][k%3]})}
  pulses=traces.filter((_,i)=>i%2===0).map(t=>({t,p:Math.random(),v:.0015+Math.random()*.003}));}
 function at(t,p){let d=p*t.L;for(let s=1;s<t.pts.length;s++){const a=t.pts[s-1],b=t.pts[s],l=Math.abs(b[0]-a[0])+Math.abs(b[1]-a[1]);if(d<=l){const r=d/l;return[a[0]+(b[0]-a[0])*r,a[1]+(b[1]-a[1])*r]}d-=l}return t.pts[t.pts.length-1]}
 let sy=0;
 function draw(){if(!run)return;x.clearRect(0,0,W,H);const off=-(sy*.15)%G;x.save();x.translate(0,off);
  x.lineWidth=1;for(const t of traces){x.strokeStyle='rgba(124,140,200,.07)';x.beginPath();t.pts.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.stroke();const e=t.pts[t.pts.length-1];x.fillStyle='rgba(124,140,200,.16)';x.fillRect(e[0]-2,e[1]-2,4,4)}
  for(const q of pulses){q.p+=q.v;if(q.p>1)q.p=0;const [px,py]=at(q.t,q.p);const g=x.createRadialGradient(px,py,0,px,py,10);g.addColorStop(0,`hsla(${q.t.hue},100%,65%,.9)`);g.addColorStop(1,`hsla(${q.t.hue},100%,65%,0)`);x.fillStyle=g;x.beginPath();x.arc(px,py,10,0,7);x.fill()}
  x.restore();requestAnimationFrame(draw)}
 build();addEventListener('resize',()=>{clearTimeout(build.t);build.t=setTimeout(build,200)});
 addEventListener('scroll',()=>{sy=scrollY},{passive:true});
 document.addEventListener('visibilitychange',()=>{run=!document.hidden;if(run)requestAnimationFrame(draw)});
 if(RM){run=false;draw.call();return}
 requestAnimationFrame(draw);
})();

/* ================= مؤشر ضوئي + تقدم ================= */
const spot=$('#spot');
addEventListener('pointermove',e=>{spot.style.left=e.clientX+'px';spot.style.top=e.clientY+'px'},{passive:true});
const navLinks=$$('.nav ul a');
function onScroll(){const h=document.documentElement;$('#progress').style.width=(scrollY/(h.scrollHeight-innerHeight)*100)+'%';
 let cur='';for(const a of navLinks){const s=document.querySelector(a.getAttribute('href'));if(s&&s.getBoundingClientRect().top<innerHeight*.4)cur=a}
 navLinks.forEach(a=>a.classList.toggle('on',a===cur));asmUpdate();spineUpdate()}
addEventListener('scroll',onScroll,{passive:true});
$('#burger').onclick=()=>$('#menu').classList.toggle('open');
navLinks.forEach(a=>a.addEventListener('click',()=>$('#menu').classList.remove('open')));

/* ================= الظهور عند التمرير ================= */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');e.target.dispatchEvent(new Event('reveal'));io.unobserve(e.target)}}),{threshold:.15,rootMargin:'0px 0px -6% 0px'});
const watch=el=>io.observe(el);

/* ================= الهيرو ================= */
$('#heroChip').innerHTML=A.cpu();
const chip=$('#chip3d'),stage=$('#stage3d');
stage.addEventListener('pointermove',e=>{const r=stage.getBoundingClientRect(),dx=(e.clientX-r.left)/r.width-.5,dy=(e.clientY-r.top)/r.height-.5;chip.style.transform=`rotateX(${55-dy*24}deg) rotateZ(${-35+dx*30}deg)`});
stage.addEventListener('pointerleave',()=>chip.style.transform='');
(function typing(){const L=['> transistors: 2,300 → 92,200,000,000','> cache: 4 KB → 208 MB','> ENIAC: 27 t → phone: 200 g','> from abacus to AI'];let i=0,j=0,del=false;const el=$('#typing');
 (function t(){const s=L[i];el.textContent=s.slice(0,j);if(!del&&j<s.length)j++;else if(!del){del=true;return setTimeout(t,1600)}else if(j>0)j-=2;else{del=false;i=(i+1)%L.length}setTimeout(t,del?18:45)})()})();
const mq=['<b>CPU</b>Ryzen 7 9850X3D · 5.6 GHz','<b>GPU</b>RTX 5090 · 32 GB GDDR7','<b>RAM</b>DDR5-6000 CL30','<b>SSD</b>NVMe Gen5 · 12,000 MB/s','<b>CACHE</b>9950X3D2 · 208 MB','<b>1971</b>Intel 4004 · 2,300 transistors','<b>1946</b>ENIAC · 17,468 vacuum tubes','<b>2026</b>DLSS 5 · neural rendering'];
$('#marq').innerHTML=[...mq,...mq].map(s=>`<span>${s}</span>`).join('');

/* عدّادات */
$$('[data-count]').forEach(el=>{const card=el.closest('.rv');card.addEventListener('reveal',()=>{const to=+el.dataset.count,dec=+(el.dataset.dec||0),t0=performance.now(),dur=1800;(function f(now){const k=Math.min(1,(now-t0)/dur),e=1-Math.pow(1-k,3),v=to*e;el.textContent=dec?v.toFixed(dec):fmt(Math.round(v));if(k<1)requestAnimationFrame(f)})(t0)})});

/* ================= تركيب الجهاز بالتمرير ================= */
const SC={w:560,h:580};
const fanTop=`<svg viewBox="0 0 120 120" class="art"><rect x="4" y="4" width="112" height="112" rx="14" fill="#1b2029" stroke="#4a5366" stroke-width="2"/>${Array.from({length:10},(_,i)=>`<path d="M14 ${16+i*9.5} h92" stroke="#2c3444" stroke-width="3"/>`).join('')}<g class="fan" style="transform-origin:60px 60px"><circle cx="60" cy="60" r="46" fill="#0b0e13" stroke="#00e5ff" stroke-width="2.5"/>${[0,1,2,3,4,5,6].map(k=>`<path d="M60 60 q 14 -28 4 -42 q -16 7 -8 42z" fill="#2a3142" transform="rotate(${k*51} 60 60)"/>`).join('')}<circle cx="60" cy="60" r="10" fill="#7c5cff"/></g></svg>`;
const asm=[
 {k:'board',html:A.mobo(),box:[120,30,320,360],from:[0,0,0,.6],win:[0,.1],label:'اللوحة الأم',d:'نبدأ بالأساس: كل القطع راح تتركب عليها.'},
 {k:'cpu',html:A.cpu(),box:[216,71,108,108],from:[0,-420,90,1.6],win:[.1,.22],label:'المعالج',d:'ينزل في المقبس بهدوء. انتبه لاتجاه المثلث الذهبي.'},
 {k:'cool',html:fanTop,box:[212,67,116,116],from:[380,-200,-120,1],win:[.22,.33],label:'المبرّد',d:'فوق المعالج مع طبقة معجون حراري رقيقة.'},
 {k:'ram1',html:A.ram(),box:[277,102,160,57],rot:90,from:[420,0,0,1],win:[.33,.42],label:'الرام',d:'شريحتين في الفتحة الثانية والرابعة لتفعيل القناة المزدوجة.'},
 {k:'ram2',html:A.ram(),box:[313,102,160,57],rot:90,from:[460,60,0,1],win:[.38,.47]},
 {k:'ssd',html:A.ssd(),box:[146,340,124,32],from:[-420,80,0,1],win:[.47,.58],label:'قرص NVMe',d:'يتركب مباشرة على منفذ M.2 في اللوحة.'},
 {k:'gpu',html:A.gpu(),box:[140,196,262,125],from:[-520,40,-20,1],win:[.58,.72],label:'كرت الشاشة',d:'في أول منفذ PCIe x16 القريب من المعالج.'},
 {k:'psu',html:A.psu(),box:[190,405,180,120],from:[0,380,0,1],win:[.72,.85],label:'مزوّد الطاقة',d:'نوصّل الكهرباء لكل شيء.'}
];
const ab=$('#asmBoard'),st=$('#asmStage');
ab.style.inset='0';ab.innerHTML='<div id="scene" style="position:absolute;left:50%;top:46%;width:'+SC.w+'px;height:'+SC.h+'px"></div>';
const scene=$('#scene');
asm.forEach(p=>{const d=document.createElement('div');d.className='pc';d.innerHTML=p.html;const [x,y,w,h]=p.box;Object.assign(d.style,{left:x+'px',top:y+'px',width:w+'px',height:h+'px'});d.querySelector('svg').style.width='100%';d.querySelector('svg').style.height='100%';p.el=d;scene.appendChild(d)});
$('#asmSteps').innerHTML=asm.filter(p=>p.label).map(p=>`<div class="step" data-k="${p.k}"><b>${p.label}</b><span>${p.d}</span></div>`).join('')+`<div class="step" data-k="on"><b>التشغيل ⚡</b><span>اضغط زر التشغيل… والجهاز يصحى.</span></div>`;
function fitScene(){const r=st.getBoundingClientRect(),s=Math.min(r.width/SC.w,r.height/SC.h)*.98;scene.style.transform=`translate(-50%,-50%) scale(${s})`}
fitScene();addEventListener('resize',fitScene);
const ease=t=>t<0?0:t>1?1:1-Math.pow(1-t,3);
function asmUpdate(){const sec=$('#assemble'),r=sec.getBoundingClientRect(),tot=sec.offsetHeight-innerHeight;const p=Math.min(1,Math.max(0,-r.top/tot));
 if(r.bottom<0||r.top>innerHeight)return;
 $('#asmPct').textContent=Math.round(p*100)+'%';
 let active=null;
 asm.forEach(q=>{const e=RM?1:ease((p-q.win[0])/(q.win[1]-q.win[0]));const [fx,fy,fr,fs]=q.from;const k=1-e;
  q.el.style.transform=`translate(${fx*k}px,${fy*k}px) rotate(${(q.rot||0)+fr*k}deg) scale(${1+(fs-1)*k})`;q.el.style.opacity=Math.min(1,e*1.6);
  if(p>=q.win[0]&&q.label)active=q.k});
 const on=p>.9;if(on)active='on';st.classList.toggle('on',on);$('#asmPower').textContent=on?'[ SYSTEM ON · ALL GREEN ]':'[ SYSTEM OFF ]';
 $$('#asmSteps .step').forEach(s=>s.classList.toggle('on',s.dataset.k===active))}
const fs=document.createElement('style');fs.textContent='.asm-stage:not(.on) .fan{animation-play-state:paused}.asm-stage.on .fan{animation-duration:.5s}';document.head.appendChild(fs);

/* ================= القطع ================= */
function tilt(el,amt=10){if(RM)return;el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect(),dx=(e.clientX-r.left)/r.width-.5,dy=(e.clientY-r.top)/r.height-.5;el.style.transform=`perspective(900px) rotateY(${dx*amt}deg) rotateX(${-dy*amt}deg)`;el.style.setProperty('--mx',(dx+.5)*100+'%');el.style.setProperty('--my',(dy+.5)*100+'%')});el.addEventListener('pointerleave',()=>el.style.transform='')}
$('#ptabs').innerHTML=D.parts.map((p,i)=>`<button class="ptab${i?'':' on'}" data-i="${i}" style="--c:${p.color}">${p.name} <small>${p.en}</small></button>`).join('');
function showPart(i){const p=D.parts[i];const v=$('#pview');v.style.setProperty('--c',p.color);
 v.innerHTML=`<div class="part-art glass"><div class="grid"></div><div class="halo"></div><span class="name">${p.en.toUpperCase()}</span>${A[p.art]()}</div>
 <div class="pinfo"><h3><small>${p.tag}</small>${p.name}</h3><p class="intro">${p.intro}</p><div class="analogy">${p.analogy}</div>
 ${p.specs.map((s,k)=>`<div class="spec" style="animation-delay:${k*.08}s"><i></i><b>${s[0]}</b><span>${s[1]}</span></div>`).join('')}<div class="tip">${p.tip}</div></div>`;
 tilt(v.querySelector('.part-art'),12);$$('.ptab').forEach(b=>b.classList.toggle('on',+b.dataset.i===i))}
$('#ptabs').addEventListener('click',e=>{const b=e.target.closest('.ptab');if(b)showPart(+b.dataset.i)});
showPart(0);

/* ================= السرعة ================= */
$('#lat').innerHTML=D.latency.map(l=>`<div class="lat-row"><span class="nm">${l[0]}</span><div class="bar"><i data-w="${l[3]}"></i></div><span class="v" dir="rtl" data-r="${l[1]}" data-h="${l[2]}">${l[1]}</span></div>`).join('');
$('#lat').addEventListener('reveal',()=>$$('#lat .bar i').forEach((b,i)=>setTimeout(()=>b.style.width=b.dataset.w+'%',i*140)));
$$('[data-lt]').forEach(b=>b.onclick=()=>{$$('[data-lt]').forEach(x=>x.classList.toggle('on',x===b));$$('#lat .v').forEach(v=>{v.style.opacity=0;setTimeout(()=>{v.textContent=b.dataset.lt==='human'?v.dataset.h:v.dataset.r;v.style.opacity=1},200)})});

/* ================= كروت الشاشة ================= */
const BC={nvidia:'#76b900',amd:'#ff4655',intel:'#0aa2ff'};
const BN={nvidia:'NVIDIA',amd:'AMD',intel:'INTEL'};
const meter=(l,v,max,txt)=>`<div class="meter"><span class="ml">${l}</span><span class="mb"><i data-w="${Math.min(100,v/max*100)}"></i></span><span class="mv">${txt}</span></div>`;
$('#gcards').innerHTML=D.gpus.map(g=>`<article class="hw glass rv" style="--bc:${BC[g.b]}" data-b="${g.b}" data-r="${g.res.join(' ')}">
 ${g.pick?`<span class="pick">★ ${g.pick}</span>`:''}<span class="brand">${BN[g.b]}</span><h4>${g.n}</h4><div class="tier">الفئة: ${g.tier}</div>
 <div class="lvl">${[1,2,3,4,5].map(k=>`<i class="${k<=g.lvl?'f':''}"></i>`).join('')}</div>
 <div class="meters">${meter('الذاكرة',parseInt(g.vram),32,g.vram)}${meter('الاستهلاك',g.w,575,g.w+' W')}</div>
 <p><span class="mono" style="color:#fff">${g.cores}</span> · ${g.note}</p>
 <div class="price"><span>السعر الرسمي عند الإطلاق</span><b>$${fmt(g.msrp)}</b></div></article>`).join('');
$('#gfil').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;$$('#gfil button').forEach(x=>x.classList.toggle('on',x===b));const f=b.dataset.f;
 $$('#gcards .hw').forEach(c=>{const ok=f==='all'||c.dataset.b===f||c.dataset.r.split(' ').includes(f);c.classList.toggle('hide',!ok);if(ok){c.classList.add('in');c.querySelectorAll('.mb i').forEach(i=>i.style.width=i.dataset.w+'%')}})});

/* ================= المعالجات ================= */
const isGame=c=>/X3D/.test(c.n)||/Plus/.test(c.n), isWork=c=>c.c>=16;
$('#ccards').innerHTML=D.cpus.map(c=>`<article class="hw glass rv" style="--bc:${BC[c.b]}" data-b="${c.b}" data-g="${isGame(c)?1:0}" data-w="${isWork(c)?1:0}">
 ${c.pick?`<span class="pick">★ ${c.pick}</span>`:''}<span class="brand">${BN[c.b]} · ${c.sock}</span><h4>${c.n}</h4><div class="tier">${c.c} نواة · ${c.t} مسار</div>
 <div class="meters" style="margin-top:14px">${meter('الأنوية',c.c,24,c.c+'C / '+c.t+'T')}${meter('التردد',c.boost,6,c.boost+' GHz')}${meter('كاش L3',c.l3,192,c.l3+' MB')}${meter('الطاقة',c.w,200,c.w+' W')}</div>
 <p>${c.note}</p><div class="price"><span>السعر الرسمي عند الإطلاق</span><b>$${fmt(c.msrp)}</b></div></article>`).join('');
$('#cfil').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;$$('#cfil button').forEach(x=>x.classList.toggle('on',x===b));const f=b.dataset.f;
 $$('#ccards .hw').forEach(c=>{const ok=f==='all'||c.dataset.b===f||(f==='game'&&c.dataset.g==='1')||(f==='work'&&c.dataset.w==='1');c.classList.toggle('hide',!ok);if(ok){c.classList.add('in');c.querySelectorAll('.mb i').forEach(i=>i.style.width=i.dataset.w+'%')}})});
$$('.hw').forEach(h=>{tilt(h,6);h.addEventListener('reveal',()=>h.querySelectorAll('.mb i').forEach(i=>i.style.width=i.dataset.w+'%'))});

/* مقارنة */
const opts=D.cpus.map((c,i)=>`<option value="${i}">${c.n}</option>`).join('');$('#cmpA').innerHTML=opts;$('#cmpB').innerHTML=opts;$('#cmpA').value=0;$('#cmpB').value=5;
function cmp(){const a=D.cpus[$('#cmpA').value],b=D.cpus[$('#cmpB').value];
 const rows=[['الأنوية','c',1,''],['المسارات','t',1,''],['أعلى تردد','boost',1,' GHz'],['كاش L3','l3',1,' MB'],['الطاقة (أقل أفضل)','w',-1,' W'],['السعر (أقل أفضل)','msrp',-1,'$']];
 $('#cmpRows').innerHTML=rows.map(([l,k,dir,u])=>{const va=a[k],vb=b[k],mx=Math.max(va,vb);const wa=dir>0?va>vb:va<vb,wb=dir>0?vb>va:vb<va;const t=v=>u==='$'?'$'+fmt(v):v+u;
  return `<div class="cmp-row"><div class="cmp-bar a${wa?' win':''}"><i data-w="${va/mx*100}"></i><span>${t(va)}</span></div><div class="lab">${l}</div><div class="cmp-bar b${wb?' win':''}"><i data-w="${vb/mx*100}"></i><span>${t(vb)}</span></div></div>`}).join('');
 requestAnimationFrame(()=>requestAnimationFrame(()=>$$('#cmpRows i').forEach(i=>i.style.width=i.dataset.w+'%')))}
$('#cmpA').onchange=$('#cmpB').onchange=cmp;$('.compare').addEventListener('reveal',cmp);

/* ================= التجميعات ================= */
$('#btabs').innerHTML=D.builds.map((b,i)=>`<button class="chip-btn${i===2?' on':''}" data-i="${i}">${b.name}</button>`).join('');
function showBuild(i){const b=D.builds[i];const v=$('#bview');v.style.setProperty('--bc',b.color);
 const it=[['CPU','المعالج',b.cpu],['GPU','كرت الشاشة',b.gpu],['RAM','الذاكرة',b.ram],['SSD','التخزين',b.ssd],['PSU','مزوّد الطاقة',b.psu]];
 v.innerHTML=`<div class="bcard glass" style="--bc:${b.color}"><h3><small>${b.sub}</small>${b.name}</h3><p class="why">${b.why}</p>${it.map((x,k)=>`<div class="bitem" style="animation-delay:${k*.09}s"><span class="ic">${x[0]}</span><div><b>${x[1]}</b><span>${x[2]}</span></div></div>`).join('')}</div>
 <div class="bvis glass" style="--bc:${b.color}">${A.pcCase()}</div>`;
 $$('#btabs button').forEach(x=>x.classList.toggle('on',+x.dataset.i===i))}
$('#btabs').addEventListener('click',e=>{const b=e.target.closest('button');if(b)showBuild(+b.dataset.i)});showBuild(2);

/* ================= التاريخ ================= */
const eras=['الكل',...new Set(D.timeline.map(e=>e.era))];
$('#eras').innerHTML=eras.map((e,i)=>`<button class="chip-btn${i?'':' on'}" data-e="${e}">${e}</button>`).join('');
const tl=$('#tl');
D.timeline.forEach(ev=>{const d=document.createElement('div');d.className='ev'+(ev.hl?' hl':'');d.dataset.era=ev.era;
 const art=ev.art in A.H?A.H[ev.art]():A[ev.art]();
 d.innerHTML=`<div class="dot"></div><div class="card glass">${art}<div><div class="yr">${ev.y}</div><h4>${ev.t}</h4><span class="era">${ev.era}</span><p>${ev.d}</p></div></div>`;tl.appendChild(d)});
$('#eras').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;$$('#eras button').forEach(x=>x.classList.toggle('on',x===b));const f=b.dataset.e;
 $$('.ev').forEach(v=>{v.classList.toggle('hide',f!=='الكل'&&v.dataset.era!==f);v.classList.add('in')});spineUpdate()});
$$('.ev').forEach(watch);
function spineUpdate(){const r=tl.getBoundingClientRect();const p=Math.min(1,Math.max(0,(innerHeight*.6-r.top)/r.height));$('#spine').style.height=p*100+'%'}

/* قانون مور */
(function moore(){const W=900,H=360,P={l:70,r:20,t:20,b:40};const x0=1968,x1=2027,lo=3,hi=11;
 const X=y=>P.l+(y-x0)/(x1-x0)*(W-P.l-P.r),Y=v=>H-P.b-(Math.log10(v)-lo)/(hi-lo)*(H-P.t-P.b);
 let s=`<svg viewBox="0 0 ${W} ${H}" style="width:100%;direction:ltr"><defs><linearGradient id="mg" x1="0" x2="1"><stop offset="0" stop-color="#00e5ff"/><stop offset=".5" stop-color="#7c5cff"/><stop offset="1" stop-color="#ff3d9a"/></linearGradient></defs>`;
 const lab=['1K','10K','100K','1M','10M','100M','1B','10B','100B'];
 for(let e=lo;e<=hi;e++){s+=`<line x1="${P.l}" x2="${W-P.r}" y1="${Y(10**e)}" y2="${Y(10**e)}" stroke="#1c2436"/><text x="${P.l-10}" y="${Y(10**e)+4}" text-anchor="end" font-size="12" fill="#8b95ab">${lab[e-3]}</text>`}
 for(let y=1970;y<=2025;y+=10)s+=`<text x="${X(y)}" y="${H-12}" text-anchor="middle" font-size="12" fill="#8b95ab">${y}</text>`;
 const pts=D.transistors.map(d=>[X(d[1]),Y(d[2])]);
 s+=`<path class="ln" d="M${pts.map(p=>p.join(',')).join(' L')}" fill="none" stroke="url(#mg)" stroke-width="3"/>`;
 D.transistors.forEach((d,i)=>{const [px,py]=pts[i];s+=`<g class="pt" style="transition-delay:${.3+i*.3}s"><circle cx="${px}" cy="${py}" r="6" fill="#05070d" stroke="#00e5ff" stroke-width="2.5"/><text x="${px+(i===D.transistors.length-1?-10:10)}" y="${py-12}" text-anchor="${i===D.transistors.length-1?'end':'start'}" font-size="12.5" fill="#e8ecf5">${d[0]}</text></g>`});
 $('#mooreChart').innerHTML=s+'</svg>'})();

/* ================= الاختبار ================= */
(function quiz(){let i=0,score=0;const box=$('#quizBox'),Q=D.quiz;
 function render(){if(i>=Q.length)return result();const q=Q[i];
  box.innerHTML=`<div class="qbar"><i style="width:${i/Q.length*100}%"></i></div><div class="qn">QUESTION ${i+1} / ${Q.length}</div><div class="qq">${q.q}</div><div class="qo">${q.o.map((o,k)=>`<button data-k="${k}">${o}</button>`).join('')}</div><div class="qe"></div>`;
  box.querySelectorAll('.qo button').forEach(b=>b.onclick=()=>{const k=+b.dataset.k;box.querySelectorAll('.qo button').forEach(x=>x.disabled=true);
   if(k===q.a){b.classList.add('ok');score++}else{b.classList.add('no');box.querySelectorAll('.qo button')[q.a].classList.add('ok')}
   box.querySelector('.qe').textContent=q.e;setTimeout(()=>{i++;render()},1900)})}
 function result(){const msg=score>=7?'خبير هاردوير! 🔥':score>=5?'مستوى ممتاز، باقي لك شوي':score>=3?'بداية حلوة، ارجع للقطع وجرّب مرة ثانية':'ولا يهمك، الموقع كله لك 😄';
  box.innerHTML=`<div class="qres"><div class="big">${score}/${Q.length}</div><div class="qq">${msg}</div><button class="btn pri" id="qagain">أعد الاختبار ↺</button></div>`;
  $('#qagain').onclick=()=>{i=0;score=0;render()};if(score>=5)confetti()}
 render()})();

function confetti(){if(RM)return;const c=$('#confetti'),x=c.getContext('2d');c.width=innerWidth;c.height=innerHeight;const cols=['#00e5ff','#7c5cff','#ff3d9a','#ffb020','#3ddc97'];
 const P=Array.from({length:160},()=>({x:innerWidth/2,y:innerHeight/2,vx:(Math.random()-.5)*16,vy:-Math.random()*16-4,s:4+Math.random()*6,c:cols[Math.random()*5|0],r:Math.random()*6,vr:(Math.random()-.5)*.4}));let t=0;
 (function f(){x.clearRect(0,0,c.width,c.height);P.forEach(p=>{p.vy+=.45;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);x.restore()});if(++t<160)requestAnimationFrame(f);else x.clearRect(0,0,c.width,c.height)})()}

/* ================= المصطلحات ================= */
function gl(q=''){const n=q.trim();$('#gls').innerHTML=D.glossary.filter(g=>!n||(g[0]+g[1]).toLowerCase().includes(n.toLowerCase())).map(g=>{const h=s=>n?s.replace(new RegExp(n.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'gi'),m=>`<mark>${m}</mark>`):s;return `<div class="gl glass"><b>${h(g[0])}</b><span>${h(g[1])}</span></div>`}).join('')||'<p class="lead">ما لقينا هالمصطلح… جرّب كلمة ثانية.</p>'}
gl();$('#gsearch').addEventListener('input',e=>gl(e.target.value));

/* المصادر */
$('#srcs').innerHTML=D.sources.map(s=>`<li><a href="${s[1]}" target="_blank" rel="noopener">${s[0]}</a></li>`).join('');

/* أزرار مغناطيسية */
if(!RM)$$('.mag').forEach(b=>{b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.25}px,${(e.clientY-r.top-r.height/2)*.35}px)`});b.addEventListener('pointerleave',()=>b.style.transform='')});

$$('.rv').forEach(watch);
onScroll();
})();
