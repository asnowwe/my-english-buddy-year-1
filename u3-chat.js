'use strict';
// Page 30 uses toy names only. Both pretend conversations stay in this activity.
function u3Chat(){
 const birthday=cp()===31;
 const faces={Ana:[100,307,74,74],Rani:[100,393,74,74],Ming:[99,483,75,75],Jon:[100,565,74,74],'Mr Omar':[434,201,73,73]};
 const toys=[
  {name:'Ana',parts:['b','oa','t'],pic:[294,313,76,60]},
  {name:'Rani',parts:['ro','bo','t'],pic:[307,393,44,66]},
  {name:'Ming',parts:['b','a','ll'],pic:[305,492,59,58]},
  {name:'Jon',parts:['c','ong','kak'],pic:[281,584,115,43]}
 ].map(q=>({...q,word:q.parts.join('')}));
 const clues=[
  {name:'Ana',kind:'toy',pic:[961,227,77,51],answers:['plane','robot'],hint:'Look for the wings.',bm:'Cari mainan yang ada sayap.'},
  {name:'Rani',kind:'colour',pic:[962,384,77,39],answers:['red','blue'],hint:'Look at the paint.',bm:'Lihat warna cat.'},
  {name:'Jon',kind:'number',pic:[986,518,37,45],answers:['seven','six'],hint:'Count one more than six.',bm:'Kira satu lagi selepas enam.'}
 ];
 const planes=[
  [[797,692,74,49],'Blue plane with a seven','A has a 7, but it is blue. Find a red plane.','A bernombor 7 tetapi berwarna biru. Cari yang merah.','blue'],
  [[891,692,75,49],'Red plane without a number','B is red, but it has no 7. Find the number.','B berwarna merah tetapi tiada nombor 7. Cari nombor itu.','seven'],
  [[982,692,76,49],'Red plane with a seven']
 ];
 const photo=(pic,alt,cls)=>cPhoto([21,...pic],alt,'',cls);
 const face=name=>photo(faces[name],'','tcFace');
 const button=(kind,i,txt,css='lite',attr='')=>'<button type="button" class="'+css+'" data-chat="'+kind+'" data-i="'+i+'" '+attr+'>'+txt+'</button>';
 const talk=(txt,body,cl='tcRead')=>sayTile(txt,body,cl);
 const reply=i=>'It’s a '+toys[i].word+'.';
 const question=i=>'What’s his favourite '+clues[i].kind+'?';
 const clueStem=i=>'His favourite '+clues[i].kind+' is '+(i===0?'a ':'');
 const answer=i=>clueStem(i)+clues[i].answers[0]+'.';
 const label=i=>birthday?clues[i].answers[0]:toys[i].word;
 const speaker=(name,html,teacher=false)=>'<div class="tcMsg'+(teacher?' tcTeacher':'')+'">'+face(name)+'<div class="tcSpeech"><strong>'+name+'</strong>'+html+'</div></div>';
 const zone=cZone();
 let turn=0,filled=0,selected=-1,won=false;
 const total=birthday?4:5;
 zone.innerHTML='<div class="tcRoom cSplit"><div class="tcPhone"></div><div class="tcWork"></div></div>';
 const root=$('.tcRoom',zone),phone=$('.tcPhone',root),work=$('.tcWork',root);
 const inside=sel=>$(sel,root);
 function cards(){
  return '<div class="tcHistory">'+(birthday?clues:toys).map((q,i)=>{
   const name=birthday?q.kind:q.name;
   if(i>=turn)return '<div class="tcPending'+(i===turn?' tcNow':'')+'"><small>'+name+'</small>•••</div>';
   return talk(birthday?answer(i):reply(i),'<span><small>'+name+'</small>'+label(i)+'</span>','tcPast')
  }).join('')+'</div>'
 }
 function teacher(){
  if(!birthday)return '<p>It’s Bring Your Toy Day tomorrow. You can bring your favourite toy.</p>'+talk('What is it?', 'What is it?');
  const text=turn===3?'Which plane should we buy?':question(turn);
  return talk(text,esc(text))
 }
 function message(){
  if(birthday){
   if(turn===3)return won?'<div class="tcPrize">'+photo(planes[2][0],'Red plane with a seven','tcGift')+'<strong>Happy birthday, Ming!</strong></div>':'';
   const q=clues[turn];
   return speaker(q.name,'<div class="tcModel">'+clueStem(turn)+photo(q.pic,label(turn),'tcThing')+'.</div>')
  }
  if(turn===4)return '<div class="tcMine"><strong>You</strong><div id="tcReply" aria-live="polite"></div></div>';
  const q=toys[turn];
  return speaker(q.name,'<div class="tcModel">It’s a '+photo(q.pic,q.word,'tcThing')+'.</div>')
 }
 function tray(){
  if(!birthday){
   if(turn===4){
    return '<h2>What will you bring?</h2>'+cm('Pilih satu mainan. Baca ayat dan tekan Send. Ini latihan sahaja.')+
     '<div class="tcPick">'+toys.map((q,i)=>button('toy',i,photo(q.pic,'','tcToy')+'<span>'+q.word+'</span>','tcChoice','aria-pressed="false"')).join('')+'</div>'
   }
   const q=toys[turn],order=shuffle([0,1,2]);
   if(order.every((x,i)=>x===i))order.reverse();
   return '<h2>Help '+q.name+' spell it</h2><p>Build the word. Tap Send.</p>'+
    cm('Dengar nama mainan. Susun ejaan dan tekan Send.')+
    '<div class="tcTools">'+talk(q.word,'Listen','lite')+button('hint',0,'Hint')+button('undo',0,icon('undo')+'Undo')+'</div>'+
    '<div id="tcReply" aria-live="polite"></div><div class="tcParts">'+order.map(i=>button('piece',i,q.parts[i],'tcPart')).join('')+'</div>'
  }
  if(turn===3)return '<h2>Find Ming’s plane</h2>'+cm('Semak tiga petunjuk. Pilih kapal terbang yang betul.')+
   '<div class="tcPlanes">'+planes.map(([pic,alt],i)=>button('plane',i,photo(pic,alt,'tcPlane')+'<b>'+'ABC'[i]+'</b>','tcChoice')).join('')+'</div>';
  const q=clues[turn];
  return '<h2>Read the picture</h2><p>Choose the missing word.</p>'+cm('Lihat gambar dalam mesej '+q.name+'. Pilih perkataan untuk melengkapkan ayat.')+
   '<div class="tcBlank">'+clueStem(turn)+'<span>____</span>.</div>'+
   '<div class="tcParts">'+shuffle([0,1]).map(i=>button('clue',i,q.answers[i],'tcPart')).join('')+'</div>'
 }
 function compose(){
  if(turn===4){
   inside('#tcReply').textContent=selected===-1?'It’s a ____.':reply(selected);
   $$('[data-chat=toy]',root).forEach(el=>el.setAttribute('aria-pressed',String(+el.dataset.i===selected)))
  }else{
   const parts=toys[turn].parts,word=parts.slice(0,filled).join('');
   inside('#tcReply').innerHTML='It’s a <b>'+word+'<span>'+'_'.repeat(parts.join('').length-word.length)+'</span></b>.';
   $$('[data-chat=piece]',root).forEach(el=>{
    el.disabled=+el.dataset.i<filled;
    el.classList.remove('tcHint')
   });
   inside('[data-chat=undo]').disabled=filled===0;
   inside('[data-chat=hint]').disabled=filled===parts.length
  }
  inside('[data-chat=post]').disabled=turn===4?selected===-1:filled<toys[turn].parts.length
 }
 function draw(focus=false){
  const title=birthday?'Ming’s Birthday Party':'1 Pintar · Toy Day';
  phone.innerHTML='<div class="tcHead">'+photo(birthday?[693,54,66,66]:[88,100,66,66],'','tcFace')+
   '<div><small>Practice chat</small><h3>'+title+'</h3></div><b>'+Math.min(turn+1,total)+' / '+total+'</b></div>'+
   '<div class="tcThread">'+speaker('Mr Omar',teacher(),true)+message()+cards()+'</div>';
  if(won){
   const text=birthday?'A red plane with the number seven.':reply(selected);
   if(!birthday)inside('#tcReply').textContent=text;
   work.innerHTML='<h2>'+icon('star')+(birthday?' Plane C!':' You did it!')+'</h2>'+talk(text,esc(text),'lite tcAnswer')+
    cm(birthday?'Kapal terbang C berwarna merah dan bernombor 7.':'Baca mesej kamu kepada rakan. Tanya mainan pilihannya.');
   speak(text);classWin();return
  }
  work.innerHTML=tray()+'<div class="tcNote" role="status"></div>'+(birthday?'':button('post',0,'Send '+icon('play'),'bigbtn green tcSend'));
  if(!birthday)compose();
  if(focus){
   const target=$('[data-chat=clue],[data-chat=piece],[data-chat=plane],[data-chat=toy]',work);
   target?.focus({preventScroll:true});
   if(work.getBoundingClientRect().bottom>innerHeight||phone.getBoundingClientRect().top<60)root.scrollIntoView({block:'nearest'})
  }
 }
 function note(en,bm,btn){
  inside('.tcNote').innerHTML=esc(en)+cm(bm);
  if(btn)btn.classList.add('tcRetry')
 }
 root.addEventListener('click',e=>{
  const btn=e.target.closest('[data-chat]');
  if(!btn||!root.contains(btn)||btn.disabled||!active||won)return;
  const kind=btn.dataset.chat,i=+btn.dataset.i;
  inside('.tcNote').replaceChildren();$$('.tcRetry',root).forEach(el=>el.classList.remove('tcRetry'));
  stopVoice();
  if(!birthday){
   const q=toys[turn];
   if(kind==='post'){
    if(turn===4){if(selected!==-1){won=true;draw()}return}
    if(filled!==q.parts.length)return;
    speak(reply(turn));turn++;filled=0;draw(true);return
   }
   if(turn===4){
    if(kind==='toy'){selected=i;compose();speak(reply(i))}
    return
   }
   if(kind==='undo'){filled=Math.max(0,filled-1);compose();return}
   if(kind==='hint'||kind==='piece'&&i!==filled){
    inside('[data-chat=piece][data-i="'+filled+'"]').classList.add('tcHint');
    const next=q.parts[filled];
    note('Choose “'+next+'”.','Pilih “'+next+'” sekarang.',kind==='piece'?btn:null);
    speak(q.word,.8);return
   }
   if(kind==='piece'){
    filled++;compose();
    if(filled===q.parts.length){speak(q.word);inside('[data-chat=post]').focus()}
    else $('[data-chat=piece]:enabled',work)?.focus({preventScroll:true})
   }
  }else if(turn<3&&kind==='clue'){
   const q=clues[turn];
   if(i!==0){note(q.hint,q.bm,btn);speak(question(turn));return}
   speak(answer(turn));turn++;draw(true)
  }else if(turn===3&&kind==='plane'){
   if(i!==2){const p=planes[i];note(p[2],p[3],btn);speak(p[4]);return}
   won=true;draw()
  }
 });
 draw()
}
