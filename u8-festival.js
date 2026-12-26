'use strict';
// The outfits refer to the four children in the Malaysia Day picture (pp. 82 and 83).
function festivalLesson8(){
 const zone=cZone();
 zone.innerHTML='<section class="f8">'+cTitle(cb().play)+'<div class="f8Game"></div></section>';
 const root=$('.f8Game',zone);
 const key=(k,i,txt,cl='f8Card',attr='')=>'<button type="button" class="'+cl+'" data-f8="'+k+'" data-i="'+i+'" '+attr+'>'+txt+'</button>';
 const get=(k,i=0)=>$('[data-f8="'+k+'"][data-i="'+i+'"]',root);
 const group=k=>$$('[data-f8="'+k+'"]',root);
 const bind=fn=>root.onclick=e=>{
  const b=e.target.closest('[data-f8]');
  if(b&&!b.disabled&&root.isConnected&&root.contains(b))fn(b.dataset.f8,+b.dataset.i,b)
 };
 const controls=(hint=true)=>'<div class="cControl">'+key('listen',0,icon('sound')+'Listen','sayBtn')+key('slow',0,icon('slow')+'Slow','sayBtn')+(hint?key('hint',0,'Hint','lite'):'')+'</div>';
 const note=(text,bm)=>{
  $('.f8Note',root).innerHTML=text+cm(bm)
 };
 const focus=el=>{
  if(!el||modal.open||document.hidden)return;
  el.focus({preventScroll:true});
  if(el.getBoundingClientRect().top<header.offsetHeight+4||el.getBoundingClientRect().bottom>innerHeight-6)el.scrollIntoView({block:'nearest'})
 };
 const portrait=(bounds,alt='')=>cPhoto([47,...bounds],alt,'','f8Outfit');
 return {root,key,get,group,bind,controls,note,focus,portrait}
}
function costumeMatch8(){
 const {root,key,get,group,bind,controls,note,focus,portrait}=festivalLesson8();
 const people=[
  ['Ming','a red samfu','samfu merah',[40,239,105,256]],
  ['Ana','a blue baju kurung','baju kurung biru',[155,245,89,246]],
  ['Rani','a green sari','sari hijau',[267,251,175,242]],
  ['Jon','black Bidayuh clothes','pakaian Bidayuh berwarna hitam',[438,231,109,262]]
 ];
 const order=[2,0,3,1];
 const model=i=>'I wear '+people[i][1]+'.';
 const report=i=>people[i][0]+' wears '+people[i][1]+'.';
 const ask=i=>'Who wears '+people[i][1]+'?';
 const name=i=>'I’m '+people[i][0]+'.';
 const photo=i=>portrait(people[i][3]);
 let turn=0,ready=false,hints=0;
 const index=()=>order[turn];
 function draw(){
  const i=index(),person=people[i][0];
  const a='AB'[turn%2],b='BA'[turn%2];
  const cards=people.map(([nm],n)=>{
   const done=order.indexOf(n)<turn;
   return key('find',n,'<div>'+photo(n)+'</div><b>'+nm+'</b>'+(done?'<span>✓</span>':''),
    'f8Person f8Card'+(done?' f8Done':'')+(ready&&i===n?' f8Right':''),'aria-label="'+nm+'" '+(ready||done?'disabled':''))
  });
  root.innerHTML='<div class="f8Counter"><b>'+a+' · Ask</b><b>'+b+' · Answer</b><span class="cPart">'+(turn+Number(ready))+' / 4</span></div>'+
   '<div class="f8Match"><div class="f8People">'+cards.join('')+'</div><div class="f8Panel">'+
   (ready?'<h3 tabindex="-1">Be '+person+'</h3>'+cm('Lakonkan watak '+person+'. Sebut nama dan terangkan pakaian kamu.')+
    '<div class="f8Lines">'+key('name',0,name(i)+icon('sound'))+key('model',0,model(i)+icon('sound'))+'</div>'+
    '<p>Tell a friend</p>'+key('report',0,report(i)+icon('sound'),'f8Report')+
    key('say',0,'We said it! '+(turn===3?'Finish':'→'),'bigbtn green'):
    '<div class="f8Bubble"><h3 tabindex="-1">Who am I?</h3><p>'+model(i)+'</p></div>'+controls()+
    key('ask',0,ask(i)+icon('sound'),'f8Report')+cm('Dengar dan tekan gambar yang betul.')+
    '<div class="f8Note" role="status"></div>')+'</div></div>';
 }
 function finish(){
  root.innerHTML='<h3>4 / 4 · Our traditional clothes</h3>'+cm('Pilih watak dan sebut ayatnya dengan rakan.')+
   '<div class="f8People f8All">'+people.map(([nm],i)=>key('review',i,'<div>'+photo(i)+'</div><b>'+nm+icon('sound')+'</b><p>'+model(i)+'</p>','f8Person f8Card')).join('')+'</div>';
  classWin()
 }
 bind((k,n,b)=>{
  if(k==='review'){speak(model(n),1,b);return}
  if(!active)return;
  const i=index(),[,item,bm]=people[i];
  if(k==='listen'||k==='slow'||k==='model'){speak(model(i),k==='slow'?.73:1,b);return}
  if(k==='ask'){speak(ask(i),1,b);return}
  if(k==='name'){speak(name(i),1,b);return}
  if(k==='report'){speak(report(i),1,b);return}
  if(ready&&k==='say'){
   stopVoice();
   if(++turn===4){finish();return}
   hints=0;ready=false;draw();
   focus($('.f8Panel h3',root));
   const top=$('.f8People',root);
   if(top.getBoundingClientRect().top<header.offsetHeight)top.scrollIntoView({block:'start'});
   speak(model(index()),1,get('listen'));return
  }
  if(ready)return;
  if(k==='hint'){
   hints++;
   if(hints>1)get('find',i).classList.add('f8Hint');
   else{
    const remaining=group('find').filter(el=>!el.disabled&&+el.dataset.i!==i);
    remaining.slice(1).forEach(el=>{el.disabled=true;el.classList.add('f8Fade')})
   }
   note(hints===1?'Find '+item+'.':report(i),'Cari '+bm+'.');
   speak(hints===1?model(i):report(i),.73,b);return
  }
  if(k==='find'){
   if(n!==i){
    b.classList.add('f8Try');note('Look at the colour.','Lihat warna pakaian. Cuba lagi.');speak(model(i),.8,get('listen'));return
   }
   ready=true;draw();focus($('.f8Panel h3',root));speak(report(i),1,get('report'))
  }
 });
 draw()
}
function festivalGaps8(){
 const {root,key,get,bind,controls,note,focus,portrait}=festivalLesson8();
 const cards=[
  ['Jon',[678,117,113,256],[1,2,0]],
  ['Rani',[998,420,180,242],[3,5,4]]
 ];
 const rows=[
  ['I wear','Bidayuh clothes','Pilih nama pakaian Jon.'],
  ['The clothes include a','vest','Cari pakaian tanpa lengan.'],
  ['I wear the clothes during the','Gawai Festival','Cari nama perayaan Jon.'],
  ['I wear a','sari','Pilih nama pakaian hijau Rani.'],
  ['I also wear a','blouse','Cari pakaian yang dipakai bersama sari.'],
  ['I wear the clothes during','Deepavali','Cari nama perayaan Rani.']
 ];
 const word=i=>rows[i][1];
 const line=i=>rows[i][0]+' '+word(i)+'.';
 const name=i=>'I’m '+cards[i][0]+'.';
 let n=0,gap=0,review=false;
 function card(i){
  const [person,pic]=cards[i];
  const sel=[0,1,2].map(j=>i*3+j);
  const paper=sel.map(j=>{
   if(j<gap)return key('line',j,'<span>'+rows[j][0]+' <b>'+word(j)+'</b>.</span>'+icon('sound'),'f8Read');
   return '<div class="f8Blank'+(j===gap?' f8Here':'')+'"><span>'+rows[j][0]+' <b>'+'('+(j%3+1)+') ___</b>.</span></div>'
  }).join('');
  return '<div class="f8Board f8Card'+i+'"><div class="f8Dress">'+portrait(pic,person)+'</div><div class="f8Paper">'+
    key('name',i,name(i)+icon('sound'),'f8Read f8Name')+paper+'</div></div>'
 }
 function draw(){
  const [person,,bank]=cards[n],ready=gap%3===0&&gap>n*3;
  root.innerHTML='<div class="f8Counter"><b>'+person+' · '+(n+1)+' / 2</b><span class="cPart">'+gap+' / 6</span></div>'+
   card(n)+(ready?'<h3 tabindex="-1">Read as '+person+'</h3>'+cm('Tekan setiap ayat dan baca bersama rakan.')+
    key('next',0,n?'We read it!':'Rani’s card →','bigbtn green'):
    '<div class="f8WordBank"><h3 tabindex="-1">Choose word '+(gap%3+1)+'</h3><div class="f8Bank">'+
    bank.map(i=>key('word',i,(i<gap?'✓ ':'')+word(i),'f8Card',i<gap?'disabled':'')).join('')+'</div></div>'+
    controls()+'<div class="f8Note" role="status"></div>')
 }
 bind((k,i,b)=>{
  if(k==='name'){speak(name(i),1,b);return}
  if(k==='line'){speak(line(i),1,b);return}
  if(!active||review)return;
  if(k==='next'&&gap===n*3+3){
   stopVoice();
   if(n===1){
    review=true;
    root.innerHTML='<h3>6 / 6 · Read together</h3>'+cm('Seorang membaca kad Jon. Seorang lagi membaca kad Rani. Tukar giliran.')+
       '<div class="f8Both">'+card(0)+card(1)+'</div>';
    classWin();return
   }
   n++;draw();focus(get('name',1));speak(name(1),1,get('name',1));return
  }
  if(k==='listen'||k==='slow'){speak(line(gap),k==='slow'?.73:1,b);return}
  if(k==='hint'||k==='word'&&i!==gap){
   if(k==='hint'){get('word',gap).classList.add('f8Hint');note(word(gap),rows[gap][2]);speak(word(gap),.73,b)}
   else{b.classList.add('f8Try');note('Listen and try again.',rows[gap][2]);speak(line(gap),.83,get('listen'))}
   return
  }
  if(k==='word'&&i===gap){
   gap++;draw();const read=get('line',i);focus(read);speak(line(i),1,read)
  }
 });
 draw()
}
