(() => {
 const header=document.querySelector('.hy-header-full');
 const updateHeader=()=>{if(header)document.documentElement.style.setProperty('--site-header-height',Math.ceil(header.getBoundingClientRect().height)+'px');};
 document.querySelectorAll('.mobilemenu').forEach(button=>{
  const nav=button.parentElement.querySelector('nav');if(!nav)return;
  const groups=[...nav.querySelectorAll('.nav-group')];
  function close(){nav.classList.remove('open');button.setAttribute('aria-expanded','false');groups.forEach(g=>g.open=false);updateHeader();}
  button.addEventListener('click',()=>{const open=nav.classList.toggle('open');button.setAttribute('aria-expanded',String(open));if(!open)groups.forEach(g=>g.open=false);updateHeader();});
  groups.forEach(g=>g.addEventListener('toggle',()=>{if(g.open)groups.forEach(other=>{if(other!==g)other.open=false;});updateHeader();}));
  nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',close));
  nav.addEventListener('keydown',e=>{if(e.key==='Escape'){const g=groups.find(g=>g.open);if(g){g.open=false;g.querySelector('summary').focus();}else {close();button.focus();}}});
  document.addEventListener('click',e=>{if(!header.contains(e.target))groups.forEach(g=>g.open=false);});
 });
 updateHeader();if(header&&'ResizeObserver' in window)new ResizeObserver(updateHeader).observe(header);window.addEventListener('resize',updateHeader);
 document.querySelectorAll('.review-carousel').forEach(track=>{
  const controls=track.parentElement.querySelector('.review-controls'),prev=controls.querySelector('[data-review-prev]'),next=controls.querySelector('[data-review-next]');
  controls.hidden=false;
  const update=()=>{prev.disabled=track.scrollLeft<2;next.disabled=track.scrollLeft+track.clientWidth>=track.scrollWidth-3;};
  const move=d=>{const card=track.querySelector('.review-card');const gap=parseFloat(getComputedStyle(track).columnGap)||0;track.scrollBy({left:d*(card.getBoundingClientRect().width+gap),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});};
  prev.addEventListener('click',()=>move(-1));next.addEventListener('click',()=>move(1));track.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update);update();
 });
 // Explicit language choice wins. Only the neutral root may adapt to browser locale.
 const languages=document.querySelectorAll('.languages a');
 languages.forEach(link=>link.addEventListener('click',()=>{try{localStorage.setItem('marina-language',new URL(link.href).pathname.split('/')[1]);}catch{}}));
 if(location.pathname==='/'){let chosen;try{chosen=localStorage.getItem('marina-language');}catch{};if(chosen==='en')location.replace('/en/'+location.search+location.hash);else if(!chosen&&(navigator.language||'es').toLowerCase().startsWith('en')){const link=document.querySelector('.languages a[href*="/en/"]');if(link){link.setAttribute('title','Read this website in English');link.classList.add('suggest-language');}}}
})();

// The persistent contact pill must never cover the order button or another action.
(()=>{const pill=document.querySelector('.talk-float');if(!pill)return;let pending=false;const check=()=>{pending=false;const a=pill.getBoundingClientRect();const hit=[...document.querySelectorAll('#hy-order,.hy-actions a,.foot-legal a,.foot-social a,.office-access,#quote-form button')].some(b=>{const c=b.getBoundingClientRect();return c.width>0&&c.height>0&&c.bottom>0&&c.top<window.innerHeight&&a.left<c.right+6&&a.right>c.left-6&&a.top<c.bottom+6&&a.bottom>c.top-6});pill.classList.toggle('avoid-overlap',hit);};const schedule=()=>{if(!pending){pending=true;requestAnimationFrame(check)}};window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);document.addEventListener('change',schedule);schedule();})();
