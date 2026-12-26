'use strict';
// Page 72. Keep the pupil’s response in page memory only, for partner practice.
function actionSketch7(){
 const actions=['jump','skip','touch my toes','stand on one leg'];
 const pictures=[[42,75,404,90,139],[41,815,541,68,144],[43,1029,364,96,110],[43,786,198,77,162]];
 const stems=['I can','I can’t'];
 const colours=[['Navy','#183d64'],['Blue','#0a7ace'],['Pink','#ce2257'],['Orange','#ef8205'],['Green','#07865b'],['Purple','#8544bc']];
 const button=(k,i,html,cls='lite',attrs='')=>'<button type="button" class="'+cls+'" data-draw7="'+k+'" data-i="'+i+'" '+attrs+'>'+html+'</button>';
 const zone=cZone();
 zone.innerHTML='<div class="sk7">'+cTitle(cb().play)+
  '<div class="sk7Grid"><section><h3>1 · Make a sentence</h3>'+
  '<div class="sk7Stem" role="group" aria-label="Start my sentence">'+stems.map((s,i)=>button('stem',i,s,'sk7Pick','aria-pressed="false"')).join('')+'</div>'+
  '<div class="sk7Actions" role="group" aria-label="Choose my action">'+actions.map((s,i)=>button('action',i,'<span>'+cPhoto(pictures[i],'','','sk7Photo')+'</span>'+s,'sk7Pick','aria-pressed="false"')).join('')+'</div>'+
  '<div class="sk7Line" aria-live="polite"></div><div class="cControl">'+button('listen',0,icon('sound')+'Listen','sayBtn')+button('slow',0,icon('slow')+'Slow','sayBtn')+'</div></section>'+
  '<section class="sk7Book"><h3>2 · Draw the action</h3><div class="cControl" role="group" aria-label="Choose where to draw">'+
  button('screen',0,'On screen','lite','aria-pressed="true"')+button('paper',0,'On paper','lite','aria-pressed="false"')+'</div>'+
  '<div class="sk7Screen"><div class="sk7Pad"><span>Draw here</span><canvas width="810" height="558" aria-label="Draw your action or choose On paper"></canvas></div>'+
  '<div class="sk7Pens" role="group" aria-label="Choose a pencil">'+colours.map(([name,col],i)=>button('ink',i,'<i style="background:'+col+'"></i>','sk7Ink','aria-pressed="'+(i===0)+'" aria-label="'+name+'"')).join('')+
  '</div><div class="cControl">'+button('undo',0,icon('undo')+'Undo')+button('clear',0,icon('erase')+'Clear')+'</div></div>'+
  '<div class="sk7Paper" hidden><b>Draw on paper.</b><p>Copy your sentence under your picture.</p>'+cm('Lukis di atas kertas. Salin ayat kamu di bawah gambar.')+'</div></section></div>'+
  '<section class="sk7Show"><h3>3 · Show a friend</h3><div class="sk7Read"></div><p role="status"></p>'+button('share',0,icon('check')+'I showed it and said it!','bigbtn green','disabled')+'</section></div>';
 const root=$('.sk7',zone);
 const all=k=>$$('[data-draw7="'+k+'"]',root),get=k=>all(k)[0];
 const canvas=$('canvas',root),ctx=canvas.getContext('2d'),lines=[];
 let stem=-1,index=-1,paper=!ctx,ink=0,pen=null;
 const complete=()=>stem>=0&&index>=0;
 const line=()=>stems[stem]+' '+actions[index]+'.';
 const ready=()=>complete()&&(paper||!!lines.length)&&!pen;
 function updatePad(){
  $('.sk7Pad span',root).hidden=!!lines.length;
  get('undo').disabled=get('clear').disabled=!lines.length||!!pen;
  get('screen').disabled=!ctx||!!pen;
  get('paper').disabled=!!pen;
  get('share').disabled=!ready();
  $('.sk7Show p',root).textContent=stem<0?'Choose “I can” or “I can’t”.':index<0?'Choose an action.':
   paper?'Show your paper and read your sentence.':!lines.length?'Draw your action here or on paper.':'Show your drawing and read your sentence.'
 }
 function update(){
  for(const [key,k] of [['stem',stem],['action',index],['ink',ink]])all(key).forEach((el,i)=>el.setAttribute('aria-pressed',String(i===k)));
  get('paper').setAttribute('aria-pressed',String(paper));get('screen').setAttribute('aria-pressed',String(!paper));
  $('.sk7Screen',root).hidden=paper;$('.sk7Paper',root).hidden=!paper;
  $('.sk7Line',root).innerHTML='<b>'+(stems[stem]||'I ___')+'</b> '+(actions[index]||'________')+'.';
  $('.sk7Read',root).innerHTML=complete()?button('replay',0,icon('sound')+line(),'sayBtn'):'';
  get('listen').disabled=get('slow').disabled=!complete();
  updatePad()
 }
 function position(e){
  const r=canvas.getBoundingClientRect();
  return [(e.clientX-r.left)*canvas.width/r.width,(e.clientY-r.top)*canvas.height/r.height]
 }
 function draw(points,colour){
  ctx.lineWidth=9;ctx.lineJoin='round';ctx.lineCap='round';ctx.strokeStyle=colours[colour][1];
  ctx.beginPath();ctx.moveTo(...points[0]);
  if(points.length===1)ctx.lineTo(points[0][0]+.1,points[0][1]);
  for(let n=1;n<points.length;n++)ctx.lineTo(...points[n]);
  ctx.stroke()
 }
 canvas.onpointerdown=e=>{
  if(!active||pen||e.button!==0||paper)return;
  e.preventDefault();
  if(e.isTrusted)canvas.setPointerCapture(e.pointerId);
  pen={id:e.pointerId,points:[position(e)],ink};lines.push(pen);
  draw(pen.points,pen.ink);updatePad()
 };
 canvas.onpointermove=e=>{
  if(!active||e.pointerId!==pen?.id)return;
  const p=position(e);
  draw([pen.points.at(-1),p],pen.ink);pen.points.push(p)
 };
 canvas.onpointerup=canvas.onlostpointercapture=canvas.onpointercancel=e=>{
  if(e.pointerId===pen?.id){pen=null;updatePad()}
 };
 root.onclick=e=>{
  const b=e.target.closest('[data-draw7]');
  if(!b||b.disabled||!root.isConnected)return;
  const k=b.dataset.draw7,i=+b.dataset.i;
  if(k==='listen'||k==='slow'||k==='replay'){if(complete())speak(line(),k==='slow'?.73:1,b);return}
  if(!active)return;
  if(k==='stem'||k==='action'){
   if(k==='stem')stem=i;else index=i;
   update();
   speak(complete()?line():k==='stem'?stems[i]+'.':actions[i],1,b)
  }
  if(k==='screen'||k==='paper'){paper=k==='paper';update()}
  if(k==='ink'){ink=i;all('ink').forEach((el,j)=>el.setAttribute('aria-pressed',String(j===ink)))}
  if((k==='undo'||k==='clear')&&!pen&&ctx){
   if(k==='undo')lines.pop();else lines.length=0;
   ctx.clearRect(0,0,canvas.width,canvas.height);
   for(const l of lines)draw(l.points,l.ink);
   updatePad()
  }
  if(k==='share'&&ready()){
   session.action7={index,line:line()};
   session.sketch7=paper?null:canvas.toDataURL();
   for(const key of ['stem','action','share','paper','screen','ink','undo','clear'])all(key).forEach(el=>el.disabled=true);
   $('.sk7Show p',root).textContent=line();
   classWin()
  }
 };
 update()
}
