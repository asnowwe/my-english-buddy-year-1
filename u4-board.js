'use strict';
// Page 41. The board, player counters and word buttons share the printed grid.
function u4Board(){
 const board=[26,664,111,484,570],moves={3:9,12:18,14:7};
 // Textbook groups, missing group and distractor. Never split a digraph.
 const words={
  1:['g-e-t',0,'f'],2:['r-u-n',1,'e'],4:['l-o-ck',2,'oo'],
  6:['d-oo-r',1,'ea'],7:['p-e-n',1,'o'],8:['b-l-o-ck-s',3,'sh'],
  10:['b-e-d',2,'p'],11:['u-p',1,'k'],13:['r-ea-d',1,'oo'],
  15:['r-e-s-t',2,'c'],16:['r-o-ck',2,'oo'],17:['b-a-ck',2,'ea']
 };
 const squares=Object.keys(words).map(Number);
 const word=n=>words[n][0].replaceAll('-','');
 const drawn=[],pos=[0,0];
 let teams=false,turn=0,roll=0,landing=0,target=0,phase='roll';
 const space=n=>n===0?'Start':n===19?'End':'Square '+n;
 const label=i=>teams?'Team '+'AB'[i]:'Partners';
 const button=(key,html,css='lite',i=0,attr='')=>'<button type="button" class="'+css+'" data-u4board="'+key+'" data-i="'+i+'" '+attr+'>'+html+'</button>';
 const die=n=>'<span class="fdDie" aria-hidden="true">'+[0,1,2,3,4,5,6,7,8].map(i=>'<i'+(['','4','08','048','0268','02468','023568'][n].includes(i)?' class="fdPip"':'')+'></i>').join('')+'</span>';
 function at(n){
  const row=Math.floor(n/4),col=row%2?3-n%4:n%4;
  return 'left:'+(677-board[1]+col*114.7)*100/board[3]+'%;top:'+(122-board[2]+(4-row)*109)*100/board[4]+'%'
 }
 const map=Array.from({length:20},(_,n)=>{
  const attr='style="'+at(n)+'"';
  if(!words[n])return '<span class="fdCell" '+attr+'></span>';
  return button('sound','','fdCell',n,attr+' aria-label="Square '+n+' · '+word(n)+'"')
 }).join('')+'<b class="fdPin fdBlue" aria-hidden="true"></b><b class="fdPin fdPink" aria-hidden="true" hidden>B</b>';
 const zone=cZone();
 zone.innerHTML='<div class="fdBoard cSplit"><div class="fdSide">'+
  cPhoto(board,'Word game on page 41. Start at the bottom left and follow the numbers to End.',map,'fdMap')+
  '<div class="fdPreview" role="status">Tap any word to hear it.</div></div><div class="fdWork" aria-live="polite"></div></div>';
 const root=$('.fdBoard',zone),panel=$('.fdWork',root),tiles=$$('.fdCell',root),preview=$('.fdPreview',root);
 function markers(){
  tiles.forEach((el,n)=>el.classList.toggle('fdHere',n===pos[turn]));
  $$('.fdPin',root).forEach((pin,i)=>{
   const n=pos[i];
   pin.hidden=i===1&&!teams;
   pin.innerHTML=teams?'AB'[i]:icon('star');
   pin.setAttribute('style',at(n));
   pin.classList.toggle('fdSame',teams&&pos[0]===pos[1]);
   pin.classList.toggle('fdHigh',[2,6,7,8,16].includes(n));
   pin.classList.toggle('fdOff',teams&&i!==turn)
  })
 }
 function segments(n,gap=false){
  const [pattern,j]=words[n];
  return '<div class="fdChunks">'+pattern.split('-').map((s,k)=>'<b class="'+(k===j?gap?'fdGap':'fdSolved':'')+'">'+(k===j&&gap?'?':s)+'</b>').join('')+'</div>'
 }
 const sounds=()=>'<div class="fdLine">'+button('listen',icon('sound')+'Listen','sayBtn')+button('slow',icon('slow')+'Slow','sayBtn')+'</div>';
 function ask(){
  const [pattern,j,other]=words[target],opts=[pattern.split('-')[j],other];
  return '<h2>Fill the gap</h2>'+cm('Dengar dan pilih huruf yang hilang. Lihat petak '+target+'.')+
   sounds()+segments(target,true)+'<div class="fdLine">'+shuffle([0,1]).map(k=>button('choice',opts[k],'fdChoice',k)).join('')+'</div>'+
   '<div class="fdHint" role="status">'+button('help','Hint','textbtn')+'</div>'
 }
 function blend(){
  return '<h2>Sound it out</h2>'+segments(target)+
   button('listen','<span>'+word(target)+'</span>'+icon('sound'),'fdWhole')+
   '<p>Say each sound. Read the word to your partner.</p>'+cm('Sebut bunyi dan cantumkan. Minta rakan semak bacaan kamu.')+
   '<div class="fdLine">'+button('slow',icon('slow')+'Slow')+
   button('read',icon('check')+'We read it','bigbtn green')+'</div>'
 }
 function next(){
  const modes=roll?'':'<div class="fdMode" role="group" aria-label="Players">'+
   button('pair','Pairs','lite',0,'aria-pressed="'+!teams+'"')+button('teams','Two teams','lite',0,'aria-pressed="'+teams+'"')+'</div>';
  const title=roll?teams?label(turn)+'’s turn':'Swap readers!':'Snakes and Ladders';
  const note=roll?'Roll and read the next word.':'Roll the dice. Find the missing letters. Read the word aloud.';
  const help=roll?'Tukar giliran. Baling dadu dan baca perkataan seterusnya.':'Baling dadu. Pilih huruf dan baca bersama. Naik tangga atau turun mengikut ular.';
  const last=drawn.at(-1);
  return modes+'<h2>'+title+'</h2>'+(last?'<div class="fdLast">'+icon('check')+' '+word(last)+'</div>':'')+
   '<p>'+note+'</p>'+cm(help)+button('roll',die(roll||5)+'Roll the dice','bigbtn blue fdRoll')+
   (roll?'':'<div class="fdRules"><b>Climb</b> 3 → 9 &nbsp; 12 → 18 <b>Slide</b> 14 → 7</div>')
 }
 function result(){
  return '<h2>'+icon('star')+' '+(teams?label(turn)+' wins!':'You made it!')+'</h2><p>Read the words again.</p>'+
   cm('Baca sekali lagi. Tekan mana-mana perkataan untuk mendengar sebutannya.')+
   '<div class="fdLine">'+[...new Set(drawn)].map(n=>button('sound',word(n)+icon('sound'),'lite',n)).join('')+'</div>'
 }
 function draw(focus=false){
  markers();
  const n=pos[turn],scores=pos.slice(0,teams?2:1).map((x,i)=>'<div class="fdScore '+(i?'fdPink':'fdBlue')+(i===turn?' fdNow':'')+'">'+label(i)+'<small>'+space(x)+'</small></div>').join('');
  const activeMove=phase==='pick'||phase==='read';
  const move=landing===n?'':(landing<n?'Climb ':'Slide ')+landing+' → '+n+' · ';
  const task=n===19?'Last word':target!==n?'Review':'Read';
  const line=activeMove?'<div class="fdMove">'+die(roll)+'<span aria-label="Rolled '+roll+'. '+move+task+' square '+target+'">'+move+task+' square '+target+'</span></div>':'';
  panel.innerHTML='<div class="fdScores">'+scores+'</div>'+line+(phase==='roll'?next():phase==='pick'?ask():phase==='read'?blend():result());
  if(focus){
   $('button',panel)?.focus({preventScroll:true});
   if(panel.getBoundingClientRect().bottom>innerHeight-8||panel.getBoundingClientRect().top<65)panel.scrollIntoView({block:'nearest'})
  }
 }
 function showWord(n,rate=1,btn=null){
  preview.textContent=words[n][0]+'  →  '+word(n);
  tiles.forEach((el,i)=>el.classList.toggle('fdPoint',i===n));
  speak(word(n),rate,btn)
 }
 // A square with no word revisits another square. The last word always ends in ck.
 function review(pool){
  return pool.find(n=>!drawn.includes(n))||pool.find(n=>n!==drawn.at(-1))
 }
 root.addEventListener('click',event=>{
  const btn=event.target.closest('[data-u4board]');
  if(!btn||!root.contains(btn)||btn.disabled)return;
  const key=btn.dataset.u4board,i=+btn.dataset.i;
  if(key==='sound'){showWord(i,1,btn);return}
  if(!active||phase==='done')return;
  if(phase==='roll'){
   if(!roll&&(key==='pair'||key==='teams')){
    teams=key==='teams';draw();$('[data-u4board='+key+']',panel).focus({preventScroll:true});return
   }
   if(key!=='roll')return;
   stopVoice();preview.textContent='Tap any word to hear it.';
   tiles.forEach(el=>el.classList.remove('fdPoint'));
   roll=1+Math.floor(Math.random()*6);
   landing=Math.min(19,pos[turn]+roll);
   const n=pos[turn]=moves[landing]||landing;
   target=words[n]?n:review(n===19?[4,16,17]:squares);
   phase='pick';draw(true);return
  }
  if(key==='listen'||key==='slow'){speak(word(target),key==='slow'?.73:1,btn);return}
  if(phase==='pick'){
   if(key==='help'||key==='choice'&&i!==0){
    showWord(target,.76);
    $('.fdHint',panel).innerHTML='Look at square '+target+'. Try “'+words[target][0].split('-')[words[target][1]]+'”.';
    $('[data-u4board=choice][data-i="0"]',panel).classList.add('fdHelp');
    return
   }
   if(key==='choice'){
    phase='read';draw(true);showWord(target);return
   }
  }
  if(phase==='read'&&key==='read'){
   stopVoice();drawn.push(target);
   if(pos[turn]===19){phase='done';draw();classWin();return}
   if(teams)turn=1-turn;
   phase='roll';draw(true)
  }
 });
 draw()
}
