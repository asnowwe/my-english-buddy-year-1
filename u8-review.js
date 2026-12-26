'use strict';
// Group games for pages 86–87. Turn labels stay on this screen only.
function r8Table(){
 const zone=cZone();
 zone.innerHTML='<section class="r8">'+cTitle(cb().play)+'<div class="r8Game"></div></section>';
 const root=$('.r8Game',zone);
 const key=(name,i,body,css='r8Card',attrs='')=>'<button type="button" data-r8="'+name+'" data-i="'+i+'" class="'+css+'" '+attrs+'>'+body+'</button>';
 const get=(name,i=0)=>$('[data-r8="'+name+'"][data-i="'+i+'"]',root);
 const bind=fn=>root.onclick=e=>{
  const b=e.target.closest('button[data-r8]');
  if(b&&root.isConnected&&root.contains(b)&&!b.disabled)fn(b.dataset.r8,+b.dataset.i,b)
 };
 const focus=el=>{
  if(modal.open||document.hidden)return;
  const head=$('h3',el);
  if(!head)return;
  head.focus({preventScroll:true});
  if(el.getBoundingClientRect().top<header.offsetHeight+3||el.getBoundingClientRect().bottom>innerHeight-4)el.scrollIntoView({block:'start'})
 };
 const speak8=(text,b,slow=false)=>speak(text,slow?.73:1,b);
 const controls=(extras='')=>'<div class="cControl r8Controls">'+key('listen',0,icon('sound')+'Listen','sayBtn')+key('slow',0,icon('slow')+'Slow','sayBtn')+extras+'</div>';
 const photo=(pic,alt='')=>cPhoto(pic,alt,'','r8Pic');
 const person=i=>'ABCD'[i%4];
 const meter=(label,turn,count)=>'<div class="r8Meter"><b>'+esc(label)+'</b><span><i style="width:'+100*turn/count+'%"></i></span><strong>'+turn+' / '+count+'</strong></div>';
 const finish=(cards,n,render,caption)=>{
  root.innerHTML=meter('Team '+caption,n,n)+'<h3 tabindex="-1">Listen and say it again.</h3>'+cm('Tekan gambar. Dengar dan ikut sebut bersama.')+
    '<div class="r8Shelf">'+cards.map((item,i)=>key('review',i,render(item)+icon('sound'))).join('')+'</div>';
  classWin()
 };
 return {root,key,get,bind,focus,speak8,controls,photo,person,meter,finish}
}

function bodyChallenge8(){
 const {root,key,get,bind,focus,speak8,controls,photo,person,meter,finish}=r8Table();
 // Page 86 has six action pictures. For its example question, use the matching pose on the spinner.
 const actions=[
  ['stand on one leg',[43,792,204,67,149],'Hold up one finger.','Tunjuk satu jari.'],
  ['jump high',[49,221,275,42,55],'Make two fingers jump.','Gerakkan dua jari seperti melompat.'],
  ['run',[49,327,267,34,65],'Run two fingers along the desk.','Gerakkan dua jari seperti berlari.'],
  ['skip',[49,445,268,39,61],'Turn two pretend handles.','Gayakan aksi memusing tali.'],
  ['clap your hands',[49,226,358,32,56],'Tap two fingers together.','Ketukkan dua jari.'],
  ['swim',[49,314,356,48,61],'Move your hands like a swimmer.','Gerakkan tangan seperti berenang.'],
  ['touch your toes',[49,446,363,38,51],'Point to the toes in the picture.','Tunjuk jari kaki dalam gambar.']
 ];
 const reply=['Yes, I can.','No, I can’t.'];
 const question=i=>'Can you '+actions[i][0]+'?';
 const picture=([word,pic])=>photo(pic)+'<span>'+word+'</span>';
 let leader=0,friend=1,index=-1,answer=-1;
 function choose(){
  index=answer=-1;friend=1;
  root.innerHTML=meter('Leader '+person(leader),leader,4)+
   '<h3 tabindex="-1">'+person(leader)+' · Choose an action.</h3>'+
   cm('Bentuk kumpulan empat orang, A hingga D. Ketua pilih satu aksi dan tanya tiga rakan.')+
   '<div class="r8Picks">'+actions.map((row,i)=>key('action',i,picture(row))).join('')+'</div>'
 }
 function ask(){
  answer=-1;
  const pupil=person(leader+friend);
  root.innerHTML=meter('Leader '+person(leader),leader,4)+
   '<div class="r8Duo"><div class="r8Ask">'+photo(actions[index][1],actions[index][0])+
    '<h3 tabindex="-1">'+question(index)+'</h3>'+controls()+'</div>'+
   '<div class="r8Answer"><div class="r8Queue">'+[1,2,3].map(j=>'<span class="'+(j===friend?'r8Here':j<friend?'r8Done':'')+'">'+person(leader+j)+(j<friend?' ✓':'')+'</span>').join('')+'</div>'+
   '<h3>'+pupil+' · Your turn</h3>'+cm('Jawab soalan ketua. Kedua-dua jawapan diterima.')+
   '<div class="r8Replies">'+reply.map((line,i)=>key('reply',i,line+icon('sound'),'r8Card','aria-pressed="false"')).join('')+'</div>'+
   '<div class="r8Prompt" role="status"></div>'+
   key('next',0,friend<3?'I said it! Next →':leader<3?'Next leader →':'Finish','bigbtn green','hidden')+'</div></div>';
  focus(root);speak8(question(index),get('listen'))
 }
 bind((k,i,b)=>{
  if(k==='review'){speak8(question(i),b);return}
  if(!active)return;
  if(k==='action'){index=i;ask();return}
  if(k==='listen'||k==='slow'){speak8(question(index),b,k==='slow');return}
  if(k==='reply'){
   answer=i;
   reply.forEach((s,j)=>get('reply',j).setAttribute('aria-pressed',String(j===i)));
   const [,,en,bm]=actions[index];
   $('.r8Prompt',root).innerHTML=i?'Say it. Pass the turn.'+cm('Sebut jawapan. Beri giliran kepada rakan.'):'Point or mime. '+en+cm('Tunjuk gambar atau buat aksi sambil duduk. '+bm);
   get('next').hidden=false;
   speak8(reply[i],b);
   if(get('next').getBoundingClientRect().bottom>innerHeight-9)get('next').scrollIntoView({block:'nearest'});
   return
  }
  if(k==='next'&&answer>=0){
   stopVoice();
   if(++friend<=3){ask();return}
   if(++leader<4){choose();focus(root);return}
   finish(actions,4,picture,'leaders')
  }
 });
 choose()
}

function detective8(){
 const {root,key,get,bind,focus,speak8,controls,photo,person,meter,finish}=r8Table();
 // Keep the original four-column grid while shuffling only the order of the spoken clues.
 const cards=[
  ['a blue shirt','shirt',[49,693,142,56,56]],['a green T-shirt','T-shirt',[49,816,141,57,57]],
  ['a blue skirt','skirt',[49,934,144,60,54]],['blue trousers','trousers',[49,1067,139,42,63]],
  ['blue shorts','shorts',[49,694,233,60,54]],['a red dress','dress',[49,824,230,43,58]],
  ['a yellow blouse','blouse',[49,932,229,67,57]],['red shoes','shoes',[49,1054,232,64,55]],
  ['blue and white socks','socks',[49,693,320,56,51]],['a green hat','hat',[49,811,321,72,49]],
  ['a blue cap','cap',[49,932,319,62,51]],['a red jacket','jacket',[49,1054,320,66,52]]
 ];
 const order=[2,...shuffle(cards.map((_,i)=>i).filter(i=>i!==2))];
 const clue=i=>'I’m looking for '+cards[i][0]+'.';
 const reply=i=>cards[i][0].startsWith('a ')?'Here it is.':'Here they are.';
 let turn=0,found=false,attempts=0;
 function show(){
  found=false;attempts=0;
  root.innerHTML=meter('Clue '+(turn+1),turn,12)+
    '<div class="r8Search"><div class="r8Clue"></div><div class="r8Rack">'+
    cards.map(([label,word,pic],i)=>{
     const done=order.indexOf(i)<turn;
     return key('card',i,photo(pic)+(done?'<b>✓</b>':''),'r8Card'+(done?' r8Done':''),'aria-label="'+label+'" '+(done?'disabled':''))
    }).join('')+'</div></div>';
  $('.r8Clue',root).innerHTML='<div class="r8Who">'+photo([49,1066,438,74,86])+
    '<h3 tabindex="-1">'+person(turn)+' · Give the clue.<br>'+person(turn+1)+' · Find the card.</h3></div>'+
    controls(key('hint',0,'Hint','lite'))+
    key('words',0,'Show words','lite r8Words','aria-expanded="false"')+
    '<div class="r8Line" hidden>'+clue(order[turn])+'</div>'+
    '<div class="r8Prompt" role="status"></div>';
  if(turn)focus(root);
  speak8(clue(order[turn]),get('listen'))
 }
 function reveal(){
  const el=$('.r8Line',root);
  el.hidden=false;
  get('words').setAttribute('aria-expanded','true');
  get('words').textContent='Hide words'
 }
 function match(){
  found=true;
  const n=order[turn],[label,word,pic]=cards[n];
  $$('.r8Rack button',root).forEach(el=>{el.disabled=true;el.classList.remove('r8Miss','r8Hint')});
  get('card',n).classList.add('r8Found');
  const prompt=$('.r8Clue',root);
  prompt.innerHTML='<h3 tabindex="-1">'+person(turn+1)+' · Show your card.</h3>'+
    '<div class="r8Line">'+clue(n)+'</div>'+
    '<div class="r8Say">'+photo(pic,label)+'<div>'+
    key('name',0,word+icon('sound'))+key('echo',0,reply(n)+icon('sound'))+'</div></div>'+
    cm('Tunjuk kad, sebut nama pakaian dan jawab.'+(turn<11?' Sekarang beri petunjuk seterusnya.':''))+
    key('next',0,turn===11?'I said it! Finish':'I said it! Next →','bigbtn green');
  focus(prompt);speak8(reply(n),get('echo'))
 }
 bind((k,i,b)=>{
  if(k==='review'){speak8(clue(i),b);return}
  if(!active)return;
  const n=order[turn];
  if(k==='listen'||k==='slow'){speak8(clue(n),b,k==='slow');return}
  if(k==='words'){
   if($('.r8Line',root).hidden)reveal();
   else{$('.r8Line',root).hidden=true;b.textContent='Show words';b.setAttribute('aria-expanded','false')}
   return
  }
  if(k==='name'){speak8(cards[n][1],b);return}
  if(k==='echo'){speak8(reply(n),b);return}
  if(!found&&(k==='hint'||k==='card')){
   if(k==='card'&&i===n){match();return}
   const note=$('.r8Prompt',root);
   if(k==='card')attempts++;
   const hint=k==='hint'||attempts>=2;
   $$('.r8Miss',root).forEach(el=>el.classList.remove('r8Miss'));
   if(k==='card')b.classList.add('r8Miss');
   if(hint){
    reveal();
    get('card',n).classList.add('r8Hint');
    const row=Math.floor(n/4)+1;
    note.innerHTML='Look in row '+row+'.'+cm('Lihat baris '+row+'.')
   }else note.innerHTML='Listen again. Try another card.'+cm('Dengar lagi. Pilih kad lain.');
   if(k==='card'&&note.getBoundingClientRect().top<header.offsetHeight)note.scrollIntoView({block:'start'});
   speak8(clue(n),get('slow'),true);return
  }
  if(found&&k==='next'){
   stopVoice();
   if(++turn<12){show();return}
   finish(cards,12,([s,,pic])=>photo(pic)+'<span>'+s+'</span>','detectives')
  }
 });
 show()
}
