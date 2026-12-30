(() => {
 "use strict";
 const config=window.MARINA_CONTACT||{},es=document.documentElement.lang==="es";
 const tr=(a,b)=>es?a:b;
 const whatsapp=String(config.whatsapp||"").replace(/\D/g,""), validPhone=/^34[6789]\d{8}$/.test(whatsapp);
 const waUrl=lines=>"https://wa.me/"+whatsapp+"?text="+encodeURIComponent(lines.join("\n"));
 if(validPhone) document.querySelectorAll("[data-whatsapp-link]").forEach(link=>{
   link.href=waUrl([tr("Hola, Marina. Me gustaría consultarte sobre una traducción jurada.","Hi Marina. I would like to ask about a sworn translation.")]);
   link.target="_blank";link.rel="noopener noreferrer";
 });
 const form=document.getElementById("quote-form");if(!form)return;
 const $=id=>document.getElementById(id), f=form.elements, params=new URLSearchParams(location.search);
 const rates={"antecedentes-penales": 40, "certificado-nacimiento": 40, "certificado-solteria": 45, "certificado-defuncion": 45, "certificado-matrimonio": 50, "certificado-medico": 45, "certificado-pension": 40, "permiso-conducir": 45, "autorizacion-viaje-menores": 45, "certificado-bancario": 45, "justificantes-ingresos": 45, "titulo-universitario": 55, "certificado-academico": 65, "certificate-of-good-standing": 55, "certificados-empresa": 55, "apostilla": 40, "nomina": 40, "certificado-empleo": 45, "certificado-laboral-empresa": 50, "carta-recomendacion": 45, "vida-laboral": 45, "certificado-seguridad-social": 40, "autorizacion-teletrabajo": 45, "certificado-titularidad-bancaria": 40, "certificado-saldo-bancario": 40, "certificado-deuda-pendiente": 45, "certificado-cancelacion-prestamo": 45, "certificado-comunidad-propietarios": 45, "ingresos-alquileres": 45, "certificado-colegiacion": 45, "certificado-buena-conducta-profesional": 45, "p0": 75, "p1": 85, "p2": 90, "p3": 120, "p4": 170, "p5": 75, "p6": 80, "p7": 119};
 const docs=f.document_type,dir=f.direction,kind=f.request_kind,extra=f.extra_content, fields=$("selection-fields");
 const presetDoc=params.get("document"),presetDirection=params.get("direction"),presetUrgency=params.get("urgency"),presetFormat=params.get("format"),presetShipping=params.get("shipping");
 const hasDoc=!!presetDoc&&Array.from(docs.options).some(o=>o.value===presetDoc);
 const hasDir=["en-es","es-en"].includes(presetDirection),hasSpeed=["standard","urgent24","same_day"].includes(presetUrgency),hasFormat=["pdf","paper","both"].includes(presetFormat);
 if(hasDoc)docs.value=presetDoc;
 if(hasDir)dir.value=presetDirection;
 if(hasSpeed)f.urgency.value=presetUrgency;
 if(hasFormat)f.format.value=presetFormat;
 if(["ordinary","certified","express","intl"].includes(presetShipping))f.shipping.value=presetShipping;
 extra.checked=params.get("extra")==="1";
 const complete=hasDoc&&hasDir&&hasSpeed&&hasFormat;
 const detailsPanel=document.getElementById("translation-details");
 fields.hidden=complete;if(detailsPanel)detailsPanel.hidden=complete;
 const selected=input=>input.selectedOptions[0]?.textContent||"";
 const money=n=>new Intl.NumberFormat(es?"es-ES":"en-GB",{style:"currency",currency:"EUR",minimumFractionDigits:Number.isInteger(n)?0:2,maximumFractionDigits:2}).format(n);
 const own=(object,key)=>Object.prototype.hasOwnProperty.call(object,key);
 const calculate=()=>{
   const base=own(rates,docs.value)?rates[docs.value]:null;
   const custom=base===null||extra.checked;
   const paper=f.format.value!=="pdf", shipping=f.shipping.value, shippingCost=paper?({ordinary:8,certified:13}[shipping]||0):0;
   $("shipping-field").hidden=!paper;f.shipping.disabled=!paper;
   const price=custom?null:shippingCost+Math.round(base*(1+({standard:0,urgent24:.2,same_day:.4}[f.urgency.value]||0))*100)/100;
   const speed={standard:tr("2–3 días laborables","2–3 working days"),urgent24:tr("24 h (+20 %)","24 hours (+20%)"),same_day:tr("Mismo día (+40 %)","Same day (+40%)")}[f.urgency.value];
   const format={pdf:tr("PDF firmado","Signed PDF"),paper:tr("Papel","Paper"),both:tr("PDF + papel","PDF + paper")}[f.format.value];
   const urgent=f.urgency.value!=="standard";
   const chosen=Boolean(docs.value&&dir.value);
   const shippingNote=paper?(shippingCost?tr(" · Incluye envío peninsular a confirmar"," · Includes mainland Spain postage, to be confirmed"):shipping==="express"?tr(" · Envío urgente desde 23 € aparte"," · Express postage from €23 extra"):tr(" · Envío internacional a confirmar"," · International postage to be confirmed")):"";
   kind.value=chosen&&!custom?"order":"quote";
   const order=kind.value==="order";
   $("order-context").hidden=!chosen;
   $("summary-doc").textContent=selected(docs);
   $("summary-options").textContent=[selected(dir),speed,format,paper?selected(f.shipping):""].filter(Boolean).join(" · ");
   $("summary-extra").hidden=!extra.checked;
   $("summary-extra").textContent=tr("Páginas adicionales o anexos.","Extra content pages or attachments.");
   $("summary-price").textContent=custom?tr("A medida","Custom quote"):money(price);
   $("summary-note").textContent=custom?tr("Presupuesto personalizado","Personalised quote"):tr("IVA incluido","VAT included")+shippingNote;
   $("request-title").textContent=chosen?(order?tr("Tu encargo de traducción","Your translation order"):tr("Tu presupuesto a medida","Your custom quote")):tr("Hablemos de tu traducción.","Let’s talk about your translation.");
   $("request-lead").textContent=chosen?tr("Solo falta que me envíes el documento.","Just send me your document."):tr("Envía tus documentos y te atenderé personalmente.","Send your documents and I will reply personally.");
   $("request-next").textContent=order?tr("Comprobaré el documento y te enviaré los datos de pago por Bizum, transferencia o tarjeta cuando esté habilitada. No pagues todavía.","I’ll check the document and send payment instructions for Bizum, bank transfer or card when available. No payment yet.")+(urgent?tr(" Urgencia sujeta a disponibilidad."," Urgent delivery subject to availability."):"")+(paper?tr(" Confirmaré el coste de papel y envío."," I’ll confirm paper and shipping costs."):""):tr("Revisaré tu documento y te enviaré un presupuesto a medida. No pagues todavía.","I’ll review your document and send a custom quote. No payment yet.");
   const lines=[tr("Hola, Marina. "+(order?"Quiero realizar un encargo de traducción jurada.":"Quiero consultarte sobre una traducción jurada."),"Hi Marina. "+(order?"I would like to place a sworn translation order.":"I would like to ask about a sworn translation."))];
   if(docs.value)lines.push(tr("Documento: ","Document: ")+selected(docs));
   if(dir.value)lines.push(tr("Idioma: ","Direction: ")+selected(dir));
   if(chosen){
    lines.push(tr("Plazo: ","Turnaround: ")+speed,tr("Formato: ","Format: ")+format);if(paper)lines.push(tr("Envío: ","Shipping: ")+selected(f.shipping));
    if(extra.checked)lines.push(tr("Incluye páginas adicionales o anexos.","Includes extra content pages or attachments."));
    lines.push(custom?tr("Solicito presupuesto a medida.","Requesting a custom quote."):tr(paper?"Total orientativo: ":"Tarifa de traducción: ",paper?"Estimated total: ":"Translation rate: ")+money(price)+tr(" IVA incluido."," including VAT.")+shippingNote);
   }
   lines.push(tr("Te adjunto el documento para que lo revises.","I will attach the document for you to check."));
   if(validPhone)$("request-wa").href=waUrl(lines);
   $("request-email").href="mailto:info@marinamayor.com?subject="+encodeURIComponent(order?tr("Encargo de traducción jurada","Sworn translation order"):tr("Presupuesto de traducción jurada","Sworn translation quote"))+"&body="+encodeURIComponent(lines.join("\n"));
   submitLabel();
 };
 $("edit-selection").addEventListener("click",()=>{fields.hidden=false;if(detailsPanel)detailsPanel.hidden=false;fields.scrollIntoView({block:"start"});dir.focus({preventScroll:true});});
 fields.addEventListener("change",calculate);
 const preview=form.dataset.preview==="true",endpoint=String(config.uploadEndpoint||""),privacy=String(es?config.privacyEs||"":config.privacyEn||"");
 const validRelative=value=>/^\/(?!\/)[^\s\\?#]+(?:\/)?$/.test(value);
 const live=!preview&&config.uploadEnabled===true&&validRelative(endpoint)&&validRelative(privacy);
 const uploadOnly=document.getElementById("upload-only");if(uploadOnly)uploadOnly.hidden=!(live||preview);
 if(live||preview){if(detailsPanel)detailsPanel.hidden=false;const uploadLink=document.createElement("a");uploadLink.className="btn outline";uploadLink.href="#translation-details";uploadLink.textContent=tr("Subir documento","Upload document");document.querySelector(".send-actions")?.append(uploadLink);}
 const file=$("documents"),result=$("quote-result"),fileSummary=$("file-summary"),status=document.querySelector("[data-upload-status]"),submit=form.querySelector("button[type=submit]"),consent=form.querySelector("[data-upload-consent]"),ack=consent.querySelector("input");
 function submitLabel(){submit.textContent=live?(kind.value==="order"?tr("Enviar encargo","Send order"):tr("Solicitar presupuesto","Request quote")):preview?tr("Probar envío (sin enviar)","Test submission (do not send)"):tr("Subida aún no disponible","Upload not available yet");}
 if(live){status.hidden=false;status.textContent=tr("Adjunta una copia completa y legible. Trato tus documentos con estricta confidencialidad.","Attach a complete, readable copy. I treat your documents with strict confidentiality.");consent.hidden=false;consent.querySelector("a").href=privacy;ack.required=true;file.disabled=false;}
 else if(!preview){status.hidden=true;file.disabled=true;[f.name,f.phone,f.email,f.deadline,f.notes].forEach(field=>{if(field)field.disabled=true;});}
 submit.disabled=!live&&!preview;
 function verifyFiles(){const files=Array.from(file.files||[]);const ok=files.length<=10&&files.every(f=>f.size<=15*1024*1024&&/\.(pdf|jpe?g|png)$/i.test(f.name));file.setCustomValidity(ok?"":tr("Máximo 10 archivos PDF, JPG o PNG, hasta 15 MB cada uno.","Up to 10 PDF, JPG or PNG files, each up to 15 MB."));fileSummary.textContent=files.length?tr(files.length+" archivo(s) seleccionado(s).",files.length+" file(s) selected."):"";return ok;}
 file.addEventListener("change",verifyFiles);
 form.addEventListener("submit",async event=>{
  event.preventDefault();
  if(!live&&!preview)return;
  if(!form.reportValidity()||!verifyFiles())return;
  if(!file.files.length){result.textContent=tr("Adjunta al menos un documento.","Attach at least one document.");file.focus();return;}
  if(preview){result.textContent=tr("Prueba completada. No se ha enviado ni guardado ningún documento o dato.","Test completed. No documents or data were sent or stored.");return;}
  if(!live)return;
  submit.disabled=true;result.textContent=tr("Enviando…","Sending…");
  try{const data=new FormData(form);data.append("locale",es?"es":"en");const res=await fetch(endpoint,{method:"POST",body:data,credentials:"same-origin",headers:{Accept:"application/json"}});const json=await res.json();if(!res.ok||json.received!==true||typeof json.request_id!=="string"||!json.request_id)throw Error("Unconfirmed receipt");result.textContent=tr("Solicitud recibida. Revisaré personalmente el documento y te contactaré.","Request received. I will check your document personally and contact you.");}
  catch{result.textContent=tr("No se ha podido confirmar la recepción. Consulta conmigo por WhatsApp o email.","Receipt could not be confirmed. Send your document via WhatsApp or email.");}
  finally{submit.disabled=false;}
 });
 calculate();
})();
