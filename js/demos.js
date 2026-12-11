/* Working prototypes. Each one is LLD.demos[id](element) and returns an optional clean-up function. */
(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const inr=n=>'₹'+Math.round(n).toLocaleString('en-IN');
const store={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
function pulse(el){
 let range='live';const src=[['Direct',42],['Search',31],['Social',17],['Email',10]],pages=[['/home',88],['/pricing',64],['/demo',51],['/blog',33]];
 el.innerHTML=`<div class="chips" role="group" aria-label="Time range">${[['live','Live'],['7','7 days'],['30','30 days']].map(([k,n])=>`<button class="chip" data-r="${k}" aria-pressed="${k==='live'}">${n}</button>`).join('')}</div>
 <div class="kp">${['Visitors now','Sign-ups today','Conversion','Avg. session'].map((n,i)=>`<div class="box"><small>${n}</small><strong id="k${i}">–</strong><span id="d${i}"></span></div>`).join('')}</div>
 <div class="box"><p class="lbl" id="ct">Visitors, last 60 seconds</p><canvas class="chart" id="ch"></canvas></div>
 <div class="two"><div class="box bars"><p class="lbl">Top pages</p>${pages.map(p=>`<div><strong>${p[0]}</strong><span><b style="width:${p[1]}%"></b></span><em>${p[1]}%</em></div>`).join('')}</div>
 <div class="box bars"><p class="lbl">Traffic sources</p>${src.map(p=>`<div><strong>${p[0]}</strong><span><b style="width:${p[1]*2}%;background:var(--hot)"></b></span><em>${p[1]}%</em></div>`).join('')}</div></div>
 <p class="note">Sample data, generated live in your browser.</p>`;
 const cv=$('#ch',el),cx=cv.getContext('2d');let data=Array.from({length:60},(_,i)=>1180+Math.sin(i/6)*60+Math.random()*30);
 const mk=n=>Array.from({length:n},(_,i)=>900+i*12+Math.sin(i*.9)*120+Math.random()*60);
 const draw=()=>{const w=cv.clientWidth,h=cv.clientHeight,d=devicePixelRatio||1;cv.width=w*d;cv.height=h*d;cx.setTransform(d,0,0,d,0,0);cx.clearRect(0,0,w,h);
  const mn=Math.min(...data)*.97,mx=Math.max(...data)*1.02,X=i=>8+i*(w-16)/(data.length-1),Y=v=>h-24-(v-mn)/(mx-mn)*(h-40);
  cx.strokeStyle='#eceef1';cx.lineWidth=1;for(let g=0;g<4;g++){const y=16+g*(h-40)/3;cx.beginPath();cx.moveTo(0,y);cx.lineTo(w,y);cx.stroke()}
  cx.beginPath();data.forEach((v,i)=>i?cx.lineTo(X(i),Y(v)):cx.moveTo(X(i),Y(v)));cx.strokeStyle='#1b2cff';cx.lineWidth=2.5;cx.stroke();
  cx.lineTo(X(data.length-1),h-24);cx.lineTo(X(0),h-24);cx.fillStyle='#1b2cff18';cx.fill();
  const lx=X(data.length-1),ly=Y(data[data.length-1]);cx.beginPath();cx.arc(lx,ly,5,0,7);cx.fillStyle='#1b2cff';cx.fill();
  cx.fillStyle='#5a626d';cx.font='12px Inter, sans-serif';cx.fillText(Math.round(mx).toLocaleString('en-IN'),8,12);cx.fillText(Math.round(mn).toLocaleString('en-IN'),8,h-8)};
 const kp=()=>{const v=data[data.length-1],p=data[data.length-2]||v,vals=[Math.round(v).toLocaleString('en-IN'),Math.round(60+v/20),(4.2+(v%7)/10).toFixed(1)+'%',`3m ${10+Math.round(v)%40}s`];
  vals.forEach((t,i)=>{$('#k'+i,el).textContent=t});const up=v>=p;$('#d0',el).className=up?'up':'dn';$('#d0',el).textContent=(up?'▲ ':'▼ ')+Math.abs(Math.round(v-p))+' since last tick'};
 const ro=new ResizeObserver(draw);ro.observe(cv);kp();
 const iv=setInterval(()=>{if(range!=='live')return;const l=data[data.length-1];data.push(Math.max(800,l+(Math.random()-.5)*70+(1230-l)*.08));data.shift();draw();kp()},1000);
 el.addEventListener('click',e=>{const b=e.target.closest('[data-r]');if(!b)return;range=b.dataset.r;$$('[data-r]',el).forEach(x=>x.setAttribute('aria-pressed',x===b));
  data=range==='live'?Array.from({length:60},(_,i)=>1180+Math.sin(i/6)*60+Math.random()*30):mk(range==='7'?7*24:30);
  $('#ct',el).textContent=range==='live'?'Visitors, last 60 seconds':range==='7'?'Visitors per hour, last 7 days':'Visitors per day, last 30 days';draw();kp()});
 return()=>{clearInterval(iv);ro.disconnect()};
}

function board(el){
 const tags={Design:'#1b2cff',Build:'#ff6a3d',Launch:'#2fd5a5',Research:'#7fb2ff'};
 let cols=store.get('lld-board',null)||[['To do',[['Sketch the landing page','Design'],['Pick a colour palette','Design'],['Interview five users','Research']]],['Doing',[['Build the signup flow','Build'],['Write onboarding emails','Launch']]],['Done',[['Set up the domain','Build']]]];
 const save=()=>store.set('lld-board',cols);
 const render=()=>{el.innerHTML=`<div class="kb">${cols.map((c,ci)=>`<div class="col" data-c="${ci}"><h3>${esc(c[0])}<span>${c[1].length}</span></h3>
  ${c[1].map((t,ti)=>`<div class="tk" data-c="${ci}" data-t="${ti}"><span class="tg" style="background:${tags[t[1]]}22;color:${tags[t[1]]}">${esc(t[1])}</span><p>${esc(t[0])}</p>
   <div class="mv"><small style="color:var(--mut)">Drag to move</small><span><button type="button" data-mv="-1" aria-label="Move left" ${ci?'':'disabled'}>←</button><button type="button" data-mv="1" aria-label="Move right" ${ci<2?'':'disabled'}>→</button></span></div></div>`).join('')}
  ${ci===0?`<form class="add"><input type="text" placeholder="New task" aria-label="New task" maxlength="60"><button class="btn main" type="submit">Add</button></form>`:''}</div>`).join('')}</div>
  <p class="note">Drag cards between columns, or use the arrows. Your board is kept in this browser.</p>`};
 render();
 el.addEventListener('submit',e=>{e.preventDefault();const i=$('input',e.target),v=i.value.trim();if(!v)return;const k=Object.keys(tags);cols[0][1].push([v,k[Math.floor(Math.random()*4)]]);save();render();$('.add input',el).focus()});
 el.addEventListener('click',e=>{const b=e.target.closest('[data-mv]');if(!b)return;const tk=b.closest('.tk'),c=+tk.dataset.c,t=+tk.dataset.t,n=c+ +b.dataset.mv;if(n<0||n>2)return;cols[n][1].push(cols[c][1].splice(t,1)[0]);save();render()});
 let drag=null;
 el.addEventListener('pointerdown',e=>{const tk=e.target.closest('.tk');if(!tk||e.target.closest('button'))return;e.preventDefault();
  const r=tk.getBoundingClientRect(),g=tk.cloneNode(true);g.classList.add('ghost');g.style.width=r.width+'px';document.body.appendChild(g);
  drag={tk,g,dx:e.clientX-r.left,dy:e.clientY-r.top,c:+tk.dataset.c,t:+tk.dataset.t,id:e.pointerId};tk.classList.add('drag');move(e)});
 const target=e=>{const u=document.elementFromPoint(e.clientX,e.clientY),col=u&&u.closest('.col');if(!col||!el.contains(col))return null;
  const ci=+col.dataset.c,cards=$$('.tk:not(.drag)',col);let idx=cards.length;for(let i=0;i<cards.length;i++){const b=cards[i].getBoundingClientRect();if(e.clientY<b.top+b.height/2){idx=i;break}}return{ci,idx,col}};
 const move=e=>{if(!drag||e.pointerId!==drag.id)return;drag.g.style.left=e.clientX-drag.dx+'px';drag.g.style.top=e.clientY-drag.dy+'px';
  $$('.col',el).forEach(c=>c.classList.remove('over'));const tg=target(e);if(tg)tg.col.classList.add('over')};
 const up=e=>{if(!drag||e.pointerId!==drag.id)return;const tg=target(e);drag.g.remove();const d=drag;drag=null;
  if(tg){const item=cols[d.c][1].splice(d.t,1)[0];let idx=tg.idx;cols[tg.ci][1].splice(idx,0,item);save()}render()};
 addEventListener('pointermove',move);addEventListener('pointerup',up);addEventListener('pointercancel',up);
 return()=>{removeEventListener('pointermove',move);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);if(drag)drag.g.remove()};
}

function booking(el){
 const svcs=[['Intro call','30 min, video'],['Product demo','45 min, video'],['Strategy session','60 min, in person']];
 const now=new Date(),today=new Date(now.getFullYear(),now.getMonth(),now.getDate());
 let st={step:0,svc:null,y:today.getFullYear(),m:today.getMonth(),day:null,slot:null,name:'',email:''};
 const times=['9:00 am','9:30 am','10:30 am','11:00 am','12:00 pm','2:00 pm','2:30 pm','3:30 pm','4:30 pm'];
 const taken=(d,i)=>((d.getDate()*7+i*13+d.getMonth())%5)===0;
 const fmt=d=>d.toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long'});
 const render=()=>{
  const steps=['Service','Date and time','Your details','Confirmed'].map((n,i)=>`<span class="${i===st.step?'on':''}">${i+1}. ${n}</span>`).join('');
  let h='';
  if(st.step===0)h=`<p class="lbl">What would you like to book?</p><div class="svc">${svcs.map((s,i)=>`<button type="button" data-svc="${i}" aria-pressed="${st.svc===i}"><strong>${s[0]}</strong><small>${s[1]}</small></button>`).join('')}</div>
   <div class="row" style="margin-top:16px"><button class="btn main" data-go="1" ${st.svc===null?'disabled':''}>Next</button></div>`;
  if(st.step===1){const first=new Date(st.y,st.m,1),off=(first.getDay()+6)%7,days=new Date(st.y,st.m+1,0).getDate(),canPrev=new Date(st.y,st.m,1)>new Date(today.getFullYear(),today.getMonth(),1);
   let cal=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(d=>`<div class="dh">${d}</div>`).join('')+'<div></div>'.repeat(off);
   for(let d=1;d<=days;d++){const dt=new Date(st.y,st.m,d),dis=dt<today||dt.getDay()===0;cal+=`<button type="button" data-day="${d}" ${dis?'disabled':''} aria-pressed="${!!st.day&&+st.day===+dt}">${d}</button>`}
   const sl=st.day?times.map((t,i)=>`<button type="button" data-slot="${i}" ${taken(st.day,i)?'disabled':''} aria-pressed="${st.slot===i}">${t}</button>`).join(''):'<p class="note">Pick a date to see free times.</p>';
   h=`<div class="bk"><div class="box"><div class="mh"><button type="button" data-mo="-1" aria-label="Previous month" ${canPrev?'':'disabled'}>‹</button><strong>${first.toLocaleDateString('en-IN',{month:'long',year:'numeric'})}</strong><button type="button" data-mo="1" aria-label="Next month">›</button></div><div class="cal">${cal}</div></div>
   <div class="box"><p class="lbl">${st.day?fmt(st.day):'Free times'}</p><div class="slots">${sl}</div></div></div>
   <div class="row" style="margin-top:16px"><button class="btn" data-go="0">Back</button><button class="btn main" data-go="2" ${st.slot===null?'disabled':''}>Next</button></div>`}
  if(st.step===2)h=`<form class="box" id="bf" style="max-width:520px"><p class="lbl">${esc(svcs[st.svc][0])}, ${fmt(st.day)} at ${times[st.slot]}</p>
   <label class="lbl" for="bn">Name</label><input type="text" id="bn" required value="${esc(st.name)}" autocomplete="name"><div style="height:12px"></div>
   <label class="lbl" for="be">Email</label><input type="email" id="be" required value="${esc(st.email)}" autocomplete="email">
   <div class="row" style="margin-top:16px"><button class="btn" type="button" data-go="1">Back</button><button class="btn main" type="submit">Confirm booking</button></div></form>`;
  if(st.step===3)h=`<div class="box done"><div class="tick">✓</div><h3 style="font:700 26px var(--hd);margin:0 0 8px">You're booked, ${esc(st.name.split(' ')[0])}</h3>
   <p>${esc(svcs[st.svc][0])} on ${fmt(st.day)} at ${times[st.slot]}.</p><p class="note">This is a prototype, so nothing was sent to ${esc(st.email)}.</p>
   <div class="row" style="justify-content:center;margin-top:14px"><button class="btn main" data-reset>Book another</button></div></div>`;
  el.innerHTML=`<div class="steps">${steps}</div>${h}`};
 render();
 el.addEventListener('click',e=>{const t=e.target.closest('button');if(!t||t.disabled)return;const d=t.dataset;
  if(d.svc!=null)st.svc=+d.svc;else if(d.go!=null)st.step=+d.go;else if(d.mo!=null){st.m+=+d.mo;if(st.m<0){st.m=11;st.y--}if(st.m>11){st.m=0;st.y++}}
  else if(d.day!=null){st.day=new Date(st.y,st.m,+d.day);st.slot=null}else if(d.slot!=null)st.slot=+d.slot;else if('reset' in d)st={...st,step:0,svc:null,day:null,slot:null};else return;render()});
 el.addEventListener('submit',e=>{e.preventDefault();st.name=$('#bn',el).value.trim();st.email=$('#be',el).value.trim();if(!st.name||!st.email)return;st.step=3;render()});
}

function shop(el){
 const cols=[['Ocean','#1b2cff'],['Ember','#ff6a3d'],['Graphite','#0b0c10'],['Fern','#2fd5a5']],sizes=['41 mm','45 mm'],base=18999;
 let col=0,size=0,cart=store.get('lld-cart',[]),open=false;
 const watch=c=>`<svg viewBox="0 0 200 320" aria-label="Aura watch in ${cols[c][0]}"><rect x="62" y="0" width="76" height="320" rx="30" fill="${cols[c][1]}"/>
  <rect x="62" y="0" width="76" height="320" rx="30" fill="url(#sh)"/><defs><linearGradient id="sh" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".25"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".2"/></linearGradient></defs>
  <rect x="30" y="80" width="140" height="160" rx="40" fill="#1b1f26"/><rect x="42" y="92" width="116" height="136" rx="30" fill="#07090c"/>
  <circle cx="100" cy="160" r="38" fill="none" stroke="#1d232c" stroke-width="9"/><circle cx="100" cy="160" r="38" fill="none" stroke="${cols[c][1]}" stroke-width="9" stroke-linecap="round" stroke-dasharray="170 240" transform="rotate(-90 100 160)"/>
  <text x="100" y="166" text-anchor="middle" fill="#fff" font-family="Sora" font-weight="700" font-size="20">7,842</text><text x="100" y="186" text-anchor="middle" fill="#8a93a0" font-family="Inter" font-size="10">steps</text>
  <rect x="168" y="140" width="8" height="40" rx="4" fill="#2a303a"/></svg>`;
 const price=()=>base+(size?2000:0);
 const total=()=>cart.reduce((a,i)=>a+i.p*i.q,0),count=()=>cart.reduce((a,i)=>a+i.q,0);
 const render=()=>{el.style.position='relative';
  el.innerHTML=`<div class="shop"><div class="stage" id="stg">${watch(col)}</div><div>
  <div class="row" style="justify-content:space-between"><small style="color:var(--mut);font-weight:600">Sample store</small><button type="button" class="btn cartbtn" data-cart>Cart${count()?`<b>${count()}</b>`:''}</button></div>
  <h3>Aura watch</h3><p style="color:var(--mut);margin:0">Health tracking, a bright always-on screen and up to seven days on one charge.</p>
  <div class="price">${inr(price())}</div>
  <p class="lbl">Colour: ${cols[col][0]}</p><div class="sw">${cols.map((c,i)=>`<button type="button" data-col="${i}" style="background:${c[1]}" aria-label="${c[0]}" aria-pressed="${i===col}"></button>`).join('')}</div>
  <p class="lbl" style="margin-top:16px">Case size</p><div class="chips">${sizes.map((s,i)=>`<button type="button" class="chip" data-size="${i}" aria-pressed="${i===size}">${s}${i?' (+'+inr(2000)+')':''}</button>`).join('')}</div>
  <div class="row" style="margin-top:22px"><button type="button" class="btn main" data-add style="flex:1">Add to cart</button></div>
  <p class="note">Free delivery, 30-day returns. Sample product and prices.</p></div></div>
  ${open?`<div class="drawer" role="dialog" aria-label="Cart"><div class="row" style="justify-content:space-between"><strong style="font:700 20px var(--hd)">Your cart</strong><button type="button" class="btn" data-close aria-label="Close cart">×</button></div>
   <div style="flex:1;overflow:auto">${cart.length?cart.map((it,i)=>`<div class="ci"><i style="background:${cols[it.c][1]}"></i><div><strong>Aura watch</strong><br><small style="color:var(--mut)">${cols[it.c][0]}, ${sizes[it.s]}</small><div class="qty"><button type="button" data-q="${i}" data-d="-1" aria-label="One fewer">−</button>${it.q}<button type="button" data-q="${i}" data-d="1" aria-label="One more">+</button></div></div><strong>${inr(it.p*it.q)}</strong></div>`).join(''):'<p class="note">Your cart is empty.</p>'}</div>
   <div class="row" style="justify-content:space-between;font-weight:600"><span>Subtotal</span><span>${inr(total())}</span></div>
   <button type="button" class="btn main" data-checkout ${cart.length?'':'disabled'}>Checkout</button><p class="note" id="co"></p></div>`:''}`;
  const stg=$('#stg',el),svg=$('svg',stg);
  stg.addEventListener('pointermove',e=>{const r=stg.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;svg.style.transform=`rotateY(${x*30}deg) rotateX(${-y*20}deg)`});
  stg.addEventListener('pointerleave',()=>{svg.style.transform=''})};
 render();
 el.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;const d=t.dataset;
  if(d.col!=null)col=+d.col;else if(d.size!=null)size=+d.size;
  else if('add' in d){const f=cart.find(i=>i.c===col&&i.s===size);f?f.q++:cart.push({c:col,s:size,q:1,p:price()});open=true}
  else if('cart' in d)open=true;else if('close' in d)open=false;
  else if(d.q!=null){const it=cart[+d.q];it.q+= +d.d;if(it.q<1)cart.splice(+d.q,1)}
  else if('checkout' in d){$('#co',el).textContent='This is a prototype, so checkout stops here and no payment is taken.';return}else return;
  store.set('lld-cart',cart);render();if(open)el.scrollTop=0});
}

function budget(el){
 const cats=[['Rent','#1b2cff',30],['Food','#ff6a3d',15],['Transport','#2fd5a5',8],['Fun','#7fb2ff',10],['Savings','#d4ff3f',20]];
 let inc=store.get('lld-inc',60000),pct=store.get('lld-pct',cats.map(c=>c[2]));
 el.innerHTML=`<div class="bud"><div class="box"><div class="sl"><div><span>Monthly income</span><strong id="iv"></strong></div><input type="range" id="inc" min="10000" max="300000" step="1000" value="${inc}" aria-label="Monthly income"></div>
  ${cats.map((c,i)=>`<div class="sl"><div><span><i style="background:${c[1]}"></i>${c[0]}</span><strong id="v${i}"></strong></div><input type="range" data-i="${i}" min="0" max="60" value="${pct[i]}" aria-label="${c[0]} share of income"></div>`).join('')}</div>
  <div class="box"><div class="donut"><svg viewBox="0 0 200 200" id="dn"></svg><div class="mid"><strong id="left"></strong><small id="lt"></small></div></div><p id="adv" style="margin:14px 0 0"></p></div></div>
  <p class="note">Sample figures. Move the sliders to plan a month; nothing leaves your browser.</p>`;
 const upd=()=>{const used=pct.reduce((a,b)=>a+b,0),left=inc*(100-used)/100;$('#iv',el).textContent=inr(inc);
  pct.forEach((p,i)=>{$('#v'+i,el).textContent=`${inr(inc*p/100)} (${p}%)`});
  let a=0,arcs='';const C=2*Math.PI*70;
  [...pct.map((p,i)=>[p,cats[i][1]]),[Math.max(0,100-used),'#eceef1']].forEach(([p,c])=>{const L=Math.min(p,100-a)/100*C;if(L>0)arcs+=`<circle cx="100" cy="100" r="70" fill="none" stroke="${c}" stroke-width="30" stroke-dasharray="${L} ${C-L}" stroke-dashoffset="${-a/100*C}" transform="rotate(-90 100 100)"/>`;a+=p});
  $('#dn',el).innerHTML=arcs;$('#left',el).textContent=inr(Math.abs(left));$('#lt',el).textContent=left>=0?'left this month':'over budget';$('#left',el).style.color=left<0?'var(--hot)':'';
  $('#adv',el).textContent=used>100?`You've planned ${used-100}% more than you earn. Try trimming Fun or Food first.`:pct[4]>=20?`Nice: you're saving ${inr(inc*pct[4]/100)} a month, ${inr(inc*pct[4]/100*12)} a year.`:`Saving 20% of income is a common goal. That would be ${inr(inc*.2)} a month.`;
  store.set('lld-inc',inc);store.set('lld-pct',pct)};
 el.addEventListener('input',e=>{if(e.target.id==='inc')inc=+e.target.value;else if(e.target.dataset.i!=null)pct[+e.target.dataset.i]=+e.target.value;upd()});
 upd();
}


function route(el){
 const P=[[60,330],[150,310],[175,205],[330,190],[370,95],[520,80]],stops=['Order packed','Picked up by Arjun','On the way','Two stops away','Arriving','Delivered'];
 let f=0,step=2,speed=1,raf=0,last=performance.now();
 el.innerHTML=`<div class="rt"><div class="box map"><svg viewBox="0 0 580 400" id="mp" role="img" aria-label="Map with the courier's route">
  <rect width="580" height="400" fill="#e9ebef"/>${Array.from({length:7},(_,i)=>`<path d="M0 ${40+i*60} L580 ${20+i*64}" stroke="#fff" stroke-width="14"/><path d="M${40+i*90} 0 L${20+i*95} 400" stroke="#fff" stroke-width="14"/>`).join('')}
  <rect x="400" y="230" width="120" height="90" rx="12" fill="#cfe9dc"/><circle cx="110" cy="120" r="40" fill="#d9e2ff"/>
  <path id="rp" d="M${P.map(p=>p.join(' ')).join(' L')}" fill="none" stroke="#ff6a3d" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
  <path id="done" fill="none" stroke="#0b0c10" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="${P[0][0]}" cy="${P[0][1]}" r="9" fill="#0b0c10"/><circle cx="${P[5][0]}" cy="${P[5][1]}" r="12" fill="#ff6a3d"/><text x="${P[5][0]-30}" y="${P[5][1]-20}" font-size="14" font-weight="700" fill="#0b0c10">Home</text>
  <g id="cr"><circle r="15" fill="#0b0c10"/><circle r="6" fill="#d4ff3f"/></g></svg></div>
  <div class="box"><p class="lbl">Arriving in</p><p class="big" id="eta"></p><ol class="tl" id="tl"></ol>
  <div class="row"><button class="btn main" type="button" data-sp>Speed up</button><button class="btn" type="button" data-rs>Restart</button></div></div></div>
  <p class="note">Sample delivery, simulated in your browser.</p>`;
 const path=$('#rp',el),L=path.getTotalLength?path.getTotalLength():1000,cr=$('#cr',el),done=$('#done',el);
 const draw=()=>{const p=path.getPointAtLength?path.getPointAtLength(f*L):{x:0,y:0};cr.setAttribute('transform',`translate(${p.x} ${p.y})`);
  const pts=[];for(let i=0;i<=40;i++){const q=path.getPointAtLength?path.getPointAtLength(f*L*i/40):{x:0,y:0};pts.push(q.x.toFixed(1)+' '+q.y.toFixed(1))}done.setAttribute('d','M'+pts.join(' L'));
  const s=Math.min(5,1+Math.floor(f*4.999));if(f>=1)step=5;else step=s;
  $('#eta',el).textContent=f>=1?'Delivered':Math.max(1,Math.ceil((1-f)*14))+' min';
  $('#tl',el).innerHTML=stops.map((t,i)=>`<li class="${i<step?'ok':i===step?'now':''}">${t}</li>`).join('')};
 const tick=n=>{const dt=Math.min(.05,(n-last)/1000);last=n;if(f<1){f=Math.min(1,f+dt*.018*speed);draw()}raf=requestAnimationFrame(tick)};
 el.addEventListener('click',e=>{if(e.target.closest('[data-sp]')){speed=speed===1?5:1;e.target.closest('[data-sp]').textContent=speed===1?'Speed up':'Normal speed'}if(e.target.closest('[data-rs]')){f=0;draw()}});
 draw();raf=requestAnimationFrame(tick);
 return()=>cancelAnimationFrame(raf);
}

function forma(el){
 const TYPES={text:'Short answer',email:'Email',choice:'Multiple choice',rating:'Rating',long:'Long answer'};
 let fields=store.get('lld-form',[{t:'text',l:'Your name'},{t:'email',l:'Email address'},{t:'choice',l:'What do you need?',o:['A prototype','An AI agent','Both']},{t:'rating',l:'How urgent is it?'}]),title='Project enquiry',sent=false;
 const prev=f=>f.t==='choice'?`<div class="chips">${(f.o||['Option 1','Option 2']).map(o=>`<label class="chip rad"><input type="radio" name="${esc(f.l)}"> ${esc(o)}</label>`).join('')}</div>`
  :f.t==='rating'?`<div class="stars">${[1,2,3,4,5].map(n=>`<button type="button" class="star" data-star="${n}" aria-label="${n} of 5">★</button>`).join('')}</div>`
  :f.t==='long'?`<textarea rows="3" aria-label="${esc(f.l)}"></textarea>`:`<input type="${f.t==='email'?'email':'text'}" aria-label="${esc(f.l)}">`;
 const render=()=>{store.set('lld-form',fields);el.innerHTML=`<div class="fm"><div class="box"><p class="lbl">Add a field</p><div class="chips">${Object.entries(TYPES).map(([k,n])=>`<button type="button" class="chip" data-addf="${k}">+ ${n}</button>`).join('')}</div>
  <ol class="fl">${fields.map((f,i)=>`<li><input type="text" value="${esc(f.l)}" data-lab="${i}" aria-label="Field label"><small>${TYPES[f.t]}</small><span><button type="button" data-up="${i}" aria-label="Move up" ${i?'':'disabled'}>↑</button><button type="button" data-dn="${i}" aria-label="Move down" ${i<fields.length-1?'':'disabled'}>↓</button><button type="button" data-del="${i}" aria-label="Remove">×</button></span></li>`).join('')}</ol></div>
  <form class="box pv" id="pf"><h3>${esc(title)}</h3>${fields.map(f=>`<div class="fq"><label>${esc(f.l)}</label>${prev(f)}</div>`).join('')||'<p class="note">Add a field to start.</p>'}
  <button class="btn main" type="submit">Submit</button>${sent?'<p class="note">Submitted. This is a prototype, so nothing was sent.</p>':''}</form></div>`};
 render();
 el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.addf){fields.push({t:d.addf,l:TYPES[d.addf],o:d.addf==='choice'?['Option 1','Option 2','Option 3']:undefined})}
  else if(d.up){const i=+d.up;[fields[i-1],fields[i]]=[fields[i],fields[i-1]]}else if(d.dn){const i=+d.dn;[fields[i+1],fields[i]]=[fields[i],fields[i+1]]}
  else if(d.del){fields.splice(+d.del,1)}else if(d.star){$$('.star',b.parentNode).forEach(s=>s.classList.toggle('on',+s.dataset.star<=+d.star));return}else return;sent=false;render()});
 el.addEventListener('change',e=>{if(e.target.dataset.lab!=null){fields[+e.target.dataset.lab].l=e.target.value||'Untitled';sent=false;render()}});
 el.addEventListener('submit',e=>{e.preventDefault();sent=true;render()});
}

function tutor(el){
 const Q=[['Which gas do plants give off in photosynthesis?',['Oxygen','Nitrogen','Carbon dioxide','Helium'],0],
  ['What is the largest planet in our solar system?',['Saturn','Jupiter','Neptune','Earth'],1],
  ['How many sides does a hexagon have?',['Five','Seven','Six','Eight'],2],
  ['Which organ pumps blood around the body?',['Lungs','Liver','Kidneys','Heart'],3],
  ['What is 15% of 200?',['20','30','35','15'],1],
  ['Water boils at what temperature at sea level?',['90 °C','100 °C','110 °C','120 °C'],1]];
 let i=0,score=0,streak=0,best=store.get('lld-best',0),picked=null;
 const render=()=>{const done=i>=Q.length,pct=Math.round(i/Q.length*100),C=2*Math.PI*36;
  el.innerHTML=`<div class="qz"><div class="box qh"><svg viewBox="0 0 90 90" width="90" height="90" aria-label="${pct}% done"><circle cx="45" cy="45" r="36" fill="none" stroke="#e9ebef" stroke-width="10"/><circle cx="45" cy="45" r="36" fill="none" stroke="#2fd5a5" stroke-width="10" stroke-linecap="round" stroke-dasharray="${C*pct/100} ${C}" transform="rotate(-90 45 45)"/><text x="45" y="51" text-anchor="middle" font-weight="700" font-size="18">${pct}%</text></svg>
  <div><p class="lbl">Score</p><p class="big">${score}/${Q.length}</p></div><div><p class="lbl">Streak</p><p class="big">${streak}</p></div><div><p class="lbl">Best</p><p class="big">${best}</p></div></div>
  ${done?`<div class="box done"><div class="tick">✓</div><h3>You scored ${score} out of ${Q.length}</h3><button class="btn main" type="button" data-again>Try again</button></div>`
  :`<div class="box qc"><p class="lbl">Question ${i+1} of ${Q.length}</p><h3>${Q[i][0]}</h3><div class="ans">${Q[i][1].map((a,k)=>`<button type="button" data-a="${k}" class="${picked==null?'':k===Q[i][2]?'right':k===picked?'wrong':''}" ${picked!=null?'disabled':''}>${a}</button>`).join('')}</div>
  ${picked!=null?`<p class="fb ${picked===Q[i][2]?'ok':'no'}">${picked===Q[i][2]?'Correct.':'Not quite: the answer is '+Q[i][1][Q[i][2]]+'.'}</p><button class="btn main" type="button" data-next>${i===Q.length-1?'See score':'Next question'}</button>`:''}</div>`}</div>`};
 render();
 el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.a!=null&&picked==null){picked=+d.a;if(picked===Q[i][2]){score++;streak++;if(streak>best){best=streak;store.set('lld-best',best)}}else streak=0}
  else if('next' in d){i++;picked=null}else if('again' in d){i=0;score=0;streak=0;picked=null}else return;render()});
}

function chord(el){
 const T=[['Night Drive','LLD Sessions',214],['Glass City','Halo Park',187],['Slow Orbit','Mira Lane',242],['Paper Moons','The Quiet Hours',199],['Low Tide','Coastline',226]];
 let cur=0,play=false,pos=0,liked=store.get('lld-liked',[]),raf=0,last=performance.now(),ph=0;
 const mm=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
 el.innerHTML=`<div class="mu"><div class="box dark"><canvas id="viz" class="viz"></canvas><div class="np"><div><h3 id="tt"></h3><p id="ta"></p></div><button type="button" class="lk" id="lk" aria-label="Like">♥</button></div>
  <input type="range" id="sk" min="0" max="1000" value="0" aria-label="Position"><div class="tm"><span id="t0">0:00</span><span id="t1"></span></div>
  <div class="ctl"><button type="button" data-pv aria-label="Previous">⏮</button><button type="button" class="pp" data-pl aria-label="Play">▶</button><button type="button" data-nx aria-label="Next">⏭</button></div></div>
  <div class="box"><p class="lbl">Up next</p><ol class="pl" id="pl"></ol></div></div><p class="note">Sample tracks with a simulated visualiser; no audio plays.</p>`;
 const cv=$('#viz',el),cx=cv.getContext('2d');
 const ui=()=>{const t=T[cur];$('#tt',el).textContent=t[0];$('#ta',el).textContent=t[1];$('#t1',el).textContent=mm(t[2]);$('#t0',el).textContent=mm(pos);$('#sk',el).value=pos/t[2]*1000;
  $('[data-pl]',el).textContent=play?'❚❚':'▶';$('[data-pl]',el).setAttribute('aria-label',play?'Pause':'Play');$('#lk',el).classList.toggle('on',liked.includes(t[0]));
  $('#pl',el).innerHTML=T.map((x,i)=>`<li><button type="button" data-tr="${i}" class="${i===cur?'on':''}"><strong>${x[0]}</strong><small>${x[1]} · ${mm(x[2])}</small></button></li>`).join('')};
 const draw=()=>{const w=cv.clientWidth,h=cv.clientHeight,d=devicePixelRatio||1;if(cv.width!==w*d){cv.width=w*d;cv.height=h*d}cx.setTransform(d,0,0,d,0,0);cx.clearRect(0,0,w,h);const n=48,bw=w/n;
  for(let i=0;i<n;i++){const a=play?.25+.75*Math.abs(Math.sin(i*.45+ph*3)*Math.cos(i*.12+ph*1.3)):.08+.04*Math.sin(i*.6);const bh=a*h*.9;cx.fillStyle=i%8===0?'#d4ff3f':'#1b2cff';cx.beginPath();cx.roundRect?cx.roundRect(i*bw+2,h-bh,bw-4,bh,4):cx.rect(i*bw+2,h-bh,bw-4,bh);cx.fill()}};
 const tick=n=>{const dt=Math.min(.05,(n-last)/1000);last=n;if(play){pos+=dt;ph+=dt*(reduce?.2:1);if(pos>=T[cur][2]){cur=(cur+1)%T.length;pos=0}if(Math.floor(pos*4)!==Math.floor((pos-dt)*4))ui()}draw();raf=requestAnimationFrame(tick)};
 el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if('pl' in d)play=!play;else if('nx' in d){cur=(cur+1)%T.length;pos=0}else if('pv' in d){cur=(cur+T.length-1)%T.length;pos=0}else if(d.tr!=null){cur=+d.tr;pos=0;play=true}
  else if(b.id==='lk'){const n=T[cur][0];liked=liked.includes(n)?liked.filter(x=>x!==n):[...liked,n];store.set('lld-liked',liked)}else return;ui()});
 el.addEventListener('input',e=>{if(e.target.id==='sk'){pos=e.target.value/1000*T[cur][2];ui()}});
 ui();raf=requestAnimationFrame(tick);return()=>cancelAnimationFrame(raf);
}

function lens(el){
 const PRE={Original:[100,100,100,0,0],Vivid:[105,120,150,0,0],Dusk:[95,110,90,-20,0],Mono:[105,125,0,0,0],Film:[102,90,80,10,15],Cool:[100,105,110,40,0]};
 let v=PRE.Vivid.slice(),split=50,name='Vivid';
 el.innerHTML=`<div class="le"><div class="box"><div class="ph" id="ph"><canvas id="lc" width="960" height="600"></canvas><canvas id="lc2" width="960" height="600"></canvas><div class="hd" id="hd"><span>⇆</span></div><b class="ltag l">Before</b><b class="ltag r">After</b></div></div>
  <div class="box"><p class="lbl">Presets</p><div class="chips">${Object.keys(PRE).map(k=>`<button type="button" class="chip" data-pre="${k}" aria-pressed="${k===name}">${k}</button>`).join('')}</div>
  ${[['Brightness',0,60,150],['Contrast',1,50,160],['Saturation',2,0,200],['Hue',3,-180,180],['Warmth',4,0,60]].map(s=>`<div class="sl"><div><span>${s[0]}</span><strong id="lv${s[1]}"></strong></div><input type="range" data-k="${s[1]}" min="${s[2]}" max="${s[3]}" aria-label="${s[0]}"></div>`).join('')}</div></div>
  <p class="note">Drag the handle to compare. The photo is drawn by code, so no image leaves your browser.</p>`;
 const paint=c=>{const x=c.getContext('2d'),w=960,h=600;const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#ff8f5e');g.addColorStop(.5,'#ffd7a6');g.addColorStop(.52,'#2a3cff');g.addColorStop(1,'#0b0c10');x.fillStyle=g;x.fillRect(0,0,w,h);
  x.fillStyle='#fff3cf';x.beginPath();x.arc(600,300,80,0,7);x.fill();x.fillStyle='rgba(255,240,200,.5)';for(let i=0;i<14;i++){x.fillRect(560-i*6,330+i*16,80+i*12,4)}
  x.fillStyle='#3b2b5c';x.beginPath();x.moveTo(0,320);x.lineTo(180,180);x.lineTo(330,290);x.lineTo(450,220);x.lineTo(620,312);x.lineTo(960,312);x.lineTo(960,320);x.fill();
  x.fillStyle='#0b0c10';x.beginPath();x.moveTo(0,600);x.lineTo(0,470);x.quadraticCurveTo(200,420,420,520);x.lineTo(420,600);x.fill();x.fillRect(110,330,8,150);x.beginPath();x.arc(114,330,50,0,7);x.fill()};
 const a=$('#lc',el),b=$('#lc2',el);paint(a);paint(b);
 const apply=()=>{b.style.filter=`brightness(${v[0]}%) contrast(${v[1]}%) saturate(${v[2]}%) hue-rotate(${v[3]}deg) sepia(${v[4]}%)`;b.style.clipPath=`inset(0 0 0 ${split}%)`;$('#hd',el).style.left=split+'%';
  ['%','%','%','°','%'].forEach((u,k)=>{$('#lv'+k,el).textContent=v[k]+u;$(`[data-k="${k}"]`,el).value=v[k]})};
 el.addEventListener('input',e=>{const k=e.target.dataset.k;if(k!=null){v[+k]=+e.target.value;name='';$$('[data-pre]',el).forEach(x=>x.setAttribute('aria-pressed','false'));apply()}});
 el.addEventListener('click',e=>{const p=e.target.closest('[data-pre]');if(!p)return;name=p.dataset.pre;v=PRE[name].slice();$$('[data-pre]',el).forEach(x=>x.setAttribute('aria-pressed',String(x===p)));apply()});
 const ph=$('#ph',el);let drag=false;const mv=e=>{const r=ph.getBoundingClientRect();split=Math.max(0,Math.min(100,(e.clientX-r.left)/r.width*100));apply()};
 ph.addEventListener('pointerdown',e=>{drag=true;ph.setPointerCapture&&ph.setPointerCapture(e.pointerId);mv(e)});ph.addEventListener('pointermove',e=>{if(drag)mv(e)});ph.addEventListener('pointerup',()=>{drag=false});ph.addEventListener('pointercancel',()=>{drag=false});
 apply();
}

LLD.demos={pulse,flow:board,slot:booking,aura:shop,ledger:budget,route,forma,tutor,chord,lens};
})();
