'use strict';
// The only information passed to the speaking step is a pair of menu indices.
// The drawing lives on this page until the learner leaves the activity.
function u4Diary(){
 const zone=cZone();
 const tasks=['Fold.','Draw and write.','Colour.','Talk about it.'];
 const frames=[[76,358,156,117],[334,353,156,117],[79,568,164,123],[314,557,164,123]];
 const hints=['Lipat kertas dahulu.','Lukis gambar dan tulis ayat.','Warnakan gambar.','Ceritakan kepada rakan.'];
 const days=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
 const acts=['play football','draw','sing','read a book','ride a bike','fly a kite','listen to music'];
 const pics=[[864,272,41,42],[944,270,45,45],[1025,270,45,45],[1092,349,44,44],[1025,395,45,45],[942,393,45,46],[862,395,45,45]];
 const inks=[['Navy','#193966'],['Red','#d8394c'],['Orange','#e57b0a'],['Green','#018260'],['Blue','#1375e8'],['Purple','#8b45b8']];
 const photo=i=>cPhoto([27,...pics[i]],'','','d4Pic');
 const button=(kind,i,label,cls='lite',attrs='')=>'<button type="button" data-diary="'+kind+'" data-i="'+i+'" class="'+cls+'" '+attrs+'>'+label+'</button>';
 const order=shuffle([0,1,2,3]);if(order.every((x,i)=>x===i))order.reverse();
 let next=0,action=-1,day=-1,ink=0;
 zone.innerHTML='<div class="d4">'+cTitle(['Make a diary','Ikut halaman 36. Tekan gambar mengikut urutan, kemudian buat diari sendiri.'])+
  '<div class="d4Intro">Tap the pictures in order.</div><div class="d4Order">'+order.map(i=>button('order',i,cPhoto([24,...frames[i]],'')+'<span>'+tasks[i]+'</span><b aria-hidden="true">?</b>','d4Card')).join('')+
  '</div><div class="d4Prompt" role="status"></div><div class="cControl">'+button('hint',0,'Hint')+'<span class="cPart" aria-live="polite">0 / 4</span>'+button('make',0,'Make my diary →','bigbtn green','hidden')+'</div></div>';
 const root=$('.d4',zone);
 const get=(kind,i)=>$('[data-diary="'+kind+'"]'+(i===undefined?'':'[data-i="'+i+'"]'),root);
 const all=kind=>$$('[data-diary="'+kind+'"]',root);
 const pressed=(kind,i)=>all(kind).forEach(b=>b.ariaPressed=String(+b.dataset.i===i));
 function arrange(k){
  if(next>=4)return;
  const right=get('order',next),note=$('.d4Prompt',root);
  if(k!==next){
   right.classList.add('d4Hint');
   note.innerHTML='Try “'+tasks[next]+'”'+cm(hints[next]);
   speak(tasks[next],.8);return
  }
  note.textContent='';
  right.disabled=true;right.classList.remove('d4Hint');
  speak(tasks[next],1,right);next++;
  $('b',right).textContent=next+' ✓';
  $('.cPart',root).textContent=next+' / 4';
  if(next===4){
   get('hint').hidden=true;get('make').hidden=false;
   note.textContent='All four steps!';get('make').focus({preventScroll:true});
   if(get('make').getBoundingClientRect().bottom>innerHeight)get('make').scrollIntoView({block:'nearest'})
  }
 }
 function sentence(){return 'I '+acts[action]+' on '+days[day]+'.'}
 function update(){
  const ready=day>=0&&action>=0;
  $('.d4Text',root).innerHTML='I <span>'+(acts[action]||'________')+'</span> on <b>'+(days[day]||'_______')+'</b>.';
  $('.d4Date',root).textContent=days[day]||'My diary';
  $('.d4Sticker',root).innerHTML=action<0?icon('star'):photo(action);
  for(const k of ['listen','slow','share'])get(k).disabled=!ready
 }
 function make(){
  root.innerHTML=cTitle(['My diary','Pilih aktiviti dan hari. Lukis dan warnakan di sini atau di atas kertas A4. Baca ayat kepada rakan.'])+
   '<div class="d4Desk"><div class="d4Words"><h3>1 · Choose an activity</h3><div class="d4Actions">'+
   acts.map((a,i)=>button('action',i,photo(i)+'<span>'+a+'</span>','d4Chip','aria-pressed="false"')).join('')+
   '</div><h3>2 · Choose a day</h3><div class="d4Days">'+days.map((d,i)=>button('day',i,d,'d4Chip','aria-pressed="false"')).join('')+
   '</div></div><div class="d4Page"><h3>3 · Draw and colour</h3><div class="d4Book">'+
   '<div class="d4Ribbon"><strong class="d4Date"></strong><div class="d4Sticker"></div></div>'+
   '<div class="d4Pad"><span>Draw here</span><canvas width="960" height="400" id="daySketch" aria-label="Draw your activity here or use paper instead"></canvas></div>'+
   '<div class="d4Text" role="status"></div></div><div class="d4Tools" role="group" aria-label="Pencil colours">'+
   inks.map(([name,v],i)=>button('ink',i,'<i style="background:'+v+'"></i>','d4Ink','aria-label="'+name+'" aria-pressed="'+(i===0)+'"')).join('')+
   '</div><div class="d4Tools">'+button('undo',0,icon('undo')+'Undo','lite','disabled')+button('clear',0,'Clear','lite','disabled')+
   '</div></div></div><h3>4 · Read to a friend</h3><div class="cControl">'+button('listen',0,icon('sound')+'Listen','sayBtn')+
   button('slow',0,icon('slow')+'Slow','sayBtn')+button('share',0,icon('check')+'I read it!','bigbtn green')+'</div>';
  update();sketch();
  if(root.getBoundingClientRect().top<0)root.scrollIntoView({block:'start'})
 }
 function sketch(){
  const canvas=$('#daySketch',root),ctx=canvas.getContext('2d');
  const history=[];let line=null,owner=null;
  const pos=e=>{const r=canvas.getBoundingClientRect();return [(e.clientX-r.x)*canvas.width/r.width,(e.clientY-r.y)*canvas.height/r.height]};
  function draw(a,b,colour){
   ctx.beginPath();ctx.lineWidth=10;ctx.lineCap='round';ctx.strokeStyle=colour;
   ctx.moveTo(...a);ctx.lineTo(...b);ctx.stroke()
  }
  function tools(){
   $('.d4Pad span',root).hidden=!!history.length;
   get('undo').disabled=get('clear').disabled=!history.length||!!line
  }
  function clear(){ctx.clearRect(0,0,canvas.width,canvas.height)}
  get('undo').onclick=()=>{
   if(!active||line)return;
   history.pop();clear();
   for(const s of history)s.points.forEach((p,i)=>draw(s.points[i-1]||p,p,s.colour));
   tools()
  };
  get('clear').onclick=()=>{if(!active||line)return;history.length=0;clear();tools()};
  canvas.onpointerdown=e=>{
   if(!active||line||e.button!==0)return;
   e.preventDefault();owner=e.pointerId;
   if(e.isTrusted)canvas.setPointerCapture(owner);
   const p=pos(e);line={colour:inks[ink][1],points:[p]};history.push(line);draw(p,p,line.colour);tools()
  };
  canvas.onpointermove=e=>{
   if(!line||owner!==e.pointerId||!active)return;
   const p=pos(e);draw(line.points[line.points.length-1],p,line.colour);line.points.push(p)
  };
  canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=e=>{
   if(e.pointerId===owner){owner=line=null;if(active)tools()}
  }
 }
 root.onclick=e=>{
  const b=e.target.closest('[data-diary]');if(!b||b.disabled||!root.isConnected)return;
  const k=b.dataset.diary,i=+b.dataset.i;
  if((k==='listen'||k==='slow')&&action>=0&&day>=0){speak(sentence(),k==='slow'?.73:1,b);return}
  if(!active)return;
  if(k==='order'||k==='hint'){arrange(k==='hint'?-1:i);return}
  if(k==='make'&&next===4){stopVoice();make();return}
  if(k==='ink'){ink=i;pressed(k,i);return}
  if(k==='day'||k==='action'){
   if(k==='day')day=i;else action=i;
   pressed(k,i);update();
   speak(day>=0&&action>=0?sentence():k==='day'?days[i]:acts[i],1,b);return
  }
  if(k==='share'&&action>=0&&day>=0){
   session.diary4={day,activity:action};
   for(const key of ['day','action','share','ink','undo','clear'])all(key).forEach(el=>el.disabled=true);
   $('.d4Tools',root).parentNode.classList.add('d4Done');
   classWin()
  }
 }
}
