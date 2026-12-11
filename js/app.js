/* Page wiring: nav, hero core, agent gallery and drawer, agents in concert, prototype rail and modal, builder, compare, process, pricing, FAQ. */
(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const copy=(txt,out)=>(navigator.clipboard?navigator.clipboard.writeText(txt):Promise.reject()).then(()=>{out.textContent='Copied'},()=>{out.textContent='Copy is blocked here; select the text instead'});
const A=LLD.AGENTS,P=LLD.PROTOS,I=LLD.INDUSTRIES,IND=LLD.IND,byA=id=>A.find(a=>a.id===id),byP=id=>P.find(p=>p.id===id);
const store={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const darkHex=h=>{const n=parseInt(h.slice(1),16);return(0.299*(n>>16)+0.587*(n>>8&255)+0.114*(n&255))<140};
const ICON={retail:'<path d="M5 8h14l-1.2 12H6.2z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/>',food:'<path d="M7 3v7a2 2 0 0 0 4 0V3"/><path d="M9 12v9"/><path d="M17 21V3c-2.2 1.6-3 4.5-3 8h3"/>',
 health:'<path d="M10 4h4v6h6v4h-6v6h-4v-6H4v-4h6z"/>',estate:'<path d="M4 11l8-7 8 7v9H4z"/><path d="M10 20v-5h4v5"/>',edu:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/>',
 finance:'<path d="M7 5h10"/><path d="M7 9h10"/><path d="M9 5c5 0 5 8 0 8h-2l8 7"/>',legal:'<path d="M12 4v16"/><path d="M7 20h10"/><path d="M5 7h14"/><path d="M5 7l-3 6a3 3 0 0 0 6 0z"/><path d="M19 7l-3 6a3 3 0 0 0 6 0z"/>',
 travel:'<path d="M3 13l18-8-6 16-3.5-6.5z"/><path d="M11.5 14.5L15 11"/>',creators:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9l5 3-5 3z"/>',
 services:'<circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="M8 15L18 4"/><path d="M16 15L6 4"/>',tech:'<path d="M8 7l-5 5 5 5"/><path d="M16 7l5 5-5 5"/><path d="M13.5 5l-3 14"/>',
 personal:'<path d="M12 20s-8-5-8-11a4 4 0 0 1 8-1.5A4 4 0 0 1 20 9c0 6-8 11-8 11z"/>'};
const icon=id=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[id]||''}</svg>`;

/* ---------- toasts ---------- */
const toasts=$('#toasts');
function toast(msg){const t=document.createElement('div');t.className='toast';t.textContent=msg;toasts.appendChild(t);while(toasts.children.length>3)toasts.firstChild.remove();
 setTimeout(()=>{t.classList.add('out');setTimeout(()=>t.remove(),320)},2600)}

/* ---------- filled slider tracks, for every slider on the page and inside prototypes ---------- */
const fillR=r=>{const mn=+r.min||0,mx=r.max===''?100:+r.max;r.style.setProperty('--v',((+r.value-mn)/Math.max(1e-9,mx-mn)*100)+'%')};
const fillAll=root=>{if(root.matches&&root.matches('input[type=range]'))fillR(root);root.querySelectorAll&&root.querySelectorAll('input[type=range]').forEach(fillR)};
document.addEventListener('input',e=>{if(e.target.matches&&e.target.matches('input[type=range]'))fillR(e.target)},true);
new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(n=>{if(n.nodeType===1)fillAll(n)}))).observe(document.body,{childList:true,subtree:true});

/* ---------- shortlist (hearts on agents and prototypes) ---------- */
let fav=store.get('lld-shortlist',[]).filter(k=>k.startsWith('a:')?byA(k.slice(2)):byP(k.slice(2)));
const favName=k=>{const id=k.slice(2);return k[0]==='a'?byA(id).name:byP(id).name};
const favSubs=[];
function setFav(k,on){const has=fav.includes(k);if(on===undefined)on=!has;if(on===has)return;fav=on?[...fav,k]:fav.filter(x=>x!==k);store.set('lld-shortlist',fav);syncFav();
 toast(on?`${favName(k)} is on your shortlist`:`${favName(k)} is off your shortlist`);favSubs.forEach(f=>f())}
function syncFav(){$$('[data-fav]').forEach(b=>{const on=fav.includes(b.dataset.fav);b.setAttribute('aria-pressed',String(on));b.classList.toggle('on',on)});renderSL()}
const heart=(k,name)=>`<button type="button" class="heart" data-fav="${k}" aria-pressed="false" aria-label="Shortlist ${esc(name)}">♥</button>`;
document.addEventListener('click',e=>{const b=e.target.closest('[data-fav]');if(!b||!b.dataset.fav)return;e.stopPropagation();e.preventDefault();setFav(b.dataset.fav);b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop')},true);
const slbtn=$('#slbtn'),slp=$('#slp');
function renderSL(){$('#slc').textContent=fav.length;slbtn.classList.toggle('show',fav.length>0);if(!fav.length){slp.hidden=true;slbtn.setAttribute('aria-expanded','false')}
 $('#sll').innerHTML=fav.map(k=>{const id=k.slice(2),o=k[0]==='a'?byA(id):byP(id);return`<li><i style="background:${o.color}"></i><button type="button" class="lnk" data-slo="${k}">${esc(o.name)}<small>${k[0]==='a'?esc(o.job)+' agent':esc(o.kind)+' prototype'}</small></button><button type="button" class="ib sm" data-slr="${k}" aria-label="Remove ${esc(o.name)}">×</button></li>`}).join('')}
slbtn.addEventListener('click',()=>{slp.hidden=!slp.hidden;slbtn.setAttribute('aria-expanded',String(!slp.hidden))});
$('#slx').addEventListener('click',()=>{slp.hidden=true;slbtn.setAttribute('aria-expanded','false');slbtn.focus()});
$('#slclr').addEventListener('click',()=>{fav=[];store.set('lld-shortlist',fav);syncFav();favSubs.forEach(f=>f());toast('Shortlist cleared')});
$('#slq').addEventListener('click',()=>{slp.hidden=true;slbtn.setAttribute('aria-expanded','false')});
$('#sll').addEventListener('click',e=>{const r=e.target.closest('[data-slr]'),o=e.target.closest('[data-slo]');if(r)setFav(r.dataset.slr,false);else if(o){const k=o.dataset.slo;slp.hidden=true;k[0]==='a'?openAgent(k.slice(2)):openProto(k.slice(2))}});

const secProg=el=>{const r=el.getBoundingClientRect();return clamp(-r.top/Math.max(1,r.height-innerHeight),0,1)};

/* ---------- nav ---------- */
const nav=$('#nav'),prog=$('#prog'),menu=$('#menu'),mb=$('#menubtn');
mb.addEventListener('click',()=>{const o=menu.classList.toggle('open');mb.setAttribute('aria-expanded',o)});
menu.addEventListener('click',e=>{if(e.target.closest('a')){menu.classList.remove('open');mb.setAttribute('aria-expanded','false')}});
const links=$$('#menu a');
const navIO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});
['work','agents','protos','plan','builder','compare','pricing'].forEach(id=>navIO.observe($('#'+id)));

/* ---------- marquee ---------- */
$$('[data-n]').forEach(s=>{s.textContent={agents:A.length,protos:P.length,inds:I.length}[s.dataset.n]});
$('#ah2').textContent=`${A.length} agents, ready to hire`;$('#ph2').textContent=`${P.length} products you can use right now`;
const words=I.map(i=>i.name);$('#band').innerHTML=[0,1].map(()=>words.map(w=>`<span>${esc(w)}</span>`).join('')).join('');

/* ---------- reveal ---------- */
const rvIO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');rvIO.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
const reveal=root=>$$('.reveal',root).forEach(el=>rvIO.observe(el));

/* ---------- media slots (Higgsfield or other files can go in LLD.MEDIA) ---------- */
if(LLD.MEDIA.heroLoop){const v=document.createElement('video');Object.assign(v,{src:LLD.MEDIA.heroLoop,muted:true,loop:true,autoplay:true,playsInline:true});v.setAttribute('aria-hidden','true');$('#top').prepend(v)}
const portraitEl=(a,w,h)=>{const src=LLD.MEDIA.agentPortraits[a.id];if(src){const i=new Image();i.src=src;i.alt='';return i}const c=LLD.art.portrait(a,w,h);c.setAttribute('aria-hidden','true');return c};

/* ---------- 3D core ---------- */
const core=LLD.core,tip=$('#tip');let gl=false;
try{gl=core.init($('#core'))}catch(e){gl=false}
if(!gl){document.documentElement.classList.add('nogl');$('#hinttx').textContent='Scroll to meet the agents and try the prototypes.'}
else{
 core.onHover=a=>{if(!a){tip.hidden=true;return}tip.hidden=false;$('strong',tip).textContent=a.name;$('small',tip).textContent=a.job+' · click to meet'};
 core.onMove=(x,y)=>{tip.style.left=x+'px';tip.style.top=y+'px'};
 core.onPick=a=>openAgent(a.id);
}
const heroEl=$('#top'),procEl=$('#process');let inHero=true,inProc=false;
const vis=()=>{if(!gl)return;core.setVisible(inHero||inProc);core.setLayout(inProc&&!inHero?'left':'hero');if(!(inHero||inProc))tip.hidden=true};
new IntersectionObserver(es=>es.forEach(e=>{if(e.target===heroEl)inHero=e.isIntersecting;else inProc=e.isIntersecting;vis()}),{threshold:0}).observe(heroEl);
new IntersectionObserver(es=>es.forEach(e=>{inProc=e.isIntersecting;vis()}),{threshold:0}).observe(procEl);

/* ---------- lines of work ---------- */
const wgrid=$('#wgrid');let wOpen=null;
wgrid.innerHTML=I.map((i,k)=>{const na=A.filter(a=>a.ind===i.id).length,np=P.filter(p=>p.ind===i.id).length;
 return`<button type="button" class="wt reveal" data-w="${i.id}" aria-expanded="false" aria-controls="wpanel" style="--c:${i.color};transition-delay:${(k%4)*.05}s"><span class="ico" style="color:${darkHex(i.color)?'#fff':'#0b0c10'}">${icon(i.id)}</span><strong>${esc(i.short)}</strong><small>${na} agent${na===1?'':'s'} · ${np} prototype${np===1?'':'s'}</small></button>`}).join('')+'<div class="wpanel" id="wpanel" hidden></div>';
const thumbA=a=>{const c=portraitEl(a,140,140);return c};
function openWork(id,scroll){const panel=$('#wpanel'),tiles=$$('.wt',wgrid);if(wOpen===id&&!scroll){wOpen=null;panel.hidden=true;tiles.forEach(t=>t.setAttribute('aria-expanded','false'));return}
 wOpen=id;const i=IND[id],idx=tiles.findIndex(t=>t.dataset.w===id),cols=Math.max(1,(getComputedStyle(wgrid).gridTemplateColumns||'').split(' ').filter(Boolean).length),end=Math.min(tiles.length-1,Math.floor(idx/cols)*cols+cols-1);
 tiles[end].after(panel);tiles.forEach(t=>t.setAttribute('aria-expanded',String(t.dataset.w===id)));
 const as=A.filter(a=>a.ind===id),ps=P.filter(p=>p.ind===id);
 panel.innerHTML=`<div class="wph"><div><h3>${esc(i.name)}</h3><p>${esc(i.line)}</p></div><div class="row"><button type="button" class="btn sm" data-wa="${id}">Show in the agent gallery</button><button type="button" class="btn sm" data-wp="${id}">Show these prototypes</button><button type="button" class="ib" data-wx aria-label="Close">×</button></div></div>
  <div class="wcols"><div><p class="lbl">Agents</p><div class="mini2">${as.map(a=>`<div class="mi2"><span class="th2" data-thumb="${a.id}"></span><div><strong>${esc(a.name)}</strong><small>${esc(a.job)}</small></div><span class="row"><button type="button" class="btn sm main" data-meet="${a.id}">Meet</button>${heart('a:'+a.id,a.name).replace('class="heart"','class="ib heart-s"')}</span></div>`).join('')}</div></div>
  <div><p class="lbl">Prototypes</p><div class="mini2">${ps.map(p=>`<div class="mi2"><span class="th2"><canvas width="160" height="160" data-pthumb="${p.id}" aria-hidden="true"></canvas></span><div><strong>${esc(p.name)}</strong><small>${esc(p.kind)}</small></div><span class="row"><button type="button" class="btn sm main" data-try="${p.id}">Try it</button>${heart('p:'+p.id,p.name).replace('class="heart"','class="ib heart-s"')}</span></div>`).join('')}</div></div></div>`;
 $$('[data-thumb]',panel).forEach(t=>t.appendChild(thumbA(byA(t.dataset.thumb))));
 $$('[data-pthumb]',panel).forEach(c=>{try{LLD.art.cover(c.dataset.pthumb,1,160,160,c)}catch(e){}});
 panel.hidden=false;syncFav();if(scroll)panel.scrollIntoView({behavior:reduce?'auto':'smooth',block:'center'})}
wgrid.addEventListener('click',e=>{const t=e.target.closest('.wt');if(t)return openWork(t.dataset.w);const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if('wx' in d){openWork(wOpen)}else if(d.meet)openAgent(d.meet);else if(d.try)openProto(d.try);
 else if(d.wa){setAInd(d.wa);$('#agents').scrollIntoView({behavior:reduce?'auto':'smooth'})}else if(d.wp){setPInd(d.wp);$('#protos').scrollIntoView({behavior:reduce?'auto':'smooth'})}});

/* ---------- agent gallery ---------- */
let aCat='All',aQ='',aInd='all';
$('#acat').innerHTML=['All','Business','Personal'].map(c=>`<button type="button" data-c="${c}" aria-pressed="${c===aCat}">${c==='All'?'All agents':c==='Business'?'For business':'Personal'}</button>`).join('');
const indChips=(list)=>`<button type="button" class="chip" data-ind="all" aria-pressed="true">All lines of work <em>${list.length}</em></button>`+I.map(i=>{const n=list.filter(x=>x.ind===i.id).length;return n?`<button type="button" class="chip" data-ind="${i.id}" aria-pressed="false"><i style="background:${i.color}"></i>${esc(i.short)} <em>${n}</em></button>`:''}).join('');
$('#aind').innerHTML=indChips(A);
const grid=$('#agrid');
grid.innerHTML=A.map((a,i)=>`<article class="acard reveal" data-a="${a.id}" style="transition-delay:${(i%4)*.06}s"><button type="button" class="acm" aria-label="Meet ${esc(a.name)}, ${esc(a.job)}"><div class="pic" data-pic="${a.id}"></div><div class="tx"><h3>${esc(a.name)}</h3><p>${esc(a.job)}</p><small>${esc(IND[a.ind].name)}</small></div></button><span class="tg"><i style="background:${IND[a.ind].color}"></i>${esc(a.field)}</span>${heart('a:'+a.id,a.name)}</article>`).join('');
const picIO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const a=byA(e.target.dataset.pic);e.target.appendChild(portraitEl(a,360,432));picIO.unobserve(e.target)}}),{rootMargin:'300px'});
$$('[data-pic]',grid).forEach(p=>picIO.observe(p));
let aLim=16;grid.insertAdjacentHTML('afterend','<div class="more" id="amore"><button type="button" class="btn">Show more agents</button></div>');
const filterA=(keep)=>{if(!keep)aLim=16;const q=aQ.trim().toLowerCase();let n=0;
 $$('.acard',grid).forEach(c=>{const a=byA(c.dataset.a);const hay=[a.name,a.job,a.field,IND[a.ind].name,a.cat,a.blurb,...a.skills,...a.channels,...a.langs].join(' ').toLowerCase();
  const ok=(aCat==='All'||a.cat===aCat)&&(aInd==='all'||a.ind===aInd)&&(!q||q.split(/\s+/).every(w=>hay.includes(w)));c.classList.toggle('out',!ok);if(ok){n++;c.classList.toggle('cut',n>aLim);if(n<=aLim)c.classList.add('in')}});
 const shown=Math.min(n,aLim);$('#acount').textContent=`Showing ${shown} of ${n===A.length?A.length:n+' matching'}`;$('#aempty').hidden=n>0;
 const m=$('#amore');m.hidden=n<=aLim;m.querySelector('button').textContent=`Show ${Math.min(16,n-aLim)} more of ${n-aLim} left`};
$('#amore').addEventListener('click',()=>{const first=aLim;aLim+=16;filterA(true);const c=$$('.acard',grid).filter(x=>!x.classList.contains('out'))[first];if(c){const b=c.querySelector('.acm');b&&b.focus({preventScroll:true})}});
function setAInd(id){aInd=id;$$('#aind .chip').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.ind===id)));const c=$(`#aind [data-ind="${id}"]`);c&&c.scrollIntoView&&c.scrollIntoView({block:'nearest',inline:'center'});filterA()}
$('#aind').addEventListener('click',e=>{const b=e.target.closest('[data-ind]');if(b)setAInd(b.dataset.ind)});
$('#acat').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;aCat=b.dataset.c;$$('#acat button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));filterA()});
$('#aq').addEventListener('input',e=>{aQ=e.target.value;filterA()});
grid.addEventListener('click',e=>{const c=e.target.closest('.acm');if(c)openAgent(c.parentNode.dataset.a)});
const fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
if(fine&&!reduce){grid.addEventListener('pointermove',e=>{const c=e.target.closest('.acard');if(!c)return;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
  c.style.transition='transform .12s linear,box-shadow .45s';c.style.transform=`perspective(900px) rotateX(${(-y*7).toFixed(2)}deg) rotateY(${(x*9).toFixed(2)}deg) translateY(-6px)`});
 grid.addEventListener('pointerout',e=>{const c=e.target.closest('.acard');if(c&&!c.contains(e.relatedTarget)){c.style.transition='';c.style.transform=''}})}
filterA();

/* ---------- agent drawer ---------- */
const dr=$('#drawer'),scrim=$('#scrim');let dAgent=null,dTimers=[],dLast=null;
function openAgent(id){const a=byA(id);if(!a)return;dAgent=a;dLast=document.activeElement;dTimers.forEach(clearTimeout);dTimers=[];
 const pic=$('#dpic');$$('canvas,img',pic).forEach(x=>x.remove());pic.prepend(portraitEl(a,800,600));$('#dname').textContent=a.name;
 $('#dbody').innerHTML=`<p class="job">${esc(a.job)} · ${esc(IND[a.ind].name)}</p><p class="bl">${esc(a.blurb)}</p>
  <div class="facts"><div><strong>${a.skills.length}</strong><span>core skills</span></div><div><strong>${a.channels.length}</strong><span>channels</span></div><div><strong>${a.langs.length}</strong><span>languages</span></div></div>
  <p class="lbl">Skills</p><div class="tags">${a.skills.map(s=>`<span>${esc(s)}</span>`).join('')}</div>
  <p class="lbl">Works on</p><div class="tags">${a.channels.map(s=>`<span>${esc(s)}</span>`).join('')}</div>
  <p class="lbl">Speaks</p><div class="tags">${a.langs.map(s=>`<span>${esc(s)}</span>`).join('')}</div>
  <p class="lbl">A sample chat</p><div class="mini" id="dchat" style="--ac:${a.color}" aria-live="polite"></div>
  <div class="row">${heart('a:'+a.id,a.name).replace('class="heart"','class="btn sm heart-b"').replace('>♥<','>♥ Shortlist<')}</div>`;syncFav();
 const ch=$('#dchat');let t=400;
 a.chat.forEach(([q,r])=>{dTimers.push(setTimeout(()=>ch.insertAdjacentHTML('beforeend',`<div class="m u">${esc(q)}</div>`),t));t+=reduce?60:900;
  dTimers.push(setTimeout(()=>ch.insertAdjacentHTML('beforeend',`<div class="m a">${esc(r)}</div>`),t));t+=reduce?60:1300});
 $('#dcmp').textContent=cmpSel.includes(a.id)?'In the comparison':'Add to compare';
 dr.classList.add('on');scrim.classList.add('on');dr.setAttribute('aria-hidden','false');$('#dbody').scrollTop=0;setTimeout(()=>$('#dx').focus(),60)}
function closeAgent(){if(!dr.classList.contains('on'))return;dTimers.forEach(clearTimeout);dr.classList.remove('on');scrim.classList.remove('on');dr.setAttribute('aria-hidden','true');dLast&&dLast.focus&&dLast.focus({preventScroll:true})}
$('#dx').addEventListener('click',closeAgent);scrim.addEventListener('click',closeAgent);
$('#dbuild').addEventListener('click',()=>{const id=dAgent.id;closeAgent();LLD.studio.load(id);$('#builder').scrollIntoView({behavior:reduce?'auto':'smooth'})});
$('#dcmp').addEventListener('click',()=>{if(!cmpSel.includes(dAgent.id)){if(cmpSel.length>=3)cmpSel.shift();cmpSel.push(dAgent.id);renderCmp()}$('#dcmp').textContent='In the comparison'});

/* ---------- agents in concert ---------- */
const STORY=[
 {who:'cust',when:'11:40 pm · WhatsApp',h:'A customer asks a question',p:'Someone wants to know if you can fit them in this week. Your team is asleep.'},
 {who:'nova',when:'11:40 pm · Nova',h:'Nova answers in seconds',p:'It explains the service, the price range and the next free days, in the customer’s own language.'},
 {who:'orbit',when:'11:42 pm · Orbit',h:'Orbit checks the details',p:'A few friendly questions sort out what they need and how soon, and the lead is tagged for your team.'},
 {who:'mira',when:'11:43 pm · Mira',h:'Mira books the slot',p:'Thursday at 10:30 goes into your calendar, and the customer gets a reminder the day before.'},
 {who:'echo',when:'8:00 am · Echo',h:'Echo briefs you over coffee',p:'Your morning summary lists the new booking and the one question that needs a person.'}];
const NODES={cust:[90,280,'Customer','WhatsApp','#ff6a3d'],nova:[250,110,'Nova','Support',byA('nova').color],orbit:[440,170,'Orbit','Leads',byA('orbit').color],mira:[330,400,'Mira','Bookings',byA('mira').color],echo:[555,385,'Echo','Your inbox',byA('echo').color]};
const order=STORY.map(s=>s.who),net=$('#net');
const deco=[['cust','orbit'],['nova','mira'],['orbit','echo'],['cust','mira'],['nova','echo']];
const edge=(a,b)=>{const[x1,y1]=NODES[a],[x2,y2]=NODES[b],mx=(x1+x2)/2+(y2-y1)*.18,my=(y1+y2)/2-(x2-x1)*.18;return`M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}`};
net.innerHTML=`${deco.map(([a,b])=>`<path class="edge" d="${edge(a,b)}" opacity=".5" stroke-dasharray="4 8"/>`).join('')}
 ${order.slice(1).map((b,i)=>`<path class="edge" d="${edge(order[i],b)}"/><path class="live" id="le${i}" d="${edge(order[i],b)}"/>`).join('')}
 ${order.map(k=>{const[x,y,n,s,c]=NODES[k];return`<g class="node" id="nd-${k}" transform="translate(${x} ${y})"><circle class="halo" r="54" fill="${c}" opacity="0" style="fill-opacity:.16"/><circle r="34" fill="${c}"/><circle r="12" fill="#fff" opacity=".9"/><text y="64" text-anchor="middle">${n}</text><text class="sub" y="82" text-anchor="middle">${s}</text></g>`}).join('')}
 <circle class="pkt" id="pkt" r="9" cx="${NODES.cust[0]}" cy="${NODES.cust[1]}"/>`;
const lives=$$('.live',net).map(p=>{const L=p.getTotalLength?p.getTotalLength():300;p.style.strokeDasharray=L;p.style.strokeDashoffset=L;return{p,L}});
$('#story').innerHTML=STORY.map((s,i)=>`<article data-i="${i}" aria-hidden="${i!==0}"><p class="when">${esc(s.when)}</p><h3>${esc(s.h)}</h3><p>${esc(s.p)}</p></article>`).join('');
$('#sdots').innerHTML=STORY.map(()=>'<i></i>').join('');
let cStep=-1;const conEl=$('#concert'),pkt=$('#pkt');
function concert(){const p=secProg(conEl),s=p*STORY.length*1.0,step=Math.min(STORY.length-1,Math.floor(s));
 lives.forEach(({p:pa,L},i)=>{const k=clamp((s-i-.35)/.65,0,1);pa.style.strokeDashoffset=L*(1-k);if(k>0&&k<1&&pa.getPointAtLength){const q=pa.getPointAtLength(L*k);pkt.setAttribute('cx',q.x);pkt.setAttribute('cy',q.y)}});
 if(s<.35){pkt.setAttribute('cx',NODES.cust[0]);pkt.setAttribute('cy',NODES.cust[1])}
 if(step!==cStep){cStep=step;$$('#story article').forEach((a,i)=>{a.classList.toggle('on',i===step);a.setAttribute('aria-hidden',String(i!==step))});$$('#sdots i').forEach((d,i)=>d.classList.toggle('on',i===step));
  order.forEach((k,i)=>$('#nd-'+k).classList.toggle('on',i===step))}}

/* ---------- prototypes ---------- */
let pInd='all';const rail=$('#rail');
$('#pind').innerHTML=indChips(P);
rail.innerHTML=P.map(p=>`<article class="pcard" data-p="${p.id}"><button type="button" class="pcm" aria-label="Open ${esc(p.name)}, ${esc(p.kind)}"><canvas width="640" height="400" data-cv="${p.id}" aria-hidden="true"></canvas><div class="tx"><div><h3>${esc(p.name)}</h3><p>${esc(p.kind)}</p></div><span class="go" aria-hidden="true">→</span></div></button><span class="ptag">${esc(IND[p.ind].short)}</span>${heart('p:'+p.id,p.name)}</article>`).join('');
const drawCover=(id,t)=>{const cv=$(`[data-cv="${id}"]`,rail);if(LLD.MEDIA.protoCovers[id])return;LLD.art.cover(id,t,640,400,cv)};
const coverIO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){drawCover(e.target.dataset.p,1);coverIO.unobserve(e.target)}}),{rootMargin:'400px'});
$$('.pcard',rail).forEach(c=>coverIO.observe(c));
let animId=null,animT0=0;
const anim=n=>{if(!animId)return;drawCover(animId,1+(n-animT0)/1000);requestAnimationFrame(anim)};
rail.addEventListener('pointerover',e=>{const c=e.target.closest('.pcard');if(!c||reduce||c.dataset.p===animId)return;animId=c.dataset.p;animT0=performance.now();requestAnimationFrame(anim)});
rail.addEventListener('pointerleave',()=>{animId=null});
let pQ='',pLim=12;rail.insertAdjacentHTML('afterend','<div class="more" id="pmore" hidden><button type="button" class="btn">Show more prototypes</button></div>');
const pvis=()=>$$('.pcard',rail).filter(c=>!c.classList.contains('pout'));
const pcount=()=>{const L=pvis(),g=rail.classList.contains('grid');L.forEach((c,i)=>c.hidden=g&&i>=pLim);const n=L.length;
 $('#pcount').textContent=n===P.length?`${P.length} prototypes`:`${n} of ${P.length} prototypes`;const m=$('#pmore');m.hidden=!g||n<=pLim;m.querySelector('button').textContent=`Show ${Math.min(12,n-pLim)} more of ${n-pLim} left`;$('#pempty').hidden=n>0};
const filterP=()=>{const ws=pQ.trim().toLowerCase().split(/\s+/).filter(Boolean);pLim=12;
 $$('.pcard',rail).forEach(c=>{const p=byP(c.dataset.p),hay=[p.name,p.kind,p.blurb,IND[p.ind].name,IND[p.ind].short].join(' ').toLowerCase();c.classList.toggle('pout',!((pInd==='all'||p.ind===pInd)&&ws.every(w=>hay.includes(w))))});pcount()};
function setPInd(id){pInd=id;$$('#pind .chip').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.ind===id)));filterP();rail.scrollTo({left:0,behavior:reduce?'auto':'smooth'})}
$('#pmore').addEventListener('click',()=>{const f=pLim;pLim+=12;pcount();const c=pvis()[f];c&&c.querySelector('.pcm').focus({preventScroll:true})});
rail.insertAdjacentHTML('afterend','<p class="empty" id="pempty" hidden>No prototype matches that search. Try “booking”, “dashboard” or “quiz”.</p>');
$('#pind').insertAdjacentHTML('afterend','<label class="psearch"><span class="sr">Search prototypes</span><input type="search" id="pq" placeholder="Search prototypes, e.g. booking, tracker, quiz" autocomplete="off"></label>');
$('#pq').addEventListener('input',e=>{pQ=e.target.value;filterP()});
$('#pind').addEventListener('click',e=>{const b=e.target.closest('[data-ind]');if(b)setPInd(b.dataset.ind)});
$$('.view button').forEach(b=>b.addEventListener('click',()=>{const g=b.dataset.v==='grid';rail.classList.toggle('grid',g);$$('.view button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));$('#rl').hidden=g;$('#rr').hidden=g;pLim=12;pcount()}));
pcount();
let dragX=null,dragS=0,moved=false;
rail.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||rail.classList.contains('grid'))return;dragX=e.clientX;dragS=rail.scrollLeft;moved=false});
addEventListener('pointermove',e=>{if(dragX==null)return;const d=e.clientX-dragX;if(Math.abs(d)>5){moved=true;rail.classList.add('drag')}if(moved)rail.scrollLeft=dragS-d});
addEventListener('pointerup',()=>{if(dragX==null)return;dragX=null;rail.classList.remove('drag');setTimeout(()=>{moved=false},0)});
rail.addEventListener('click',e=>{if(moved){e.preventDefault();e.stopPropagation();return}const c=e.target.closest('.pcm');if(c)openProto(c.parentNode.dataset.p)});
const step=()=>Math.min(rail.clientWidth*.8,500);
$('#rl').addEventListener('click',()=>rail.scrollBy({left:-step(),behavior:reduce?'auto':'smooth'}));
$('#rr').addEventListener('click',()=>rail.scrollBy({left:step(),behavior:reduce?'auto':'smooth'}));

/* ---------- prototype modal ---------- */
const modal=$('#modal');let mBody=$('#mBody'),cleanup=null,pIdx=-1,mLast=null;
const hashS=s=>[...s].reduce((h,c)=>(h*31+c.charCodeAt(0))>>>0,7);
$('#mPrev').insertAdjacentHTML('beforebegin','<span id="mPos" class="mpos" aria-live="polite"></span><button type="button" id="mFav" data-fav="" aria-pressed="false" aria-label="Add to shortlist">♥</button>');
function openProto(id){const i=P.findIndex(p=>p.id===id);if(i<0)return;if(modal.hidden)mLast=document.activeElement;pIdx=i;const p=P[i];
 cleanup&&cleanup();cleanup=null;const fresh=mBody.cloneNode(false);mBody.replaceWith(fresh);mBody=fresh;
 $('#mTitle').textContent=p.name;$('#mSub').textContent=p.kind+' · '+IND[p.ind].short;$('#mFav').dataset.fav='p:'+p.id;$('#mFav').setAttribute('aria-label','Shortlist '+p.name);syncFav();$('#mDot').style.background=p.color;
 const L=mList(),k=L.indexOf(p);$('#mPos').textContent=`${k+1} of ${L.length}`;
 const pa=A.filter(a=>a.ind===p.ind),h=hashS(p.id),pk=[0,1,2].map(j=>pa[(h+j*3)%pa.length]).filter((v,j,arr)=>arr.indexOf(v)===j);
 $('#mPair').innerHTML=`<span class="lbl">Pairs well with</span>${pk.map(a=>`<button type="button" class="pm" data-pm="${a.id}"><i style="background:${a.color}"></i><b>${esc(a.name)}</b><small>${esc(a.job)}</small></button>`).join('')}`;
 modal.hidden=false;document.body.style.overflow='hidden';let r=null;try{r=LLD.demos[p.id](mBody)}catch(err){mBody.innerHTML='<div class="oops" role="alert"><h3>This prototype didn\'t start</h3><p>Something went wrong while loading it. Try the next one, or reload the page and open it again.</p></div>';if(window.console)console.warn('Prototype failed:',p.id,err)}cleanup=typeof r==='function'?r:null;mBody.scrollTop=0;$('#mClose').focus();
 try{history.replaceState(null,'','#p/'+p.id)}catch(e){}}
function closeProto(){if(modal.hidden)return;cleanup&&cleanup();cleanup=null;modal.hidden=true;document.body.style.overflow='';mBody.innerHTML='';try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}mLast&&mLast.focus&&mLast.focus({preventScroll:true})}
$('#mClose').addEventListener('click',closeProto);
const mList=()=>{const L=pvis().map(c=>byP(c.dataset.p));return L.some(p=>p===P[pIdx])?L:P};
const mStep=d=>{const L=mList(),i=L.indexOf(P[pIdx]);openProto(L[(i+d+L.length)%L.length].id)};
$('#mPrev').addEventListener('click',()=>mStep(-1));$('#mNext').addEventListener('click',()=>mStep(1));
$('#mBody').insertAdjacentHTML('afterend','<footer class="mpair" id="mPair"></footer>');
$('#mPair').addEventListener('click',e=>{const b=e.target.closest('[data-pm]');if(!b)return;const id=b.dataset.pm;closeProto();openAgent(id)});
modal.addEventListener('click',e=>{if(e.target===modal)closeProto()});
addEventListener('keydown',e=>{if(e.key==='Escape'){if(!pal.hidden)return closePal();if(!modal.hidden)closeProto();else if(!slp.hidden){slp.hidden=true;slbtn.setAttribute('aria-expanded','false')}else closeAgent();menu.classList.remove('open')}
 const trap=!pal.hidden?pal:!modal.hidden?modal:dr.classList.contains('on')?dr:null;
 if(trap&&e.key==='Tab'){const f=$$('button,input,select,textarea,a[href],[tabindex="0"]',trap).filter(x=>!x.disabled&&x.offsetParent!==null);if(!f.length)return;const a=f[0],z=f[f.length-1];
  if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});

/* ---------- agent finder ---------- */
const TASKS=[['Answer questions',['question','answer','faq','support','help','enquir']],['Take bookings',['book','appointment','slot','viewing','reservation','trial','schedul']],
 ['Take orders and sell',['order','sell','product','recommend','upsell','offer','payment','basket']],['Follow up leads',['lead','follow','qualif','win back','demo']],
 ['Send reminders and updates',['remind','update','alert','status','report','notify']],['Handle paperwork',['invoice','receipt','intake','form','document','deadline','contract','admission']],
 ['Plan my day',['plan','calendar','day','inbox','summary','habit','routine','meal']]];
const fEl=$('#finder');let fs={step:0,ind:null,task:null,ch:null};
const fScore=a=>{const hay=[a.job,a.blurb,...a.skills].join(' ').toLowerCase(),kw=TASKS.find(t=>t[0]===fs.task)[1],hits=kw.filter(k=>hay.includes(k)).length;
 return Math.round((a.ind===fs.ind?50:a.cat===(fs.ind==='personal'?'Personal':'Business')?12:0)+Math.min(3,hits)*10+(fs.ch==='any'||a.channels.includes(fs.ch)?20:0))};
function renderFinder(){const Q=['What line of work is it for?','What should it mostly do?','Where will people reach it?'];
 const prog=`<div class="qprog" aria-hidden="true">${[0,1,2,3].map(i=>`<i class="${i<=fs.step?'on':''}"></i>`).join('')}</div>`;
 if(fs.step<3){const opts=fs.step===0?I.map(i=>[i.id,i.short,i.color]):fs.step===1?TASKS.map(t=>[t[0],t[0]]):[...LLD.CHANNELS.map(c=>[c,c]),['any','Not sure yet']];
  fEl.innerHTML=`<p class="lbl">Agent finder · question ${fs.step+1} of 3</p>${prog}<div class="fq2"><h3>${Q[fs.step]}</h3><div class="chips">${opts.map(o=>`<button type="button" class="chip" data-fa="${esc(o[0])}">${o[2]?`<i style="background:${o[2]}"></i>`:''}${esc(o[1])}</button>`).join('')}</div></div>
   ${fs.step?'<div class="row" style="margin-top:18px"><button type="button" class="btn sm" data-fb>← Back</button></div>':''}`;return}
 const top=A.map(a=>[a,fScore(a)]).sort((x,y)=>y[1]-x[1]).slice(0,3);
 fEl.innerHTML=`<p class="lbl">Agent finder · your matches</p>${prog}<div class="fq2"><h3>Best fits for ${esc(IND[fs.ind].short.toLowerCase())}, to ${esc(fs.task.toLowerCase())}</h3></div>
  <div class="res">${top.map(([a,sc],i)=>`<div class="rc ${i?'':'best'}"><span class="th2" data-fthumb="${a.id}"></span><div><h4>${esc(a.name)}${i?'':' · best match'}</h4><p>${esc(a.job)} · ${esc(a.field)} · ${a.channels.slice(0,3).map(esc).join(', ')}</p>
   <div class="mbar"><span><b style="width:0" data-w="${sc}"></b></span><em>${sc}%</em></div><div class="row"><button type="button" class="btn sm main" data-fm="${a.id}">Meet</button><button type="button" class="btn sm" data-fc="${a.id}">Customise</button>${heart('a:'+a.id,a.name).replace('class="heart"','class="ib heart-s"')}</div></div></div>`).join('')}</div>
  <div class="row" style="margin-top:16px"><button type="button" class="btn sm" data-fr>Start over</button></div>`;
 $$('[data-fthumb]',fEl).forEach(t=>t.appendChild(portraitEl(byA(t.dataset.fthumb),140,140)));syncFav();
 requestAnimationFrame(()=>$$('.mbar b',fEl).forEach(b=>{b.style.width=b.dataset.w+'%'}))}
fEl.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.fa!=null){if(fs.step===0)fs.ind=d.fa;else if(fs.step===1)fs.task=d.fa;else fs.ch=d.fa;fs.step++}
 else if('fb' in d)fs.step=Math.max(0,fs.step-1);else if('fr' in d)fs={step:0,ind:null,task:null,ch:null};
 else if(d.fm)return openAgent(d.fm);else if(d.fc){LLD.studio.load(d.fc);$('#builder').scrollIntoView({behavior:reduce?'auto':'smooth'});return}else return;renderFinder()});
renderFinder();

/* ---------- time-saved calculator (an estimate from the visitor's own numbers) ---------- */
const cEl=$('#calc');let cv={m:60,t:4,s:60,r:300};
function renderCalc(focusId){const perDay=cv.m*cv.t*cv.s/100/60,wk=perDay*6,mo=perDay*26,val=mo*cv.r;
 const months=Array.from({length:12},(_,i)=>mo*(i+1)),mx=months[11]||1;
 const S=[['m','Messages a day',5,400,5,cv.m+''],['t','Minutes each takes now',1,15,1,cv.t+' min'],['s','Share the agent could handle',10,90,5,cv.s+'%'],['r','Cost of an hour of your team’s time',0,2000,50,'₹'+cv.r]];
 cEl.innerHTML=`<p class="lbl">Time-saved calculator</p>${S.map(x=>`<div class="sl"><div><span>${x[1]}</span><strong>${x[5]}</strong></div><input type="range" id="cc-${x[0]}" data-cc="${x[0]}" min="${x[2]}" max="${x[3]}" step="${x[4]}" value="${cv[x[0]]}" aria-label="${x[1]}"></div>`).join('')}
  <div class="out2"><div><strong>${wk.toFixed(1)}</strong><span>hours a week</span></div><div><strong>${Math.round(mo)}</strong><span>hours a month</span></div><div><strong>₹${Math.round(val).toLocaleString('en-IN')}</strong><span>of time a month</span></div></div>
  <svg viewBox="0 0 480 150" role="img" aria-label="Hours saved adding up over twelve months, reaching ${Math.round(mx)} hours">${months.map((v,i)=>{const h=v/mx*110;return`<rect x="${8+i*39}" y="${120-h}" width="30" height="${h}" rx="5" fill="${i===11?'#d4ff3f':'#ffffff33'}"><title>Month ${i+1}: ${Math.round(v)} hours</title></rect>`}).join('')}
  <text x="8" y="142" font-size="12" fill="#9aa3ad">Month 1</text><text x="472" y="142" font-size="12" fill="#9aa3ad" text-anchor="end">Month 12 · ${Math.round(mx)} hours</text></svg>
  <p class="note">An estimate from the numbers you enter, over 26 working days a month. It is not a promise of results.</p>`;
 if(focusId){const f=$('#'+focusId,cEl);f&&f.focus()}}
cEl.addEventListener('input',e=>{const k=e.target.dataset.cc;if(!k)return;cv[k]=+e.target.value;renderCalc(e.target.id)});
renderCalc();

/* ---------- quick search (press / or Ctrl+K) ---------- */
const pal=$('#pal'),palq=$('#palq'),pres=$('#pres');let palItems=[],palSel=0,palLast=null;
const SECS=[['work','Lines of work'],['agents','Agent gallery'],['protos','Prototypes'],['plan','Agent finder and calculator'],['builder','Agent builder'],['compare','Compare agents'],['pricing','Pricing and quote'],['faq','Questions']];
const ALL=[...I.map(i=>({g:'Lines of work',k:'w:'+i.id,n:i.name,s:A.filter(a=>a.ind===i.id).length+' agents, '+P.filter(p=>p.ind===i.id).length+' prototypes',c:i.color,h:i.name+' '+i.short+' '+i.line})),
 ...A.map(a=>({g:'Agents',k:'a:'+a.id,n:a.name,s:a.job+' · '+a.field,c:a.color,h:[a.name,a.job,a.field,IND[a.ind].name,a.cat,...a.skills,...a.channels,...a.langs].join(' ')})),
 ...P.map(p=>({g:'Prototypes',k:'p:'+p.id,n:p.name,s:p.kind+' · '+IND[p.ind].short,c:p.color,h:[p.name,p.kind,p.blurb,IND[p.ind].name].join(' ')})),
 ...SECS.map(x=>({g:'Go to',k:'s:'+x[0],n:x[1],s:'Section',c:'#dfe2e8',h:x[1]}))];
function renderPal(){const q=palq.value.trim().toLowerCase(),ws=q.split(/\s+/).filter(Boolean);
 const sc=x=>{const n=x.n.toLowerCase(),s2=(x.s||'').toLowerCase();return !q?0:n.startsWith(q)?4:n.includes(q)?3:s2.includes(q)?2:1};const hit=ALL.filter(x=>ws.every(w=>x.h.toLowerCase().includes(w))).map(x=>[x,sc(x)]).sort((a,b)=>b[1]-a[1]).map(v=>v[0]);let groups=['Lines of work','Agents','Prototypes','Go to'];if(q){const best=g=>{const f=hit.find(x=>x.g===g);return f?sc(f):-1};groups=groups.map((g,i)=>[g,best(g),i]).sort((a,b)=>b[1]-a[1]||a[2]-b[2]).map(v=>v[0])}palItems=[];
 pres.innerHTML=groups.map(g=>{const xs=hit.filter(x=>x.g===g).slice(0,q?8:4);if(!xs.length)return'';return`<li role="presentation">${g}</li>`+xs.map(x=>{const i=palItems.push(x)-1;return`<li role="option" id="po${i}" data-pi="${i}" aria-selected="false"><i style="background:${x.c}"></i><span>${esc(x.n)}<small>${esc(x.s)}</small></span><kbd>↵</kbd></li>`}).join('')}).join('')||'<li role="presentation">Nothing found. Try a job like “bookings” or a field like “legal”.</li>';
 palSel=0;markPal()}
function markPal(){$$('[role=option]',pres).forEach(o=>{const on=+o.dataset.pi===palSel;o.setAttribute('aria-selected',String(on));if(on){palq.setAttribute('aria-activedescendant',o.id);o.scrollIntoView&&o.scrollIntoView({block:'nearest'})}})}
function openPal(){palLast=document.activeElement;pal.hidden=false;palq.value='';renderPal();setTimeout(()=>palq.focus(),20)}
function closePal(){pal.hidden=true;palLast&&palLast.focus&&palLast.focus({preventScroll:true})}
function goPal(x){if(!x)return;closePal();const id=x.k.slice(2);
 if(x.k[0]==='a')openAgent(id);else if(x.k[0]==='p')openProto(id);else if(x.k[0]==='w'){$('#work').scrollIntoView({behavior:reduce?'auto':'smooth'});openWork(id,true)}else $('#'+id).scrollIntoView({behavior:reduce?'auto':'smooth'})}
palq.addEventListener('input',renderPal);
palq.addEventListener('keydown',e=>{if(e.key==='ArrowDown'){e.preventDefault();palSel=Math.min(palItems.length-1,palSel+1);markPal()}else if(e.key==='ArrowUp'){e.preventDefault();palSel=Math.max(0,palSel-1);markPal()}else if(e.key==='Enter'){e.preventDefault();goPal(palItems[palSel])}});
pres.addEventListener('click',e=>{const o=e.target.closest('[data-pi]');if(o)goPal(palItems[+o.dataset.pi])});
pres.addEventListener('pointermove',e=>{const o=e.target.closest('[data-pi]');if(o&&+o.dataset.pi!==palSel){palSel=+o.dataset.pi;markPal()}});
pal.addEventListener('click',e=>{if(e.target===pal)closePal()});
$('#kbtn').addEventListener('click',openPal);
addEventListener('keydown',e=>{const t=e.target,typing=t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'||t.tagName==='SELECT'||t.isContentEditable);
 if(((e.key==='k'||e.key==='K')&&(e.ctrlKey||e.metaKey))||(e.key==='/'&&!typing&&modal.hidden)){e.preventDefault();pal.hidden?openPal():closePal()}});

/* ---------- builder ---------- */
LLD.studio.mount($('#studio'));

/* ---------- compare ---------- */
let cmpSel=['nova','mira','lumi'],need={ch:['Website chat','WhatsApp'],lg:['English','Hindi']},cInd='retail';
$('#cind').innerHTML='<option value="all">All lines of work</option>'+I.map(i=>`<option value="${i.id}">${esc(i.name)}</option>`).join('');
$('#cind').value=cInd;$('#cind').addEventListener('change',e=>{cInd=e.target.value;renderCmp()});
function renderCmp(){
 $('#cpick').innerHTML=A.filter(a=>cInd==='all'||a.ind===cInd||cmpSel.includes(a.id)).map(a=>{const on=cmpSel.includes(a.id);return`<button type="button" class="chip" data-cp="${a.id}" aria-pressed="${on}" ${!on&&cmpSel.length>=3?'disabled':''}><i style="background:${a.color}"></i>${esc(a.name)}</button>`}).join('');
 $('#nch').innerHTML=LLD.CHANNELS.map(c=>`<button type="button" class="chip" data-nc="${c}" aria-pressed="${need.ch.includes(c)}">${c}</button>`).join('');
 $('#nlg').innerHTML=LLD.LANGS.map(c=>`<button type="button" class="chip" data-nl="${c}" aria-pressed="${need.lg.includes(c)}">${c}</button>`).join('');
 const sel=cmpSel.map(byA),tot=need.ch.length+need.lg.length;
 $('#fit').innerHTML=sel.length?sel.map(a=>{const hit=need.ch.filter(c=>a.channels.includes(c)).length+need.lg.filter(l=>a.langs.includes(l)).length,pc=tot?Math.round(hit/tot*100):0;
  return`<div class="row2"><span>${esc(a.name)}</span><span class="tr"><b style="width:${pc}%;background:${a.color==='#d4ff3f'?'#9dc21f':a.color}"></b></span><em>${tot?pc+'%':'–'}</em></div>`}).join('')+(tot?'':'<p class="note">Tick a channel or language to see the fit.</p>'):'<p class="note">Pick at least one agent.</p>';
 const yn=v=>v?'<span class="yes" aria-label="Yes">✓</span>':'<span class="no" aria-label="No">–</span>';
 $('#ctab').innerHTML=sel.length?`<thead><tr><th></th>${sel.map(a=>`<th scope="col">${esc(a.name)}</th>`).join('')}</tr></thead><tbody>
  <tr><th scope="row">Job</th>${sel.map(a=>`<td>${esc(a.job)}</td>`).join('')}</tr>
  <tr><th scope="row">Skills</th>${sel.map(a=>`<td>${a.skills.map(esc).join('<br>')}</td>`).join('')}</tr>
  ${[...need.ch,...need.lg].map(n=>`<tr><th scope="row">${esc(n)}</th>${sel.map(a=>`<td>${yn(a.channels.includes(n)||a.langs.includes(n))}</td>`).join('')}</tr>`).join('')}</tbody>`:''}
$('#compare').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset,tog=(arr,v)=>arr.includes(v)?arr.filter(x=>x!==v):[...arr,v];
 if(d.cp)cmpSel=tog(cmpSel,d.cp).slice(0,3);else if(d.nc)need.ch=tog(need.ch,d.nc);else if(d.nl)need.lg=tog(need.lg,d.nl);else return;renderCmp()});
renderCmp();

/* ---------- process ---------- */
const STEPS=[['Brief','We talk through what you need. You get a one-page plan with the agent’s job, its channels and what success looks like.'],
 ['Prototype','You click through a working prototype, like the ones on this page, and tell us what to change.'],
 ['Train','We teach the agent your products, prices, tone and rules, and test it against real questions.'],
 ['Launch','It goes live on your channels. You can read every conversation, and we keep improving it.']];
$('#psteps').innerHTML=STEPS.map((s,i)=>`<li data-i="${i}"><strong>${s[0]}</strong><p>${s[1]}</p></li>`).join('');
let pStep=-1;
function process(){const p=secProg(procEl),i=Math.min(STEPS.length-1,Math.floor(p*STEPS.length));if(i!==pStep){pStep=i;$$('#psteps li').forEach((l,k)=>l.classList.toggle('on',k===i));gl&&core.setMode(i)}}

/* ---------- pricing ---------- */
(function(el){
 const PRICE={'Prototype':50000,'Business agent':50000,'Personal assistant':24999},inr=n=>'₹'+n.toLocaleString('en-IN');
 const plans=[['Prototype','A working, clickable web prototype like the ones on this page.',['Interactive screens','Runs in any browser','Two rounds of changes']],
  ['Business agent','An AI agent set up for your business, on the channels you use.',['Your tone and branding','Skills for your workflow','Hand-off to your team']],
  ['Personal assistant','A personal AI assistant tuned to how you work.',['Daily planning','Inbox and reminders','Private by design']]];
 el.innerHTML=`<div class="plans">${plans.map((p,i)=>`<div class="box reveal ${i===1?'hl':''}"><h3>${p[0]}</h3><p>${p[1]}</p><ul>${p[2].map(x=>`<li>${x}</li>`).join('')}</ul><div class="pr"><small>From</small> ${inr(PRICE[p[0]])}</div></div>`).join('')}</div>
 <div class="q"><form class="box" id="qf"><p class="lbl">What would you like?</p><div class="chips" style="margin-bottom:16px">${plans.map(p=>`<button type="button" class="chip" data-need="${p[0]}" aria-pressed="false">${p[0]}</button>`).join('')}</div>
  <label class="lbl" for="qt">When do you need it?</label><select id="qt"><option>As soon as possible</option><option>Within a month</option><option>In two to three months</option><option>Just exploring</option></select><div style="height:14px"></div>
  <label class="lbl" for="qn">Anything else?</label><textarea id="qn" rows="3" placeholder="Tell us about your idea"></textarea>
  <label class="check" style="margin-top:16px"><input type="checkbox" id="qa" checked> Include the agent I shaped in the builder</label>
  <label class="check" style="margin-top:10px"><input type="checkbox" id="qs" checked> Include my shortlist</label></form>
 <div class="box"><p class="lbl">Your request</p><div class="qsum" id="qsum" aria-live="polite"></div><div class="out" id="qo"></div><div class="row"><button type="button" class="btn main" data-qc>Copy request</button><span class="note" id="qd" style="margin:0"></span></div></div></div>`;
 const needs=new Set();
 const upd=()=>{const ag=LLD.studio.agent,b=byA(ag.base);
  const sl=fav.map(k=>{const o=k[0]==='a'?byA(k.slice(2)):byP(k.slice(2));return k[0]==='a'?`${o.name} (${o.job.toLowerCase()} agent)`:`${o.name} (${o.kind.toLowerCase()} prototype)`});
  const from=[...needs].reduce((t,k)=>t+PRICE[k],0);$('#qsum',el).innerHTML=needs.size?`<span>Starting from</span><strong>${inr(from)}</strong><small>${needs.size>1?'for the '+needs.size+' items you picked. ':''}The final price depends on your channels, skills and systems.</small>`:'<span>Pick one or more offers to see the starting price.</span>';
  $('#qo',el).textContent=`Hello LLDWORLD,\n\nI'd like a quote for: ${[...needs].join(', ')||'(pick one or more above)'}.${needs.size?'\nStarting price: '+inr(from)+'.':''}${$('#qs',el).checked&&sl.length?'\nShortlisted: '+sl.join(', ')+'.':''}\nTimeline: ${$('#qt',el).value}.${$('#qn',el).value.trim()?'\nDetails: '+$('#qn',el).value.trim():''}${$('#qa',el).checked?`\n\nAgent I shaped: ${ag.name||b.name}, ${b.job.toLowerCase()}, ${LLD.TONES[ag.tone].name.toLowerCase()} tone.\nSkills: ${ag.skills.join(', ')||'none yet'}.\nChannels: ${ag.channels.join(', ')||'none yet'}.\nLanguages: ${ag.langs.join(', ')||'none yet'}.`:''}`};
 el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.need){needs.has(b.dataset.need)?needs.delete(b.dataset.need):needs.add(b.dataset.need);b.setAttribute('aria-pressed',String(needs.has(b.dataset.need)));upd()}
  if('qc' in b.dataset)copy($('#qo',el).textContent,$('#qd',el))});
 el.addEventListener('input',upd);el.addEventListener('change',upd);el.addEventListener('submit',e=>e.preventDefault());LLD.studio.onChange(upd);favSubs.push(upd);upd();
})($('#pricebox'));

/* ---------- FAQ ---------- */
const FAQ=[['Does this page use AI?','No. Every chat here is scripted and runs in your browser, so the page loads fast and behaves the same for everyone. The agents you order do use AI.'],
 ['Can an agent hand a conversation to a person?','Yes. A business agent can pass a chat to your team with the whole conversation attached, so nobody has to repeat themselves.'],
 ['Which channels and languages can I choose?','This page shows website chat, WhatsApp, email, mobile app, phone line and Slack, in English, Hindi, Telugu, Tamil, Spanish and Arabic. Ask about others when you request a quote.'],
 ['Can I find an agent for my kind of work?','Yes. The page sorts '+A.length+' agents and '+P.length+' prototypes into twelve lines of work, from retail and restaurants to legal and travel. Try the finder for a quick match, or press / to search everything.'],
 ['How much does it cost?','A prototype and a business agent each start from ₹50,000, and a personal assistant starts from ₹24,999. The final price depends on your channels, skills and systems, and the quote builder above shows your starting total.'],
 ['Can I start with only a prototype?','Yes. Many projects start with a clickable prototype so you can see and change the idea before anything goes live.'],
 ['What do I need to provide?','Your products or services, prices, common questions and the tone you want. We turn that into the agent’s training material with you.']];
$('#faqs').innerHTML=FAQ.map(f=>`<details class="reveal"><summary>${esc(f[0])}</summary><p>${esc(f[1])}</p></details>`).join('');

/* ---------- scroll loop ---------- */
let ticking=false;
function onScroll(){ticking=false;const y=scrollY,h=document.documentElement.scrollHeight-innerHeight;
 prog.style.transform=`scaleX(${h>0?y/h:0})`;nav.classList.toggle('solid',y>innerHeight*.75);
 if(gl)core.setScroll(clamp(y/innerHeight,0,1));concert();process()}
addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(onScroll)}},{passive:true});
addEventListener('resize',onScroll);onScroll();
reveal(document);

/* ---------- deep links: #p/pulse opens a prototype, #a/nova opens an agent ---------- */
const hl=()=>{const m=location.hash.match(/^#([pa])\/(\w+)/);if(!m)return;if(m[1]==='p')openProto(m[2]);else openAgent(m[2])};
addEventListener('hashchange',hl);hl();
syncFav();
let errShown=false;addEventListener('error',e=>{if(errShown||!e.filename||e.filename.indexOf(location.host)<0)return;errShown=true;toast('Part of this page hit a problem. Reloading usually fixes it.')});
LLD.app={openAgent,closeAgent,openProto,closeProto,openWork,openPal,setFav,toast,get gl(){return gl}};
})();
