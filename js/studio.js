/* Agent builder: start from any agent, change it, and see a scripted chat, a website preview and a summary update live. LLD.studio.mount(el) and LLD.studio.load(id). */
(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const store={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const EXTRA={Business:['Collect leads','Send reminders','Take payments'],Personal:['Daily summary','Set reminders','Draft replies']};
const byId=id=>LLD.AGENTS.find(a=>a.id===id)||LLD.AGENTS[0];
const fresh=id=>{const a=byId(id);return{base:a.id,name:a.name,tone:'friendly',color:a.color,shape:['orb','cube','ring'][a.seed%3],skills:a.skills.slice(0,3),channels:a.channels.slice(),langs:a.langs.slice()}};
let agent=store.get('lld-agent3',null);if(!agent||!LLD.AGENTS.some(a=>a.id===agent.base))agent=fresh('nova');
let el=null,tab='chat',gen=0,timers=[];const subs=[];
const clear=()=>{timers.forEach(clearTimeout);timers=[];gen++};
const save=()=>{store.set('lld-agent3',agent);subs.forEach(f=>f(agent))};
const av=()=>`<span class="av ${agent.shape}" style="--ac:${agent.color}"><i></i></span>`;
const B=()=>byId(agent.base);
function render(){if(!el)return;clear();const b=B(),all=[...b.skills,...EXTRA[b.cat]];el.style.setProperty('--ac',agent.color);
 el.innerHTML=`<div class="st"><div class="stf">
 <div class="grp"><label class="lbl" for="sbase">Start from</label><select id="sbase">${LLD.INDUSTRIES.map(i=>`<optgroup label="${esc(i.name)}">${LLD.AGENTS.filter(a=>a.ind===i.id).map(a=>`<option value="${a.id}" ${a.id===agent.base?'selected':''}>${esc(a.name)}, ${esc(a.job.toLowerCase())}</option>`).join('')}</optgroup>`).join('')}</select>
  <div class="chips sc" style="margin-top:10px">${LLD.AGENTS.filter(a=>a.ind===b.ind&&a.id!==b.id).map(a=>`<button type="button" class="chip" data-base="${a.id}">Try ${esc(a.name)} <small>${esc(a.job)}</small></button>`).join('')}</div></div>
 <div class="grp"><label class="lbl" for="an">Name</label><input type="text" id="an" maxlength="18" value="${esc(agent.name)}"></div>
 <div class="grp"><p class="lbl">Tone</p><div class="chips">${Object.entries(LLD.TONES).map(([k,t])=>`<button type="button" class="chip" data-tone="${k}" aria-pressed="${agent.tone===k}">${t.name}</button>`).join('')}</div></div>
 <div class="grp two"><div><p class="lbl">Colour</p><div class="sws">${LLD.SWATCHES.map(c=>`<button type="button" data-col="${c}" style="background:${c}" aria-label="Colour ${c}" aria-pressed="${agent.color===c}"></button>`).join('')}</div></div>
  <div><p class="lbl">Look</p><div class="chips">${['orb','cube','ring'].map(s=>`<button type="button" class="chip" data-shape="${s}" aria-pressed="${agent.shape===s}">${s[0].toUpperCase()+s.slice(1)}</button>`).join('')}</div></div></div>
 <div class="grp"><p class="lbl">Skills</p><div class="chips">${all.map(s=>`<button type="button" class="chip" data-skill="${esc(s)}" aria-pressed="${agent.skills.includes(s)}">${s}</button>`).join('')}</div></div>
 <div class="grp"><p class="lbl">Where it works</p><div class="chips">${LLD.CHANNELS.map(s=>`<button type="button" class="chip" data-ch="${s}" aria-pressed="${agent.channels.includes(s)}">${s}</button>`).join('')}</div></div>
 <div class="grp"><p class="lbl">Languages</p><div class="chips">${LLD.LANGS.map(s=>`<button type="button" class="chip" data-lang="${s}" aria-pressed="${agent.langs.includes(s)}">${s}</button>`).join('')}</div></div>
 </div><div class="prev"><div class="tabs" role="group" aria-label="Preview">${[['chat','Live chat'],['site','On your website'],['phone','On WhatsApp'],['sum','Summary']].map(([k,n])=>`<button type="button" data-tab="${k}" aria-pressed="${tab===k}">${n}</button>`).join('')}</div><div id="pv" class="pvw"></div>
 <p class="note">A scripted preview of how ${esc(agent.name||'your agent')} looks and behaves. No AI runs on this page.</p></div></div>`;
 preview()}
function preview(){clear();const pv=$('#pv',el),b=B(),T=LLD.TONES[agent.tone],nm=esc(agent.name||'Your agent');
 if(tab==='chat'||tab==='phone'){pv.innerHTML=`<div class="chat ${tab==='phone'?'wa':''}"><header>${av()}<div><strong>${nm}</strong><small>${b.job} · online</small></div></header><div class="msgs" id="ms" aria-live="polite"></div>
  <div class="qr">${b.chat.map((c,i)=>`<button type="button" data-ask="${i}">${esc(c[0])}</button>`).join('')}<button type="button" data-replay>Replay</button></div></div>`;
  play([['a',T.open(agent.name||'your agent',b.job)],...b.chat.flatMap(c=>[['u',c[0]],['a',c[1]]])])}
 else if(tab==='site'){pv.innerHTML=`<div class="site"><div class="chrome"><i></i><i></i><i></i><span>yourwebsite.com</span></div><div class="hero"><b></b><b class="s"></b><b class="s" style="width:30%"></b><div><b></b><b></b><b></b></div></div>
  <div class="pop"><strong>${nm}</strong>${esc(T.open(agent.name||'your agent',b.job))}</div><button type="button" class="launch" aria-label="Open chat">${av()}</button></div>
  <div class="badges">${agent.channels.map(c=>`<span>${esc(c)}</span>`).join('')||'<span>No channels picked yet</span>'}</div>`}
 else{const lines=[['Type',b.cat==='Business'?'Business agent':'Personal assistant'],['Job',b.job],['Name',agent.name||'Not set'],['Tone',T.name],['Look',agent.shape[0].toUpperCase()+agent.shape.slice(1)],
   ['Skills',agent.skills.join(', ')||'None yet'],['Works on',agent.channels.join(', ')||'None yet'],['Languages',agent.langs.join(', ')||'None yet']];
  pv.innerHTML=`<div class="box sum"><div class="row">${av()}<strong class="sn">${nm}</strong></div><dl>${lines.map(l=>`<dt>${l[0]}</dt><dd>${esc(l[1])}</dd>`).join('')}</dl>
   <div class="row"><button type="button" class="btn main" data-copy>Copy summary</button><a class="btn" href="#pricing">Ask for a quote</a><span class="note" id="cpd"></span></div></div>`;
  pv.dataset.txt=lines.map(l=>l[0]+': '+l[1]).join('\n')}}
function play(seq){const g=gen,ms=$('#ms',el);let t=300;
 seq.forEach(([w,txt])=>{if(w==='a'){timers.push(setTimeout(()=>{if(g!==gen)return;ms.insertAdjacentHTML('beforeend','<div class="m a ty"><i></i><i></i><i></i></div>');ms.scrollTop=1e5},t));t+=reduce?50:800}
  timers.push(setTimeout(()=>{if(g!==gen)return;const ty=$('.ty',ms);ty&&ty.remove();ms.insertAdjacentHTML('beforeend',`<div class="m ${w}">${esc(txt)}</div>`);ms.scrollTop=1e5},t));t+=reduce?100:(w==='u'?650:1000)})}
function onClick(e){const b=e.target.closest('button');if(!b)return;const d=b.dataset;const tog=(arr,v)=>arr.includes(v)?arr.filter(x=>x!==v):[...arr,v];
 if(d.base){const keep={tone:agent.tone};agent=Object.assign(fresh(d.base),keep)}
 else if(d.tone)agent.tone=d.tone;else if(d.col)agent.color=d.col;else if(d.shape)agent.shape=d.shape;
 else if(d.skill)agent.skills=tog(agent.skills,d.skill);else if(d.ch)agent.channels=tog(agent.channels,d.ch);else if(d.lang)agent.langs=tog(agent.langs,d.lang);
 else if(d.tab){tab=d.tab;$$('[data-tab]',el).forEach(x=>x.setAttribute('aria-pressed',String(x===b)));preview();return}
 else if(d.ask!=null){clear();const c=B().chat[+d.ask];play([['u',c[0]],['a',c[1]]]);return}
 else if('replay' in d){preview();return}
 else if('copy' in d){const txt=$('#pv',el).dataset.txt,o=$('#cpd',el);(navigator.clipboard?navigator.clipboard.writeText(txt):Promise.reject()).then(()=>{o.textContent='Copied'},()=>{o.textContent='Copy is blocked here; select the text instead'});return}
 else if(b.classList.contains('launch')){const p=$('.pop',el);p&&(p.hidden=!p.hidden);return}
 else return;save();render()}
function onChange(e){if(e.target.id==='sbase'){const keep={tone:agent.tone};agent=Object.assign(fresh(e.target.value),keep);save();render();const f=$('#sbase',el);f&&f.focus()}}
function onInput(e){if(e.target.id==='an'){agent.name=e.target.value.trim();save();clearTimeout(el._nt);el._nt=setTimeout(()=>{const h=$('#pv header strong',el)||$('#pv .sn',el);if(tab==='site'||tab==='sum')preview();else if(h)h.textContent=agent.name||'Your agent'},250)}}
LLD.studio={mount(node){el=node;el.addEventListener('click',onClick);el.addEventListener('input',onInput);el.addEventListener('change',onChange);render()},
 load(id){agent=fresh(id);tab='chat';save();render()},get agent(){return agent},onChange(f){subs.push(f)}};
})();
