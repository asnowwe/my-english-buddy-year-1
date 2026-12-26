'use strict';
// Page 81. A keeps a steady beat while B echoes a line. There is no timer.
function chantActions8(){
 const verses=[
  ['Clap your hands.','Tepuk tangan.','Check my T-shirt.',[46,691,89,108,271],'red T-shirt','hands'],
  ['Stomp your feet.','Hentak kaki perlahan.','Check my shoes.',[46,1039,130,119,268],'shiny shoes','feet'],
  ['Touch your head.','Sentuh kepala sendiri.','This is my cap.',[46,665,373,133,257],'cap and hat','head'],
  ['Tap your knees.','Tepuk lutut perlahan.','Long, long socks.',[46,985,413,121,251],'long socks','knees']
 ];
 const alternatives=[3,2,0,1];
 let round=0,beat=0,matched=false;
 const zone=cZone();
 zone.innerHTML='<div class="ca8">'+cTitle(cb().play)+'<div class="ca8Game"></div>'+
  '<button class="lite film" data-do="film" data-i="81">'+icon('play')+'Check My Clothes · Karaoke</button></div>';
 const root=$('.ca8Game',zone);
 const key=(k,i,body,css,attrs='')=>'<button type="button" class="'+css+'" data-c8="'+k+'" data-i="'+i+'" '+attrs+'>'+body+'</button>';
 const get=k=>$('[data-c8="'+k+'"]',root);
 const photo=i=>cPhoto(verses[i][3],verses[i][4],'','ca8Photo');
 const art=i=>{
  if(i<2)return beatArt7(i===1);
  const head='<circle cx="41" cy="43" r="26" fill="#ffd490"/><path d="M16 44Q11 13 39 16Q71 12 66 44L55 30Q36 39 17 39Z" fill="#75464c"/><path d="M29 44V47M53 44V47M35 56Q41 62 47 56"/><path d="M65 17L52 15H41Q36 15 36 11Q36 7 41 7L56 5Q66 4 76 12L73 25Z" fill="#ffcd70"/>';
  const knees='<path d="M15 20L18 33L13 64Q20 70 33 65L38 32L35 20ZM47 20L44 32L49 65Q63 71 69 64L64 34L67 21Z" fill="#7fcdf7"/><path d="M7 9Q9 4 16 7L24 19L32 20Q38 23 35 28Q31 34 18 30L11 26Z M75 9Q73 4 66 7L58 19L50 20Q44 23 47 28Q51 34 64 30L71 26Z" fill="#ffcd70"/><path d="M6 34L2 39M9 44L5 50M77 34L81 39M73 44L77 50"/>';
  return '<svg viewBox="0 0 82 76" fill="none" stroke="#623f65" stroke-linecap="round" stroke-linejoin="round" stroke-width="3" aria-hidden="true">'+(i===2?head:knees)+'</svg>'
 };
 const meter=()=>'<div class="ca8Meter"><b>Verse '+(round+1)+' / 4</b><span aria-hidden="true">'+verses.map((_,i)=>'<i class="'+(round===i?'ca8Now':round>i?'ca8Done':'')+'">'+(round>i?'✓':i+1)+'</i>').join('')+'</span></div>';
 const focus=el=>{
  if(!el||modal.open||document.hidden)return;
  el.focus({preventScroll:true});
  if(root.getBoundingClientRect().top<header.offsetHeight+4||el.getBoundingClientRect().bottom>innerHeight-10)root.scrollIntoView({block:'start'})
 };
 function render(){
  matched=false;beat=0;
  const v=verses[round];
  root.innerHTML=meter()+'<div class="ca8Scene"><div class="ca8Song">'+photo(round)+
   '<div><div class="ca8Line">'+key('listen',0,icon('sound')+v[2],'ca8Cue')+(round===2?key('hat',0,icon('sound')+'This is my hat.','ca8Cue'):'')+'</div>'+
   '<div class="cControl">'+key('slow',0,icon('slow')+'Slow','sayBtn')+key('hint',0,'Hint','lite')+'</div></div></div>'+
   '<div class="ca8Side"><h3 tabindex="-1">Which action?</h3>'+cm('Pilih aksi dalam rangkap ini.')+
   '<div class="ca8Options">'+shuffle([round,alternatives[round]]).map(i=>key('action',i,art(i)+verses[i][0],'ca8Action')).join('')+'</div><div class="ca8Note" role="status"></div></div></div>';
  if(round>0)focus(get('listen'));
  speak(v[2],1,get('listen'))
 }
 function echo(){
  matched=true;
  const v=verses[round],a='AB'[round%2],b='BA'[round%2];
  get('hint').hidden=true;
  const panel=$('.ca8Side',root);
  panel.innerHTML='<h3 tabindex="-1">'+a+' · '+v[0]+'</h3>'+
   cm(v[1]+' Boleh juga ketuk meja dengan jari.')+
   '<div class="ca8Repeat">'+key('repeat',0,icon('sound')+'Hear it','lite')+key('count',0,icon('sound')+'1, 2, 3','lite')+'</div>'+
   '<p>'+b+' · Say the line. Tap 3 times.</p>'+cm('Sebut baris tadi. Ketuk butang tiga kali.')+
   key('beat',0,art(round)+'<span>Tap</span><span class="ca8Beats" aria-hidden="true"><i>1</i><i>2</i><i>3</i></span>','ca8Pad','aria-label="Tap to the beat"')+
   '<div class="ca8Status" role="status"></div>'+key('next',0,round===3?'I did it! Finish':'I did it! Next →','bigbtn green','hidden disabled');
  focus(get('beat'));speak(v[0],1,get('repeat'))
 }
 function finish(){
  root.innerHTML='<h3>4 / 4 · Lead the chant</h3>'+cm('Tekan gambar. A buat aksi, B ikut sebut. Tukar peranan.')+
   '<div class="ca8Replay">'+verses.map(([act],i)=>key('review',i,photo(i)+'<span>'+act+icon('sound')+'</span>','ca8Action')).join('')+'</div>';
  classWin()
 }
 root.onclick=e=>{
  const btn=e.target.closest('[data-c8]');
  if(!btn||btn.disabled||!root.isConnected||!root.contains(btn))return;
  const k=btn.dataset.c8,i=+btn.dataset.i;
  if(k==='review'){speak(verses[i][0],1,btn);return}
  if(!active||round>3)return;
  const v=verses[round];
  if(k==='listen'||k==='slow'){speak(v[2],k==='slow'?.73:1,btn);return}
  if(k==='hat'){speak('This is my hat.',1,btn);return}
  if(!matched){
   if(k==='action'&&i===round){echo();return}
   if(k==='hint'||k==='action'){
    const hint=k==='hint',el=hint?$('[data-c8="action"][data-i="'+round+'"]',root):btn;
    el.classList.add(hint?'ca8Hint':'ca8Try');
    $('.ca8Note',root).innerHTML=hint?v[0]+cm(v[1]):'Try again. Look at the '+v[5]+'.'+cm('Cuba lagi. '+v[1]);
    speak(v[0],.73,el)
   }
   return
  }
  if(k==='repeat')speak(v[0],1,btn);
  if(k==='count')speak('One, two, three.',1,btn);
  if(k==='beat'&&beat<3){
   const light=$$('.ca8Beats i',root)[beat++];
   light.className='ca8Done';light.textContent='✓';
   $('.ca8Status',root).textContent=beat+' / 3'+(beat===3?' · Great teamwork!':'');
   if(beat===3){
    btn.disabled=true;
    get('next').hidden=get('next').disabled=false;
    focus(get('next'))
   }
  }
  if(k==='next'&&beat===3){
   stopVoice();round++;
   if(round===4)finish();else render()
  }
 };
 render()
}
