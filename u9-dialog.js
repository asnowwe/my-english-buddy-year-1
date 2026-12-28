'use strict';
// The model reading follows the numbered bubbles in the two printed scenes.
// Only the number of completed tasks is saved. A pupil's journey stays in this exercise.
function dialogLesson9(n){
 const travel=+n===92,total=roadTotal9(n),zone=cZone();
 let done=Number(typeof roadStart9==="function"?roadStart9():0)||0;
 if(done<0||done>=total)done=0;
 const outer=document.createElement('div');
 outer.className='dlg9';
 zone.replaceChildren(outer);
 const btn=(k,s,i=0,cl='lite',attrs='')=>'<button type="button" data-dlg9="'+k+'" data-i="'+i+'" class="'+cl+'" '+attrs+'>'+s+'</button>';
 const next=label=>btn('next',label+' →',0,'bigbtn green');
 const src=(i,cl='d9Mini')=>cPhoto(j9Station[i][2],j9Station[i][0],'',cl);
 const two=(a,b)=>'<div class="d9Duo"><div>'+a+'</div><div>'+b+'</div></div>';
 const bar=s=>'<div class="cControl">'+s+'</div>';
 const listen=()=>bar(btn('listen',icon('sound')+'Listen',0,'sayBtn')+btn('listen',icon('slow')+'Slow',1,'sayBtn'));
 const seen=new Set();
 let chosen=-1,voice='',heard=false,arr=[],used=[],target=[],solved=false;
 function panel(label,bm,html){
  outer.innerHTML=bar('<span class="cRound">'+(travel?'Page 92':'Page 93')+'</span>'+cProgress())+'<h2>'+label+'</h2>'+cm(bm)+html+'<div class="d9Note" role="status"></div>';
  cUpdateMeter(done,total)
 }
 function note(s,ms='',win=false){
  const el=$('.d9Note',outer);
  el.className='d9Note '+(win?'d9Yes':'d9Try');
  el.innerHTML=s+(ms?cm(ms):'');
  if(s&&el.getBoundingClientRect().bottom>innerHeight-4)el.scrollIntoView({block:'nearest',behavior:'smooth'})
 }
 const good=(s,label='Next')=>{solved=true;roadSolved9(done,total);note('<strong>✓ '+s+'</strong>'+next(label),'',true)};
 function advance(){
  if(!solved||!active)return;
  done++;
  if(typeof roadSave9==="function")roadSave9(done);
  if(done===total){
   cUpdateMeter(done,total);
   $$('button',outer).forEach(el=>{if(el.dataset.dlg9!=='play'&&el.dataset.dlg9!=='listen')el.disabled=true});
   return
  }
  render();
  if(outer.getBoundingClientRect().top<0)outer.scrollIntoView({block:'start'})
 }
 function discover(){
  voice=j9Ask;
  const column=order=>'<div class="d9List">'+order.map(i=>btn('visit',src(i)+'<span>'+j9Station[i][0]+'</span>',i,'d9Visit','aria-pressed="false"')).join('')+'</div>';
  panel(j9Ask,'Tekan gambar cikgu untuk dengar soalan. Sentuh keenam-enam kenderaan. Dengar dan sebut.',
   '<div class="d9Fan">'+column([3,0,5])+btn('listen',cPhoto([52,233,134,140,147],'Mr Omar','','d9Teacher')+icon('sound')+' Ask',0,'d9Mr')+column([1,4,2])+'</div>'+
   '<div class="d9Model" role="status">0 / 6</div>'+bar(btn('listen',icon('slow')+'Slow',1,'sayBtn')+btn('ask','Ask again')))
 }
 function kids(){
  const k=done-1,who=j9Kids[k][0];
  voice=j9Ask;
  const pupils=j9Kids.map(([name,w,p],i)=>'<div class="d9Kid '+(i===k?'d9Focus':'')+'">'+cPhoto(p,name,'','d9Child')+
    '<div><b>'+name+'</b><div class="d9Bubble" data-child="'+i+'">I go to school by <strong>'+(i<k?w:'_____')+'</strong>.</div></div></div>').join('');
  panel(who+' · Fill my bubble','Lihat mainan yang dipegang oleh '+who+'. Jawab sebagai '+who+'. Pilih kenderaan yang sepadan.',
   two('<div class="d9Kids">'+pupils+'</div>',listen()+'<div class="d9Picks">'+vehicles('fill')+'</div>'))
 }
 const vehicles=k=>j9Station.map(([w],i)=>btn(k,src(i)+w,i,'d9Visit')).join('');
 function choose(){
  voice=j9Ask;
  panel('My turn · Choose a journey','Pilih kenderaan sendiri atau kenderaan watak dalam buku. Selepas itu, eja namanya.',
   listen()+'<div class="d9Picks">'+vehicles('choose')+'</div>')
 }
 function startTiles(words,extra){
  used=[];target=words;
  arr=shuffle([...words,...extra]);
  if(words.every((w,i)=>arr[i]===w))arr.reverse()
 }
 const tileBank=()=>'<div class="d9Keys">'+arr.map((w,i)=>btn('tile',esc(w),i,'d9Tile')).join('')+'</div>'+
   bar(btn('undo',icon('undo')+'Undo')+btn('hint','Hint')+btn('check','Check',0,'bigbtn blue'));
 function spell(i){
  chosen=i;
  const [w]=j9Station[i];
  voice=j9Ride(w);
  startTiles([...w],['a','e','s','t'].filter(c=>!w.includes(c)).slice(0,2));
  panel('Write my answer','Dengar ayat. Tekan huruf mengikut urutan. Semak ejaan. Salin ayat lengkap dalam buku dan baca kepada rakan.',
   bar(src(i,'d9Choice')+btn('change','Change'))+listen()+'<div class="d9Writing">I go to school by <strong class="d9Blank"></strong>.</div>'+tileBank());
  update()
 }
 const digit=()=>'<span class="d9Index">'+(done+1)+'</span>';
 function number(){
  voice=j9Share[done][0];
  panel('Listen, repeat and number','Dengar contoh dialog kelas bagi nombor ini. Ikut sebut. Tekan ayat yang sama untuk mengisi petaknya.',
   bar(digit()+listen()+btn('hint','Hint'))+'<div class="d9Number">'+[1,0,3,5,2,4].map(i=>btn('number','<span>'+esc(j9Share[i][0])+'</span><b>'+(i<done?i+1:'')+'</b>',i,'d9Line',i<done?'disabled':'')).join('')+'</div>')
 }
 function scene(group,cur){
  const tags=(group?[0.338,0.562,0.768]:[0.39,0.58,0.745]).map((x,j)=>{
   const i=group*3+j;
   return btn('play',String(i+1),i,'d9Spot '+(i===cur?'d9Now':''),'style="left:'+x*100+'%;top:'+(group?39:[22,35,48][j])+'%" aria-label="Listen to line '+(i+1)+'"'+(i>cur?' disabled':''))
  }).join('');
  return cPhoto(j9Conflict[group],group?'Two friends build with blocks. The boys share.':'The boys want the same toy.',tags,'d9Scene')
 }
 function write(){
  const k=done-6,group=Math.floor(k/3),[s,,, ,who]=j9Share[k];
  voice=s;
  startTiles(s.split(' '),[['Let’s','play!'],['your','car.'],['happy.','He’s'],['help','me.'],['my','share'],['Don’t','play.']][k]);
  panel('Picture '+(group?'b':'a')+' · Write line '+(k+1),'Dengar ayat bagi belon bernombor. Tekan perkataan untuk membina ayat. Tekan Check, kemudian salin dalam buku latihan.',
   two(scene(group,k),'<div class="d9Speaker">'+(k+1)+' · '+who+'</div><div class="d9Bubble d9Text"><strong class="d9Blank"></strong></div>'+listen()+tileBank()));
  update()
 }
 function act(){
  const g=done-12;
  voice=j9Share[3*g][0];
  panel('Picture '+(g?'b':'a')+' · Act it out','Tekan nombor untuk dengar semula. Pilih watak. Lakonkan dialog dengan suara sahaja. Tukar peranan.',
   two(scene(g,5),'<div class="d9Script">'+j9Share.slice(g*3,g*3+3).map(([s,,,,who],j)=>btn('play','<b>'+(3*g+j+1)+' · '+who+'</b>'+esc(s)+icon('sound'),3*g+j,'d9Bubble')).join('')+'</div>')+
   bar(btn('act',g?'We acted out both scenes!':'We acted out picture a →',0,'bigbtn green')))
 }
 function render(){
  solved=false;heard=false;
  if(travel)return done===0?discover():done<5?kids():choose();
  return done<6?number():done<12?write():act()
 }
 function update(){
  const words=used.map(i=>arr[i]);
  $('.d9Blank',outer).textContent=words.join(travel?'':' ')+(used.length<target.length?(travel?'':' ')+'_'.repeat(travel?target.length-used.length:3):'');
  $$('.d9Tile',outer).forEach((el,i)=>{el.disabled=used.includes(i)||used.length===target.length;el.classList.toggle('d9Used',used.includes(i));el.classList.remove('d9Hint')});
  $('[data-dlg9=undo]',outer).disabled=!used.length;
  $('[data-dlg9=check]',outer).disabled=used.length!==target.length;
  note('')
 }
 const mismatch=()=>used.findIndex((id,k)=>arr[id]!==target[k]);
 function hint(){
  if(done<6&&!travel){
   if(!heard){note('Listen first.','Tekan Listen dahulu.');return}
   $('[data-dlg9=number][data-i="'+done+'"]',outer).classList.add('d9Hint');
   note('Start with “'+esc(voice.split(' ')[0])+'”.',j9Share[done][1]);return
  }
  const bad=mismatch();
  if(bad>=0){used.splice(bad);update()}
  if(used.length===target.length){note('Ready to check!');return}
  const word=target[used.length];
  const i=arr.findIndex((s,j)=>s===word&&!used.includes(j));
  $('[data-dlg9=tile][data-i="'+i+'"]',outer).classList.add('d9Hint');
  note('Next · '+esc(word),travel?'Tambah huruf ini.':'Tambah perkataan ini.')
 }
 function check(){
  if(used.length!==target.length)return;
  const bad=mismatch();
  if(bad>=0){
   used.splice(bad);update();note('Try again from '+(travel?'letter ':'word ')+(bad+1)+'.','Bahagian yang betul dikekalkan. Dengar semula.');return
  }
  speak(voice);
  $$('[data-dlg9=tile],[data-dlg9=undo],[data-dlg9=check],[data-dlg9=hint],[data-dlg9=change]',outer).forEach(el=>el.disabled=true);
  good(esc(voice),travel?'I wrote it and read it!':done===11?'Act it out':'Next line')
 }
 outer.addEventListener('click',e=>{
  const b=e.target.closest('[data-dlg9]');if(!b||b.disabled)return;
  const k=b.dataset.dlg9,i=+b.dataset.i;
  if(k==='play')return speak(j9Share[i][0],1,b);
  if(k==='listen'){
   if(!travel&&done<6&&active){heard=true;if(!solved)note('Repeat. Find line '+(done+1)+'.','Sebut dan cari ayat yang sama.')}
   return speak(travel&&done===0&&i===0?j9Ask:voice,i ? .72 : 1,b)
  }
  if(!active)return;
  if(k==='ask')return speak(j9Ask,1,b);
  if(k==='visit'){
   seen.add(i);b.setAttribute('aria-pressed','true');
   voice=j9Station[i][0];speak(voice,1,b);
   $('.d9Model',outer).innerHTML=seen.size+' / 6 · '+esc(voice)+cm(j9Station[i][1]);
   if(seen.size===6)good('Six vehicles!','Meet the pupils');return
  }
  if(k==='next')return advance();
  if(solved)return;
  if(k==='hint')return hint();
  if(k==='fill'){
   const [name,w]=j9Kids[done-1];
   if(w!==j9Station[i][0]){
    speak(j9Station[i][0],1,b);note('Look at '+name+'’s toy.','Lihat mainan dalam tangan '+name+'. Cuba lagi.');return
   }
   $('[data-child="'+(done-1)+'"] strong',outer).textContent=w;
   voice=j9Ride(w);speak(voice,1,b);
   good(voice,done===4?'My turn':'Next pupil');return
  }
  if(k==='choose'){spell(i);speak(voice);return}
  if(k==='change')return choose();
  if(k==='number'){
   if(!heard){note('Listen first.','Tekan Listen untuk dengar ayat.');return}
   if(i!==done){note('Listen again.','Dengar semula ayat dan cuba lagi.');speak(voice,.78);return}
   $('b',b).textContent=String(done+1);b.disabled=true;
   good((i+1)+' · '+esc(voice),done===5?'Write the bubbles':'Next number');speak(voice);return
  }
  if(k==='tile'){used.push(i);update();return}
  if(k==='undo'){used.pop();update();return}
  if(k==='check')return check();
  if(k==='act'){solved=true;advance()}
 });
 render()
}
