(()=>{'use strict';
const r=document.documentElement,mq=matchMedia('(prefers-reduced-motion: reduce)');let reduce=mq.matches;
/* Theme */
const tb=document.getElementById('themeBtn');
const syncThemeBtn=()=>{if(tb)tb.setAttribute('aria-label',r.dataset.theme==='dark'?'Switch to light theme':'Switch to dark theme')};
syncThemeBtn();
if(tb)tb.addEventListener('click',()=>{const cur=r.dataset.theme||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');
  const n=cur==='dark'?'light':'dark';r.dataset.theme=n;try{localStorage.setItem('theme',n)}catch(e){}syncThemeBtn()});
try{if(!localStorage.getItem('theme'))matchMedia('(prefers-color-scheme: dark)')
  .addEventListener('change',e=>{r.dataset.theme=e.matches?'dark':'light';syncThemeBtn()})}catch(e){}
/* Mobile menu */
const mb=document.getElementById('menuBtn'),nav=document.getElementById('primaryNav');
if(mb&&nav){const ico=document.getElementById('menuIco');
  const sync=open=>{mb.setAttribute('aria-expanded',String(open));
    mb.setAttribute('aria-label',open?'Close navigation menu':'Open navigation menu');
    if(ico)ico.textContent=open?'✕':'☰'};
  const close=()=>{nav.classList.remove('open');sync(false)};
  mb.addEventListener('click',()=>{const open=nav.classList.toggle('open');sync(open);
    if(open){const f=nav.querySelector('a');if(f)f.focus()}});
  matchMedia('(min-width: 861px)').addEventListener('change',e=>{if(e.matches)close()});
  nav.addEventListener('click',e=>{if(e.target.closest('a'))close()});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){close();mb.focus()}});
  document.addEventListener('click',e=>{if(nav.classList.contains('open')&&!e.target.closest('.site-head'))close()})}
/* Year */
const y=document.getElementById('year');if(y)y.textContent=String(new Date().getFullYear());
/* Reveal */
const io=(!reduce&&'IntersectionObserver'in window)?new IntersectionObserver(es=>{es.forEach(e=>{
  if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px 8% 0px'}):null;
document.querySelectorAll('.reveal').forEach(el=>io?io.observe(el):el.classList.add('in'));
/* Scroll progress + back to top (single rAF handler) */
const prog=document.getElementById('progress'),toTop=document.getElementById('toTop');let tick=false;
let maxScroll=0;const measure=()=>{maxScroll=document.documentElement.scrollHeight-innerHeight};
measure();addEventListener('resize',measure,{passive:true});
const onScroll=()=>{if(tick)return;tick=true;requestAnimationFrame(()=>{tick=false;
  if(prog)prog.style.transform='scaleX('+(maxScroll>0?Math.min(1,scrollY/maxScroll):0)+')';
  if(toTop){const show=scrollY>600;toTop.classList.toggle('show',show);
    toTop.tabIndex=show?0:-1;toTop.setAttribute('aria-hidden',String(!show))}})};
addEventListener('scroll',onScroll,{passive:true});onScroll();
const tlItems=document.querySelectorAll('.timeline li');
if('IntersectionObserver'in window){const tio=new IntersectionObserver(es=>{es.forEach(e=>{
  if(e.isIntersecting){e.target.classList.add('reached');tio.unobserve(e.target)}})},
  {rootMargin:'0px 0px -28% 0px'});tlItems.forEach(li=>tio.observe(li))}
else tlItems.forEach(li=>li.classList.add('reached'));
if(toTop)toTop.addEventListener('click',()=>scrollTo({top:0,behavior:reduce?'auto':'smooth'}));
/* Scrollspy */
const navLinks=[...document.querySelectorAll('#primaryNav a[href^="#"]')];
if(navLinks.length&&'IntersectionObserver'in window){const byId=new Map(navLinks.map(a=>[a.hash.slice(1),a]));
  const spy=new IntersectionObserver(es=>{es.forEach(e=>{if(!e.isIntersecting)return;
    navLinks.forEach(a=>a.removeAttribute('aria-current'));const a=byId.get(e.target.id);
    if(a)a.setAttribute('aria-current','true')})},{rootMargin:'-35% 0px -58% 0px'});
  byId.forEach((a,id)=>{const el=document.getElementById(id);if(el)spy.observe(el)})}
/* Pause SVG packets for reduced motion (incl. runtime changes) */
const topoSvg=document.querySelector('.topology');
const applyMotion=()=>{if(topoSvg&&topoSvg.pauseAnimations){
  if(reduce)topoSvg.pauseAnimations();else if(topoSvg.unpauseAnimations)topoSvg.unpauseAnimations()}};
applyMotion();mq.addEventListener('change',e=>{reduce=e.matches;applyMotion()});
/* Contact form — honest static behaviour: composes a WhatsApp message; nothing is
   sent by this site itself and no delivery is claimed. */
const cf=document.getElementById('contactForm');
if(cf){const st=document.getElementById('formStatus');
  const build=()=>{const d=new FormData(cf);
    return 'Hello Isuru,\n\nName: '+String(d.get('name')||'').trim()+'\nEmail: '+
      String(d.get('email')||'').trim()+'\nSubject: '+String(d.get('subject')||'')+
      '\n\n'+String(d.get('message')||'').trim()};
  const msgs={name:'Please enter your name.',email:'Please enter a valid email address.',
    subject:'Please choose a subject.',message:'Please write a message.'};
  const check=f=>{const v=f.value.trim();
    const bad=!v||(f.type==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v));
    f.setAttribute('aria-invalid',bad?'true':'false');
    const err=document.getElementById('err-'+f.name);
    if(err)err.textContent=bad?(msgs[f.name]||'This field is required.'):'';return !bad};
  cf.querySelectorAll('[required]').forEach(f=>{
    f.addEventListener('input',()=>{if(f.getAttribute('aria-invalid')==='true')check(f)});
    f.addEventListener('blur',()=>{if(f.value.trim())check(f)})});
  const valid=()=>{let ok=true,first=null;
    cf.querySelectorAll('[required]').forEach(f=>{if(!check(f)){ok=false;first=first||f}});
    if(!ok){st.textContent='Please fix the highlighted fields.';first.focus()}return ok};
  const waUrl=()=>'https://wa.me/94775775359?text='+encodeURIComponent(build());
  cf.addEventListener('submit',e=>{e.preventDefault();if(!valid())return;
    const url=waUrl(),w=window.open(url,'_blank','noopener');
    const fb=document.getElementById('waFallback');
    if(!w||w.closed){if(fb){fb.href=url;fb.classList.add('show')}
      st.textContent='WhatsApp could not be opened automatically. Use “Open WhatsApp manually”, or copy the message instead. Nothing has been sent yet.'}
    else{if(fb)fb.classList.remove('show');
      st.textContent='Opening WhatsApp with your message — press send there to deliver it.'}});
  const cp=document.getElementById('copyMsg');
  if(cp)cp.addEventListener('click',async()=>{if(!valid())return;
    const text=build();let done=false;
    try{await navigator.clipboard.writeText(text);done=true}catch(e){}
    if(!done){const ta=document.createElement('textarea');ta.value=text;
      ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);
      ta.select();try{done=document.execCommand('copy')}catch(e){}ta.remove()}
    st.textContent=done?'Message copied — paste it anywhere to send.'
      :'Copy failed in this browser; use Send via WhatsApp instead.'})}
})();
