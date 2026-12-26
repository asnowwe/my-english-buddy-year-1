'use strict';
// Pages 68 and 75. Only a completed six-turn game contributes to the page star.
function moveGame7(){
 const zone=cZone();
 zone.innerHTML='<div class="mg7">'+cTitle(cb().play)+'<div class="mg7Play"></div></div>';
 const game=$('.mg7Play',zone);
 const key=(k,i,text,css='lite',extra='')=>'<button type="button" data-move7="'+k+'" data-i="'+i+'" class="'+css+'" '+extra+'>'+text+'</button>';
 const get=(k,i=0)=>$('[data-move7="'+k+'"][data-i="'+i+'"]',game);
 const all=k=>$$('[data-move7="'+k+'"]',game);
 const onTap=fn=>game.onclick=e=>{
  const b=e.target.closest('[data-move7]');
  if(b&&!b.disabled&&game.isConnected&&game.contains(b))fn(b.dataset.move7,+b.dataset.i,b)
 };
 const help=()=>'<div class="cControl mg7Help">'+key('listen',0,icon('sound')+'Listen','sayBtn')+key('slow',0,icon('slow')+'Slow','sayBtn')+key('hint',0,'Hint')+'</div>';
 const voice=(k,s,b)=>speak(s,k==='slow'?.73:1,b);
 const player=(turn,other=false)=>'AB'[(turn+Number(other))%2];
 const progress=(turn,count)=>'<div class="mg7Top"><b class="mg7P'+player(turn)+'">'+player(turn)+'’s turn</b>'+
  '<span class="mg7Dots" aria-hidden="true">'+Array.from({length:6},(_,i)=>i<count?'<i>✓</i>':'<i></i>').join('')+'</span><span class="cPart">'+count+' / 6</span></div>';
 const show=(el,focusable=el)=>{
  if(modal.open||document.hidden)return;
  focusable.focus({preventScroll:true});
  if(el.getBoundingClientRect().top<header.offsetHeight+2||el.getBoundingClientRect().bottom>innerHeight-4)el.scrollIntoView({block:'nearest'})
 };
 const report=(el,msg,bm,kind='')=>{
  el.className='mg7Note '+kind;
  el.innerHTML=msg+(bm?cm(bm):'')
 };
 const again=(rows,picture)=>{
  game.innerHTML='<h3>6 / 6 · Say it again</h3>'+cm('Tekan gambar untuk mendengar dan ikut sebut sekali lagi.')+
   '<div class="mg7Again">'+rows.map((s,i)=>key('again',i,picture(i)+'<span>'+s+icon('sound')+'</span>','mg7Card')).join('')+'</div>';
  onTap((k,i,b)=>voice(k,rows[i],b));
  classWin()
 };
 if(cp()===68)robot();else spinner();

 function robot(){
  // The picture key and matching line endpoints use the original 1200-pixel spread.
  const parts=[
   ['ehda','head','kepala',[40,234,488,118,92],'Blue triangle.','Segi tiga biru.',1,0,523,268],
   ['mra','arm','lengan',[40,210,591,37,69],'Above the hand.','Di atas tangan.',3,0,624,231],
   ['gfierns','fingers','jari tangan',[40,201,667,48,43],'On the red hands.','Pada tangan merah.',5,0,691,221],
   ['yee','eye','mata',[40,258,533,29,29],'One black circle.','Satu bulatan hitam.',2,1,549,313],
   ['bdoy','body','badan',[40,247,585,92,79],'Yellow square.','Segi empat sama kuning.',4,1,622,332],
   ['lge','leg','kaki',[40,298,665,43,94],'Below the body.','Di bawah badan.',6,1,717,320]
  ];
  const models=parts.map(([,w],i)=>i===2?'Here are the fingers.':'Here is the '+w+'.');
  const picture=i=>cPhoto(parts[i][3],parts[i][1],'','mg7Pic');
  let turn=0,used=[],phase='spell',hints=0;
  const next=()=>parts[turn][1][used.length];
  const markers=()=>parts.map((p,i)=>{
   const [,w,,,,,label,right,y,x]=p,done=i<turn||phase==='say'&&i===turn;
   const style='top:'+(y-464)*100/300+'%;--reach:'+Math.abs(x-(right?385:199))*100/186+'%';
   return '<div class="mg7Pin '+(right?'mg7Right':'mg7Left')+'" style="'+style+'"><i></i>'+
     key('part',i,done?'✓':label,'mg7Spot'+(done?' mg7Done':''),'aria-label="Spot '+label+' · '+w+'" '+(phase==='match'&&!done?'':'disabled'))+'</div>'
  }).join('');
  function draw(){
   const [mixed]=parts[turn],spell=phase==='spell',say=phase==='say';
   const label=spell?'1 · Make the word':say?'3 · Say it together':'2 · Find the part';
   game.innerHTML=progress(turn+Number(phase==='match'),turn+Number(say))+'<div class="mg7Grid mg7Robot">'+
    '<div class="mg7Frame">'+cPhoto([40,199,464,186,300],'Robot with six parts to find','','mg7Robo')+
    '<div class="mg7Pins">'+markers()+'</div></div>'+
    '<div class="mg7Ask"><h3 tabindex="-1">'+label+'</h3>'+
    (spell?'<p>'+player(turn)+' · Tap the letters.</p>':say?'':'<p>'+player(turn,true)+' · Tap the robot.</p>')+
    '<div class="mg7Slots" aria-live="polite"></div>'+
    (spell?'<div class="mg7Letters">'+[...mixed].map((ch,i)=>key('letter',i,ch,'mg7Card')).join('')+'</div>':'')+
    '<div class="mg7Note" role="status"></div>'+
    (say?'<div class="cControl">'+key('listen',0,icon('sound')+'Listen','sayBtn')+key('slow',0,icon('slow')+'Slow','sayBtn')+'</div>':help())+
    (say?'<div class="cControl">'+key('next',0,'Next word →','bigbtn green')+'</div>':spell?'<div class="cControl">'+key('undo',0,icon('undo')+'Undo')+'</div>':'')+'</div></div>';
   const photo=$('.mg7Robo',game);
   if(phase==='match'){
    photo.classList.add('cTouchable');
    photo.onclick=e=>{
     const b=photo.getBoundingClientRect(),x=Math.abs((e.clientX-b.left)*186/b.width-93),y=(e.clientY-b.top)*300/b.height+464;
     // The same part is accepted on either side of the robot.
     const hit=y<585?(x>=7&&x<=35&&y>532&&y<563?3:x<Math.min(62,(y-464)*.62+8)?0:-1):
       y<662?(x<44?4:x<86?1:-1):y<712&&x>=45?2:x<=45?5:-1;
     if(hit<0){report($('.mg7Note',game),'Tap a numbered spot.','Tekan titik bernombor.');return}
     const target=get('part',hit);
     if(!target.disabled)target.click();else report($('.mg7Note',game),'Already matched. Find '+word+'.','Cari bahagian lain.')
    }
   }
   update()
  }
  function update(){
   const [,word]=parts[turn],spell=phase==='spell',box=$('.mg7Slots',game);
   box.innerHTML=[...word].map((ch,i)=>'<b class="'+(i<used.length?'mg7Full':i===used.length?'mg7Next':'')+'">'+(i<used.length?ch:'')+'</b>').join('');
   if(spell){
    all('letter').forEach((b,i)=>{b.disabled=used.includes(i);b.classList.remove('mg7Hint','mg7Try')});
    get('undo').disabled=!used.length
   }
   const info=$('.mg7Note',game);
   if(phase==='say')report(info,models[turn],'Baca ayat ini bersama rakan.','mg7Good');
   else if(phase==='match')report(info,'Find “'+word+'”.','Tekan titik atau bahagian robot.');
   else report(info,'','')
  }
  function clue(){
   const [,word,bm,,enHint,bmHint]=parts[turn],info=$('.mg7Note',game);
   hints++;
   if(phase==='spell'){
    const ch=next();
    $('.mg7Next',game).textContent=ch;
    if(hints>1)all('letter').filter(b=>b.textContent===ch&&!b.disabled).forEach(b=>b.classList.add('mg7Hint'));
    report(info,hints>1?word:'Find “'+ch+'”.',hints>1?bm:'Cari huruf '+ch+'.','mg7Tip');
    speak(hints>1?word:ch,.75)
   }else{
    const pin=get('part',turn);
    if(hints>1)pin.classList.add('mg7Hint');
    report(info,enHint,bmHint,'mg7Tip');speak(word,.75);
    if(hints>1)show(pin)
   }
  }
  onTap((k,i,b)=>{
   const [mixed,word]=parts[turn],info=$('.mg7Note',game);
   if(k==='listen'||k==='slow'){voice(k,phase==='say'?models[turn]:word,b);return}
   if(!active)return;
   if(k==='hint'){clue();return}
   if(k==='undo'&&phase==='spell'){
    const j=used.pop();hints=0;update();stopVoice();show(get('letter',j));return
   }
   if(k==='letter'&&phase==='spell'){
    if(mixed[i]!==next()){
     b.classList.add('mg7Try');
     report(info,'Try again. Listen or tap Hint.','Cuba lagi. Dengar perkataan atau tekan Hint.','mg7Tip');
     speak(word,.82);return
    }
    hints=0;used.push(i);
    if(used.length===word.length){
     phase='match';draw();speak(word);
     show($('.mg7Frame',game),$('.mg7Ask h3',game))
    }else{
     update();speak(mixed[i]);
     show($('.mg7Letters',game),all('letter').find(el=>!el.disabled))
    }
   }
   if(k==='part'&&phase==='match'){
    if(i!==turn){
     b.classList.add('mg7Try');
     report(info,'That is a different part. Find '+word+'.','Cuba lagi. Cari '+parts[turn][2]+'.','mg7Tip');
     speak(word,.82);return
    }
    hints=0;phase='say';speak(models[turn]);
    if(turn===5){again(models,picture);return}
    draw();show($('.mg7Ask',game),get('next'))
   }
   if(k==='next'&&phase==='say'){
    turn++;used=[];phase='spell';draw();speak(parts[turn][1],1,get('listen'));show($('.mg7Ask',game),get('letter'))
   }
  });
  draw()
 }
 function spinner(){
  // Read the book clockwise from pink. Sector centres are 30°, 90°,… from the top.
  const rows=[
   ['Skip','lompat tali',[918,203,96,157],'Turn two pretend handles.','Pusingkan dua pemegang tali bayangan.'],
   ['Touch your toes','sentuh jari kaki',[1026,370,93,101],'Point to the toes in the picture.','Tunjuk jari kaki dalam gambar.'],
   ['Run','lari',[938,485,88,147],'Run two fingers along the desk.','Gerakkan dua jari seperti berlari di atas meja.'],
   ['Stretch','regang',[815,480,63,171],'Open your hand and spread your fingers.','Buka tapak tangan dan regangkan jari.'],
   ['Jump','lompat',[684,353,98,152],'Make two fingers jump.','Lompat dengan dua jari.'],
   ['Stand on one leg','berdiri sebelah kaki',[788,200,78,157],'Stand one finger on the desk.','Tegakkan satu jari di atas meja.']
  ];
  const ids=rows.map((_,i)=>i),order=shuffle(ids);
  const models=rows.map(([s])=>s+'.');
  const photo=i=>cPhoto([43,...rows[i][2]],rows[i][0],'','mg7Pic');
  let turn=0,phase='ready';
  const selected=()=>order[turn];
  const q=()=>'Can you '+rows[selected()][0].toLowerCase()+'?';
  const sentence=(no=false)=>(no?'I can’t ':'I can ')+rows[selected()][0].toLowerCase().replace('your','my')+'.';
  const answer=['Yes, I can.','No, I can’t.'];
  game.innerHTML='<div class="mg7Score"></div><div class="mg7Grid mg7Spin">'+
   '<div class="mg7Disc"><div class="mg7Cut">'+cPhoto([43,655,167,502,514],'Action Spinner with six actions','','mg7Wheel')+'</div>'+
   '<span class="mg7Pointer" aria-hidden="true"></span>'+key('spin',0,'Spin','mg7Button','aria-label="Spin the wheel"')+
   '</div><div class="mg7Ask" aria-live="polite"></div></div>';
  const wheel=$('.mg7Wheel',game),panel=$('.mg7Ask',game);
  function ready(){
   phase='ready';
   get('spin').disabled=false;
   wheel.style.transform='';delete wheel.dataset.action;
   $('.mg7Score',game).innerHTML=progress(turn,turn);
   panel.innerHTML='<h3>'+player(turn)+' · Spin the wheel</h3><p>'+player(turn,true)+' · Watch the arrow.</p>'+
    '<div class="mg7Strip">'+ids.map(i=>'<span class="'+(order.indexOf(i)<turn?'mg7Used':'')+'">'+photo(i)+'</span>').join('')+'</div>'+
    '<p>Stay in your space. You can point or use your fingers.</p>'+cm('Kekal di tempat sendiri. Kamu juga boleh duduk, tunjuk gambar atau guna jari.')
  }
  function land(){
   if(!game.isConnected||!active||phase!=='spin')return;
   phase='pick';
   const i=selected(),pair=shuffle([i,shuffle(ids.filter(n=>n!==i))[0]]);
   panel.innerHTML='<h3 tabindex="-1">Which action?</h3><div class="mg7Stop">'+photo(i)+'</div>'+
    '<div class="mg7Picks">'+pair.map(n=>key('pick',n,rows[n][0],'mg7Card')).join('')+'</div>'+
    help()+'<div role="status" class="mg7Note"></div>';
   show(panel,$('h3',panel));
   if(!modal.open&&!document.hidden)speak(models[i],1,get('listen'))
  }
  function spin(){
   phase='spin';stopVoice();get('spin').disabled=true;
   const i=selected(),angle=1080-30-60*i;
   wheel.dataset.action=String(i);
   panel.innerHTML='<h3>Watch the arrow!</h3>'+cm('Lihat tempat anak panah berhenti.');
   show($('.mg7Disc',game),panel);
   wheel.style.transform='rotate('+angle+'deg)';
   if(!wheel.animate||matchMedia('(prefers-reduced-motion: reduce)').matches){land();return}
   const motion=wheel.animate([{transform:'rotate(0deg)'},{transform:wheel.style.transform}],{duration:1550,easing:'cubic-bezier(.18,.68,.19,1)'});
   motion.onfinish=motion.oncancel=land
  }
  function act(){
   const i=selected(),[name,,,hint,bm]=rows[i];
   phase='talk';
   panel.innerHTML='<div class="mg7Action">'+photo(i)+'<div><h3 tabindex="-1">'+name+'</h3><p>'+hint+'</p>'+cm(bm)+'</div></div>'+
    '<div class="mg7Dialog">'+key('model',0,player(turn)+' · '+q()+icon('sound'),'mg7Card')+
    '<div class="mg7Picks">'+answer.map((s,n)=>key('reply',n,s,'mg7Card','aria-pressed="false"')).join('')+'</div></div>'+
    '<p>'+player(turn,true)+' · Point or act. Give your own answer.</p>'+cm('Tunjuk atau buat aksi. Jawab sendiri. Kedua-dua jawapan diterima.')+
    key('example',0,icon('sound')+sentence(),'lite')+
    '<div class="cControl">'+key('confirm',0,icon('check')+'We tried it!','bigbtn green')+'</div>';
   show(panel,$('h3',panel));speak(q(),1,get('model'))
  }
  onTap((k,n,b)=>{
   if(!active)return;
   const i=selected();
   if(k==='spin'&&phase==='ready'){spin();return}
   if(phase==='pick'){
    if(k==='listen'||k==='slow'){voice(k,models[i],b);return}
    const info=$('.mg7Note',game);
    if(k==='hint'){
     get('pick',i).classList.add('mg7Hint');
     report(info,models[i],rows[i][1],'mg7Tip');
     speak(models[i],.73)
    }
    if(k==='pick'){
     if(n===i){act();return}
     b.classList.add('mg7Try');
     report(info,'Listen and try again.','Dengar dan cuba lagi.','mg7Tip');speak(models[i],.8)
    }
    return
   }
   if(phase!=='talk')return;
   if(k==='model')speak(q(),1,b);
   if(k==='example')speak(sentence(get('reply',1).ariaPressed==='true'),.82,b);
   if(k==='reply'){
    all('reply').forEach((el,j)=>el.ariaPressed=String(j===n));
    get('example').innerHTML=icon('sound')+sentence(n===1);
    speak(answer[n],1,b)
   }
   if(k==='confirm'){
    stopVoice();turn++;
    if(turn===6){again(models,photo);return}
    ready();show($('.mg7Disc',game),get('spin'))
   }
  });
  ready()
 }
}
