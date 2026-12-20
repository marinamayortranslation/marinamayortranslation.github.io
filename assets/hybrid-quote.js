(() => {
 const box=document.querySelector('[data-calculator]');if(!box)return;
 const es=box.dataset.lang==='es', $=id=>box.querySelector('#'+id), doc=$('hy-doc'),dir=$('hy-dir'),speed=$('hy-speed'),format=$('hy-format'),extra=$('hy-extra'),price=$('hy-price'),note=$('hy-price-note'),label=box.querySelector('.hy-price-label'),order=$('hy-order');
 const eur=n=>new Intl.NumberFormat(es?'es-ES':'en-GB',{style:'currency',currency:'EUR',minimumFractionDigits:Number.isInteger(n)?0:2,maximumFractionDigits:2}).format(n);
 const selected=e=>e.selectedOptions[0].dataset.label||e.selectedOptions[0].textContent;
 const detail=$('hy-bundle-detail'),bundleList=$('hy-bundle-list'),bundleSaving=$('hy-bundle-saving');
 function refresh(){
  const option=doc.selectedOptions[0],base=option.dataset.price===undefined?null:Number(option.dataset.price),bundle=/^p\d+$/.test(option.value),paper=format.value!=='pdf',shipping=format.value,postage=({ordinary:8,certified:13})[shipping]||0;
  const custom=base===null||extra.checked;
  const total=custom?null:Math.round(base*(1+Number(speed.value)/100)*100)/100+postage;
  const includes=option.dataset.includes?option.dataset.includes.split('|'):[];
  detail.hidden=!bundle;bundleList.replaceChildren(...includes.map(name=>{const li=document.createElement('li');li.textContent=name;return li;}));bundleSaving.textContent=bundle&&!custom?(es?'Ahorras ':'Save ')+eur(Number(option.dataset.saving))+(es?' en tarifa normal.':' at the standard rate.'):'';
  label.textContent=es?(bundle?'Tarifa del paquete':'Tarifa estándar'):(bundle?'Bundle rate':'Standard rate');
  if(paper&&!custom)label.textContent=es?'Total orientativo':'Estimated total';label.hidden=custom;
  price.textContent=custom?(es?'Presupuesto a medida':'Custom quote'):eur(total);price.classList.toggle('long',custom);
  note.textContent=custom?(es?'Te confirmo el precio antes de empezar.':'I confirm the price before starting.'):(es?'IVA incluido · Apostilla estándar incluida':'VAT included · Standard apostille included')+(paper?(shipping==='ordinary'||shipping==='certified'?(es?' · Envío peninsular incluido, por confirmar':' · Mainland Spain postage included, subject to confirmation'):shipping==='express'?(es?' · Envío urgente desde 23 € aparte':' · Express postage from €23 extra'):(es?' · Envío internacional a confirmar':' · International postage to confirm')):'')+(speed.value!=='0'?(es?' · Urgencia sujeta a disponibilidad':' · Urgent work subject to availability'):'');
  order.textContent=custom?(es?'Solicitar presupuesto':'Request a quote'):(es?'Realizar encargo':'Place order');
  const mode=custom?'quote':'order';
  const params=new URLSearchParams({document:option.dataset.docId||option.value,direction:dir.selectedIndex===0?'en-es':'es-en',urgency:({'0':'standard','20':'urgent24','40':'same_day'})[speed.value],format:paper?'both':'pdf',shipping:shipping,kind:mode,extra:extra.checked?'1':'0'});
  order.href=(es?'/es/presupuesto/':'/en/quote/')+'?'+params;

 }
 [doc,dir,speed,format,extra].forEach(e=>e.addEventListener('change',refresh));refresh();
})();
