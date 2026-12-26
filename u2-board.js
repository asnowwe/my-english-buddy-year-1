'use strict';
// Pages 20–21. Positions refer to the numbered spaces in the 1200px book spread.
function u2Board(){
 const points=[[152,310],[423,232],[726,232],[991,232],[1065,374],[876,425],[704,425],[465,425],[219,425],[139,569],[290,620],[478,619],[765,620],[1019,666]];
 const tasks={
  1:{ask:'Do we say “Hello!” to greet a friend?',bm:'Adakah kita menyapa kawan dengan “Hello!”?',options:['Yes','No'],answer:'Yes',models:['Hello!']},
  3:{ask:'Name the four colours of the Malaysian flag.',bm:'Sebut empat warna Jalur Gemilang.',pic:[1017,268,100,56],models:oneColours},
  5:{ask:'Point to three things in your classroom. Name them.',bm:'Tunjuk dan sebut nama tiga benda di dalam kelas.',models:['pencil','book','rubber']},
  7:{ask:'Where is the cat?',bm:'Di manakah kucing itu?',pic:[488,435,85,102],options:['on the chair','under the chair'],answer:'under the chair',models:['under the chair']},
  9:{ask:'Count from one to ten.',bm:'Kira satu hingga sepuluh dalam bahasa Inggeris.',models:oneNums},
  11:{ask:'How old are you?',bm:'Berapakah umur kamu? Jawab “I’m …”',listen:true,models:['I’m six.','I’m seven.']},
  12:{ask:'Is it a ruler?',bm:'Adakah ini pembaris?',pic:[789,635,80,54],listen:true,options:['Yes, it is.','No, it is not.'],answer:'No, it is not.',models:['No, it is not.','It’s a rubber.']}
 };
 const team=i=>'Team '+'AB'[i],space=n=>n===0?'Start':n===13?'End':'Space '+n;
 const pos=[0,0],skip=[false,false],moves={2:3,6:5,8:9};
 let turn=0,roll=0,phase='roll',landing=0,correct=false;
 const control=(action,label,cls='lite',value='')=>'<button type="button" class="'+cls+'" data-board="'+action+'" data-value="'+esc(value)+'">'+label+'</button>';
 const die=n=>'<span class="ubDie" '+(phase==='roll'?'aria-hidden="true"':'role="img" aria-label="Rolled '+n+'"')+'>'+[0,1,2,3,4,5,6,7,8].map(i=>'<i'+(['','4','08','048','0268','02468','023568'][n].includes(i)?' class="ubPip"':'')+'></i>').join('')+'</span>';
 const marker=i=>'<b class="ubPin ubTeam'+i+'" aria-hidden="true">'+'AB'[i]+'</b>';
 const zone=cZone();
 zone.innerHTML='<div class="ubBoard cSplit"><div><div class="ubScores"></div>'+
  cPhoto([16,12,99,1150,639],'Game board from pages 20 and 21. Follow the numbers from Start to End.',marker(0)+marker(1),'ubMap')+
  '</div><div class="ubPanel" aria-live="polite" aria-atomic="true"></div></div>';
 const root=$('.ubBoard',zone),panel=$('.ubPanel',root);
 function positions(){
  $('.ubScores',root).innerHTML=pos.map((n,i)=>{
   const pin=$$('.ubPin',root)[i],[x,y]=points[n];
   pin.style.left=(x-12)*100/1150+'%';
   pin.style.top=(y-99)*100/639+'%';
   pin.style.setProperty('--offset',pos[0]===pos[1]?(i?'6%':'-106%'):'-50%');
   return '<div class="ubScore ubTeam'+i+(i===turn?' ubNow':'')+'"><b>'+'AB'[i]+'</b><span>'+team(i)+'<small>'+space(n)+(skip[i]?' · Skip':'')+'</small></span></div>'
  }).join('')
 }
 function models(q){
  return '<div class="ubModels">'+q.models.map((s,i)=>sayTile(s,pos[turn]===3?cColours(s)+s:pos[turn]===9?String(i+1):esc(s),'lite')).join('')+'</div>'
 }
 function actionCard(n,q){
  if(phase==='roll'){
   return '<h2>Race to the trophy!</h2><p>Take turns to roll and answer. A wrong answer costs a turn. Reach <b>End</b> first to win!</p>'+
    cm('Main dalam dua pasukan. Baling dadu dan jawab soalan. Jika salah, pasukan terlepas satu giliran.')+
    control('roll',die(roll||5)+'Roll the dice','bigbtn blue ubRoll')
  }
  if(phase==='win'){
   return '<h2>'+icon('star')+' '+team(turn)+' wins!</h2>'+cPhoto([16,924,629,71,75],'Trophy','','ubTrophy')+
    cm('Tahniah! Kamu sudah sampai di garisan penamat.')
  }
  if(!q)return '<h2>Lose a turn.</h2><p>Miss your next turn.</p>'+cm('Pasukan kamu terlepas giliran seterusnya.')+control('next','Next turn →','bigbtn blue');
  if(phase==='result'){
   return '<h2>'+(correct?'Well done!':'Lose a turn.')+'</h2>'+
    (correct?'':cm('Pasukan kamu terlepas satu giliran. Dengar dan ikut sebut.'))+
    '<p>'+(q.answer?esc(q.answer):'Practise together')+'</p>'+models(q)+control('next','Next turn →','bigbtn blue')
  }
  const forward=landing<n;
  const move=landing===n?'':'<div class="ubMove">'+landing+' → '+n+' · Move '+(forward?'forward':'back')+' one space.</div>';
  const picture=q.pic?cPhoto([16,...q.pic],'Picture on space '+n,'','ubItem ubItem'+n):'';
  const audio=q.listen?sayTile(q.ask,'Listen','lite'):'';
  const answers=q.options?q.options.map(s=>control('answer',esc(s),'lite ubAnswer',s)).join(''):
   '<details><summary>Hear examples</summary>'+models(q)+'</details><p class="ubTeacher">Teacher · Check the spoken answer.</p>'+
    control('yes',icon('check')+'Correct','lite ubYes')+control('no','Incorrect','lite');
  return move+'<h2>'+esc(q.ask)+'</h2>'+cm(q.bm)+picture+audio+'<div class="ubActions">'+answers+'</div>'
 }
 function draw(focus=false,skipped=[]){
  const n=pos[turn],q=tasks[n];
  positions();
  const note=skipped.length?'<p class="ubSkip">'+skipped.map(team).join(' and ')+' missed a turn.</p>':'';
  const tag=phase==='roll'?team(turn)+' · Your turn':die(roll)+team(turn)+' · '+space(n);
  panel.innerHTML=note+'<div class="ubTag">'+tag+'</div>'+actionCard(n,q);
  if(focus){
   $('button,summary',panel)?.focus({preventScroll:true});
   if(panel.getBoundingClientRect().bottom>innerHeight-4||panel.getBoundingClientRect().top<70)panel.scrollIntoView({block:'nearest'})
  }
 }
 root.addEventListener('click',event=>{
  const btn=event.target.closest('[data-board]');
  if(!btn||!root.contains(btn)||!active||phase==='win')return;
  const {board:action,value}=btn.dataset;
  stopVoice();
  if(phase==='roll'&&action==='roll'){
   roll=1+Math.floor(Math.random()*6);
   landing=Math.min(13,pos[turn]+roll);
   const n=pos[turn]=moves[landing]||landing;
   if(n===13){phase='win';draw();speak('Well done!');classWin();return}
   skip[turn]=n===4||n===10;
   phase=skip[turn]?'result':'answer';
   draw(true);speak(oneNums[roll-1]);return
  }
  if(phase==='answer'){
   const q=tasks[pos[turn]];
   correct=q.options?value===q.answer:action==='yes';
   skip[turn]=!correct;
   phase='result';draw(true);speak(q.options?q.models[0]:correct?'Well done!':q.models[0]);return
  }
  if(phase==='result'&&action==='next'){
   turn=1-turn;
   // Each team can owe just one missed turn. Consume both if both owe one.
   const skipped=[];
   for(let i=0;i<2&&skip[turn];i++){skip[turn]=false;skipped.push(turn);turn=1-turn}
   phase='roll';draw(true,skipped)
  }
 });
 draw()
}
