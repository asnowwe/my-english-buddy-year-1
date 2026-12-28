'use strict';
// Textbook workshop, pages 88–91. Rectangles use the same 1200-unit spread as cPhoto.
function sceneLesson9(n){
 const zone=cZone(),c=choices;
 zone.innerHTML='<section class="s9"></section>';
 const root=$('.s9',zone);
 const total=roadTotal9(n);
 const savedCount=typeof roadStart9==='function'?roadStart9():0;
 let k=savedCount>=0&&savedCount<total?Number(savedCount):0;
 let heard=false,correct=false,side=innerWidth<750?n:0,labels=false,model;
 const btn=(cmd,i,text,cl='s9Pick',attr='')=>'<button type="button" data-s9="'+cmd+'" data-i="'+i+'" class="'+cl+'" '+attr+'>'+text+'</button>';
 const pick=(i,text,cl,attr)=>btn('pick',i,text,cl,attr);
 const sel=(cmd,i)=>'[data-s9="'+cmd+'"]'+(i==null?'':'[data-i="'+i+'"]');
 const bar=items=>'<div class="s9Row">'+items+'</div>';
 const title=text=>'<h3>'+text+'</h3>';
 const pair=(a,b)=>'<div class="s9Pair"><div>'+a+'</div><div>'+b+'</div></div>';
 const pos=([x,y,w,h],[sheet,l,t,W,H])=>'left:'+100*(x-l)/W+'%;top:'+100*(y-t)/H+'%;width:'+100*w/W+'%;height:'+100*h/H+'%';
 const say=(line,button,slow=false)=>speak(line,slow?.73:1,button);
 const listen=slow=>{
  heard=true;
  say(model.voice,$(sel(slow?'slow':'listen'),root),slow);
  if(!correct){$('.s9Note',root).innerHTML='';root.classList.add('s9Heard')}
 };
 const row=(i,j,words)=>bar((k%3===1?[i,j]:[j,i]).map(v=>pick(v,esc(words[v]))).join(''));
 const focus=(el,scroll=el)=>{
  if(el&&!modal.open){
   el.focus({preventScroll:true});
   const rect=scroll.getBoundingClientRect();
   if(rect.top<header.offsetHeight||rect.bottom>innerHeight-3)scroll.scrollIntoView({block:'nearest'})
  }
 };
 const safe='<p class="s9Safe">Stay seated. Cross with an adult only when the road is clear.</p>'+cm('Kekal duduk. Melintas bersama orang dewasa hanya apabila jalan selamat.');
 const gateOrder=n===88?[0,3,1,2]:[4,8,5,7,9,6];
 const roadVoices=j9Road.map(r=>r[0]);
 const clues=['Stop and wait.','The cars go by.','It is raining.'],links=[1,2,0];
 const storyHint=['Find the white stripes.','Look at the red light.','A car is coming.','The road is clear.','Find the ball.'];
 const frames=[[51,49,166,227,119],[51,313,155,218,124],[51,54,359,222,139],[51,311,356,220,144],[51,52,576,224,138]];
 const gateTargets=[...classBook[88].targets9,...classBook[89].targets9];
 const gateCrops={0:[50,0,93,1200,527],88:[50,0,93,599,527],89:[50,601,93,599,527]};
 function gate(){
  const id=gateOrder[k],entry=j9Room[id],clip=gateCrops[side];
  const tabs=[0,88,89].map(j=>btn('side',j,j?'Page '+j:'Both pages','lite','aria-pressed="'+(side===j)+'"')).join('')+btn('labels',0,labels?'Hide words':'Show words','lite','aria-pressed="'+labels+'"');
  const dots=j9Room.map(([word,,,[x,y,w,h]],i)=>{
   if(side&&side!==(i<4?88:89))return '';
   const done=gateOrder.indexOf(i)>=0&&gateOrder.indexOf(i)<k;
   return pick(i,labels?'':String(i+1),'s9Spot'+(labels?' s9Visible':'')+(done?' s9Done':''),'aria-label="'+(labels?word:'Spot '+(i+1))+'" style="'+pos([x-2,y-2,w+4,h+4],clip)+'"')
  }).join('');
  const scene=cPhoto(clip,'The school gate, pages 88 and 89',dots,'s9Gate'+(side?' s9Zoom':''));
  return {target:id,voice:entry[0],head:'Listen and find · Page '+n,
   bm:'Dengar dahulu. Tekan objek atau nombornya. Gunakan butang halaman untuk membesarkan gambar.',
   visual:bar(tabs)+scene,answer:entry[0],detail:'Point and say the word or phrase.',ms:entry[1]+'. Tunjuk dan sebut bersama rakan.',
   hint:'Look on page '+n+'.',tip:'Cari '+entry[1]+'.'}
 }
 function action(){
  const i=k-gateOrder.length,r=cb().hunt[i];
  const verse=n===88?[0,0,0,1,1,1][i]:[2,2,3,3,3,3][i];
  const crop=[[50,84,641,243,94],[50,331,641,229,94],[50,658,641,260,94],[50,931,637,229,99]][verse];
  const actions=n===88?[
   ['Hold up a hand.','Angkat tapak tangan untuk berhenti.'],
   ['Turn your head both ways.','Pandang kedua-dua arah.'],
   ['Point to a car.','Tunjuk sebuah kereta.'],
   ['Keep your fingers still.','Jangan gerakkan jari.'],
   ['Walk two fingers slowly.','Gerakkan dua jari perlahan-lahan.'],
   ['Show two people walking together.','Tunjuk dua orang berjalan bersama.']
  ]:[
   ['Pretend to fasten it.','Tunjuk cara memasang tali pinggang keledar.'],
   ['Point to your head.','Tunjuk kepala.'],
   ['Line up your pencils.','Susun pensel dalam barisan.'],
   ['Point to the school bus.','Tunjuk bas sekolah.'],
   ['Let a friend go first.','Beri laluan kepada rakan.'],
   ['Smile and wave.','Senyum dan lambai tangan.']
  ];
  const words=[r[2],r[3]],mn=actions[i];
  // The pupil may tap an instruction in the printed verse or use the two word choices.
  const versePhrases=[
   [[0,89,643,120,23],[0,89,666,104,21],[0,195,666,104,21],[2,89,688,110,22],[1,200,688,122,22]],
   [[3,335,646,85,20],[3,335,667,79,21],[3,416,667,79,21],[4,335,690,100,21],[5,335,712,176,21]],
   [[0,662,646,155,21],[1,662,689,149,22]],
   [[2,934,643,102,22],[3,1039,643,82,22],[2,934,665,90,21],[2,1028,665,94,21],[4,934,687,150,21],[5,1089,687,67,21]]
  ];
  const phrases=versePhrases[verse].map(([j,...rect])=>btn('phrase',j,'','s9Hit','style="'+pos(rect,crop)+'" aria-label="'+esc(cb().hunt[j][0])+'"')).join('');
  const panel=cPhoto(crop,'Verse '+(verse+1),phrases,'s9Lyrics');
  const where=[0,0,5,2,2,2,7,6,1,4,1,1][i+(n===89?6:0)];
  const scene=cPhoto(where===0?[50,0,160,96,132]:j9Room[where][2],'Find the action','','s9Action');
  const variant=k%2;
  return {target:variant,voice:r[0],head:'Verse '+(verse+1)+' · Listen and act',
   bm:'Tekan frasa bergaris atau pilih perkataan. Tunjuk aksi sambil duduk.',
   visual:pair(scene+panel,title(esc(r[1]))+bar((variant?words.reverse():words).map((w,j)=>pick(j,w)).join(''))),
   answer:r[0],detail:mn[0],ms:mn[1],tip:r[5],hint:'Look at the words in the book.',act:true,phrase:i,after:n===88&&i===5?safe:''}
 }
 function story(){
  const part=k%5,sequence=k>=5;
  const holes=[[100,101,157,60],[366,89,126,62],[122,294,153,62],[356,303,178,40],[123,511,141,60]];
  const panel=(i,hide)=>{
   const crop=j9Road[i][2],mask=hide?'<span class="s9Blank" style="'+pos(holes[i],crop)+'">?</span>':'';
   return cPhoto(crop,'Picture '+(i+1),mask,'s9Story')
  };
  let pic;
  if(!sequence){
   const other=[1,4,3,0,2][k];
   pic=pair(panel(k,!correct),title('Picture '+(k+1)+' · What do they say?')+row(k,other,roadVoices))
  }else{
   const deck=[2,4,0,3,1].map((j,t)=>pick(j,cPhoto(frames[j],'Scene '+'ABCDE'[t],'','s9Mini')+'<b>'+(j<part?'✓ '+(j+1):'ABCDE'[t])+'</b>','s9Pick s9Card',j<part?'disabled':'')).join('');
   pic=title('Find picture '+(part+1))+ '<div class="s9Deck">'+deck+'</div>'
  }
  return {target:part,voice:roadVoices[part],head:sequence?'Tell the story in order':'Fill the speech bubbles',
   bm:sequence?'Dengar dan pilih gambar mengikut urutan cerita. Tunjukkan aksi di atas meja.':'Dengar dialog. Pilih ayat yang sesuai untuk belon kosong.',
   visual:pic,answer:roadVoices[part],detail:sequence?'Act out this part with a partner.':'Read the bubble to a friend.',ms:j9Road[part][1],
   tip:j9Road[part][1],hint:storyHint[part],act:true,after:part===2||part===3?safe:''}
 }
 // The letters are in the page image itself. Keep every repeated occurrence usable.
 const wordRects=[
  [[714,531,37,23]],[[811,531,52,23]],[[769,155,38,23],[688,252,38,23],[737,252,39,23]],
  [[687,204,35,22]],[[687,228,59,22]],[[757,204,39,22]],[[809,178,43,22],[765,228,42,22]],
  [[823,475,45,23]],[[687,178,43,22],[768,178,40,22]],[[681,326,54,23],[743,326,53,23]],[[771,377,48,22]]
 ];
 const verseWords=[[2,3,4,5,6,8],[7,9,10],[0,1]];
 const wordOrder=[2,8,5,6,3,4,9,10,7,0,1];
 const marked=i=>{
  const [w,,chunk]=j9Sounds[i];return w.replace(chunk,'<em>'+chunk+'</em>')
 };
 function link(){
  const j=k,chosen=links[j],done=j+Number(correct);
  const spots=[50,150,250];
  const left=j9Verses.map((p,i)=>btn('verse',i,'<b>'+(i+1)+'</b>'+cPhoto(p,'Verse '+(i+1),'','s9Verse'),'s9VerseBtn '+(i===j?'s9Current':''),'aria-label="Enlarge verse '+(i+1)+'"')).join('');
  const right=j9Weather.map((p,i)=>pick(i,cPhoto(p,'Photo '+'ABC'[i],'','s9Place')+'<b>'+'ABC'[i]+'</b>','s9LinkPick',links.indexOf(i)<j?'disabled':'')).join('');
  const lines=links.slice(0,done).map((photo,i)=>'<path d="M0 '+spots[i]+' C50 '+spots[i]+' 50 '+spots[photo]+' 100 '+spots[photo]+'" stroke="'+['#206cba','#bd306c','#147456'][i]+'" stroke-width="5" fill="none" vector-effect="non-scaling-stroke"/>').join('');
  const monitor='<div class="s9Links"><div>'+left+'</div><svg viewBox="0 0 100 300" preserveAspectRatio="none" aria-hidden="true">'+lines+'</svg><div>'+right+'</div></div>';
  return {target:chosen,voice:clues[j],head:'Link verse '+(j+1)+' to a photo',
   bm:'Dengar petunjuk. Tekan rangkap untuk membesarkannya. Pilih foto A, B atau C.',
   visual:'<div class="s9BigVerse"></div>'+monitor,
   answer:'Verse '+(j+1)+' → '+'ABC'[chosen],detail:clues[j]+' Read the verse together.',
   ms:'Tunjuk bukti pada foto. Baca rangkap bersama-sama.',tip:['Cari murid di lintasan.','Cari kereta di jalan.','Cari baju hujan kuning.'][j],hint:clues[j]}
 }
 function find(){
  const id=wordOrder[k-3],v=j9Sounds[id][4],crop=j9Verses[v];
  const spots=verseWords[v].map(i=>wordRects[i].map((r,t)=>pick(i,'','s9Hit','style="'+pos(r,crop)+'" aria-label="'+j9Sounds[i][0]+'"'+(t?' tabindex="-1"':''))).join('')).join('');
  const more=[[[7,750,129,43,22]],[],[[2,766,531,42,23],[8,681,607,42,23]]][v]
   .map(([j,...rect])=>pick(j,'','s9Hit','style="'+pos(rect,crop)+'" aria-label="'+j9Sounds[j][0]+'"')).join('');
  const current=j9Sounds[id];
  const drill=title('Listen and find the word')+cm('Tekan perkataan bergaris dalam rangkap. Sebut dan eja.')+
   (correct?'<div class="s9Spell">'+marked(id)+'</div>'+title(current[0].split('').join(' · ')):
    '<div class="s9Spell">'+current[0].split('').map(()=>'<span></span>').join('')+'</div>')+
   cPhoto(j9Weather[links[v]],'Photo '+'ABC'[links[v]],'','s9Clue');
  return {target:id,voice:current[0],head:'Sound it out · Verse '+(v+1),bm:'Dengar perkataan. Perhatikan huruf merah.',visual:pair(cPhoto(crop,'Verse '+(v+1),spots+more,'s9Search'),drill),
   answer:current[0]+' · '+current[2],detail:'Say the word. Spell it with your partner.',ms:current[1]+'. Sebut dan eja bersama rakan.',
   tip:'Cari '+current[2]+' dalam perkataan yang bermaksud '+current[1]+'.',hint:'Find the letters '+current[2]+'.',act:true}
 }
 function compare(){
  const options=[9,8,10].map(j=>'<div>'+btn('hear',j,icon('sound')+' '+j9Sounds[j][0],'lite')+pick(j,marked(j))+'</div>').join('');
  return {target:8,voice:'look',head:'Same letters · different sound',
   bm:'Tekan setiap pembesar suara. Pilih perkataan dengan bunyi oo yang berbeza.',
   visual:title('Which word sounds different?')+'<div class="s9Compare">'+options+'</div>',
   answer:'look',detail:'Zoom and room rhyme. Look has a shorter sound.',ms:'Dengar semula ketiga-tiga bunyi. Sebut berpasangan.',
   hint:'Zoom and room rhyme.',tip:'Dua perkataan berima. Cari yang satu lagi.',act:true}
 }
 function render(){
  model=n<=89?(k<gateOrder.length?gate():action()):n===90?story():k<3?link():k<14?find():compare();
  c.s9Target=model.target;c.s9Total=total;
  root.classList.toggle('s9Heard',heard);
  const controls=bar(btn('listen',0,icon('sound')+' Listen','sayBtn')+btn('slow',0,icon('slow')+' Slow','sayBtn')+
    (correct?'':btn('hint',0,'Hint','lite'))+cProgress());
  root.innerHTML='<h2>'+model.head+'</h2>'+cm(model.bm)+controls+'<div class="s9Note" role="status"></div>'+model.visual+
   (model.after||'')+'<div class="s9Answer" role="status"></div>';
  if(correct){
   $$(sel('phrase')+','+sel('side')+','+sel('labels'),root).forEach(el=>{el.disabled=true;if(el.dataset.s9==='phrase'&&+el.dataset.i===model.phrase)el.classList.add('s9OK')});
   $$(sel('pick'),root).forEach(el=>{el.disabled=true;if(+el.dataset.i===model.target)el.classList.add('s9OK')});
   $('.s9Answer',root).innerHTML='<div><b>✓ '+esc(model.answer)+'</b><p>'+model.detail+'</p>'+cm(model.ms)+'</div>'+
    btn('next',0,(model.act?'I did it! ':'')+(k===total-1?'Finish ✓':'Next →'),'bigbtn green')
  }
  cUpdateMeter(k,total)
 }
 function answer(i,el){
  if(correct)return;
  const note=$('.s9Note',root);
  if(!heard){
   note.innerHTML='Listen first. Then choose.'+cm('Tekan Listen dahulu. Kemudian pilih jawapan.');
   focus($(sel('listen'),root));return
  }
  if(i!==model.target){
   if(el)el.classList.add('s9Try');
   note.innerHTML='Try again. '+model.hint+cm(model.tip);
   say(model.voice,$(sel('slow'),root),true);return
  }
  correct=true;
  
  render();say(model.voice,$(sel('listen'),root));
  roadSolved9(k,total);
  focus($(sel('next'),root),$('.s9Answer',root))
 }
 root.onclick=e=>{
  if(!active||!root.isConnected||step!==5||!classOn||cp()!==n)return;
  const b=e.target.closest('[data-s9]');
  if(!b){
   const pic=e.target.closest('.s9Gate');
   if(pic&&!correct){
    const box=pic.getBoundingClientRect(),[,l,t,w,h]=gateCrops[side];
    const X=l+w*(e.clientX-box.left)/box.width,Y=t+h*(e.clientY-box.top)/box.height;
    const hit=gateTargets.map((zones,i)=>zones.some(([x,y,a,d])=>X>=x&&X<=x+a&&Y>=y&&Y<=y+d)?i:-1).filter(i=>i>=0);
    const id=hit.includes(model.target)?model.target:hit[0];
    if(id!==undefined)answer(id,$(sel('pick',id),root));
    else $('.s9Note',root).innerHTML='Try a numbered spot.'+cm('Cuba tekan nombor pada gambar.')
   }
   return
  }
  if(b.disabled)return;
  const cmd=b.dataset.s9,i=+b.dataset.i;
  if(cmd==='listen'||cmd==='slow'){listen(cmd==='slow');return}
  if(cmd==='verse'){
   const big=$('.s9BigVerse',root);
   big.innerHTML=big.dataset.index===String(i)?'':btn('verse',i,cPhoto(j9Verses[i],'Verse '+(i+1),'','s9Search')+'Close ×','s9Enlarge');
   big.dataset.index=big.innerHTML?String(i):'';
   if(big.innerHTML)focus($('button',big));return
  }
  if(cmd==='hear'){say(j9Sounds[i][0],b);return}
  if(cmd==='next'&&correct){
   stopVoice();k++;
   if(k===total){
    if(typeof roadSave9==='function')roadSave9(k);
    $('.s9Answer',root).innerHTML='<div><b>✓ '+esc(model.answer)+'</b></div>';
    $$(sel('listen')+','+sel('slow')+','+sel('verse')+','+sel('hear'),root).forEach(b=>b.disabled=true);
    cUpdateMeter(total,total);return
   }
   heard=false;correct=false;render();focus($(sel('listen'),root),$('h2',root));return
  }
  if(correct)return;
  if(cmd==='labels'){labels=!labels;render();return}
  if(cmd==='phrase'){answer(i===model.phrase?model.target:-1,b);return}
  if(cmd==='side'){side=i;render();return}
  if(cmd==='hint'){
   if(n<90&&k<gateOrder.length&&side&&side!==n){side=n;render()}
   listen(true);
   if(model.phrase!=null)$$(sel('phrase',model.phrase),root).forEach(e=>e.classList.add('s9Hint'));
   $$(sel('pick',model.target),root).forEach(e=>e.classList.add('s9Hint'));
   $('.s9Note',root).innerHTML=model.hint+cm(model.tip);
   return
  }
  if(cmd==='pick')answer(i,b)
 };
 render()
}
