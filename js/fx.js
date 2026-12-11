/* Finishing touches: counting stats, word-by-word headings, card spotlight, magnetic buttons, scroll progress and back to top. */
(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,fine=matchMedia('(hover:hover) and (pointer:fine)').matches;

/* Stats count up the first time they come into view */
const cIO=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;cIO.unobserve(e.target);const el=e.target,to=+el.textContent;if(!to||reduce)return;const t0=performance.now(),d=1400;
 const f=n=>{const k=Math.min(1,(n-t0)/d),v=Math.round(to*(1-Math.pow(1-k,3)));el.textContent=v;if(k<1)requestAnimationFrame(f)};el.textContent='0';requestAnimationFrame(f)}),{threshold:.6});
$$('[data-n]').forEach(s=>cIO.observe(s));

/* Section headings rise in word by word */
const hIO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');hIO.unobserve(e.target)}}),{rootMargin:'0px 0px -12% 0px'});
const split=h=>{if(h.dataset.split)return;h.dataset.split=1;const t=h.textContent;h.setAttribute('aria-label',t);h.innerHTML=t.split(/(\s+)/).map((w,i)=>/\s/.test(w)?w:`<span class="w" aria-hidden="true"><span style="--i:${i/2}">${w.replace(/&/g,'&amp;').replace(/</g,'&lt;')}</span></span>`).join('');h.classList.add('split');hIO.observe(h)};
if(!reduce)$$('.h2').forEach(split);

/* A soft light follows the pointer across cards and tiles */
if(fine&&!reduce)document.addEventListener('pointermove',e=>{const c=e.target.closest&&e.target.closest('.acard,.pcard,.wt,.tp-plan2,.box.dark,.tp-kpi');if(!c)return;const r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px')},{passive:true});

/* Main buttons lean toward the pointer */
if(fine&&!reduce){const mag=$$('.hero .btn, .hero .cta, .fwrap .cta, #kbtn');mag.forEach(b=>{b.classList.add('mag');
 b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2;b.style.transform=`translate(${x*.18}px,${y*.28}px)`});
 b.addEventListener('pointerleave',()=>{b.style.transform=''})})}

/* Work tiles tilt slightly under the pointer */
if(fine&&!reduce){const g=$('#wgrid');if(g){g.addEventListener('pointermove',e=>{const t=e.target.closest('.wt');if(!t)return;const r=t.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;t.style.transform=`perspective(700px) rotateX(${(-y*8).toFixed(2)}deg) rotateY(${(x*10).toFixed(2)}deg) translateY(-4px)`});
 g.addEventListener('pointerout',e=>{const t=e.target.closest('.wt');if(t&&!t.contains(e.relatedTarget))t.style.transform=''})}}

/* Back-to-top button */
document.body.insertAdjacentHTML('beforeend','<button type="button" class="totop" id="totop" aria-label="Back to top" hidden><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 15V5M5 10l5-5 5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>');
const top=$('#totop');let tick=false;
const onS=()=>{tick=false;const h=document.documentElement,m=h.scrollHeight-h.clientHeight,k=m>0?h.scrollTop/m:0;top.hidden=h.scrollTop<innerHeight*1.2};
addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(onS)}},{passive:true});onS();
top.addEventListener('click',()=>{scrollTo({top:0,behavior:reduce?'auto':'smooth'});const a=$('a,button');a&&a.focus({preventScroll:true})});
})();
