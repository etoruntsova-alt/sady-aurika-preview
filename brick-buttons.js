(()=>{
 'use strict';
 const ns='http://www.w3.org/2000/svg';
 const colors=['#B87551','#C08059','#B66F4C','#C88A62','#BB7953','#AD6848'];
 const isFloating=button=>button.matches('.кнопка--главная,.кнопка--пульс,summary,.preview-green-action')||!!button.closest('.липкая-кнопка');
 document.querySelectorAll('#экран-1 .дверь:first-child,#экран-04 .мастера__кнопка .кнопка').forEach(button=>button.classList.add('preview-green-action'));
 function node(name,attrs){const el=document.createElementNS(ns,name);Object.entries(attrs).forEach(([k,v])=>el.setAttribute(k,String(v)));return el;}
 function draw(button){
  if(isFloating(button))return;
  const card=button.classList.contains('preview-brick-card');
  const frameClass=card?'preview-card-bricks':'preview-button-bricks';
  let svg=button.querySelector(':scope > .'+frameClass);
  if(!svg){svg=node('svg',{'class':frameClass,'aria-hidden':'true','focusable':'false'});button.append(svg);}
  const width=button.clientWidth,height=button.clientHeight;
  if(!width||!height)return;
  const compact=Math.min(width,height)<50;
  const thickness=card||button.matches('.дверь')?1.8:compact?2.5:button.closest('.preview-sticky-header')?3:3.5;
  const inset=thickness/2+.5;
  const style=getComputedStyle(button);
  const radius=Math.max(2,Math.min(parseFloat(style.borderTopLeftRadius)||3,height/2)+1);
  svg.setAttribute('viewBox',`0 0 ${width} ${height}`);
  svg.replaceChildren();
  const attrs={x:inset,y:inset,width:width-inset*2,height:height-inset*2,rx:radius,fill:'none','stroke-width':thickness};
  const base=node('rect',{...attrs,stroke:'#DAC3A3'});svg.append(base);
  const length=base.getTotalLength();
  const count=Math.max(12,Math.round(length/(card?22:compact?12:button.closest('.preview-sticky-header')?14:18)));
  const step=length/count,gap=1;
  for(let i=0;i<count;i++){
   svg.append(node('rect',{...attrs,stroke:colors[i%colors.length],'stroke-dasharray':`${step-gap} ${length-step+gap}`,'stroke-dashoffset':-i*step}));
  }
 }
 const observer=new ResizeObserver(entries=>entries.forEach(e=>draw(e.target)));
 function centerLabel(button){
  if(button.matches('.дверь,.preview-shop-link')||button.querySelector(':scope > .preview-action-label'))return;
  const content=[...button.childNodes].filter(n=>n.nodeType===3?n.textContent.trim():n.nodeType===1&&n.namespaceURI!==ns&&!n.matches('.иконка'));
  if(!content.length)return;
  const label=document.createElement('span');label.className='preview-action-label';
  content[0].before(label);content.forEach(n=>label.append(n));
 }
 const cardSelector='#экран-02 .запись,#экран-02 .вид,#экран-03 .г-точка,#экран-03 .г-карта,#экран-03 .г-проезд,#экран-05 .событие,#экран-07 .кн-карточка,#экран-07 .кн-карта,#экран-07 .кн-подпись';
 document.querySelectorAll(cardSelector).forEach(card=>{
  card.classList.add('preview-brick-card');observer.observe(card);draw(card);
 });
 function registerButtons(){
  document.querySelectorAll('.кнопка,.шапка__меню a,.дверь,button,[role="button"],summary,.слоты li,.запись__ссылка').forEach(button=>{
   centerLabel(button);
   if(isFloating(button)){
    button.querySelectorAll(':scope > .preview-button-bricks').forEach(frame=>frame.remove());
    button.classList.remove('preview-brick-button');observer.unobserve(button);return;
   }
   if(button.classList.contains('preview-brick-button'))return;
   button.classList.add('preview-brick-button');observer.observe(button);draw(button);
  });
 }
 registerButtons();
 // The pause button is created by preview.js. Future local controls share the frame.
 new MutationObserver(records=>{
  if(records.some(record=>[...record.addedNodes].some(n=>n.nodeType===1&&n.namespaceURI!=='http://www.w3.org/2000/svg')))registerButtons();
 }).observe(document.body,{childList:true,subtree:true});
 const arches='.первый-экран__картинка.картинка--арка,#экран-02 .арка,#экран-03 .г-арка,#экран-04 .этап__арка,#экран-05 figure.арка,#экран-06 .запись .фото';
 document.querySelectorAll(arches).forEach(arch=>{
  arch.classList.add('preview-kiln-arch');
  if(arch.querySelector(':scope > .preview-kiln-bricks,:scope > .preview-arch-bricks'))return;
  const svg=node('svg',{'class':'preview-arch-bricks',viewBox:'0 0 600 600',preserveAspectRatio:'none','aria-hidden':'true',focusable:'false'});
  svg.append(node('image',{href:'kiln-frame-refined.svg',width:600,height:600,preserveAspectRatio:'none'}));
  arch.append(svg);
 });
 if(document.fonts)document.fonts.ready.then(()=>document.querySelectorAll('.preview-brick-button,.preview-brick-card').forEach(draw));
})();
