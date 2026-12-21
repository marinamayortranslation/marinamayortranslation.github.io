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
// Optional measurement on the public website only.
(() => {
 const id = 'G-8M338NCSV0';
 if (!/^G-[A-Z0-9]+$/.test(id) || !['marinamayor.com','www.marinamayor.com'].includes(location.hostname)) return;
 const en = document.documentElement.lang.startsWith('en');
 const link = document.querySelector('footer a[href$="#cookies"]');
 const key = 'mm.analytics.v1';
 let choice = '';
 try {
   const saved = JSON.parse(localStorage.getItem(key));
   if (saved && saved.until > Date.now()) choice = saved.value;
 } catch {}
 const banner = document.createElement('section');
 banner.setAttribute('aria-label',en?'Analytics cookies':'Cookies de análisis');
 banner.style.cssText='position:fixed;bottom:12px;left:50%;transform:translateX(-50%);z-index:99999;background:#fff;color:#181818;border:1px solid #bbb;box-shadow:0 6px 24px #0002;width:min(620px,94vw);padding:16px;box-sizing:border-box;font:15px/1.45 system-ui;max-height:70vh;overflow:auto';
 const info = document.createElement('a');
 info.href = en?'/en/privacy-policy/#cookies':'/es/politica-de-privacidad/#cookies';
 info.textContent = en?'Cookie details':'Más información';
 info.style.cssText='color:inherit;text-decoration:underline';
 banner.append(en?'May I use Google Analytics cookies to measure visits and clicks on pricing, order and contact buttons? You can change your choice in the footer. ':'¿Me permites usar cookies de Google Analytics para medir visitas y clics en los botones de precio, encargo y contacto? Puedes cambiar tu elección al pie de página. ',info);
 const row=document.createElement('div');
 row.style.cssText='display:flex;gap:12px;margin-top:12px';
 banner.append(row);
 let started=false;
 function start(){
   if(started || choice!=='yes')return;
   started=true;
   window['ga-disable-'+id]=false;
   window.dataLayer=window.dataLayer||[];
   function tag(){window.dataLayer.push(arguments)}
   tag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
   tag('js',new Date());
   const url=new URL(location.origin+location.pathname);
   const query=new URLSearchParams(location.search);
   for(const name of ['utm_source','utm_medium','utm_campaign','utm_content']){
     const v=query.get(name);
     if(v && (/^[a-z0-9_-]{1,60}$/i.test(v) || (name==="utm_source" && v==="chatgpt.com")))url.searchParams.set(name,v);
   }
   tag('config',id,{page_location:url.href,page_referrer:document.referrer?new URL(document.referrer).origin:'',allow_google_signals:false,allow_ad_personalization_signals:false,cookie_domain:'none',cookie_expires:15552000,cookie_update:false});
   const script=document.createElement('script');
   script.async=true; script.referrerPolicy='origin';
   script.src='https://www.googletagmanager.com/gtag/js?id='+id;
   document.head.append(script);
   document.addEventListener('click',e=>{
     const a=e.target.closest('a');
     if(!a || choice!=='yes')return;
     const event=a.id==='hy-order'?'inicio_encargo':a.hostname==='wa.me'?'clic_whatsapp':a.protocol==='mailto:'?'clic_email':a.getAttribute('href')==='#presupuesto'?'consulta_precio':'';
     if(event)tag('event',event);
   },true);
 }
 function choose(value){
   choice=value;
   try{localStorage.setItem(key,JSON.stringify({value,until:Date.now()+15552000000}))}catch{}
   banner.remove();
   if(value==='yes')return start();
   window['ga-disable-'+id]=true;
   for(const part of document.cookie.split(';')){
     const name=part.trim().split('=')[0];
     if(name==='_ga'||name==='_ga_'+id.slice(2))document.cookie=name+'=; Max-Age=0; Path=/; Secure';
   }
   if(started)location.reload();
 }
 for(const [value,label] of [['no',en?'Reject':'Rechazar'],['yes',en?'Accept':'Aceptar']]){
   const b=document.createElement('button');
   b.type='button'; b.textContent=label;
   b.style.cssText='flex:1;background:#191919;color:white;font:inherit;border:0;padding:11px;cursor:pointer;border-radius:4px';
   b.onclick=()=>choose(value);
   row.append(b);
 }
 if(link){
   const edit=document.createElement('a');
   edit.href='#cookies'; edit.textContent=en?'Cookie settings':'Configurar cookies';
   edit.onclick=e=>{e.preventDefault();document.body.append(banner);row.firstChild.focus()};
   link.after(edit);
 }
 window.addEventListener('storage',e=>{if(e.key===key || e.key===null)location.reload()});
 if(!choice)document.body.append(banner);
 else start();
})();
