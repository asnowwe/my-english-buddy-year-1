'use strict';
// Page 63. Only the four menu indices travel to the speaking step.
// Drawings stay in this activity. No message or pupil data is sent.
const sandwichMenu6=['lettuce','tomatoes','pineapple','onion','corn','egg','chicken'];
const sandwichWriters6=['Jon','Ming','Ana','Rani'];
function foodRole(){
 const {to,from,items}=session.sandwich6;
 const words=items.map(i=>sandwichMenu6[i]).join(' and ');
 return ['My note',[37,1016,153,149,170],['Hi, '+sandwichWriters6[to]+'.','I have a sandwich at school today.',
  'I’ve got '+words+' in my sandwich.','It’s yummy.','Your friend,',sandwichWriters6[from]],['1','2','3','4','5','6']]
}
function foodGame(){
 const zone=cZone();
 zone.innerHTML='<div class="meal6">'+cTitle(cb().play)+'<div class="m6Game"></div></div>';
 const root=$('.m6Game',zone);
 const key=(k,i,body,css='lite',attrs='')=>'<button type="button" data-food-game="'+k+'" data-i="'+i+'" class="'+css+'" '+attrs+'>'+body+'</button>';
 const get=(k,i=0)=>$('[data-food-game="'+k+'"][data-i="'+i+'"]',root);
 const all=k=>$$('[data-food-game="'+k+'"]',root);
 const focus=el=>{
  el.focus({preventScroll:true});
  const rect=el.getBoundingClientRect();
  if(rect.top<$('#header').offsetHeight+4||rect.bottom>innerHeight-8)el.scrollIntoView({block:'nearest'})
 };
 const listen=()=>key('listen',0,icon('sound')+'Listen','sayBtn')+key('slow',0,icon('slow')+'Slow','sayBtn');
 const onTap=fn=>root.onclick=e=>{
  const el=e.target.closest('[data-food-game]');
  if(!el||el.disabled||!root.contains(el)||!root.isConnected)return;
  fn(el.dataset.foodGame,+el.dataset.i,el)
 };
 const ui={root,key,get,all,focus,listen,onTap};
 if(cp()===63)makeSandwich6(ui);
 else rollDice6(ui,cp()===64)
}
function makeSandwich6({root,key,get,all,focus,listen,onTap}){
 const menu=sandwichMenu6,names=sandwichWriters6;
 const photos=[[36,653,664,101,68],[36,55,135,99,70],[36,245,104,49,91],null,[34,947,595,58,82],[33,616,662,65,56],[37,234,282,42,35]];
 const faces=[[44,111,92,99],[184,101,101,98],[324,119,93,104],[463,112,108,102]];
 const ms=['daun salad','tomato','nanas','bawang','jagung','telur','ayam'];
 const pic=i=>photos[i]?cPhoto(photos[i],'','','m6Photo'):'<span class="m6Onion"></span>';
 const rows=(kind,title)=>'<div class="m6Names" role="group" aria-label="'+title+'"><b>'+title+'</b>'+
  names.map((a,i)=>key(kind,i,cPhoto([37,...faces[i]],'','','m6Who')+a,'m6Choice','aria-pressed="false"')).join('')+'</div>';
 let items=[],to=-1,from=-1,gaps=0;
 const sample=()=>'I’ve got '+items.map(i=>menu[i]).join(' and ')+' in my sandwich.';
 root.innerHTML='<section class="m6Make"><div class="m6Tray"><h3>1 · Pick two fillings</h3><div class="m6Menu">'+
  menu.map((a,i)=>key('fill',i,'<span class="m6Thumb">'+pic(i)+'</span><span>'+a+'</span><b></b>','m6Choice','aria-pressed="false"')).join('')+
  '</div><div class="m6List" role="status"></div></div><div class="m6Draw"><h3>2 · Draw here or on paper</h3>'+
  '<div class="m6Preview" aria-hidden="true"></div><div class="m6Pad"><span>Draw your sandwich</span><canvas width="900" height="380" aria-label="Draw a sandwich here or on paper"></canvas></div>'+
  '<div class="m6Palette" role="group" aria-label="Pencils"></div><div class="cControl">'+key('undo',0,icon('undo')+'Undo','lite','disabled')+key('clear',0,'Clear','lite','disabled')+'</div></div></section>'+
  '<div class="cControl m6Move">'+key('note',0,'Write my note →','bigbtn blue','disabled')+'</div><section class="m6Write" hidden></section>';
 const edit=$('.m6Make',root),write=$('.m6Write',root);
 const sketch=sandwichSketch6({root,key,get,all});
 function update(){
  all('fill').forEach((b,i)=>{
   const n=items.indexOf(i);
   b.ariaPressed=String(n>=0);b.disabled=n<0&&items.length===2;
   $('b',b).textContent=n>=0?'✓':''
  });
  get('note').disabled=items.length<2;
  $('.m6List',root).innerHTML='<strong>'+items.length+' / 2</strong> '+
   (items.length===2?'Tap ✓ to change.':items.length===1?'Choose one more.':'Tap a picture.')+
   cm(items.length?items.map(i=>ms[i]).join(' + '):'Tekan dua gambar inti pilihan kamu.');
  $('.m6Preview',root).innerHTML='<i></i>'+items.map(i=>'<b class="m6Layer'+i+'"></b>').join('')+'<i></i>'
 }
 function openNote(){
  edit.hidden=get('note').parentNode.hidden=true;write.hidden=false;
  gaps=0;
  const distractors=shuffle(menu.map((_,i)=>i).filter(i=>!items.includes(i))).slice(0,2);
  write.innerHTML='<h3 tabindex="-1">3 · Choose a friend and a writer</h3>'+cm('Pilih nama penerima dan penulis yang berbeza. Kemudian tekan dua perkataan mengikut nombor gambar.')+
   '<div class="m6WriteGrid"><div>'+rows('to','To')+rows('from','From')+
   '<h3>4 · Find your fillings</h3><div class="m6Clues">'+items.map((i,n)=>'<span><b>'+(n+1)+'</b>'+pic(i)+'</span>').join('')+'</div>'+
   '<div class="m6Words">'+shuffle([...items,...distractors]).map(i=>key('word',i,menu[i],'m6Choice')).join('')+'</div>'+
   '<div class="cControl">'+key('hint',0,'Hint')+key('edit',0,icon('undo')+'Change fillings')+'</div></div>'+
   '<div class="m6Paper"><h3>5 · Read to a friend</h3><div class="m6Note" aria-live="polite"></div>'+
   '<div class="m6Help" role="status"></div><div class="cControl">'+listen()+'</div><div class="cControl">'+
   key('share',0,icon('check')+'I read it!','bigbtn green')+'</div></div></div>';
  sync();focus($('h3',write))
 }
 function sync(){
  const ready=gaps===2&&to>=0&&from>=0;
  for(const name of ['to','from'])all(name).forEach((b,i)=>{
   b.disabled=i===(name==='to'?from:to);
   b.ariaPressed=String(i===(name==='to'?to:from))
  });
  const gap=idx=>'<b>'+(idx<gaps?menu[items[idx]]:'('+Number(idx+1)+') ___')+'</b>';
  $('.m6Note',write).innerHTML='Hi <b>'+(names[to]||'___')+'</b>,<br>I have a sandwich at school today.<br>I’ve got '+gap(0)+' and '+gap(1)+' in my sandwich.<br>It’s yummy.<br><span>Your friend,</span><br><b>'+(names[from]||'___')+'</b>';
  all('word').forEach(b=>{
   const done=items.slice(0,gaps).includes(+b.dataset.i);
   b.disabled=done||gaps===2;b.classList.toggle('m6Yes',done);b.classList.remove('m6Hint')
  });
  $('.m6Help',write).textContent=to<0?'Who is the note for?':from<0?'Who wrote it?':gaps<2?'Find picture '+(gaps+1)+'.':'Read your note aloud.';
  get('hint').disabled=gaps===2;
  get('listen').disabled=get('slow').disabled=gaps!==2;
  get('share').disabled=!ready
 }
 onTap((k,i,b)=>{
  if(k==='listen'||k==='slow'){speak(sample(),k==='slow'?.73:1,b);return}
  if(!active)return;
  if(k==='fill'){
   if(items.includes(i))items=items.filter(n=>n!==i);
   else if(items.length<2){items.push(i);items.sort((a,b)=>a-b);speak(menu[i],1,b)}
   update()
  }
  if(k==='note'&&items.length===2){stopVoice();openNote()}
  if(k==='edit'){
   stopVoice();edit.hidden=get('note').parentNode.hidden=false;write.hidden=true;focus(get('fill',items[0]))
  }
  if(k==='to'||k==='from'){
   if(k==='to')to=i;else from=i;
   sync();speak(k==='to'?'Hi, '+names[i]+'.':names[i],1,b)
  }
  if((k==='word'||k==='hint')&&gaps<2){
   const need=items[gaps];
   if(k==='hint'||i!==need){
    const hint=k==='hint';
    $('.m6Help',write).innerHTML=(hint?'':'Try again. ')+'Picture '+(gaps+1)+' · '+menu[need]+cm('Cari '+ms[need]+'.');
    get('word',need).classList.add('m6Hint');speak(menu[need],.75);return
   }
   gaps++;sync();speak(gaps===2?sample():menu[i]);
   if(gaps===2&&to>=0&&from>=0)focus(get('listen'))
  }
  if(k==='share'&&gaps===2&&to>=0&&from>=0&&from!==to){
   session.sandwich6={items:[...items],to,from};
   for(const cmd of ['to','from','edit','share'])all(cmd).forEach(el=>el.disabled=true);
   classWin()
  }
  if(['ink','undo','clear'].includes(k))sketch(k,i)
 });
 update()
}
function sandwichSketch6({root,key,get,all}){
 const colours=[['Brown','#8e4626'],['Red','#dd3148'],['Orange','#f18c14'],['Yellow','#f4c316'],['Green','#158552'],['Purple','#8549b9']];
 const canvas=$('canvas',root),ctx=canvas.getContext('2d'),history=[];
 let ink=0,pen=null;
 $('.m6Palette',root).innerHTML=colours.map(([name,col],i)=>key('ink',i,'<i style="background:'+col+'"></i>','m6Ink','aria-label="'+name+'" aria-pressed="'+(i===0)+'"')).join('');
 function point(e){
  const box=canvas.getBoundingClientRect();
  return [(e.clientX-box.left)*canvas.width/box.width,(e.clientY-box.top)*canvas.height/box.height]
 }
 function stroke(a,b,i){
  ctx.beginPath();ctx.lineWidth=11;ctx.lineCap='round';ctx.strokeStyle=colours[i][1];
  if(a===b){ctx.fillStyle=ctx.strokeStyle;ctx.arc(...a,ctx.lineWidth/2,0,Math.PI*2);ctx.fill();return}
  ctx.moveTo(...a);ctx.lineTo(...b);ctx.stroke()
 }
 function state(){
  $('.m6Pad span',root).hidden=!!history.length;
  get('undo').disabled=get('clear').disabled=!history.length||!!pen
 }
 canvas.onpointerdown=e=>{
  if(!active||pen||e.button!==0)return;
  e.preventDefault();
  if(e.isTrusted)canvas.setPointerCapture(e.pointerId);
  const p=point(e);
  pen={id:e.pointerId,ink,points:[p]};history.push(pen);stroke(p,p,ink);state()
 };
 canvas.onpointermove=e=>{
  if(!active||pen?.id!==e.pointerId)return;
  const p=point(e);stroke(pen.points.at(-1),p,pen.ink);pen.points.push(p)
 };
 canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=e=>{
  if(pen?.id===e.pointerId){pen=null;state()}
 };
 return (k,i)=>{
  if(k==='ink'){ink=i;all('ink').forEach((b,j)=>b.ariaPressed=String(i===j));return}
  if(pen)return;
  if(k==='undo')history.pop();else history.length=0;
  ctx.clearRect(0,0,canvas.width,canvas.height);
  for(const line of history)line.points.forEach((p,k)=>stroke(line.points[k-1]||p,p,line.ink));
  state()
 }
}
// Pages 64–65. Shuffle once per game so both partners cover all six tasks.
function rollDice6({root,key,get,focus,listen,onTap},animal){
 const animals=[
  ['Fly like a bird.',[352,324,132,63],'Flap your arms.','Kepakkan tangan seperti sayap burung.'],
  ['Swim like a fish.',[350,391,160,64],'Move your hands like fins.','Gerakkan tangan seperti sirip ikan.'],
  ['Roar like a lion.',[387,458,114,65],'Show your claws. Roar softly.','Tunjukkan kuku singa dan mengaum perlahan.'],
  ['Hop like a rabbit.',[361,526,137,64],'Make two ears. Hop on the spot.','Buat telinga arnab dan lompat setempat.'],
  ['Slither like a snake.',[369,595,144,64],'Move your arm in a wave.','Gerakkan tangan beralun seperti ular.'],
  ['Run fast like a horse.',[395,666,130,61],'Run on the spot.','Lari setempat seperti kuda.']
 ];
 const meals=[
  ['An apple and a banana.',[985,323,129,63],'Say both foods.','Sebut kedua-dua nama buah.'],
  ['Do you like pizza?',[1006,393,103,58],'Ask your friend. Listen to the answer.','Tanya rakan. Dengar dan pilih jawapannya.',['Yes, I do.','No, I don’t.']],
  ['I like ___ .',[1019,459,59,63],'Choose a food or say your own word.','Pilih makanan yang disukai atau sebut pilihan sendiri.'],
  ['I don’t like ___ .',[1018,526,66,65],'Choose a food or say your own word.','Pilih makanan yang tidak disukai atau sebut pilihan sendiri.'],
  ['Have we got any eggs?',[1030,595,94,63],'Ask your friend. Pretend you are at home.','Bayangkan kamu di rumah. Tanya rakan dan pilih jawapannya.',['Yes, we have.','No, we haven’t.']],
  ['A sandwich and an apple.',[1001,669,136,55],'Point and say both foods.','Tunjuk dan sebut kedua-dua nama makanan.']
 ];
 const prompts=animal?animals:meals,foods=['rice','eggs','pizza','salad'];
 const order=shuffle([0,1,2,3,4,5]),recap=prompts.map(row=>row[0]);
 const die=n=>'<span class="m6Die" aria-hidden="true">'+[5,19,159,1379,13579,134679][n].toString().split('').map(v=>'<i style="grid-area:'+(Math.floor((v-1)/3)+1)+'/'+((v-1)%3+1)+'"></i>').join('')+'</span>';
 const photo=(n,alt='')=>cPhoto([38,...prompts[n][1]],alt,'','m6TaskPic');
 const student=()=>'AB'[turn%2],partner=()=>'BA'[turn%2];
 let turn=0,rolling=false,choice=-1;
 const number=()=>order[turn];
 const open=()=>!animal&&[2,3].includes(number());
 const picks=()=>open()?[...foods,'My own word']:prompts[number()][4]||[];
 const sentence=(idx=choice)=>{
  const text=prompts[number()][0];
  return open()?text.replace('___ ',foods[idx]||foods[number()===2?0:2]):text
 };
 const play=()=>!animal&&prompts[number()][4]&&choice>=0?picks()[choice]:sentence();
 const track=()=>'<div class="m6Track" role="list" aria-label="Dice progress">'+order.map((_,i)=>{
  const seen=order.indexOf(i)<turn,now=rolling&&number()===i;
  return '<span role="listitem" class="'+(seen?'m6Passed':now?'m6Now':'')+'" aria-label="'+(i+1)+(seen?' done':now?' now':'')+'">'+die(i)+(seen?'<b>✓</b>':'')+'</span>'
 }).join('')+'</div>';
 function draw(move){
  if(turn===6){
   root.innerHTML='<h3>6 / 6 · Read again</h3>'+cm('Tekan gambar dan ikut sebut sekali lagi.')+
    '<div class="m6Recap">'+prompts.map((row,i)=>key('again',i,photo(i)+'<span>'+(recap[i].includes('___')?'<small>Example</small>':'')+recap[i].replace('___ ',foods[i===2?0:2])+icon('sound')+'</span>','m6Choice')).join('')+'</div>';
   classWin();return
  }
  const i=number(),[text,,hint,bm]=prompts[i];
  const picture=rolling?photo(i):'';
  const ready='<div class="m6Ready"><h3>'+student()+' · Roll the dice</h3><p>Look at the number.</p><p>'+(animal?'Say it and do the action.':'Do the food task.')+'</p>'+
    cm('Setiap nombor muncul sekali. Rakan '+partner()+' akan menyemak giliran ini.')+key('roll',0,'Roll the dice','bigbtn blue')+'</div>';
  const action='<div class="m6Task" tabindex="-1"><h3>'+text+'</h3>'+
   '<p>'+(animal?'Say it. Do the action.':hint)+'</p>'+cm(animal?'Sebut dan buat aksi. Rakan ikut dan sebut nama haiwan.':bm)+
   '<div class="cControl">'+listen()+key('hint',0,'Hint')+'</div>'+
   '<div class="m6Picks">'+picks().map((w,k)=>key('pick',k,w,'m6Choice','aria-pressed="false"')).join('')+'</div>'+
   '<div class="m6Help" role="status"></div><div class="cControl">'+key('confirm',0,icon('check')+partner()+' · I checked!','bigbtn green',picks().length?'disabled':'')+'</div></div>';
  root.innerHTML='<div class="m6Top"><span class="m6Player m6P'+student()+'">'+student()+'’s turn</span>'+track()+'<span class="cPart">'+turn+' / 6</span></div>'+
    '<div class="m6Board"><div class="m6Stage'+(rolling?' m6Roll':'')+'">'+
    '<div class="m6Hero" aria-label="'+(rolling?'Number '+(i+1):'Ready')+'">'+(rolling?die(i):'<strong>?</strong>')+'</div>'+
    (rolling?'<div class="m6Image">'+picture+'</div><b class="m6Number">'+(i+1)+'</b>':'<div class="m6Examples">'+[0,1,2,3,4,5].map(j=>photo(j)).join('')+'</div>')+
    '</div>'+(rolling?action:ready)+'</div>';
  if(move){
   focus(rolling?$('.m6Task',root):get('roll'));
   const panel=$('.m6Board',root);if(panel.getBoundingClientRect().top<$('#header').offsetHeight)panel.scrollIntoView({block:'start'})
  }
 }
 function hint(){
  const [,,en,bm]=prompts[number()];
  let msg=animal?en:open()?'Try “'+sentence()+'”':picks().length?'Ask first. Either answer is fine.':sentence();
  $('.m6Help',root).innerHTML=msg+(animal?cm(bm):'');
  speak(sentence(),.73)
 }
 function choose(k){
  choice=k;
  $$('.m6Picks button',root).forEach((el,n)=>el.ariaPressed=String(n===choice));
  const own=open()&&choice===foods.length;
  $('.m6Help',root).textContent=own?'Say your own food aloud.':play();
  get('confirm').disabled=false;
  if(own)stopVoice();else speak(play(),1,get('pick',choice))
 }
 onTap((k,i,b)=>{
  if(k==='again'){
   const model=recap[i].replace('___ ',foods[i===2?0:2]);speak(model,1,b);return
  }
  if(!active||turn===6)return;
  if(k==='roll'&&!rolling){
   rolling=true;choice=-1;draw(true);
   if(!open())speak(sentence(),1,get('listen'));else stopVoice();
   return
  }
  if(!rolling)return;
  if(k==='hint')hint();
  if(k==='listen'||k==='slow')speak(sentence(),k==='slow'?.73:1,b);
  if(k==='pick')choose(i);
  if(k==='confirm'&&(!picks().length||choice>=0)){
   if(open()&&choice!==foods.length)recap[number()]=sentence();
   stopVoice();turn++;rolling=false;draw(true)
  }
 });
 draw(false)
}
