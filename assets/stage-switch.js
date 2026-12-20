(() => {
 const switcher=document.querySelector('[data-stage-switch]'); if(!switcher)return;
 const buttons=[...switcher.querySelectorAll('button[data-stage]')];
 const panels=buttons.map(b=>document.getElementById(b.dataset.stage));
 if(panels.some(p=>!p))return;
 switcher.hidden=false;switcher.setAttribute('role','tablist');
 buttons.forEach((b,i)=>{b.id='stage-tab-'+b.dataset.stage;b.setAttribute('role','tab');b.setAttribute('aria-controls',panels[i].id);panels[i].setAttribute('role','tabpanel');panels[i].setAttribute('aria-labelledby',b.id);});
 function activate(i,focus=false){buttons.forEach((b,j)=>{b.setAttribute('aria-selected',String(i===j));b.tabIndex=i===j?0:-1;panels[j].hidden=i!==j;});if(focus)buttons[i].focus();}
 buttons.forEach((b,i)=>{b.addEventListener('click',()=>activate(i));b.addEventListener('keydown',e=>{let j;if(e.key==='ArrowRight')j=(i+1)%buttons.length;else if(e.key==='ArrowLeft')j=(i+buttons.length-1)%buttons.length;else if(e.key==='Home')j=0;else if(e.key==='End')j=buttons.length-1;else return;e.preventDefault();activate(j,true);});});
 function fromHash(){const index=panels.findIndex(p=>'#'+p.id===location.hash);if(index>=0)activate(index);else if(!buttons.some(b=>b.getAttribute('aria-selected')==='true'))activate(0);}
 const direction=document.querySelector("#hy-dir");if(direction)direction.addEventListener("change",()=>activate(direction.selectedIndex===1?1:0));fromHash();window.addEventListener('hashchange',fromHash);
})();
