/* Twelve reusable prototype engines. Each line of work feeds them its own data in protos3.js.
   LLD.tpl[kind](element, config, proto) renders a working prototype and may return a clean-up function. */
(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const store={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const fill=r=>{const p=(r.value-r.min)/(r.max-r.min)*100;r.style.setProperty('--v',p+'%')};
const dur=m=>m>=1440?(m%1440?Math.round(m/60)+' h':(m/1440===1?'1 night':m/1440+' nights')):m>=60&&m%60===0?(m/60===1?'1 hour':m/60+' hours'):m+' min';
const money=(n,c)=>{c=c||'₹';return c==='₹'?'₹'+Math.round(n).toLocaleString('en-IN'):c+Math.round(n).toLocaleString('en-US')};
const hash=s=>{let h=2166136261;for(const ch of String(s)){h^=ch.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0};
const rng=s=>()=>{s=(s*16807)%2147483647;return (s-1)/2147483646};
const ref=p=>p.toUpperCase().slice(0,3)+'-'+(1000+Math.floor(Math.random()*9000));
const HUES=['#1b2cff','#ff6a3d','#2fd5a5','#7fb2ff','#d4ff3f','#0b0c10'];
const ink=h=>{const n=parseInt(h.slice(1),16);return ((n>>16)*299+(n>>8&255)*587+(n&255)*114)/1000>150?'#0b0c10':'#fff'};
const note=t=>t?`<p class="note tp-note">${esc(t)}</p>`:'';
const T={};

/* Booking calendar: service, person, day, free time, confirm */
T.book=(el,c,p)=>{
 const days=[...Array(7)].map((_,i)=>{const d=new Date();d.setDate(d.getDate()+i+1);return d});
 const [h0,h1]=c.hours||[9,18],times=[];for(let m=h0*60;m<h1*60;m+=(c.step||30))times.push(`${String(Math.floor(m/60)).padStart(2,'0')}:${String(m%60).padStart(2,'0')}`);
 let s=0,w=0,d=0,tm=null,done=null,nm='';
 const taken=t=>hash(p.id+s+w+d+t)%3===0;
 const render=()=>{const sv=c.svcs[s];
  if(done){el.innerHTML=`<div class="tp-done box"><div class="tp-tick" aria-hidden="true"></div><p class="lbl">${esc(c.doneL||'Booked')}</p><h4>${esc(sv[0])} with ${esc(c.who[w])}</h4>
   <p>${days[d].toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long'})} at ${done.t}${done.n?`, for ${esc(done.n)}`:''}.</p><p class="tp-ref">Reference <b>${done.r}</b></p>
   <div class="tp-row"><button type="button" class="btn main" data-again>Book another</button><button type="button" class="btn" data-edit>Change time</button></div></div>${note(c.note)}`;return}
  el.innerHTML=`<div class="tp-2"><div>
   <p class="lbl">${esc(c.svcL||'Service')}</p><div class="tp-opts">${c.svcs.map((v,i)=>`<button type="button" class="tp-opt" data-s="${i}" aria-pressed="${i===s}"><strong>${esc(v[0])}</strong><small>${dur(v[1])} · ${v[2]?money(v[2],c.cur):'Free'}</small></button>`).join('')}</div>
   <p class="lbl">${esc(c.whoL||'With')}</p><div class="chips">${c.who.map((v,i)=>`<button type="button" class="chip" data-w="${i}" aria-pressed="${i===w}">${esc(v)}</button>`).join('')}</div>
   <p class="lbl">Day</p><div class="tp-days">${days.map((v,i)=>`<button type="button" data-d="${i}" aria-pressed="${i===d}"><small>${v.toLocaleDateString('en-IN',{weekday:'short'})}</small><b>${v.getDate()}</b></button>`).join('')}</div>
   <p class="lbl">Time <span class="tp-key"><i></i>free <i class="x"></i>taken</span></p><div class="tp-times">${times.map(t=>`<button type="button" data-t="${t}" aria-pressed="${t===tm}" ${taken(t)?'disabled aria-label="'+t+' taken"':''}>${t}</button>`).join('')}</div></div>
   <aside class="box tp-sum"><p class="lbl">Your booking</p><h4>${esc(sv[0])}</h4><dl class="tp-dl"><dt>${esc(c.whoL||'With')}</dt><dd>${esc(c.who[w])}</dd><dt>When</dt><dd>${days[d].toLocaleDateString('en-IN',{weekday:'short',day:'numeric',month:'short'})}${tm?', '+tm:''}</dd><dt>Length</dt><dd>${dur(sv[1])}</dd><dt>Price</dt><dd>${sv[2]?money(sv[2],c.cur):'Free'}</dd></dl>
   <label class="fl">Name for the booking<input type="text" data-nm value="${esc(nm)}" placeholder="Your name" autocomplete="off"></label>
   <button type="button" class="btn main wide" data-ok ${tm?'':'disabled'}>${tm?'Confirm '+tm:'Pick a free time'}</button></aside></div>${note(c.note)}`};
 render();
 el.addEventListener('input',e=>{if(e.target.matches('[data-nm]'))nm=e.target.value});
 el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const D=b.dataset;
  if(D.s!=null){s=+D.s;tm=null}else if(D.w!=null){w=+D.w;tm=null}else if(D.d!=null){d=+D.d;tm=null}else if(D.t)tm=D.t;
  else if('ok' in D){done={t:tm,n:nm.trim(),r:ref(p.id)}}else if('again' in D){done=null;tm=null}else if('edit' in D){done=null}else return;render()});
};

/* Catalogue with search, filters and a cart */
T.shop=(el,c,p)=>{
 const cats=['All',...new Set(c.items.map(i=>i[1]))];let cat='All',q='',sort='pop',cart={},placed=null;
 el.innerHTML=`<div class="tp-2 tp-shop"><div><div class="tp-bar"><div class="seg2" role="group" aria-label="Category">${cats.map(v=>`<button type="button" data-cat="${esc(v)}" aria-pressed="${v===cat}">${esc(v)}</button>`).join('')}</div>
  <div class="tp-tools"><input type="search" data-q placeholder="Search ${esc(c.noun||'items')}" aria-label="Search"><select data-sort aria-label="Sort"><option value="pop">Popular</option><option value="lo">Price: low to high</option><option value="hi">Price: high to low</option></select></div></div>
  <div class="tp-grid" data-grid></div></div><aside class="box tp-sum" data-cart></aside></div>${note(c.note)}`;
 const G=$('[data-grid]',el),C=$('[data-cart]',el);
 const grid=()=>{let L=c.items.map((v,i)=>[v,i]).filter(([v])=>(cat==='All'||v[1]===cat)&&(v[0]+' '+v[1]+' '+(v[3]||'')).toLowerCase().includes(q));
  if(sort==='lo')L.sort((a,b)=>a[0][2]-b[0][2]);if(sort==='hi')L.sort((a,b)=>b[0][2]-a[0][2]);
  G.innerHTML=L.map(([v,i])=>`<div class="tp-item"><div class="tp-sw" style="--c:${HUES[i%6]};--k:${(i*37)%360}deg"><i></i><b></b></div><div class="tp-it"><strong>${esc(v[0])}</strong><small>${esc(v[3]||v[1])}</small></div>
   <div class="tp-ib"><b>${money(v[2],c.cur)}</b>${cart[i]?`<span class="step"><button type="button" data-dec="${i}" aria-label="One less ${esc(v[0])}">−</button><em>${cart[i]}</em><button type="button" data-inc="${i}" aria-label="One more ${esc(v[0])}">+</button></span>`:`<button type="button" class="btn sm" data-inc="${i}">${esc(c.add||'Add')}</button>`}</div></div>`).join('')||`<p class="note">Nothing matches “${esc(q)}”.</p>`};
 const cartR=()=>{const ids=Object.keys(cart).filter(k=>cart[k]>0),sub=ids.reduce((s,k)=>s+c.items[k][2]*cart[k],0),tax=sub*(c.tax||0),ship=sub&&c.ship?(sub>=c.ship[1]?0:c.ship[0]):0;
  if(placed){C.innerHTML=`<div class="tp-tick" aria-hidden="true"></div><p class="lbl">${esc(c.doneL||'Order placed')}</p><h4>${placed.r}</h4><p class="note" style="margin:0 0 14px">${placed.n} item${placed.n>1?'s':''}, ${money(placed.t,c.cur)}. This is a sample, nothing is charged.</p><button type="button" class="btn main wide" data-new>Start again</button>`;return}
  C.innerHTML=`<p class="lbl">${esc(c.cartL||'Your cart')}</p>${ids.length?`<ul class="ol">${ids.map(k=>`<li><span>${cart[k]} × ${esc(c.items[k][0])}</span><b>${money(c.items[k][2]*cart[k],c.cur)}</b></li>`).join('')}</ul>
   <dl class="tot"><dt>Subtotal</dt><dd>${money(sub,c.cur)}</dd>${c.tax?`<dt>${esc(c.taxL||'Tax')}</dt><dd>${money(tax,c.cur)}</dd>`:''}${c.ship?`<dt>Delivery</dt><dd>${ship?money(ship,c.cur):'Free'}</dd>`:''}<dt class="g">Total</dt><dd class="g">${money(sub+tax+ship,c.cur)}</dd></dl>
   ${c.ship&&sub<c.ship[1]?`<div class="tp-meter"><i style="width:${Math.min(100,sub/c.ship[1]*100)}%"></i></div><p class="note" style="margin:6px 0 12px">Add ${money(c.ship[1]-sub,c.cur)} more for free delivery.</p>`:''}
   <button type="button" class="btn main wide" data-place>${esc(c.cta||'Place order')}</button>`:`<div class="tp-empty"><i></i><p>Your cart is empty.</p></div>`}`;
  C.dataset.n=ids.length};
 grid();cartR();
 el.addEventListener('input',e=>{if(e.target.matches('[data-q]')){q=e.target.value.trim().toLowerCase();grid()}});
 el.addEventListener('change',e=>{if(e.target.matches('[data-sort]')){sort=e.target.value;grid()}});
 el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const D=b.dataset;
  if(D.cat){cat=D.cat;$$('[data-cat]',el).forEach(x=>x.setAttribute('aria-pressed',x.dataset.cat===cat));grid();return}
  if(D.inc!=null)cart[D.inc]=(cart[D.inc]||0)+1;else if(D.dec!=null)cart[D.dec]=Math.max(0,cart[D.dec]-1);
  else if('place' in D){const ids=Object.keys(cart).filter(k=>cart[k]>0),sub=ids.reduce((s,k)=>s+c.items[k][2]*cart[k],0);const ship=c.ship&&sub<c.ship[1]?c.ship[0]:0;placed={r:ref(p.id),n:ids.reduce((s,k)=>s+cart[k],0),t:sub*(1+(c.tax||0))+ship}}
  else if('new' in D){cart={};placed=null}else return;grid();cartR()});
};

/* KPI dashboard with ranges, a live mode and a hover chart */
T.dash=(el,c,p)=>{
 let rg=1,live=false,iv=0,hover=-1;const R=[['7 days',7],['30 days',30],['90 days',90]];
 const fmt=(v,f)=>f==='cur'?money(v,c.cur):f==='pct'?v.toFixed(1)+'%':f==='min'?v.toFixed(1)+' min':f==='dec'?v.toFixed(1):Math.round(v).toLocaleString('en-IN');
 let series=[],kp=[];
 const gen=()=>{const n=R[rg][1],r=rng(hash(p.id+rg)%2e9+7);let v=c.base||100;series=[...Array(n)].map((_,i)=>{v=Math.max(c.base*.35,v*(1+(r()-.46)*.12)+Math.sin(i/3)*c.base*.02);return v});
  kp=c.kpis.map((k,i)=>{const r2=rng(hash(p.id+i+rg)%2e9+3);let v=k[1]*(.85+r2()*.3)*(rg===2?1.05:rg===0?.96:1);if(k[2]==='pct'&&k[1]>50)v=Math.min(99.98,k[1]+(r2()-.5)*(100-k[1])*.8);return{l:k[0],v,f:k[2],d:(r2()-.35)*(k[2]==='pct'&&k[1]>50?4:18),good:k[3]||'up'}})};
 const chart=()=>{const W=640,H=200,n=series.length,mx=Math.max(...series)*1.08,mn=Math.min(...series)*.9,X=i=>i/(n-1)*W,Y=v=>H-(v-mn)/(mx-mn)*H;
  const pts=series.map((v,i)=>`${X(i).toFixed(1)},${Y(v).toFixed(1)}`).join(' ');const h=hover>=0?hover:n-1;
  return `<svg viewBox="0 0 ${W} ${H+24}" class="tp-chart" role="img" aria-label="${esc(c.series)} over ${R[rg][0]}"><defs><linearGradient id="g-${p.id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.color}" stop-opacity=".35"/><stop offset="1" stop-color="${p.color}" stop-opacity="0"/></linearGradient></defs>
   ${[0,1,2,3].map(i=>`<line x1="0" x2="${W}" y1="${i*H/3}" y2="${i*H/3}" class="tp-gl"/>`).join('')}
   <polygon points="0,${H} ${pts} ${W},${H}" fill="url(#g-${p.id})"/><polyline points="${pts}" fill="none" stroke="${p.color==='#d4ff3f'?'#0b0c10':p.color}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
   <line x1="${X(h)}" x2="${X(h)}" y1="0" y2="${H}" class="tp-cur"/><circle cx="${X(h)}" cy="${Y(series[h])}" r="7" fill="#fff" stroke="${p.color==='#d4ff3f'?'#0b0c10':p.color}" stroke-width="3"/>
   <text x="${Math.min(W-150,Math.max(0,X(h)-75))}" y="${H+20}" class="tp-tt">Day ${h+1}: ${fmt(series[h],c.sf||'n')}</text></svg>`};
 const kpis=()=>kp.map(k=>{const up=k.d>=0,good=(up&&k.good==='up')||(!up&&k.good==='down');return`<div class="tp-kpi"><small>${esc(k.l)}</small><b>${fmt(k.v,k.f)}</b><em class="${good?'pos':'neg'}">${up?'▲':'▼'} ${Math.abs(k.d).toFixed(1)}%</em></div>`}).join('');
 const render=()=>{const tot=c.list[1].reduce((s,v)=>s+v[1],0);
  el.innerHTML=`<div class="tp-bar"><div class="seg2" role="group" aria-label="Range">${R.map((v,i)=>`<button type="button" data-rg="${i}" aria-pressed="${i===rg}">${v[0]}</button>`).join('')}</div>
   <label class="tgl"><input type="checkbox" data-live ${live?'checked':''}><span></span>Live updates</label></div>
   <div class="tp-kpis" data-kp>${kpis()}</div>
   <div class="tp-2 tp-dash"><div class="box"><p class="lbl">${esc(c.series)}</p><div data-ch>${chart()}</div></div>
   <div class="box"><p class="lbl">${esc(c.list[0])}</p>${c.list[1].map((v,i)=>`<div class="tp-hb"><span>${esc(v[0])}</span><i><b style="width:${v[1]/c.list[1][0][1]*100}%;background:${HUES[i%4]}"></b></i><em>${Math.round(v[1]/tot*100)}%</em></div>`).join('')}</div></div>${note(c.note||'Sample numbers for the demo.')}`};
 gen();render();
 const ch=()=>$('[data-ch]',el);
 el.addEventListener('pointermove',e=>{const s=e.target.closest('.tp-chart');if(!s)return;const r=s.getBoundingClientRect();if(!r.width)return;hover=Math.round((e.clientX-r.left)/r.width*(series.length-1));hover=Math.max(0,Math.min(series.length-1,hover));ch().innerHTML=chart()});
 el.addEventListener('pointerleave',()=>{hover=-1;const x=ch();if(x)x.innerHTML=chart()},true);
 el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;if(b.dataset.rg!=null){rg=+b.dataset.rg;hover=-1;gen();render()}});
 el.addEventListener('change',e=>{if(e.target.matches('[data-live]')){live=e.target.checked;clearInterval(iv);if(live)iv=setInterval(()=>{const l=series[series.length-1];series.push(l*(1+(Math.random()-.45)*.08));series.shift();kp.forEach(k=>{k.v=k.f==='pct'&&k.v>50?Math.min(99.98,k.v+(Math.random()-.5)*.2):k.v*(1+(Math.random()-.47)*.02);k.d+=(Math.random()-.5)*.6});const K=$('[data-kp]',el),X=$('[data-ch]',el);if(K)K.innerHTML=kpis();if(X)X.innerHTML=chart()},1500)}});
 return()=>clearInterval(iv);
};

/* Status tracker with a timeline that moves forward */
T.track=(el,c,p)=>{
 const items=c.refs.map(r=>({r:r[0],l:r[1],s:r[2],eta:r[3]}));let cur=0,q='',notify=true,miss=false;
 const render=()=>{const it=items[cur],n=c.steps.length;
  el.innerHTML=`<div class="tp-bar"><form class="tp-find" data-find><input type="text" data-q value="${esc(q)}" placeholder="${esc(c.refL||'Reference')}, e.g. ${esc(items[1].r)}" aria-label="${esc(c.refL||'Reference')}"><button type="submit" class="btn sm main">Track</button></form>
   <label class="tgl"><input type="checkbox" data-nt ${notify?'checked':''}><span></span>Send me updates</label></div>
   ${miss?`<p class="tp-err" role="alert">No match for “${esc(q)}”. Try one of the references below.</p>`:''}
   <div class="tp-2 tp-trk"><div class="box"><div class="tp-th"><div><p class="lbl">${esc(c.refL||'Reference')} ${esc(it.r)}</p><h4>${esc(it.l)}</h4></div><span class="ptag" style="--c:${it.s>=n-1?'#2fd5a5':p.color}">${esc(c.steps[it.s])}</span></div>
    <div class="tp-prog"><i style="width:${it.s/(n-1)*100}%"></i></div>
    <ol class="tp-tl">${c.steps.map((s,i)=>`<li class="${i<it.s?'done':i===it.s?'now':''}"><i></i><div><strong>${esc(s)}</strong><small>${i<it.s?'Done':i===it.s?(it.s>=n-1?'Complete':'In progress'):'Next'}</small></div></li>`).join('')}</ol>
    <p class="tp-eta">${it.s>=n-1?esc(c.doneT||'All done.'):`${esc(c.etaL||'Expected')}: <b>${esc(it.eta)}</b>`}</p>
    <div class="tp-row"><button type="button" class="btn main" data-adv ${it.s>=n-1?'disabled':''}>Show the next update</button><button type="button" class="btn" data-rs>Reset</button></div>
    ${notify?`<p class="note" style="margin:10px 0 0">${esc(c.who||'The customer')} gets a ${esc(c.via||'WhatsApp')} message at each step.</p>`:''}</div>
   <div class="box"><p class="lbl">All ${esc(c.plural||'items')}</p><ul class="tp-list">${items.map((v,i)=>`<li><button type="button" data-i="${i}" aria-pressed="${i===cur}"><span><strong>${esc(v.r)}</strong><small>${esc(v.l)}</small></span><i class="tp-mini"><b style="width:${v.s/(n-1)*100}%"></b></i></button></li>`).join('')}</ul></div></div>${note(c.note)}`};
 render();
 el.addEventListener('submit',e=>{if(!e.target.matches('[data-find]'))return;e.preventDefault();q=$('[data-q]',el).value.trim();const i=items.findIndex(v=>v.r.toLowerCase()===q.toLowerCase());miss=i<0;if(i>=0)cur=i;render()});
 el.addEventListener('change',e=>{if(e.target.matches('[data-nt]')){notify=e.target.checked;render()}});
 el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled||b.type==='submit')return;const D=b.dataset;
  if(D.i!=null){cur=+D.i;miss=false}else if('adv' in D)items[cur].s=Math.min(c.steps.length-1,items[cur].s+1);else if('rs' in D)items[cur].s=0;else return;render()});
};

/* Multi-step intake form with checks and a review page */
T.intake=(el,c,p)=>{
 const S=c.steps,val={};let st=0,err={},done=null;
 const field=f=>{const [k,l,t,o,req]=f,v=val[k],e=err[k]?`<small class="tp-fe">${esc(err[k])}</small>`:'',lab=`${esc(l)}${req?'':' <span class="op">(optional)</span>'}`;
  if(t==='chips'||t==='multi')return`<div class="fl"><span>${lab}</span><div class="chips">${o.map(x=>`<button type="button" class="chip" data-k="${k}" data-v="${esc(x)}" data-m="${t==='multi'?1:''}" aria-pressed="${t==='multi'?(v||[]).includes(x):v===x}">${esc(x)}</button>`).join('')}</div>${e}</div>`;
  if(t==='select')return`<label class="fl">${lab}<select data-k="${k}"><option value="">Choose…</option>${o.map(x=>`<option ${v===x?'selected':''}>${esc(x)}</option>`).join('')}</select>${e}</label>`;
  if(t==='area')return`<label class="fl">${lab}<textarea data-k="${k}" rows="3" placeholder="${esc(o||'')}">${esc(v||'')}</textarea>${e}</label>`;
  if(t==='range'){const x=v==null?o[2]:v;return`<label class="fl">${lab} <b class="tp-rv">${x}${esc(o[3]||'')}</b><input type="range" data-k="${k}" min="${o[0]}" max="${o[1]}" value="${x}">${e}</label>`}
  return`<label class="fl">${lab}<input type="${t||'text'}" data-k="${k}" value="${esc(v||'')}" placeholder="${esc(o||'')}" autocomplete="off">${e}</label>`};
 const show=v=>Array.isArray(v)?v.join(', '):v;
 const render=()=>{const rev=st===S.length;
  if(done){el.innerHTML=`<div class="tp-done box"><div class="tp-tick" aria-hidden="true"></div><p class="lbl">Sent</p><h4>${esc(c.doneT||'Thanks, we have everything we need.')}</h4><p class="tp-ref">Reference <b>${done}</b></p><p class="note">${esc(c.next||'The team replies within one working day.')}</p><button type="button" class="btn main" data-again>Fill another</button></div>${note(c.note)}`;return}
  el.innerHTML=`<ol class="tp-steps">${[...S.map(s=>s.t),'Review'].map((t,i)=>`<li class="${i<st?'done':i===st?'now':''}"><i>${i<st?'✓':i+1}</i><span>${esc(t)}</span></li>`).join('')}</ol>
   <div class="box tp-form">${rev?`<p class="lbl">Check your answers</p>${S.map((s,i)=>`<div class="tp-rv2"><div class="tp-th"><strong>${esc(s.t)}</strong><button type="button" class="btn sm" data-go="${i}">Edit</button></div><dl class="tp-dl">${s.f.map(f=>`<dt>${esc(f[1])}</dt><dd>${val[f[0]]!=null&&val[f[0]]!==''&&!(Array.isArray(val[f[0]])&&!val[f[0]].length)?esc(show(val[f[0]]))+(f[2]==='range'?esc(f[3][3]||''):''):'<span class="op">Not given</span>'}</dd>`).join('')}</dl></div>`).join('')}`
   :`<p class="lbl">Step ${st+1} of ${S.length}</p><h4>${esc(S[st].t)}</h4><div class="tp-fields">${S[st].f.map(field).join('')}</div>`}
   <div class="tp-row tp-nav"><button type="button" class="btn" data-back ${st?'':'disabled'}>Back</button><button type="button" class="btn main" data-next>${rev?esc(c.cta||'Send'):'Continue'}</button></div></div>${note(c.note)}`};
 const check=()=>{err={};S[st].f.forEach(([k,l,t,o,req])=>{const v=val[k];if(req&&(v==null||v===''||(Array.isArray(v)&&!v.length)))err[k]='Please fill this in.';else if(t==='email'&&v&&!/^\S+@\S+\.\S+$/.test(v))err[k]='That email doesn’t look right.';else if(t==='tel'&&v&&v.replace(/\D/g,'').length<10)err[k]='Use at least 10 digits.'});return!Object.keys(err).length};
 render();
 el.addEventListener('input',e=>{const k=e.target.dataset.k;if(!k)return;val[k]=e.target.value;if(e.target.type==='range'){fill(e.target);const b=e.target.parentElement.querySelector('.tp-rv');const f=S[st].f.find(x=>x[0]===k);if(b)b.textContent=e.target.value+(f[3][3]||'')}});
 el.addEventListener('change',e=>{const k=e.target.dataset.k;if(k&&e.target.tagName==='SELECT')val[k]=e.target.value});
 el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const D=b.dataset;
  if(D.k){if(D.m){const a=val[D.k]||[];val[D.k]=a.includes(D.v)?a.filter(x=>x!==D.v):[...a,D.v]}else val[D.k]=D.v;delete err[D.k];render();return}
  if('next' in D){if(st===S.length){done=ref(p.id)}else{S[st].f.forEach(f=>{if(f[2]==='range'&&val[f[0]]==null)val[f[0]]=f[3][2]});if(!check()){render();const x=$('.tp-fe',el);if(x)x.closest('.fl').scrollIntoView&&x.closest('.fl').scrollIntoView({block:'nearest'});return}st++}}
  else if('back' in D){err={};st=Math.max(0,st-1)}else if(D.go!=null){st=+D.go}else if('again' in D){Object.keys(val).forEach(k=>delete val[k]);st=0;done=null}else return;render();$$('input[type=range]',el).forEach(fill)});
 $$('input[type=range]',el).forEach(fill);
};

/* Slider calculator with a live breakdown */
T.calc=(el,c,p)=>{
 const v={};c.ins.forEach(i=>v[i[0]]=i[5]);
 const show=(i,x)=>(i[6]==='₹'||i[6]==='$'?money(x,i[6]):x.toLocaleString('en-IN')+(i[6]?' '+i[6]:''));
 el.innerHTML=`<div class="tp-2 tp-calc"><div class="box">${c.ins.map(i=>`<label class="fl tp-sl"><span>${esc(i[1])}<b data-o="${i[0]}">${show(i,i[5])}</b></span><input type="range" data-k="${i[0]}" min="${i[2]}" max="${i[3]}" step="${i[4]}" value="${i[5]}"></label>`).join('')}</div>
  <div class="box dark tp-out" data-out></div></div>${note(c.note||'An estimate for planning only.')}`;
 const O=$('[data-out]',el);
 const out=()=>{const r=c.out(v),tot=r.parts?r.parts.reduce((s,x)=>s+Math.max(0,x[1]),0):0;
  O.innerHTML=`<p class="lbl">${esc(r.main[0])}</p><p class="tp-big">${r.main[1]}</p>${r.sub?`<p class="tp-subl">${esc(r.sub)}</p>`:''}
   ${r.parts?`<div class="tp-stack">${r.parts.map((x,i)=>`<i style="flex:${Math.max(0,x[1])};background:${['#d4ff3f','#7fb2ff','#ff6a3d','#2fd5a5'][i%4]}" title="${esc(x[0])}"></i>`).join('')}</div><ul class="tp-leg">${r.parts.map((x,i)=>`<li><i style="background:${['#d4ff3f','#7fb2ff','#ff6a3d','#2fd5a5'][i%4]}"></i>${esc(x[0])}<b>${tot?Math.round(x[1]/tot*100):0}%</b></li>`).join('')}</ul>`:''}
   <dl class="tp-dl inv">${r.rows.map(x=>`<dt>${esc(x[0])}</dt><dd>${x[1]}</dd>`).join('')}</dl>`};
 out();$$('input[type=range]',el).forEach(fill);
 el.addEventListener('input',e=>{const k=e.target.dataset.k;if(!k)return;v[k]=+e.target.value;fill(e.target);const i=c.ins.find(x=>x[0]===k);$(`[data-o="${k}"]`,el).textContent=show(i,v[k]);out()});
};
T.calc.money=money;

/* Inbox triage: filter, read, reply with a saved answer, mark done */
T.inbox=(el,c,p)=>{
 const M=c.msgs.map((m,i)=>({i,f:m[0],s:m[1],t:m[2],b:m[3],w:m[4]||`${9+i}:${i%2?'40':'05'}`,read:false,done:false,to:''}));let tab='All',cur=0,draft='',flash='';
 const render=()=>{const tabs=['All',...c.tags,'Done'],L=M.filter(m=>tab==='Done'?m.done:!m.done&&(tab==='All'||m.t===tab)),m=M[cur];
  el.innerHTML=`<div class="tp-bar"><div class="seg2" role="group" aria-label="Filter">${tabs.map(t=>{const n=t==='Done'?M.filter(x=>x.done).length:M.filter(x=>!x.done&&(t==='All'||x.t===t)).length;return`<button type="button" data-tab="${esc(t)}" aria-pressed="${t===tab}">${esc(t)} <span class="tp-cn">${n}</span></button>`}).join('')}</div></div>
   ${flash?`<p class="tp-flash" role="status">${esc(flash)}</p>`:''}
   <div class="tp-ib2"><ul class="tp-msgs">${L.map(x=>`<li><button type="button" data-m="${x.i}" aria-pressed="${x.i===cur}" class="${x.read?'':'unread'}"><span class="tp-av" style="--c:${HUES[x.i%5]}">${esc(x.f[0])}</span><span><strong>${esc(x.f)}</strong><small>${esc(x.s)}</small></span><em>${esc(x.w)}</em></button></li>`).join('')||'<li class="tp-empty"><i></i><p>Nothing here. Nice work.</p></li>'}</ul>
   <div class="box tp-read">${m?`<div class="tp-th"><div><p class="lbl">${esc(m.t)} · ${esc(m.w)}</p><h4>${esc(m.s)}</h4><small>From ${esc(m.f)}</small></div>${c.team?`<select data-to aria-label="Assign to"><option value="">Assign to…</option>${c.team.map(t=>`<option ${m.to===t?'selected':''}>${esc(t)}</option>`).join('')}</select>`:''}</div>
    <p class="tp-body">${esc(m.b)}</p>${m.done?`<p class="tp-flash">${esc(c.doneL||'Answered')}${m.to?' · assigned to '+esc(m.to):''}</p><button type="button" class="btn" data-reopen>Reopen</button>`:`<p class="lbl">Saved replies</p><div class="chips">${c.replies.map((r,i)=>`<button type="button" class="chip" data-r="${i}">${esc(r[0])}</button>`).join('')}</div>
    <textarea data-draft rows="3" placeholder="Write a reply or pick a saved one" aria-label="Reply">${esc(draft)}</textarea><div class="tp-row"><button type="button" class="btn main" data-send ${draft.trim()?'':'disabled'}>${esc(c.sendL||'Send reply')}</button>${c.alt?`<button type="button" class="btn" data-alt>${esc(c.alt)}</button>`:''}</div>`}`:''}</div></div>${note(c.note||'Sample messages. Nothing is sent.')}`;
  if(m)m.read=true};
 render();
 const next=()=>{const n=M.find(x=>!x.done&&(tab==='All'||x.t===tab));if(n)cur=n.i;draft=''};
 el.addEventListener('input',e=>{if(e.target.matches('[data-draft]')){draft=e.target.value;const b=$('[data-send]',el);if(b)b.disabled=!draft.trim()}});
 el.addEventListener('change',e=>{if(e.target.matches('[data-to]')){M[cur].to=e.target.value;flash=e.target.value?`Assigned to ${e.target.value}.`:'';render()}});
 el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const D=b.dataset;flash='';
  if(D.tab){tab=D.tab;const f=M.find(x=>tab==='Done'?x.done:!x.done&&(tab==='All'||x.t===tab));if(f)cur=f.i;draft=''}else if(D.m!=null){cur=+D.m;draft=''}
  else if(D.r!=null)draft=c.replies[D.r][1].replace('{name}',M[cur].f.split(' ')[0]);
  else if('send' in D||'alt' in D){M[cur].done=true;flash=('alt' in D?c.altDone||'Done':c.sentL||'Reply sent')+' to '+M[cur].f+'.';next()}else if('reopen' in D)M[cur].done=false;else return;render()});
};

/* Pipeline board: move cards between stages with buttons or by dragging */
T.board=(el,c,p)=>{
 const K='lld-tp-'+p.id;let cards=store.get(K,null)||c.cards.map((x,i)=>({id:i,t:x[0],c:x[1],v:x[2],m:x[3]||''}));let nid=cards.length+50,drag=null,msg='';
 const save=()=>store.set(K,cards);
 const render=()=>{const tot=cards.filter(x=>x.c<c.cols.length-1).reduce((s,x)=>s+x.v,0),won=cards.filter(x=>x.c===c.cols.length-1).reduce((s,x)=>s+x.v,0);
  el.innerHTML=`<div class="tp-bar"><div class="tp-kpis sm"><div class="tp-kpi"><small>${esc(c.openL||'Open')}</small><b>${c.valL?money(tot,c.cur):cards.filter(x=>x.c<c.cols.length-1).length}</b></div><div class="tp-kpi"><small>${esc(c.cols[c.cols.length-1])}</small><b>${c.valL?money(won,c.cur):cards.filter(x=>x.c===c.cols.length-1).length}</b></div></div>
   <form class="tp-add" data-add><input type="text" data-t placeholder="${esc(c.addP||'New card')}" aria-label="${esc(c.addP||'New card')}" maxlength="40">${c.valL?`<input type="number" data-v placeholder="${esc(c.valL)}" aria-label="${esc(c.valL)}" min="0">`:''}<button type="submit" class="btn sm main">Add</button></form></div>
   ${msg?`<p class="tp-flash" role="status">${esc(msg)}</p>`:''}
   <div class="tp-board" style="--n:${c.cols.length}">${c.cols.map((col,ci)=>{const L=cards.filter(x=>x.c===ci);return`<section class="tp-col" data-col="${ci}"><header><strong>${esc(col)}</strong><span>${L.length}${c.valL?' · '+money(L.reduce((s,x)=>s+x.v,0),c.cur):''}</span></header>
    ${L.map(x=>`<article class="tp-card" draggable="true" data-id="${x.id}" style="--c:${HUES[ci%5]}"><strong>${esc(x.t)}</strong>${x.m?`<small>${esc(x.m)}</small>`:''}${c.valL?`<b>${money(x.v,c.cur)}</b>`:''}
     <div class="tp-mv"><button type="button" class="ib sm" data-mv="-1" data-id="${x.id}" aria-label="Move ${esc(x.t)} back" ${ci?'':'disabled'}>←</button><button type="button" class="ib sm" data-mv="1" data-id="${x.id}" aria-label="Move ${esc(x.t)} to ${esc(c.cols[ci+1]||'')}" ${ci<c.cols.length-1?'':'disabled'}>→</button></div></article>`).join('')||'<p class="tp-drop">Drop a card here</p>'}</section>`}).join('')}</div>
   <div class="tp-row"><button type="button" class="btn sm" data-reset>Reset the board</button></div>${note(c.note)}`};
 render();
 el.addEventListener('submit',e=>{if(!e.target.matches('[data-add]'))return;e.preventDefault();const t=$('[data-t]',el).value.trim();if(!t){$('[data-t]',el).focus();return}const vv=c.valL?+($('[data-v]',el).value||0):0;cards.push({id:nid++,t,c:0,v:vv,m:c.newM||'Added just now'});msg=`Added ${t} to ${c.cols[0]}.`;save();render()});
 el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled||b.type==='submit')return;
  if(b.dataset.mv){const x=cards.find(y=>y.id==b.dataset.id);x.c=Math.max(0,Math.min(c.cols.length-1,x.c+(+b.dataset.mv)));msg=`${x.t} moved to ${c.cols[x.c]}.`;save();render();const f=$(`[data-mv="${b.dataset.mv}"][data-id="${x.id}"]`,el);if(f&&!f.disabled)f.focus()}
  else if('reset' in b.dataset){cards=c.cards.map((x,i)=>({id:i,t:x[0],c:x[1],v:x[2],m:x[3]||''}));msg='';save();render()}});
 el.addEventListener('dragstart',e=>{const a=e.target.closest('.tp-card');if(!a)return;drag=+a.dataset.id;a.classList.add('drag');try{e.dataTransfer.setData('text/plain',String(drag))}catch(_){}});
 el.addEventListener('dragover',e=>{const s=e.target.closest('.tp-col');if(s&&drag!=null){e.preventDefault();$$('.tp-col',el).forEach(x=>x.classList.toggle('over',x===s))}});
 el.addEventListener('drop',e=>{const s=e.target.closest('.tp-col');if(!s||drag==null)return;e.preventDefault();const x=cards.find(y=>y.id===drag);x.c=+s.dataset.col;msg=`${x.t} moved to ${c.cols[x.c]}.`;drag=null;save();render()});
 el.addEventListener('dragend',()=>{drag=null;$$('.tp-col',el).forEach(x=>x.classList.remove('over'));$$('.tp-card',el).forEach(x=>x.classList.remove('drag'))});
};

/* Quiz: score mode with explanations, or finder mode that picks an outcome */
T.quiz=(el,c,p)=>{
 let i=0,pick=null,score=0,tally={},fin=false;
 const render=()=>{const Q=c.qs,n=Q.length;
  if(fin){let h;if(c.mode==='pick'){const top=Object.entries(tally).sort((a,b)=>b[1]-a[1])[0]||[Object.keys(c.out)[0]];const o=c.out[top[0]];h=`<p class="lbl">${esc(c.resL||'Your match')}</p><h4 class="tp-res">${esc(o[0])}</h4><p>${esc(o[1])}</p>`}
   else{const pc=Math.round(score/n*100);h=`<div class="tp-ring" style="--p:${pc}"><b>${score}/${n}</b></div><h4 class="tp-res">${esc(pc>=80?c.hi||'Excellent!':pc>=50?c.mid||'Good effort':c.lo||'Keep practising')}</h4><p>${pc}% correct.</p>`}
   el.innerHTML=`<div class="box tp-done">${h}<button type="button" class="btn main" data-again>${esc(c.again||'Try again')}</button></div>${note(c.note)}`;return}
  const q=Q[i],ok=pick!=null&&c.mode!=='pick';
  el.innerHTML=`<div class="tp-qtop"><span>Question ${i+1} of ${n}</span><div class="tp-dots">${Q.map((_,j)=>`<i class="${j<i?'done':j===i?'now':''}"></i>`).join('')}</div>${c.mode!=='pick'?`<span>Score ${score}</span>`:''}</div>
   <div class="box tp-q"><h4>${esc(q[0])}</h4><div class="tp-ans">${q[1].map((a,j)=>{const txt=Array.isArray(a)?a[0]:a;let cl='';if(ok){if(j===q[2])cl='right';else if(j===pick)cl='wrong'}else if(pick===j)cl='sel';
    return`<button type="button" data-a="${j}" class="${cl}" ${ok?'disabled':''} aria-pressed="${pick===j}"><i>${'ABCD'[j]}</i>${esc(txt)}</button>`}).join('')}</div>
    ${ok?`<p class="tp-why ${pick===q[2]?'pos':'neg'}">${pick===q[2]?'Correct. ':'Not quite. '}${esc(q[3]||'')}</p>`:''}
    <div class="tp-row tp-nav"><span></span><button type="button" class="btn main" data-nx ${pick==null?'disabled':''}>${i===n-1?'See result':'Next'}</button></div></div>${note(c.note)}`};
 render();
 el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const D=b.dataset;
  if(D.a!=null){pick=+D.a;if(c.mode!=='pick'&&pick===c.qs[i][2])score++}
  else if('nx' in D){if(c.mode==='pick'){const k=c.qs[i][1][pick][1];tally[k]=(tally[k]||0)+1}pick=null;if(i<c.qs.length-1)i++;else fin=true}
  else if('again' in D){i=0;pick=null;score=0;tally={};fin=false}else return;render();const f=$('[data-nx]:not([disabled])',el)||$('[data-a]',el);if(f&&!('nx' in D))f.focus()});
};

/* Weekly planner: pick an item, then tap the grid to place it */
T.plan=(el,c,p)=>{
 const K='lld-tp-'+p.id,days=c.days||['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];let g=store.get(K,{}),brush=0;
 const sample=()=>{g={};const r=rng(hash(p.id)%2e9+11);days.forEach((d,di)=>c.rows.forEach((rw,ri)=>{if(r()<(c.dens||.55))g[di+'-'+ri]=Math.floor(r()*c.items.length)}))};
 const render=()=>{const cnt=c.items.map((_,i)=>Object.values(g).filter(v=>v===i).length);
  el.innerHTML=`<div class="tp-bar"><div class="tp-brush" role="group" aria-label="${esc(c.pickL||'Pick what to place')}">${c.items.map((it,i)=>`<button type="button" class="chip" data-b="${i}" aria-pressed="${brush===i}"><i style="background:${HUES[i%6]}"></i>${esc(it)}</button>`).join('')}<button type="button" class="chip" data-b="-1" aria-pressed="${brush===-1}">Eraser</button></div>
   <div class="tp-row"><button type="button" class="btn sm" data-sample>${esc(c.sampleL||'Fill a sample week')}</button><button type="button" class="btn sm" data-clear>Clear</button></div></div>
   <div class="tp-plan" style="--d:${days.length}"><span></span>${days.map(d=>`<b>${esc(d)}</b>`).join('')}${c.rows.map((rw,ri)=>`<em>${esc(rw)}</em>${days.map((d,di)=>{const v=g[di+'-'+ri];return`<button type="button" data-c="${di}-${ri}" aria-label="${esc(d)} ${esc(rw)}: ${v!=null?esc(c.items[v]):'empty'}" style="${v!=null?`--c:${HUES[v%6]};--k:${ink(HUES[v%6])}`:''}" class="${v!=null?'on':''}">${v!=null?esc(c.items[v]):''}</button>`}).join('')}`).join('')}</div>
   <div class="tp-sumrow">${c.items.map((it,i)=>`<span><i style="background:${HUES[i%6]}"></i>${esc(it)} <b>${cnt[i]}</b>${esc(c.unit?' '+c.unit:'')}</span>`).join('')}</div>${note(c.note||'Your plan stays in this browser.')}`};
 render();
 el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const D=b.dataset;
  if(D.b!=null)brush=+D.b;else if(D.c){if(brush<0||g[D.c]===brush)delete g[D.c];else g[D.c]=brush;store.set(K,g)}else if('sample' in D){sample();store.set(K,g)}else if('clear' in D){g={};store.set(K,g)}else return;
  render();if(D.c){const f=$(`[data-c="${D.c}"]`,el);if(f)f.focus()}});
};

/* Checklist with progress, groups, custom items and a hide-done switch */
T.check=(el,c,p)=>{
 const K='lld-tp-'+p.id;let st=store.get(K,{done:[],extra:[]}),hide=false;
 const all=()=>[...c.groups.map(g=>[g[0],g[1]]),...(st.extra.length?[[c.extraL||'Your items',st.extra]]:[])];
 const render=()=>{const G=all(),tot=G.reduce((s,g)=>s+g[1].length,0),dn=G.reduce((s,g)=>s+g[1].filter(x=>st.done.includes(x)).length,0),pc=tot?Math.round(dn/tot*100):0;
  el.innerHTML=`<div class="tp-2 tp-chk"><div>${G.map((g,gi)=>{const d=g[1].filter(x=>st.done.includes(x)).length;return`<div class="box tp-grp"><div class="tp-th"><strong>${esc(g[0])}</strong><span class="tp-cn">${d}/${g[1].length}</span></div>
    <ul>${g[1].filter(x=>!(hide&&st.done.includes(x))).map(x=>`<li><label class="check"><input type="checkbox" data-x="${esc(x)}" ${st.done.includes(x)?'checked':''}><span></span>${esc(x)}</label></li>`).join('')||'<li class="op">All done here.</li>'}</ul></div>`}).join('')}
   <form class="tp-add" data-add><input type="text" data-t placeholder="${esc(c.addP||'Add your own item')}" aria-label="${esc(c.addP||'Add your own item')}" maxlength="60"><button type="submit" class="btn sm main">Add</button></form></div>
   <aside class="box dark tp-pr"><div class="tp-ring big" style="--p:${pc}"><b>${pc}%</b></div><p>${dn} of ${tot} done</p><p class="tp-subl">${esc(pc===100?c.doneT||'Everything is ready.':c.tip||'Tick items as you go. Your progress stays in this browser.')}</p>
    <label class="tgl inv"><input type="checkbox" data-hide ${hide?'checked':''}><span></span>Hide done</label><button type="button" class="btn sm" data-reset>Start over</button></aside></div>${note(c.note)}`};
 render();
 el.addEventListener('change',e=>{const t=e.target;if(t.dataset.x!=null){const x=t.dataset.x;st.done=t.checked?[...st.done,x]:st.done.filter(y=>y!==x);store.set(K,st);render();const f=$(`[data-x="${typeof CSS!=='undefined'&&CSS.escape?CSS.escape(x):x.replace(/"/g,'\\"')}"]`,el);if(f)f.focus()}else if(t.matches('[data-hide]')){hide=t.checked;render()}});
 el.addEventListener('submit',e=>{if(!e.target.matches('[data-add]'))return;e.preventDefault();const v=$('[data-t]',el).value.trim();if(!v||all().some(g=>g[1].includes(v))){$('[data-t]',el).focus();return}st.extra.push(v);store.set(K,st);render()});
 el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.type==='submit')return;if('reset' in b.dataset){st={done:[],extra:[]};store.set(K,st);render()}});
};

/* Plan comparison with billing period, quantity and a choice */
T.compare=(el,c,p)=>{
 let yr=false,qty=c.qty?c.qty[2]:1,sel=c.best||1,chosen=false;
 const price=pl=>pl[1]*(yr?12*(1-(c.save||.2)):1)*(c.qty?qty:1);
 const render=()=>{
  el.innerHTML=`<div class="tp-bar"><div class="seg2" role="group" aria-label="Billing"><button type="button" data-yr="0" aria-pressed="${!yr}">${esc(c.perL||'Monthly')}</button><button type="button" data-yr="1" aria-pressed="${yr}">${esc(c.yrL||'Yearly')} <span class="tp-save">save ${Math.round((c.save||.2)*100)}%</span></button></div>
   ${c.qty?`<div class="tp-qty"><span>${esc(c.qty[0])}</span><span class="step"><button type="button" data-q="-1" aria-label="Fewer">−</button><em>${qty}</em><button type="button" data-q="1" aria-label="More">+</button></span></div>`:''}</div>
   <div class="tp-plans">${c.plans.map((pl,i)=>`<div class="tp-plan2 ${i===sel?'sel':''} ${i===(c.best||1)?'best':''}">${i===(c.best||1)?'<span class="tp-pop">Most chosen</span>':''}<p class="lbl">${esc(pl[0])}</p><p class="tp-price">${money(price(pl),c.cur)}<small>/${yr?'year':esc(c.unit||'month')}</small></p><p class="tp-pd">${esc(pl[2])}</p>
    <button type="button" class="btn ${i===sel?'main':''} wide" data-sel="${i}" aria-pressed="${i===sel}">${i===sel?'Selected':'Choose '+esc(pl[0])}</button></div>`).join('')}</div>
   <div class="box tp-ft"><table><thead><tr><th scope="col">What you get</th>${c.plans.map((pl,i)=>`<th scope="col" class="${i===sel?'on':''}">${esc(pl[0])}</th>`).join('')}</tr></thead><tbody>${c.feats.map((f,fi)=>`<tr><th scope="row">${esc(f)}</th>${c.plans.map((pl,i)=>{const v=pl[3][fi];return`<td class="${i===sel?'on':''}">${v===1?'<i class="yes" aria-label="Included"></i>':v===0?'<i class="no" aria-label="Not included"></i>':esc(v)}</td>`}).join('')}</tr>`).join('')}</tbody></table></div>
   <div class="box dark tp-chosen"><div><p class="lbl">${chosen?'Your choice':'Selected'}</p><h4>${esc(c.plans[sel][0])}${c.qty?` for ${qty} ${esc(c.qty[0].toLowerCase())}`:''}</h4><p class="tp-subl">${money(price(c.plans[sel]),c.cur)} a ${yr?'year':esc(c.unit||'month')}${yr?`, about ${money(price(c.plans[sel])/12,c.cur)} a month`:''}</p></div>
    <button type="button" class="btn lime" data-go>${chosen?'Chosen ✓':esc(c.cta||'Continue with this plan')}</button></div>${note(c.note||'Sample plans and prices for the demo.')}`};
 render();
 el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const D=b.dataset;
  if(D.yr!=null)yr=D.yr==='1';else if(D.q){qty=Math.max(c.qty[1],Math.min(c.qty[3],qty+(+D.q)))}else if(D.sel!=null){sel=+D.sel;chosen=false}else if('go' in D)chosen=true;else return;render()});
};

/* Covers: one look per engine, tinted by each prototype's colour */
const rr=(x,X,Y,W,H,R,c)=>{x.beginPath();x.moveTo(X+R,Y);x.arcTo(X+W,Y,X+W,Y+H,R);x.arcTo(X+W,Y+H,X,Y+H,R);x.arcTo(X,Y+H,X,Y,R);x.arcTo(X,Y,X+W,Y,R);x.closePath();if(c){x.fillStyle=c;x.fill()}};
const FF='Inter, sans-serif',FS='Syne, sans-serif';
const txt=(x,s,X,Y,sz,c,w)=>{x.fillStyle=c||'#0b0c10';x.font=`${w||600} ${sz}px ${sz>=30?FS:FF}`;x.fillText(s,X,Y)};
const lime='#d4ff3f',inkc='#0b0c10';
const C={
 book(x,t,p){rr(x,40,40,600,560,26,'#fff');txt(x,'Pick a time',72,100,34,inkc,700);const on=Math.floor(t*1.5)%12;for(let i=0;i<7;i++){rr(x,72+i*80,130,68,80,16,i===2?p.color:'#eef0f4');txt(x,['M','T','W','T','F','S','S'][i],96+i*80,162,20,i===2?ink(p.color):inkc);txt(x,String(10+i),94+i*80,194,22,i===2?ink(p.color):inkc,700)}
  for(let i=0;i<12;i++){const X=72+(i%4)*136,Y=250+Math.floor(i/4)*84;rr(x,X,Y,122,64,14,i===on?inkc:i%5===2?'#f4f5f7':'#eef0f4');txt(x,`${9+Math.floor(i/2)}:${i%2?'30':'00'}`,X+30,Y+41,22,i===on?'#fff':i%5===2?'#b3b8c2':inkc)}
  rr(x,672,40,312,560,26,inkc);txt(x,'Booking',704,100,32,'#fff',700);[0,1,2].forEach(i=>{x.fillStyle='#ffffff22';x.fillRect(704,150+i*70,248,2)});rr(x,704,500,248,64,32,lime);txt(x,'Confirm',780,541,24,inkc,700)},
 shop(x,t,p){for(let i=0;i<6;i++){const X=40+(i%3)*218,Y=40+Math.floor(i/3)*290;rr(x,X,Y,200,270,22,'#fff');const g=x.createLinearGradient(X,Y,X+200,Y+170);g.addColorStop(0,HUES[i%6]);g.addColorStop(1,'#eef0f4');rr(x,X+12,Y+12,176,150,16);x.fillStyle=g;x.fill();
   x.fillStyle='#ffffffcc';x.beginPath();x.arc(X+100,Y+88+Math.sin(t*2+i)*6,36,0,7);x.fill();txt(x,'Item '+(i+1),X+18,Y+200,22);rr(x,X+18,Y+220,80,32,16,i===Math.floor(t)%6?inkc:'#eef0f4');txt(x,'Add',X+40,Y+242,18,i===Math.floor(t)%6?'#fff':inkc)}
  rr(x,704,40,280,560,26,inkc);txt(x,'Cart',736,100,32,'#fff',700);txt(x,(1+Math.floor(t)%4)+' items',736,140,22,'#ffffff99');rr(x,736,500,216,64,32,p.color);txt(x,'Checkout',790,541,22,ink(p.color),700)},
 dash(x,t,p){[0,1,2].forEach(i=>{rr(x,40+i*322,40,302,130,22,'#fff');txt(x,['Revenue','Orders','Growth'][i],68,88,20,'#6b7280');x.save();x.translate(i*322,0);txt(x,['₹4.2L','1,284','+12%'][i],68,140,40,inkc,700);x.restore()});
  rr(x,40,196,620,404,24,'#fff');x.beginPath();for(let i=0;i<=40;i++){const X=70+i*14,Y=480-Math.sin(i/5+t)*50-i*4;i?x.lineTo(X,Y):x.moveTo(X,Y)}x.strokeStyle=p.color===lime?inkc:p.color;x.lineWidth=5;x.stroke();x.lineTo(630,570);x.lineTo(70,570);x.fillStyle=p.color+'33';x.fill();
  rr(x,684,196,300,404,24,inkc);for(let i=0;i<5;i++){rr(x,712,250+i*64,240,14,7,'#ffffff22');rr(x,712,250+i*64,240*(.9-i*.15)*(.9+.1*Math.sin(t+i)),14,7,i?'#7fb2ff':lime)}},
 track(x,t,p){rr(x,40,40,944,560,26,'#fff');txt(x,'Order LLD-2041',80,108,34,inkc,700);const s=Math.floor(t/1.2)%5;rr(x,80,150,864,12,6,'#eef0f4');rr(x,80,150,864*s/4,12,6,p.color===lime?inkc:p.color);
  for(let i=0;i<5;i++){const X=80+i*216;x.fillStyle=i<=s?(p.color===lime?inkc:p.color):'#d5d9e0';x.beginPath();x.arc(X,156,20,0,7);x.fill();if(i<s){x.strokeStyle='#fff';x.lineWidth=4;x.beginPath();x.moveTo(X-8,156);x.lineTo(X-2,163);x.lineTo(X+9,149);x.stroke()}
   txt(x,['Received','Packed','Shipped','Nearby','Delivered'][i],X-40,214,20,i<=s?inkc:'#9aa1ad')}rr(x,80,280,864,120,20,'#f4f5f7');txt(x,'Expected today, 5 to 7 pm',112,352,28,inkc,700);rr(x,80,440,300,64,32,inkc);txt(x,'Next update',150,481,22,'#fff',700)},
 intake(x,t,p){rr(x,40,40,944,560,26,'#fff');const s=Math.floor(t/1.3)%4;for(let i=0;i<4;i++){x.fillStyle=i<=s?(p.color===lime?inkc:p.color):'#e4e7ec';x.beginPath();x.arc(110+i*250,100,24,0,7);x.fill();txt(x,String(i+1),102+i*250,108,22,i<=s?'#fff':'#9aa1ad',700);if(i<3){x.fillStyle=i<s?(p.color===lime?inkc:p.color):'#e4e7ec';x.fillRect(140+i*250,98,190,4)}}
  for(let i=0;i<3;i++){txt(x,['Full name','Email','What do you need?'][i],80,190+i*110,20,'#6b7280');rr(x,80,206+i*110,864,56,14,'#f4f5f7');x.fillStyle='#c6cbd3';x.fillRect(100,230+i*110,(200+i*80)*Math.min(1,(t*.6+i*.3)%1.3),8)}rr(x,724,520,220,56,28,inkc);txt(x,'Continue',780,556,22,'#fff',700)},
 calc(x,t,p){rr(x,40,40,560,560,26,'#fff');for(let i=0;i<4;i++){txt(x,['Amount','Months','Rate','Extras'][i],80,110+i*120,22,'#6b7280');rr(x,80,140+i*120,480,10,5,'#e4e7ec');const v=.3+.5*(.5+.5*Math.sin(t+i));rr(x,80,140+i*120,480*v,10,5,p.color===lime?inkc:p.color);x.fillStyle='#fff';x.strokeStyle=inkc;x.lineWidth=4;x.beginPath();x.arc(80+480*v,145+i*120,16,0,7);x.fill();x.stroke()}
  rr(x,624,40,360,560,26,inkc);txt(x,'Estimate',656,104,24,'#ffffff99');txt(x,'₹'+(32+Math.round(Math.sin(t)*6))+',400',656,180,56,lime,700);[0,1,2,3].forEach(i=>{rr(x,656+[0,120,200,270][i],240,[120,80,70,40][i]-6,26,6,[lime,'#7fb2ff','#ff6a3d','#2fd5a5'][i])})},
 inbox(x,t,p){rr(x,40,40,400,560,26,'#fff');const s=Math.floor(t/1.2)%5;for(let i=0;i<5;i++){const Y=60+i*104;if(i===s)rr(x,52,Y,376,92,16,'#eef0f4');x.fillStyle=HUES[i%5];x.beginPath();x.arc(100,Y+46,26,0,7);x.fill();txt(x,['Priya','Arjun','Meera','Sam','Leela'][i],140,Y+40,22,inkc,700);txt(x,'Question about…',140,Y+70,18,'#6b7280');if(i>s){x.fillStyle=p.color===lime?inkc:p.color;x.beginPath();x.arc(404,Y+46,7,0,7);x.fill()}}
  rr(x,464,40,520,560,26,'#fff');txt(x,'Question about my order',500,110,30,inkc,700);for(let i=0;i<4;i++){x.fillStyle='#e4e7ec';x.fillRect(500,150+i*30,440-i*60,12)}[0,1,2].forEach(i=>rr(x,500+i*150,330,136,44,22,'#eef0f4'));rr(x,500,400,448,110,16,'#f4f5f7');rr(x,744,530,204,50,25,inkc);txt(x,'Send reply',790,562,20,'#fff',700)},
 board(x,t,p){const m=Math.floor(t/1.4)%4;for(let c2=0;c2<4;c2++){rr(x,40+c2*240,40,224,560,22,'#e9ebef');txt(x,['New','Talking','Offer','Won'][c2],64,88,24,inkc,700);const n=[3,2,2,1][c2];for(let i=0;i<n;i++){rr(x,56+c2*240,112+i*120,192,104,16,'#fff');x.fillStyle=HUES[(c2+i)%5];x.fillRect(56+c2*240,112+i*120,6,104);txt(x,'Card '+(c2*3+i+1),76+c2*240,150+i*120,20,inkc,700);txt(x,'₹'+(20+i*15)+'k',76+c2*240,184+i*120,20,'#6b7280')}}
  const X=56+m*240+((t/1.4)%1)*240*(m<3?1:0);rr(x,X,470,192,104,16,p.color);txt(x,'Moving…',X+24,530,22,ink(p.color),700)},
 quiz(x,t,p){rr(x,40,40,944,560,26,'#fff');for(let i=0;i<6;i++){x.fillStyle=i<3?(p.color===lime?inkc:p.color):'#e4e7ec';x.beginPath();x.arc(80+i*34,90,10,0,7);x.fill()}txt(x,'Which one fits best?',80,170,40,inkc,700);const s=Math.floor(t/1.1)%4;
  for(let i=0;i<4;i++){const X=80+(i%2)*440,Y=220+Math.floor(i/2)*130;rr(x,X,Y,420,104,18,i===s?(i===1?'#2fd5a5':'#eef0f4'):'#f4f5f7');rr(x,X+20,Y+28,48,48,12,i===s?inkc:'#fff');txt(x,'ABCD'[i],X+36,Y+61,22,i===s?'#fff':inkc,700);x.fillStyle='#c6cbd3';x.fillRect(X+90,Y+46,220-i*20,12)}},
 plan(x,t,p){rr(x,40,40,944,560,26,'#fff');for(let d=0;d<7;d++)txt(x,['Mon','Tue','Wed','Thu','Fri','Sat','Sun'][d],170+d*114,92,20,'#6b7280');for(let r=0;r<5;r++){txt(x,['8 am','10 am','12 pm','3 pm','6 pm'][r],64,150+r*92,18,'#6b7280');for(let d=0;d<7;d++){const v=(d*3+r*5+Math.floor(t*1.5))%7;rr(x,160+d*114,116+r*92,100,76,12,v<4?HUES[v]:'#f4f5f7')}}},
 check(x,t,p){rr(x,40,40,600,560,26,'#fff');const s=Math.floor(t*1.2)%7;for(let i=0;i<6;i++){const Y=80+i*84,on=i<s;rr(x,72,Y,40,40,10,on?(p.color===lime?inkc:p.color):'#fff');x.strokeStyle=on?'transparent':'#c6cbd3';x.lineWidth=3;if(!on){x.strokeRect(74,Y+2,36,36)}else{x.strokeStyle='#fff';x.lineWidth=5;x.beginPath();x.moveTo(82,Y+20);x.lineTo(90,Y+29);x.lineTo(104,Y+11);x.stroke()}
   x.fillStyle=on?'#c6cbd3':'#9aa1ad';x.fillRect(136,Y+16,320-i*24,10)}rr(x,664,40,320,560,26,inkc);const pc=Math.min(1,s/6);x.lineWidth=26;x.strokeStyle='#ffffff22';x.beginPath();x.arc(824,280,110,0,7);x.stroke();x.strokeStyle=lime;x.beginPath();x.arc(824,280,110,-Math.PI/2,-Math.PI/2+pc*Math.PI*2);x.stroke();txt(x,Math.round(pc*100)+'%',770,298,52,'#fff',700)},
 compare(x,t,p){const s=Math.floor(t/1.4)%3;for(let i=0;i<3;i++){const X=40+i*322,on=i===s;rr(x,X,60+(on?0:30),302,520-(on?0:30),26,on?inkc:'#fff');txt(x,['Starter','Growth','Scale'][i],X+32,130+(on?0:30),26,on?'#fff':inkc,700);txt(x,['₹999','₹2,499','₹5,999'][i],X+32,210+(on?0:30),50,on?lime:inkc,700);
   for(let j=0;j<4;j++){x.fillStyle=j<=i+1?(on?lime:'#2fd5a5'):'#d5d9e0';x.beginPath();x.arc(X+44,280+j*56+(on?0:30),9,0,7);x.fill();x.fillStyle=on?'#ffffff55':'#d5d9e0';x.fillRect(X+66,274+j*56+(on?0:30),160,10)}rr(x,X+32,500,238,56,28,on?lime:'#eef0f4');txt(x,'Choose',X+118,536,22,inkc,700)}}
};
LLD.tpl=T;
LLD.tplCover=(kind,p)=>(x,t)=>{x.fillStyle='#eef0f4';x.fillRect(0,0,1024,640);const g=x.createRadialGradient(900,80,10,900,80,520);g.addColorStop(0,p.color+'55');g.addColorStop(1,p.color+'00');x.fillStyle=g;x.fillRect(0,0,1024,640);(C[kind]||C.dash)(x,t,p)};
})();
