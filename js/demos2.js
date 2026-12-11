/* Twelve more working prototypes, one or more per line of work. Each is LLD.demos[id](element) and may return a clean-up function. */
(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const inr=n=>'₹'+Math.round(n).toLocaleString('en-IN');
const store={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const fill=r=>{const p=(r.value-r.min)/(r.max-r.min)*100;r.style.setProperty('--v',p+'%')};
const fills=el=>$$('input[type=range]',el).forEach(fill);

/* Restaurants: menu and ordering */
function menu(el){
 const ITEMS=[['Masala fries','Starters',149,['veg','vegan','spicy']],['Tandoori wings','Starters',289,['spicy']],['Hummus bowl','Starters',199,['veg','vegan','gf']],
  ['Paneer wrap','Mains',229,['veg']],['Butter chicken','Mains',349,['gf']],['Veg biryani','Mains',259,['veg','gf','spicy']],['Fish tacos','Mains',319,[]],['Buddha bowl','Mains',279,['veg','vegan','gf']],
  ['Brownie','Desserts',179,['veg']],['Mango sorbet','Desserts',149,['veg','vegan','gf']],['Cold coffee','Drinks',159,['veg']],['Lime soda','Drinks',99,['veg','vegan','gf']]];
 const TAGS={veg:'Vegetarian',vegan:'Vegan',gf:'Gluten-free',spicy:'Spicy'},CL=['#d4ff3f','#ff6a3d','#2fd5a5','#7fb2ff'];
 let tab='All',diet=[],cart={},stage=-1,timer=0,num=0;
 const render=()=>{const list=ITEMS.filter(i=>(tab==='All'||i[1]===tab)&&diet.every(d=>i[3].includes(d)));const ids=Object.keys(cart).filter(k=>cart[k]>0);
  const sub=ids.reduce((s,k)=>s+ITEMS[k][2]*cart[k],0),tax=sub*.05;
  el.innerHTML=`<div class="mn"><div><div class="seg2" role="group" aria-label="Course">${['All','Starters','Mains','Desserts','Drinks'].map(t=>`<button type="button" data-tab="${t}" aria-pressed="${t===tab}">${t}</button>`).join('')}</div>
  <div class="chips" style="margin:12px 0 16px">${Object.entries(TAGS).map(([k,n])=>`<button type="button" class="chip" data-diet="${k}" aria-pressed="${diet.includes(k)}">${n}</button>`).join('')}</div>
  <div class="mgrid">${list.map(i=>{const k=ITEMS.indexOf(i);return`<div class="mi"><div class="dish" style="--c:${CL[k%4]}"><i></i></div><div><strong>${i[0]}</strong><small>${i[3].map(t=>TAGS[t]).join(' · ')||'Chef’s pick'}</small><b>${inr(i[2])}</b></div>
   ${cart[k]?`<span class="step"><button type="button" data-dec="${k}" aria-label="One less ${i[0]}">−</button><em>${cart[k]}</em><button type="button" data-inc="${k}" aria-label="One more ${i[0]}">+</button></span>`:`<button type="button" class="btn sm" data-inc="${k}">Add</button>`}</div>`}).join('')||'<p class="note">Nothing matches those filters.</p>'}</div></div>
  <aside class="box ord"><p class="lbl">Your order</p>${stage>=0?`<div class="ticket"><p class="lbl">Order #${num}</p>${['Received','Cooking','Ready at the pass'].map((s,i)=>`<div class="tstep ${i<=stage?'on':''}"><i></i>${s}</div>`).join('')}
   ${stage>=2?'<button type="button" class="btn main" data-new>Start a new order</button>':''}</div>`:ids.length?`<ul class="ol">${ids.map(k=>`<li><span>${cart[k]} × ${ITEMS[k][0]}</span><b>${inr(ITEMS[k][2]*cart[k])}</b></li>`).join('')}</ul>
   <dl class="tot"><dt>Subtotal</dt><dd>${inr(sub)}</dd><dt>GST 5%</dt><dd>${inr(tax)}</dd><dt class="g">Total</dt><dd class="g">${inr(sub+tax)}</dd></dl><button type="button" class="btn main wide" data-send>Send to kitchen</button>`:'<p class="note" style="margin:0">Add dishes to start an order.</p>'}</aside></div>
  <p class="note">Sample menu and prices. Nothing is ordered.</p>`};
 render();
 el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const d=b.dataset;
  if(d.tab)tab=d.tab;else if(d.diet)diet=diet.includes(d.diet)?diet.filter(x=>x!==d.diet):[...diet,d.diet];else if(d.inc!=null)cart[d.inc]=(cart[d.inc]||0)+1;else if(d.dec!=null)cart[d.dec]=Math.max(0,cart[d.dec]-1);
  else if('send' in d){num=100+Math.floor(Math.random()*900);stage=0;const adv=()=>{timer=setTimeout(()=>{stage++;render();if(stage<2)adv()},2200)};adv()}else if('new' in d){cart={};stage=-1}else return;render()});
 return()=>clearTimeout(timer);
}

/* Restaurants: floor-plan reservations */
function tables(el){
 const T=[[90,90,2,'r'],[220,90,2,'r'],[350,90,4,'s'],[490,90,4,'s'],[90,230,4,'s'],[240,240,6,'l'],[420,240,6,'l'],[90,370,2,'r'],[220,370,2,'r'],[360,380,4,'s'],[500,370,8,'b']];
 const TIMES=['18:00','19:00','20:00','21:00'];let party=2,time='19:00',sel=null,done=false;
 const taken=i=>((i*7+TIMES.indexOf(time)*5)%11)<3;
 const render=()=>{const fit=i=>T[i][2]>=party&&T[i][2]<=party+3;
  el.innerHTML=done?`<div class="box done"><div class="tick">✓</div><h3>Table ${sel+1} is yours</h3><p>${party} ${party>1?'people':'person'} at ${time} tonight.</p><button type="button" class="btn main" data-again>Book another</button></div>`
  :`<div class="tb"><div class="box"><p class="lbl">Party size</p><span class="step big"><button type="button" data-p="-1" aria-label="Fewer people">−</button><em>${party}</em><button type="button" data-p="1" aria-label="More people">+</button></span>
   <p class="lbl" style="margin-top:18px">Time tonight</p><div class="chips">${TIMES.map(t=>`<button type="button" class="chip" data-t="${t}" aria-pressed="${t===time}">${t}</button>`).join('')}</div>
   <div class="legend"><span><i class="free"></i>Free</span><span><i class="busy"></i>Booked</span><span><i class="pick"></i>Your pick</span></div>
   ${sel!=null?`<p class="pickline">Table ${sel+1} · ${T[sel][2]} seats</p><button type="button" class="btn main wide" data-ok>Reserve table ${sel+1}</button>`:'<p class="note">Choose a free table on the plan.</p>'}</div>
   <div class="box plan"><svg viewBox="0 0 600 470" role="group" aria-label="Floor plan"><rect x="8" y="8" width="584" height="454" rx="22" fill="#f4f5f7"/><rect x="460" y="190" width="120" height="16" rx="8" fill="#dfe2e8"/><text x="476" y="230" font-size="14" fill="#565c68">Bar</text><rect x="20" y="440" width="140" height="10" rx="5" fill="#0b0c10"/><text x="24" y="432" font-size="13" fill="#565c68">Entrance</text>
   ${T.map((t,i)=>{const bad=taken(i)||!fit(i),on=sel===i,c=on?'#ff6a3d':bad?'#e4e7ec':'#dde2ff',w=t[3]==='r'?60:t[3]==='s'?80:t[3]==='l'?130:150,h=t[3]==='r'?60:70;
    return`<g class="tbl ${bad?'off':''}" tabindex="${bad?-1:0}" role="button" aria-label="Table ${i+1}, ${t[2]} seats${bad?', not available':''}" data-tb="${i}">${t[3]==='r'?`<circle cx="${t[0]+30}" cy="${t[1]+30}" r="30" fill="${c}"/>`:`<rect x="${t[0]}" y="${t[1]}" width="${w}" height="${h}" rx="14" fill="${c}"/>`}
    <text x="${t[0]+w/2}" y="${t[1]+h/2+5}" text-anchor="middle" font-size="15" font-weight="700" fill="${on?'#fff':bad?'#9aa1ad':'#0b0c10'}">T${i+1} · ${t[2]}</text></g>`}).join('')}</svg></div></div>`};
 render();
 const pick=g=>{if(!g||g.classList.contains('off'))return;sel=+g.dataset.tb;render()};
 el.addEventListener('click',e=>{const g=e.target.closest('[data-tb]');if(g)return pick(g);const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.p){party=Math.max(1,Math.min(8,party+ +d.p));sel=null}else if(d.t){time=d.t;sel=null}else if('ok' in d)done=true;else if('again' in d){done=false;sel=null}else return;render()});
 el.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.closest('[data-tb]')){e.preventDefault();pick(e.target.closest('[data-tb]'))}});
}

/* Clinics: check-in and live queue */
function queue(el){
 const DOCS=['Dr Rao · General','Dr Iyer · Dental','Dr Khan · Skin'];
 let q=[['A13','Meera',0],['A14','Rahul',1],['A15','Fatima',0],['A16','John',2],['A17','Lakshmi',0]],now=['A12','Anil',0],n=18,mine=null,notify=true,timer=0,msg='';
 const render=()=>{const pos=mine?q.findIndex(x=>x[0]===mine):-1;
  el.innerHTML=`<div class="qu"><div class="box dark now"><p class="lbl">Now serving</p><p class="tok">${now[0]}</p><p>${esc(now[1])} · ${DOCS[now[2]]}</p>
   ${mine?`<div class="you"><p class="lbl">Your token</p><strong>${mine}</strong><span>${pos<0?(now[0]===mine?'It’s your turn. Please go to the room.':'Done. Thanks for visiting.'):pos===0?'You’re next':pos+' ahead of you · about '+(pos+1)*6+' min'}</span></div>`:''}</div>
   <div class="box"><p class="lbl">Waiting (${q.length})</p><ol class="ql">${q.map(x=>`<li class="${x[0]===mine?'me':''}"><b>${x[0]}</b><span>${esc(x[1])}</span><small>${DOCS[x[2]].split(' · ')[0]}</small></li>`).join('')||'<li>No one waiting</li>'}</ol></div>
   <form class="box" id="ck"><p class="lbl">Check in</p>${mine?`<p>You’re checked in as <strong>${mine}</strong>.</p><label class="tgl"><input type="checkbox" id="nt" ${notify?'checked':''}><span></span>Message me when I’m next</label>${msg?`<p class="toastline">${msg}</p>`:''}`
   :`<label class="lbl" for="pn">Name</label><input type="text" id="pn" placeholder="Your name" required><div style="height:12px"></div><label class="lbl" for="pd">Doctor</label><select id="pd">${DOCS.map((d,i)=>`<option value="${i}">${d}</option>`).join('')}</select><div style="height:14px"></div><button class="btn main wide" type="submit">Get my token</button>`}</form></div>
   <p class="note">A simulated queue that moves every few seconds. No real clinic is contacted.</p>`};
 const tick=()=>{timer=setTimeout(()=>{if(q.length){now=q.shift();if(mine&&q[0]&&q[0][0]===mine&&notify)msg='Message sent: you’re next in line.';if(Math.random()<.5)q.push(['A'+n++,['Kiran','Divya','Omar','Sara'][n%4],n%3])}render();tick()},3500)};
 render();tick();
 el.addEventListener('submit',e=>{e.preventDefault();const nm=$('#pn',el).value.trim()||'Guest';mine='A'+n++;q.push([mine,nm,+$('#pd',el).value]);render()});
 el.addEventListener('change',e=>{if(e.target.id==='nt')notify=e.target.checked});
 return()=>clearTimeout(timer);
}

/* Real estate: property finder */
function nest(el){
 const AREAS=['Madhapur','Kondapur','Gachibowli','Banjara Hills','Jubilee Hills','Kukatpally','Miyapur','Begumpet'];
 const H=Array.from({length:16},(_,i)=>{const beds=1+i%4,type=i%5===4?'Villa':'Flat';return{id:i,beds,type,area:AREAS[i%8],price:Math.round((28+beds*17+(i*13)%30+(type==='Villa'?60:0))*1e5),sqft:500+beds*380+(i*37)%200,x:60+(i*97)%460,y:50+(i*61)%300,c:['#7fb2ff','#ff6a3d','#2fd5a5','#d4ff3f','#1b2cff'][i%5]}});
 let max=150,beds=0,type='Any',sort='low',hover=null,open=null,saved=store.get('lld-saved-homes',[]),slot=null,booked=false;
 const lakh=p=>p>=1e7?'₹'+(p/1e7).toFixed(2)+' Cr':'₹'+Math.round(p/1e5)+' L';
 const list=()=>H.filter(h=>h.price<=max*1e5&&(!beds||h.beds===beds||(beds===4&&h.beds>=4))&&(type==='Any'||h.type===type)).sort((a,b)=>sort==='low'?a.price-b.price:sort==='high'?b.price-a.price:b.sqft-a.sqft);
 const house=h=>`<svg viewBox="0 0 120 90" aria-hidden="true"><rect width="120" height="90" fill="${h.c}"/><rect x="${h.type==='Villa'?20:34}" y="${h.type==='Villa'?34:16}" width="${h.type==='Villa'?80:52}" height="${h.type==='Villa'?56:74}" fill="#fff" opacity=".92"/>${h.type==='Villa'?'<path d="M14 36 60 10 106 36z" fill="#0b0c10"/>':''}${Array.from({length:h.type==='Villa'?2:6},(_,k)=>`<rect x="${(h.type==='Villa'?34:42)+(k%2)*(h.type==='Villa'?34:20)}" y="${(h.type==='Villa'?48:26)+Math.floor(k/2)*20}" width="14" height="12" fill="${h.c}" opacity=".6"/>`).join('')}</svg>`;
 const render=()=>{const L=list();
  if(open!=null){const h=H[open];el.innerHTML=`<div class="nd"><button type="button" class="btn sm" data-back>← All homes</button><div class="ndg"><div class="ndpic">${house(h)}</div><div>
   <h3>${h.beds} BHK ${h.type.toLowerCase()} in ${h.area}</h3><p class="big">${lakh(h.price)}</p><div class="facts"><div><strong>${h.beds}</strong><span>bedrooms</span></div><div><strong>${h.sqft}</strong><span>sq ft</span></div><div><strong>${Math.round(h.price/h.sqft).toLocaleString('en-IN')}</strong><span>₹ per sq ft</span></div></div>
   ${booked?`<div class="box okbox">Viewing booked for ${slot}. The agent will message you directions.</div>`:`<p class="lbl">Book a viewing</p><div class="chips">${['Sat 11:00','Sat 16:00','Sun 11:00','Sun 16:00'].map(s=>`<button type="button" class="chip" data-slot="${s}" aria-pressed="${slot===s}">${s}</button>`).join('')}</div>
   <button type="button" class="btn main" style="margin-top:14px" data-book ${slot?'':'disabled'}>Book viewing</button>`}</div></div></div><p class="note">Sample homes and prices.</p>`;return}
  el.innerHTML=`<div class="ns"><div class="box nf"><div class="sl"><div><span>Budget up to</span><strong>${lakh(max*1e5)}</strong></div><input type="range" id="mx" min="40" max="220" step="5" value="${max}" aria-label="Budget"></div>
   <p class="lbl">Bedrooms</p><div class="seg2">${[[0,'Any'],[1,'1'],[2,'2'],[3,'3'],[4,'4+']].map(([v,n])=>`<button type="button" data-beds="${v}" aria-pressed="${beds===v}">${n}</button>`).join('')}</div>
   <p class="lbl" style="margin-top:14px">Type</p><div class="seg2">${['Any','Flat','Villa'].map(t=>`<button type="button" data-type="${t}" aria-pressed="${type===t}">${t}</button>`).join('')}</div>
   <p class="lbl" style="margin-top:14px">Sort</p><div class="sel"><select id="so" aria-label="Sort"><option value="low" ${sort==='low'?'selected':''}>Price, low to high</option><option value="high" ${sort==='high'?'selected':''}>Price, high to low</option><option value="big" ${sort==='big'?'selected':''}>Biggest first</option></select></div>
   <p class="note">${L.length} homes · ${saved.length} saved</p></div>
   <div class="nl">${L.map(h=>`<div class="hc ${hover===h.id?'hv':''}" data-h="${h.id}"><button type="button" class="hcm" data-open="${h.id}" aria-label="Open ${h.beds} BHK in ${h.area}">${house(h)}<span><strong>${lakh(h.price)}</strong><small>${h.beds} BHK ${h.type.toLowerCase()} · ${h.area} · ${h.sqft} sq ft</small></span></button><button type="button" class="heart ${saved.includes(h.id)?'on':''}" data-save="${h.id}" aria-label="Save">♥</button></div>`).join('')||'<p class="note">No homes match. Try a higher budget.</p>'}</div>
   <div class="box nmap"><svg viewBox="0 0 580 400" aria-label="Map of the homes shown"><rect width="580" height="400" fill="#e9ebef"/>${[60,150,240,330].map(y=>`<path d="M0 ${y} Q290 ${y-40} 580 ${y+10}" stroke="#fff" stroke-width="12" fill="none"/>`).join('')}${[90,230,370,500].map(x=>`<path d="M${x} 0 L${x-30} 400" stroke="#fff" stroke-width="12"/>`).join('')}<circle cx="300" cy="200" r="60" fill="#d4f2e6"/>
   ${L.map(h=>`<g class="pin ${hover===h.id?'hv':''}" data-open="${h.id}" data-h="${h.id}" transform="translate(${h.x} ${h.y})"><rect x="-34" y="-16" width="68" height="32" rx="16" fill="${hover===h.id?'#0b0c10':'#fff'}"/><text text-anchor="middle" y="5" font-size="13" font-weight="700" fill="${hover===h.id?'#fff':'#0b0c10'}">${lakh(h.price).replace('₹','')}</text></g>`).join('')}</svg></div></div>`;fills(el)};
 render();
 el.addEventListener('input',e=>{if(e.target.id==='mx'){max=+e.target.value;render();$('#mx',el).focus()}});
 el.addEventListener('change',e=>{if(e.target.id==='so'){sort=e.target.value;render()}});
 el.addEventListener('pointerover',e=>{const h=e.target.closest('[data-h]');const v=h?+h.dataset.h:null;if(v!==hover&&open==null){hover=v;$$('.hc,.pin',el).forEach(x=>x.classList.toggle('hv',+x.dataset.h===v))}});
 el.addEventListener('click',e=>{const t=e.target.closest('[data-open],[data-save],button');if(!t)return;const d=t.dataset;
  if(d.save!=null){const id=+d.save;saved=saved.includes(id)?saved.filter(x=>x!==id):[...saved,id];store.set('lld-saved-homes',saved)}
  else if(d.open!=null){open=+d.open;slot=null;booked=false}else if('back' in d)open=null;else if(d.beds!=null)beds=+d.beds;else if(d.type)type=d.type;else if(d.slot)slot=d.slot;else if('book' in d)booked=true;else return;render()});
}

/* Finance: loan calculator */
function emi(el){
 let P=4000000,R=8.5,Y=20;
 const render=()=>{const r=R/1200,n=Y*12,E=r?P*r*Math.pow(1+r,n)/(Math.pow(1+r,n)-1):P/n,tot=E*n,int=tot-P;
  let bal=P;const yrs=[];for(let y=1;y<=Y;y++){let pp=0,ii=0;for(let m=0;m<12;m++){const i=bal*r;const p=E-i;ii+=i;pp+=p;bal-=p}yrs.push([pp,ii])}
  const mx=Math.max(...yrs.map(v=>v[0]+v[1])),bw=520/Y,C=2*Math.PI*70,pf=P/tot;
  el.innerHTML=`<div class="lo"><div class="box">${[['amt','Loan amount',P,500000,20000000,100000,inr(P)],['rate','Interest rate',R,5,15,.1,R.toFixed(1)+'%'],['yrs','Years',Y,1,30,1,Y+' years']].map(s=>`<div class="sl"><div><span>${s[1]}</span><strong>${s[6]}</strong></div><input type="range" data-k="${s[0]}" min="${s[3]}" max="${s[4]}" step="${s[5]}" value="${s[2]}" aria-label="${s[1]}"></div>`).join('')}
   <div class="emi"><p class="lbl">Monthly payment</p><p class="big">${inr(E)}</p></div>
   <div class="donut2"><svg viewBox="0 0 180 180" width="170" aria-label="Principal ${Math.round(pf*100)} percent, interest ${100-Math.round(pf*100)} percent"><circle cx="90" cy="90" r="70" fill="none" stroke="#ff6a3d" stroke-width="26"/><circle cx="90" cy="90" r="70" fill="none" stroke="#1b2cff" stroke-width="26" stroke-dasharray="${C*pf} ${C}" transform="rotate(-90 90 90)"/></svg>
   <dl class="tot"><dt><i style="background:#1b2cff"></i>Principal</dt><dd>${inr(P)}</dd><dt><i style="background:#ff6a3d"></i>Interest</dt><dd>${inr(int)}</dd><dt class="g">Total paid</dt><dd class="g">${inr(tot)}</dd></dl></div></div>
   <div class="box"><p class="lbl">What each year’s payments go to</p><svg viewBox="0 0 560 300" class="amort" role="img" aria-label="Yearly split of principal and interest">${yrs.map((v,i)=>{const h1=v[1]/mx*250,h0=v[0]/mx*250;return`<g><title>Year ${i+1}: principal ${inr(v[0])}, interest ${inr(v[1])}</title><rect x="${30+i*bw}" y="${270-h1}" width="${Math.max(2,bw-3)}" height="${h1}" rx="2" fill="#ff6a3d"/><rect x="${30+i*bw}" y="${270-h1-h0}" width="${Math.max(2,bw-3)}" height="${h0}" rx="2" fill="#1b2cff"/></g>`}).join('')}
   <line x1="30" y1="270" x2="550" y2="270" stroke="#dfe2e8"/><text x="30" y="292" font-size="12" fill="#565c68">Year 1</text><text x="550" y="292" font-size="12" fill="#565c68" text-anchor="end">Year ${Y}</text></svg>
   <p class="note">Interest shrinks and principal grows as the years pass. An illustration only, not a loan offer.</p></div></div>`;fills(el)};
 render();
 el.addEventListener('input',e=>{const k=e.target.dataset.k;if(!k)return;const v=+e.target.value;if(k==='amt')P=v;else if(k==='rate')R=v;else Y=v;render();$(`[data-k=${k}]`,el).focus()});
}

/* Finance: invoice maker */
function invoice(el){
 let items=[['Design sprint',1,40000],['Clickable prototype',1,65000],['Hosting, 12 months',1,6000]],gst=18,disc=0,client='Sharma Traders',paid=false,cp='';
 const render=()=>{const sub=items.reduce((s,i)=>s+i[1]*i[2],0),dv=sub*disc/100,tax=(sub-dv)*gst/100,tot=sub-dv+tax;
  el.innerHTML=`<div class="iv"><div class="box"><label class="lbl" for="cl">Bill to</label><input type="text" id="cl" value="${esc(client)}"><p class="lbl" style="margin-top:16px">Items</p>
   <div class="li">${items.map((it,i)=>`<div class="lr"><input type="text" data-f="0" data-i="${i}" value="${esc(it[0])}" aria-label="Description"><input type="number" min="1" data-f="1" data-i="${i}" value="${it[1]}" aria-label="Quantity"><input type="number" min="0" step="500" data-f="2" data-i="${i}" value="${it[2]}" aria-label="Rate"><button type="button" class="ib" data-rm="${i}" aria-label="Remove item">×</button></div>`).join('')}</div>
   <button type="button" class="btn sm" data-add>+ Add item</button>
   <div class="two" style="margin-top:16px"><div><label class="lbl" for="gs">GST</label><div class="sel"><select id="gs">${[0,5,12,18].map(g=>`<option value="${g}" ${g===gst?'selected':''}>${g}%</option>`).join('')}</select></div></div>
   <div class="sl"><div><span>Discount</span><strong>${disc}%</strong></div><input type="range" id="ds" min="0" max="30" value="${disc}" aria-label="Discount"></div></div></div>
   <div class="paper ${paid?'paid':''}"><div class="ph1"><div><strong class="lg">LLD<b>WORLD</b></strong><small>Hyderabad, India</small></div><div class="r"><h3>Invoice</h3><small>No. LLD-0042<br>Due in 14 days</small></div></div>
   <p class="lbl">Bill to</p><p class="bt">${esc(client)||'Client name'}</p>
   <table><thead><tr><th>Item</th><th>Qty</th><th>Amount</th></tr></thead><tbody>${items.map(i=>`<tr><td>${esc(i[0])}</td><td>${i[1]}</td><td>${inr(i[1]*i[2])}</td></tr>`).join('')}</tbody></table>
   <dl class="tot"><dt>Subtotal</dt><dd>${inr(sub)}</dd>${disc?`<dt>Discount ${disc}%</dt><dd>−${inr(dv)}</dd>`:''}<dt>GST ${gst}%</dt><dd>${inr(tax)}</dd><dt class="g">Total due</dt><dd class="g">${inr(tot)}</dd></dl>
   ${paid?'<div class="stamp">Paid</div>':''}<div class="row"><button type="button" class="btn ${paid?'':'main'}" data-paid>${paid?'Mark as unpaid':'Mark as paid'}</button><button type="button" class="btn" data-copy>Copy summary</button><span class="note" style="margin:0">${cp}</span></div></div></div>`;fills(el)};
 render();
 el.addEventListener('change',e=>{const t=e.target;if(t.dataset.f!=null){const i=+t.dataset.i,f=+t.dataset.f;items[i][f]=f?Math.max(f===1?1:0,+t.value||0):t.value;render()}else if(t.id==='gs'){gst=+t.value;render()}else if(t.id==='cl'){client=t.value;render()}});
 el.addEventListener('input',e=>{if(e.target.id==='ds'){disc=+e.target.value;render();$('#ds',el).focus()}});
 el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const d=b.dataset;cp='';
  if('add' in d)items.push(['New item',1,1000]);else if(d.rm!=null)items.splice(+d.rm,1);else if('paid' in d)paid=!paid;
  else if('copy' in d){const sub=items.reduce((s,i)=>s+i[1]*i[2],0),t=(sub*(1-disc/100))*(1+gst/100);const txt=`Invoice LLD-0042 for ${client}: ${items.length} items, total ${inr(t)}${paid?' (paid)':''}.`;
   (navigator.clipboard?navigator.clipboard.writeText(txt):Promise.reject()).then(()=>{cp='Copied';render()},()=>{cp='Copy is blocked here';render()});return}else return;render()});
}

/* Legal: contract builder */
function clause(el){
 const TPL={nda:'Non-disclosure agreement',svc:'Service agreement',rent:'Rental agreement'};
 const CL={conf:['Confidentiality','Each party will keep the other’s private information secret and use it only for this agreement.'],pay:['Payment','The client will pay each invoice within {days} days of receiving it.'],
  term:['Termination','Either party may end this agreement with {notice} days’ written notice.'],ip:['Ownership of work','Work created under this agreement belongs to the client once paid for in full.'],
  nc:['Non-solicitation','Neither party will hire the other’s staff during the agreement and for six months after.'],law:['Governing law','This agreement follows the laws of India, and the courts of {city} decide any dispute.'],
  dep:['Security deposit','The tenant pays a refundable deposit equal to two months’ rent before moving in.']};
 const DEF={nda:['conf','term','law'],svc:['pay','term','ip','law'],rent:['dep','pay','term','law']};
 let tpl='svc',on=DEF.svc.slice(),a='LLDWORLD',b='Your company',days=15,notice=30,city='Hyderabad';
 const render=()=>{const body=Object.keys(CL).filter(k=>on.includes(k)).map(k=>[CL[k][0],CL[k][1].replace('{days}',days).replace('{notice}',notice).replace('{city}',esc(city))]);const words=body.reduce((s,c)=>s+c[1].split(' ').length,0)+40;
  el.innerHTML=`<div class="ct"><div class="box"><p class="lbl">Template</p><div class="seg2">${Object.entries(TPL).map(([k,n])=>`<button type="button" data-tpl="${k}" aria-pressed="${tpl===k}">${n.split(' ')[0]==='Non-disclosure'?'NDA':n.split(' ')[0]}</button>`).join('')}</div>
   <div class="two" style="margin-top:14px"><div><label class="lbl" for="pa">First party</label><input type="text" id="pa" value="${esc(a)}"></div><div><label class="lbl" for="pb">Second party</label><input type="text" id="pb" value="${esc(b)}"></div></div>
   <p class="lbl" style="margin-top:16px">Clauses</p><div class="tgls">${Object.keys(CL).map(k=>`<label class="tgl"><input type="checkbox" data-cl="${k}" ${on.includes(k)?'checked':''}><span></span>${CL[k][0]}</label>`).join('')}</div>
   <div class="sl" style="margin-top:12px"><div><span>Payment due</span><strong>${days} days</strong></div><input type="range" id="dd" min="7" max="60" value="${days}" aria-label="Payment due in days"></div>
   <div class="sl"><div><span>Notice period</span><strong>${notice} days</strong></div><input type="range" id="nn" min="7" max="90" value="${notice}" aria-label="Notice period in days"></div></div>
   <article class="doc"><p class="lbl">${words} words · about ${Math.max(1,Math.round(words/200))} min read</p><h3>${TPL[tpl]}</h3><p>This agreement is made between <strong>${esc(a)||'First party'}</strong> and <strong>${esc(b)||'Second party'}</strong> on the date both sign below.</p>
   ${body.map((c,i)=>`<h4>${i+1}. ${c[0]}</h4><p>${c[1]}</p>`).join('')||'<p class="note">Switch on a clause to add it.</p>'}<div class="sig"><span>${esc(a)}</span><span>${esc(b)}</span></div></article></div>
   <p class="note">Sample wording to show how the builder works. It is not legal advice.</p>`;fills(el)};
 render();
 el.addEventListener('click',e=>{const t=e.target.closest('[data-tpl]');if(t){tpl=t.dataset.tpl;on=DEF[tpl].slice();render()}});
 el.addEventListener('change',e=>{const t=e.target;if(t.dataset.cl){on=t.checked?[...on,t.dataset.cl]:on.filter(x=>x!==t.dataset.cl);render()}else if(t.id==='pa'||t.id==='pb'){if(t.id==='pa')a=t.value;else b=t.value;render()}});
 el.addEventListener('input',e=>{if(e.target.id==='dd'){days=+e.target.value;render();$('#dd',el).focus()}if(e.target.id==='nn'){notice=+e.target.value;render();$('#nn',el).focus()}});
}

/* Travel: seat picker */
function seats(el){
 const ROWS=12,COLS='ABCD',taken=new Set(['1B','2C','3A','3D','5B','6C','7A','8D','9B','9C','10A','11D','12B']);
 let pax=2,sel=[],done=false;const fare=s=>parseInt(s)<=3?2400:parseInt(s)>=11?1500:1800;
 const render=()=>{const tot=sel.reduce((s,x)=>s+fare(x),0);
  el.innerHTML=done?`<div class="bp">${sel.map((s,i)=>`<div class="pass"><div><small>Flight</small><strong>LL 204</strong></div><div class="rt2"><strong>HYD</strong><span>✈</span><strong>GOI</strong></div><div class="pr2"><div><small>Passenger</small><b>${i+1}</b></div><div><small>Seat</small><b>${s}</b></div><div><small>Boards</small><b>18:40</b></div></div><div class="bar" aria-hidden="true"></div></div>`).join('')}
   <button type="button" class="btn main" data-again>Choose again</button></div>`
  :`<div class="sp"><div class="box"><p class="lbl">Passengers</p><span class="step big"><button type="button" data-p="-1" aria-label="Fewer passengers">−</button><em>${pax}</em><button type="button" data-p="1" aria-label="More passengers">+</button></span>
   <div class="legend" style="margin-top:18px"><span><i class="prem"></i>Front ₹2,400</span><span><i class="free"></i>Standard ₹1,800</span><span><i class="saver"></i>Back ₹1,500</span><span><i class="busy"></i>Taken</span></div>
   <p class="pickline">${sel.length?`Seats ${sel.join(', ')} · ${inr(tot)}`:'Pick '+pax+' seat'+(pax>1?'s':'')}</p><button type="button" class="btn main wide" data-ok ${sel.length===pax?'':'disabled'}>Confirm ${pax} seat${pax>1?'s':''}</button></div>
   <div class="cabin" role="group" aria-label="Seat map"><div class="nose"></div>${Array.from({length:ROWS},(_,r)=>`<div class="srow"><span>${r+1}</span>${[...COLS].map((c,k)=>{const id=r+1+c,t=taken.has(id),on=sel.includes(id);return`${k===2?'<i></i>':''}<button type="button" class="seat ${r<3?'prem':r>=10?'saver':''} ${on?'on':''}" data-s="${id}" ${t?'disabled':''} aria-pressed="${on}" aria-label="Seat ${id}${t?', taken':''}">${on?c:''}</button>`}).join('')}</div>`).join('')}</div></div>`};
 render();
 el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const d=b.dataset;
  if(d.s){sel=sel.includes(d.s)?sel.filter(x=>x!==d.s):[...sel,d.s];if(sel.length>pax)sel.shift()}else if(d.p){pax=Math.max(1,Math.min(6,pax+ +d.p));sel=sel.slice(0,pax)}else if('ok' in d)done=true;else if('again' in d){done=false;sel=[]}else return;render()});
}

/* Travel: itinerary planner */
function trip(el){
 const PL={Goa:['Beach morning','Old Goa churches','Spice farm lunch','Sunset cruise','Fontainhas walk','Night market','Kayaking','Fort Aguada'],Jaipur:['Amber Fort','City Palace','Hawa Mahal','Bazaar walk','Nahargarh sunset','Stepwell visit','Block printing','Food trail'],
  Munnar:['Tea estate walk','Eravikulam park','Mattupetty dam','Spice garden','Sunrise point','Waterfall hike','Tea museum','Boating']};
 const STY={Budget:[1500,600,500],Comfort:[3500,1200,900],Luxury:[9000,2500,2000]};
 let place='Goa',days=3,style='Comfort',plan;
 const make=()=>{const a=PL[place];plan=Array.from({length:days},(_,d)=>[a[(d*3)%8],a[(d*3+1)%8],a[(d*3+2)%8]])};make();
 const render=()=>{const s=STY[style],cost=[['Stay',s[0]*days],['Food',s[1]*days],['Activities',s[2]*days],['Local travel',800*days]],tot=cost.reduce((a,c)=>a+c[1],0),CC=['#1b2cff','#ff6a3d','#2fd5a5','#7fb2ff'];
  el.innerHTML=`<div class="tp"><div class="box"><p class="lbl">Where</p><div class="seg2">${Object.keys(PL).map(p=>`<button type="button" data-pl="${p}" aria-pressed="${p===place}">${p}</button>`).join('')}</div>
   <p class="lbl" style="margin-top:14px">Days</p><span class="step big"><button type="button" data-d="-1" aria-label="Fewer days">−</button><em>${days}</em><button type="button" data-d="1" aria-label="More days">+</button></span>
   <p class="lbl" style="margin-top:14px">Style</p><div class="seg2">${Object.keys(STY).map(p=>`<button type="button" data-st="${p}" aria-pressed="${p===style}">${p}</button>`).join('')}</div>
   <p class="lbl" style="margin-top:18px">Budget per person</p><p class="big">${inr(tot)}</p><div class="stack">${cost.map((c,i)=>`<b style="width:${c[1]/tot*100}%;background:${CC[i]}" title="${c[0]}"></b>`).join('')}</div>
   <ul class="keyl">${cost.map((c,i)=>`<li><i style="background:${CC[i]}"></i>${c[0]}<span>${inr(c[1])}</span></li>`).join('')}</ul></div>
   <div class="days">${plan.map((d,i)=>`<div class="day"><h4>Day ${i+1}</h4>${d.map((a,k)=>`<div class="act"><span><small>${['Morning','Afternoon','Evening'][k]}</small>${esc(a)}</span><span class="acts"><button type="button" class="ib" data-up="${i},${k}" aria-label="Move earlier" ${i===0&&k===0?'disabled':''}>↑</button><button type="button" class="ib" data-sw="${i},${k}" aria-label="Swap for another idea">↻</button></span></div>`).join('')}</div>`).join('')}</div></div>
   <p class="note">Sample plans and rough prices to show how the planner works.</p>`};
 render();
 el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const d=b.dataset;
  if(d.pl){place=d.pl;make()}else if(d.d){days=Math.max(1,Math.min(5,days+ +d.d));make()}else if(d.st)style=d.st;
  else if(d.up){const[i,k]=d.up.split(',').map(Number);const fi=k?i:i-1,fk=k?k-1:2;[plan[i][k],plan[fi][fk]]=[plan[fi][fk],plan[i][k]]}
  else if(d.sw){const[i,k]=d.sw.split(',').map(Number),used=plan.flat(),pool=PL[place].filter(x=>!used.includes(x));plan[i][k]=pool.length?pool[Math.floor(Math.random()*pool.length)]:PL[place][(PL[place].indexOf(plan[i][k])+1)%8]}else return;render()});
}

/* Retail: support inbox */
function desk(el){
 const T=[{id:1,s:'Order not arrived',who:'Ananya',ch:'WhatsApp',pri:'Urgent',h:2,st:'Open',msgs:['My order #4821 was due yesterday and still isn’t here.']},
  {id:2,s:'Wrong size delivered',who:'Rohit',ch:'Email',pri:'High',h:5,st:'Open',msgs:['I ordered M but got L. Can I swap it?']},
  {id:3,s:'Refund status',who:'Grace',ch:'Chat',pri:'Normal',h:20,st:'Open',msgs:['I returned the shoes last week. When will the refund come?']},
  {id:4,s:'Discount code not working',who:'Imran',ch:'Chat',pri:'Normal',h:6,st:'Open',msgs:['The code WELCOME10 says invalid at checkout.']},
  {id:5,s:'Box arrived damaged',who:'Priya',ch:'Email',pri:'Urgent',h:1,st:'Open',msgs:['The box was crushed and the mug inside is broken.']},
  {id:6,s:'Gift wrap request',who:'Sam',ch:'WhatsApp',pri:'Normal',h:30,st:'Resolved',msgs:['Can you gift wrap my order?','Done, it will ship wrapped.']}];
 const CANNED=['Sorry about this. I’ve checked and a fix is on the way today.','Thanks for your patience. I’ve arranged a free replacement.','Your refund was approved and should reach you in 3 to 5 working days.'];
 let f='Open',cur=1,mine=[],draft='';
 const render=()=>{const L=T.filter(t=>f==='All'||(f==='Mine'?mine.includes(t.id):f==='Urgent'?t.pri==='Urgent'&&t.st==='Open':t.st===f)),c=T.find(t=>t.id===cur);
  const cnt=k=>T.filter(t=>k==='All'||(k==='Mine'?mine.includes(t.id):k==='Urgent'?t.pri==='Urgent'&&t.st==='Open':t.st===k)).length;
  el.innerHTML=`<div class="dk"><div class="box tl2"><div class="seg2">${['Open','Urgent','Mine','Resolved','All'].map(k=>`<button type="button" data-f="${k}" aria-pressed="${f===k}">${k} <em>${cnt(k)}</em></button>`).join('')}</div>
   <div class="tks">${L.map(t=>`<button type="button" class="tkt ${t.id===cur?'on':''}" data-t="${t.id}"><i class="p ${t.pri}"></i><span><strong>${esc(t.s)}</strong><small>${t.who} · ${t.ch} · ${t.st==='Resolved'?'Resolved':t.h+'h left'}</small></span></button>`).join('')||'<p class="note">Nothing here. Nice work.</p>'}</div></div>
   <div class="box th">${c?`<header><div><h3>${esc(c.s)}</h3><small>${c.who} via ${c.ch} · <span class="pill ${c.pri}">${c.pri}</span> ${mine.includes(c.id)?'· Assigned to you':''}</small></div>
    <div class="row">${mine.includes(c.id)?'':'<button type="button" class="btn sm" data-me>Assign to me</button>'}<button type="button" class="btn sm ${c.st==='Resolved'?'':'main'}" data-res>${c.st==='Resolved'?'Reopen':'Resolve'}</button></div></header>
    <div class="conv">${c.msgs.map((m,i)=>`<div class="m ${i%2?'u':'a'}">${esc(m)}</div>`).join('')}</div>
    <p class="lbl">Quick replies</p><div class="chips">${CANNED.map((x,i)=>`<button type="button" class="chip" data-cn="${i}">${['Fix on the way','Replacement','Refund update'][i]}</button>`).join('')}</div>
    <div class="rb"><textarea id="rp" rows="2" placeholder="Write a reply" aria-label="Reply">${esc(draft)}</textarea><button type="button" class="btn main" data-send ${draft.trim()?'':'disabled'}>Send</button></div>`:'<p class="note">Pick a ticket.</p>'}</div></div>
   <p class="note">Sample tickets. Replies stay on this page.</p>`};
 render();
 el.addEventListener('input',e=>{if(e.target.id==='rp'){draft=e.target.value;const s=$('[data-send]',el);s&&(s.disabled=!draft.trim())}});
 el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const d=b.dataset,c=T.find(t=>t.id===cur);
  if(d.f)f=d.f;else if(d.t){cur=+d.t;draft=''}else if('me' in d)mine.push(cur);else if('res' in d)c.st=c.st==='Resolved'?'Open':'Resolved';else if(d.cn!=null)draft=CANNED[+d.cn];
  else if('send' in d&&draft.trim()){c.msgs.push(draft.trim());draft=''}else return;render()});
}

/* Personal: habit tracker */
function habit(el){
 const DAYS=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
 let H=store.get('lld-habits',[{n:'Drink water',c:'#7fb2ff',w:[1,1,0,1,1,0,0]},{n:'Read 20 minutes',c:'#2fd5a5',w:[1,0,1,1,0,0,0]},{n:'Walk 5,000 steps',c:'#ff6a3d',w:[0,1,1,1,1,0,0]}]);
 const seed=(i,j)=>Math.abs(Math.sin(i*12.9898+j*78.233)*43758.5453)%1;
 const streak=w=>{let s=0;for(let i=6;i>=0;i--){if(w[i])s++;else if(s)break}return s};
 const render=()=>{store.set('lld-habits',H);const done=H.reduce((s,h)=>s+h.w.filter(Boolean).length,0),all=H.length*7;
  el.innerHTML=`<div class="hb2"><div class="box"><div class="hh"><p class="lbl">This week</p><span class="pct">${all?Math.round(done/all*100):0}% done</span></div>
   <div class="hgrid2"><span></span>${DAYS.map(d=>`<span class="dh">${d}</span>`).join('')}<span class="dh">Streak</span>
   ${H.map((h,i)=>`<span class="hn"><i style="background:${h.c}"></i>${esc(h.n)}<button type="button" class="ib sm" data-del="${i}" aria-label="Remove ${esc(h.n)}">×</button></span>${h.w.map((v,j)=>`<button type="button" class="cell ${v?'on':''}" style="--c:${h.c}" data-h="${i},${j}" aria-pressed="${!!v}" aria-label="${esc(h.n)} on ${DAYS[j]}">${v?'✓':''}</button>`).join('')}<span class="sk">${streak(h.w)}</span>`).join('')}</div>
   <form class="add2" id="ah"><input type="text" id="hn" placeholder="New habit, for example Stretch" maxlength="28" aria-label="New habit"><button class="btn main" type="submit">Add habit</button></form></div>
   <div class="box"><p class="lbl">The last 16 weeks</p><div class="heat">${Array.from({length:16},(_,c)=>`<div>${Array.from({length:7},(_,r)=>{const v=c===15?H.filter(h=>h.w[r]).length/Math.max(1,H.length):seed(c,r)*(.4+c/26);return`<i style="opacity:${(.12+v*.88).toFixed(2)}"></i>`}).join('')}</div>`).join('')}</div>
   <p class="note">The last column is this week and changes as you tick.</p></div></div>`};
 render();
 el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const d=b.dataset;
  if(d.h){const[i,j]=d.h.split(',').map(Number);H[i].w[j]=H[i].w[j]?0:1}else if(d.del!=null)H.splice(+d.del,1);else return;render()});
 el.addEventListener('submit',e=>{e.preventDefault();const v=$('#hn',el).value.trim();if(!v)return;H.push({n:v,c:['#7fb2ff','#2fd5a5','#ff6a3d','#1b2cff','#d4ff3f'][H.length%5],w:[0,0,0,0,0,0,0]});render();$('#hn',el).focus()});
}

/* Personal: focus timer */
function focus(el){
 const MODES={Focus:25,'Short break':5,'Long break':15};
 let mode='Focus',left=25*60,run=false,fast=false,sess=0,tasks=[['Write the proposal',false],['Reply to Priya',false],['Plan next sprint',false]],cur=0,raf=0,last=0;
 const fmt=s=>String(Math.floor(s/60)).padStart(2,'0')+':'+String(Math.floor(s%60)).padStart(2,'0');
 const draw=()=>{const tot=MODES[mode]*60,C=2*Math.PI*110,p=1-left/tot;const r=$('#rg',el);if(r){r.setAttribute('stroke-dasharray',`${C*p} ${C}`);$('#tm',el).textContent=fmt(left)}};
 const render=()=>{el.innerHTML=`<div class="fc"><div class="box dark fcm"><div class="seg2 inv">${Object.keys(MODES).map(m=>`<button type="button" data-m="${m}" aria-pressed="${m===mode}">${m}</button>`).join('')}</div>
   <svg viewBox="0 0 260 260" class="ring" role="timer" aria-label="Time left"><circle cx="130" cy="130" r="110" fill="none" stroke="#2a2e36" stroke-width="16"/><circle id="rg" cx="130" cy="130" r="110" fill="none" stroke="${mode==='Focus'?'#d4ff3f':'#2fd5a5'}" stroke-width="16" stroke-linecap="round" transform="rotate(-90 130 130)" stroke-dasharray="0 999"/><text id="tm" x="130" y="140" text-anchor="middle" font-size="46" font-weight="800" fill="#fff" font-family="Syne, sans-serif"></text><text x="130" y="176" text-anchor="middle" font-size="14" fill="#9aa3ad">${mode==='Focus'&&tasks[cur]?esc(tasks[cur][0]):mode}</text></svg>
   <div class="ctl"><button type="button" data-rs aria-label="Reset">↺</button><button type="button" class="pp" data-go aria-label="${run?'Pause':'Start'}">${run?'❚❚':'▶'}</button><button type="button" data-sk aria-label="Skip">⏭</button></div>
   <label class="tgl inv"><input type="checkbox" id="fx" ${fast?'checked':''}><span></span>Demo speed (60 times faster)</label>
   <div class="sess">${[0,1,2,3].map(i=>`<i class="${i<sess%4||(sess&&sess%4===0)?'on':''}"></i>`).join('')}<span>${sess} session${sess===1?'':'s'} done</span></div></div>
   <div class="box"><p class="lbl">Tasks</p><ul class="tsk">${tasks.map((t,i)=>`<li class="${i===cur?'cur':''} ${t[1]?'dn':''}"><button type="button" class="ck" data-dn="${i}" aria-pressed="${t[1]}" aria-label="Mark ${esc(t[0])} done">${t[1]?'✓':''}</button><button type="button" class="tn" data-cur="${i}">${esc(t[0])}</button></li>`).join('')}</ul>
   <form class="add2" id="at"><input type="text" id="tn" placeholder="Add a task" maxlength="40" aria-label="New task"><button class="btn main" type="submit">Add</button></form></div></div>`;draw()};
 const tick=n=>{const dt=(n-last)/1000;last=n;if(run){left-=dt*(fast?60:1);if(left<=0){run=false;if(mode==='Focus'){sess++;mode=sess%4===0?'Long break':'Short break'}else mode='Focus';left=MODES[mode]*60;render()}draw()}raf=requestAnimationFrame(tick)};
 render();last=performance.now();raf=requestAnimationFrame(tick);
 el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const d=b.dataset;
  if(d.m){mode=d.m;left=MODES[mode]*60;run=false}else if('go' in d)run=!run;else if('rs' in d){left=MODES[mode]*60;run=false}else if('sk' in d){left=.01;run=true}
  else if(d.dn!=null)tasks[+d.dn][1]=!tasks[+d.dn][1];else if(d.cur!=null)cur=+d.cur;else return;render()});
 el.addEventListener('change',e=>{if(e.target.id==='fx')fast=e.target.checked});
 el.addEventListener('submit',e=>{e.preventDefault();const v=$('#tn',el).value.trim();if(v){tasks.push([v,false]);render();$('#tn',el).focus()}});
 return()=>cancelAnimationFrame(raf);
}

Object.assign(LLD.demos,{menu,tables,queue,nest,emi,invoice,clause,seats,trip,desk,habit,focus});
})();
