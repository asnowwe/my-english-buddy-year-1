'use strict';
// The page 52 pictures are printed on the back of the cages. Turning the
// leaf over reverses the columns of each row, without swapping the rows.
function u5Torch(){
 const flip=cp()===52,zone=cZone();
 const animals=['hamster','cat','rabbit','snakes','spiders','dogs'];
 const ms=['hamster','kucing','arnab','ular','labah-labah','anjing'];
 const names=['a hamster','a cat','a rabbit','two snakes','two spiders','two dogs'];
 const guess=['a hamster','a dog','a rabbit','spiders','spiders','cats'];
 const printed=[2,1,0,5,4,3],order=flip?[2,0,1,5,3,4]:[0,1,2,3,4,5];
 const frames=[[32,407,148,90,103],[32,255,143,93,112],[32,84,139,90,113],
  [32,394,483,121,78],[32,236,495,117,70],[32,71,481,127,80]];
 const cage=i=>[31,[670,831,991][i%3],i<3?155:463,146,101];
 const card=i=>cPhoto(frames[i],'','','ztPet');
 const model=i=>(i<3?'There is ':'There are ')+names[i]+'.';
 const ask=(i,no)=>(i<3?'Is there ':'Are there any ')+guess[i]+' in Cage '+no+'?';
 const keyFor=i=>flip?i:Number(guess[i]!== (i<3?names[i]:animals[i]));
 const answers=i=>i<3?['Yes, there is.','No, there isn’t.']:['Yes, there are.','No, there aren’t.'];
 const button=(type,idx,body,css='lite',attrs='')=>'<button type="button" class="'+css+'" data-torch="'+type+'" data-i="'+idx+'" '+attrs+'>'+body+'</button>';
 const done=new Set();
 let turn=0,open=false,solved=false;
 zone.innerHTML='<div class="ztLesson '+(flip?'ztMatch':'ztFind')+'"><div class="ztStage"></div><div class="ztWork"></div></div>';
 const root=$('.ztLesson',zone),stage=$('.ztStage',root),work=$('.ztWork',root);
 const get=(key,i=0)=>$('[data-torch="'+key+'"][data-i="'+i+'"]',root);
 const voice=(i)=>flip?model(i):ask(i,oneNums[i]);
 const face=(i,shown)=>cPhoto(cage(i),'',shown?'<div class="ztGhost">'+card(i)+'</div>':'','ztCage');
 const caption=(text,bm)=>'<strong>'+text+'</strong>'+cm(bm);
 function spotlight(i){
  stage.innerHTML='<div class="ztNumber">Cage '+(i+1)+'</div>'+
   button('light',0,face(i,true)+'<span class="ztShade"></span>','ztLamp','aria-label="Shine the torch on Cage '+(i+1)+'"')+
   '<div class="ztLabel" role="status">'+button('tap',0,cPhoto([32,42,47,66,60],'','','ztIcon')+'Tap the cage','ztTap')+'</div>';
  const lamp=get('light');
  const shine=e=>{
   if(open||!active)return;
   const r=lamp.getBoundingClientRect();
   lamp.style.setProperty('--zx',100*(e.clientX-r.left)/r.width+'%');
   lamp.style.setProperty('--zy',100*(e.clientY-r.top)/r.height+'%');
   lamp.classList.add('ztBeam')
  };
  lamp.onpointerdown=lamp.onpointermove=shine;
  lamp.onpointerleave=lamp.onpointercancel=()=>lamp.classList.remove('ztBeam')
 }
 function sheets(k){
  const page52=printed.map(i=>button('name',i,card(i)+'<span>'+animals[i]+icon('sound')+'</span>',
   'ztBox'+(i===k?' ztTarget':done.has(i)?' ztPast':''),'aria-label="Listen to '+animals[i]+'"')).join('');
  const page51=animals.map((_,i)=>button('pick',i,face(i,done.has(i))+'<span>Cage '+(i+1)+'</span>',
   'ztBox'+(done.has(i)?' ztPast':''),'disabled aria-label="Cage '+(i+1)+'"')).join('');
  stage.innerHTML='<div class="ztBook"><div class="ztSheet">'+
    '<div class="ztPage ztBlack" role="group" aria-label="Animals on page 52">'+page52+'</div>'+
    '<div class="ztPage ztWhite" role="group" aria-label="Cages on page 51" aria-hidden="true">'+page51+'</div>'+
   '</div></div><div class="ztTurn"><span class="ztSide">Page 52</span>'+
    button('flip',0,icon('undo')+'Flip to 51','bigbtn blue')+'</div>'
 }
 function instruction(){
  if(flip)return open?'Pilih sangkar yang betul. Selak semula halaman jika perlu.':'Cari gambar berbingkai kuning. Kira haiwan dan selak halaman untuk mencari sangkarnya.';
  return open?'Lihat haiwan itu dan pilih jawapan. Sebut jawapan kamu.':'Teka dahulu. Tekan gambar sangkar untuk menyuluhnya.'
 }
 function draw(){
  const i=order[turn];
  if(flip)sheets(i);else spotlight(i);
  const prompt=flip?'Which cage?':ask(i,i+1);
  const choices=flip?'':'<div class="ztPicks">'+answers(i).map((v,j)=>button('pick',j,v,'ztAnswer','disabled')).join('')+'</div>';
  work.innerHTML='<div class="ztHead"><span class="cPart">'+(turn+1)+' / 6</span>'+(flip?'Flip and match':'Find the hidden animals')+'</div>'+
   '<h2 tabindex="-1">'+(flip?'<span>'+model(i)+'</span>':'')+prompt+'</h2>'+cm(instruction())+
   '<div class="ztTools">'+button('voice',0,icon('sound')+'Listen','sayBtn')+button('voice',1,icon('slow')+'Slow','sayBtn')+button('hint',0,'Hint')+'</div>'+
   choices+'<div class="ztNote" role="status"></div><div class="ztNext"></div>'
 }
 function showPage(i){
  open=!open;
  $('.translation',work).textContent=instruction();
  if(flip){
   // Keep the two views in the same spot so pupils can track the change of side.
   const key=get('flip');
   key.innerHTML=icon('undo')+(open?'Flip to 52':'Flip to 51');
   $('.ztSide',stage).textContent=open?'Page 51':'Page 52';
   $('.ztBlack',stage).setAttribute('aria-hidden',String(open));
   $('.ztWhite',stage).setAttribute('aria-hidden',String(!open));
   $$('[data-torch=name]',stage).forEach(b=>b.disabled=open);
  }else{
   const lamp=get('light');lamp.disabled=true;lamp.classList.remove('ztBeam','ztClue');
   lamp.setAttribute('aria-label','Cage '+(i+1)+' · '+names[i]);
   $('.ztLabel',stage).innerHTML=sayTile(names[i],names[i],'ztSay')
  }
  stage.classList.toggle('ztOpen',open);
  $$('[data-torch=pick]',root).forEach(b=>b.disabled=!open);
  speak(voice(i),1,get('voice'));
  if(!flip){
   $('.ztNote',work).textContent='';
   get('pick').focus({preventScroll:true});
   if($('.ztPicks',root).getBoundingClientRect().bottom>innerHeight-8)$('.ztPicks',root).scrollIntoView({block:'nearest'})
  }else if(open&&get('flip').matches(':focus-visible'))get('pick').focus({preventScroll:true})
 }
 function help(i,wrong){
  const note=$('.ztNote',work),status=wrong?'Try again. ':'';
  if(wrong)wrong.classList.add('ztMiss');
  let en,bm;
  if(flip){
   const mid=i%3===1,left=i%3===0;
   en=mid?'The middle stays in the middle.':left?'Right moves to the left.':'Left moves to the right.';
   bm=(i<3?'Baris atas. ':'Baris bawah. ')+(mid?'Gambar di tengah kekal di tengah.':left?'Gambar di kanan beralih ke kiri.':'Gambar di kiri beralih ke kanan.');
   get('pick',i).classList.add('ztClue');
  }else if(!open){
   en='Tap the cage first.';bm='Tekan sangkar untuk melihat haiwan yang tersembunyi.';
   get('light').classList.add('ztClue')
  }else{
   en=model(i);bm='Gambar menunjukkan '+(i<3?'seekor ':'dua ekor ')+ms[i]+'. Adakah haiwan itu sama dengan yang ditanya?';
  }
  note.innerHTML=caption(status+en,bm);
  speak(flip||open?model(i):voice(i),.73)
 }
 function finish(i,el){
  solved=true;done.add(i);
  $$('[data-torch=pick],[data-torch=hint],[data-torch=flip]',root).forEach(b=>b.disabled=true);
  el.classList.remove('ztClue');el.classList.add('ztPast');
  if(flip){
   el.innerHTML=face(i,true)+'<span>Cage '+(i+1)+'</span>';
   el.setAttribute('aria-label','Cage '+(i+1)+' · '+names[i]);
   $('.ztTurn',stage).innerHTML=sayTile('Cage '+oneNums[i], 'Cage '+(i+1),'ztSay')
  }
  $('.translation',work).textContent='Baca ayat jawapan kepada rakan.';
  const note=$('.ztNote',work),line=flip?'Cage '+(i+1):answers(i)[keyFor(i)];
  note.className='ztNote ztGood';
  note.innerHTML='<strong>'+icon('check')+line+'</strong>'+sayTile(model(i),model(i),'ztSay');
  speak(flip?model(i):line);
  if(done.size===6){classWin();return}
  $('.ztNext',work).innerHTML=button('next',0,'Next →','bigbtn blue');
  const next=get('next');next.focus({preventScroll:true});
  if(next.getBoundingClientRect().bottom>innerHeight-8)next.scrollIntoView({block:'nearest'})
 }
 root.addEventListener('click',e=>{
  const el=e.target.closest('[data-torch]');
  if(!el||el.disabled||!root.contains(el))return;
  const cmd=el.dataset.torch,idx=Number(el.dataset.i),i=order[turn];
  if(cmd==='voice'){speak(voice(i),idx?.73:1,el);return}
  if(cmd==='name'){speak(animals[idx],1,el);return}
  if(!active)return;
  if(cmd==='next'&&solved&&turn<5){
   stopVoice();turn++;solved=false;open=false;stage.classList.remove('ztOpen');draw();
   (flip?get('flip'):get('light')).focus({preventScroll:true});
   if(root.getBoundingClientRect().top<60)root.scrollIntoView({block:'start'});
   return
  }
  if(solved)return;
  if(cmd==='flip'||cmd==='light'||cmd==='tap'){showPage(i);return}
  $$('.ztMiss',root).forEach(b=>b.classList.remove('ztMiss'));
  if(cmd==='hint'){help(i);return}
  if(cmd==='pick'&&open){
   if(idx!==keyFor(i)){help(i,el);return}
   finish(i,el)
  }
 });
 draw()
}
