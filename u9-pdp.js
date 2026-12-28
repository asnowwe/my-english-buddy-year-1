'use strict';
// /class/1 … /class/5 keep their old meanings. Put the new /class/6 tab first.
const roadUnits9=[
 [10,'Sing and point','Find four things at the school gate. Read and act out two verses.',[50,135,180,357,240]],
 [12,'Sing and point','Find six things. Match the actions to the car, motorbike and bus.',[50,713,333,445,251]],
 [10,'Read and play','Fill five speech bubbles. Put Ming’s journey in order.',[51,49,356,231,130]],
 [15,'Read and match','Link three verses to photos. Find eleven words in the rap.',[51,967,141,182,145]],
 [6,'Ask, answer and write','Help four pupils. Choose a journey and spell your answer.',[52,154,452,244,153]],
 [14,'Repeat and number','Number six lines. Write the bubbles and act out both scenes.',[52,724,330,309,132]],
 [11,'Read and prove','Explore four scenes. Check five statements and fix two.',[53,308,343,221,112]],
 [15,'Look, ask and answer','Match five faces. Build questions with he and she.',[53,706,473,291,201]],
 [14,'Read and do','Make the book’s four-day plate. Show and tell.',[54,323,589,123,110]],
 [14,'Read and choose','Match actions, complete four sentences and help Sam.',[54,925,148,179,119]]
];
// Units 9 and 10 share the same six-step progress format.
const roadTotal9=id=>+id>=98?seaBook10[id].rounds.length:roadUnits9[id-88][0];
const roadTeacherLink9=(n=88)=>'<a class="lite" href="handouts/Unit_9_Classroom_Companion.pdf#page='+(n-87)+'" target="_blank" rel="noopener">'+icon('book')+'Teaching scripts (PDF)</a>';
const roadSheetLink9=(n=88)=>'<a class="lite" href="handouts/Unit_9_Extra_Practice.pdf#page='+(n-87)+'" target="_blank" rel="noopener">'+icon('write')+'Extra practice (PDF)</a>';
function roadBanner9(u){
 const resume=u.pages.find(id=>!(classMask(id)&32))||88;
 return '<div class="classBanner r9Start"><div><h2>Textbook lessons · 88–97</h2><p>Start with the picture. Listen, try and show your answer. Choose another tab to practise one skill.</p></div>'+
 '<div class="row"><a class="bigbtn blue" href="#page/'+resume+'/class/6">'+icon('play')+'Textbook · Page '+resume+'</a>'+
 (demoMode?'':'<a class="lite" href="?demo=1#page/88/class/6" target="_blank" rel="noopener">Class demo</a>')+'</div>'+
 '<div class="row r9Print">'+guidePDF(88,'Teacher guide (PDF)')+roadTeacherLink9()+cButton('printAll',icon('printer')+'Print 88–97',9,'lite print')+roadSheetLink9()+roadPDF9()+'</div></div>'
}
function roadMenu9(u){
 nav('units');
 const cards=u.pages.map(id=>{
  const [total,tag,line,crop]=roadUnits9[id-88],b=classBook[id],count=classMask(id)&32?total:saved.steps[id]?.read9||0;
  return '<a class="pagecard r9Card" href="#page/'+id+'/class/6"><div class="r9CardTop">'+cPhoto(crop,'','','r9Thumb')+'<div><span class="pagetop">'+pgLabel(id)+(done(id)?icon('star'):'')+'</span><h3>'+esc(b.title)+'</h3></div></div>'+
   '<div class="tags">'+tags([...new Set(b.skills+b.stepSkills[5])].join(''))+'</div><p><b>'+esc(tag)+'</b> '+esc(line)+'</p>'+
   '<span class="r9Open"><span>'+icon('book')+' Textbook · '+count+'/'+total+'</span> →</span>'+
   '<span class="mapCount">Class '+classCount(id)+'/6 · Explore '+exploreCount(id)+'/6</span>'+pageRow(pages[id])+'</a>'
 }).join('');
 app.innerHTML='<div class="wrap pagewrap" style="--unit:'+u.colour+'"><div class="toolbar"><a class="lite" href="#units">'+icon('grid')+'All units</a>'+jump()+'</div>'+
 '<section class="unit-banner"><div class="about"><div class="eyebrow">Unit 9 &nbsp; • &nbsp; '+span(u)+'</div><h1>'+esc(u.name)+'</h1><p>'+esc(u.goal)+'</p><div class="meter">'+icon('star')+' '+total(u)+' / '+u.pages.length+' '+unitRow(u)+'</div></div><img src="art/u9.webp" alt=""></section>'+
 roadBanner9(u)+'<div class="section-head"><h2>'+rays+'Choose a page</h2><a class="lite film" href="#songs">'+icon("music")+'Songs</a></div><div class="pagegrid">'+cards+'</div></div>'
}
// Only counters and the words already traced are stored. Never save a pupil's voice or feelings.
function roadRead9(id,s){
 const trace=classBook[id].trace;
 return {read9:Number.isInteger(s.read9)?Math.min(roadTotal9(id),Math.max(0,s.read9)):0,
  trace9:Array.isArray(s.trace9)?trace.filter(w=>s.trace9.includes(w)):[],
  version9:s.version9===2?2:0}
}
function roadResume9(id){
 const s=saved.steps[id];
 if(!s||!s.version9||s.level!=='class'||classMask(id)===63)return 5;
 return s.seat??5
}
function roadPartial9(id){
 const s=saved.steps[id];if(!s)return 0;
 return (s.lesson&32?0:Math.min(s.read9||0,roadTotal9(id)-1)/roadTotal9(id))+
  (s.lesson&8?0:classBook[id].trace.slice(0,4).filter(w=>s.trace9?.includes(w)).length/4)
}
function roadStart9(){
 if(demoMode&&Number.isInteger(session.demoRound9))return session.demoRound9;
 return session.replay9?0:saved.steps[current.id]?.read9||0
}
function roadSolved9(k,total){
 if(k+1<total)roadSave9(k+1);
 const label=$('#cPart');if(label)label.textContent=(k+1)+' / '+total
}
function roadSave9(k){
 if(!classOn||step!==5||!active)return;
 refreshSaved();
 const s=saved.steps[current.id]??={};s.read9=Math.max(s.read9||0,Math.min(roadTotal9(current.id),k));
 s.seat=5;s.level='class';s.version9=2;
 save();updateMeters()
}
function roadRestart9(){
 session.replay9=true;
}
function roadLesson9(n){
 if(n<=91)sceneLesson9(n);else if(n<=93)dialogLesson9(n);else fieldLesson9(n);
 delete session.replay9;delete session.demoRound9;
 if(demoMode)roadDemo9(n)
}
function roadTrace9(){
 const c=choices;
 $('.cQuiz .translation').textContent='Surih empat perkataan di bahagian atas. Mula di titik hijau. Tekan Check selepas setiap perkataan. Kemudian pilih perkataan tambahan.';
 const bank=$('.cTrace'),more=$$('button',bank).slice(4);
 const extra=document.createElement('details');extra.className='r9Bonus';
 extra.innerHTML='<summary>More words · '+more.length+'</summary><div class="cControl cTrace"></div>';
 more.forEach(b=>$('.cTrace',extra).append(b));bank.after(extra);
 extra.open=c.selected>=4;
 $('.cQuiz h2').textContent='Trace and say · '+c.words.slice(0,4).filter(w=>c.seen.has(w)).length+' / 4';
}
function roadTalk9(){
 const turn=session.turns9||[];
 $$('.cControl [data-class=swap]').forEach(b=>{if(turn.includes(b.textContent))b.classList.add('cSeen')});
 const button=$('.cSpoken');if(!button)return;
 const who=$('[data-class=swap][aria-pressed=true]')?.textContent;
 button.innerHTML=icon('check')+(turn.includes(who)?'Choose another card':turn.length?'I said it! · 2 / 2':'I said it! · 1 / 2');
 button.disabled=turn.includes(who);
 $('.cQuiz h2').insertAdjacentHTML('afterend','<div class="r9PairNote">Choose two cards. Swap roles after the first one.</div>')
}
function roadComplete9(){
 const c=choices;
 if(step===3){
  const word=stage.word;
  c.seen.add(word);refreshSaved();
  const s=saved.steps[current.id]??={};
  s.trace9=[...new Set([...(s.trace9||[]),word])];save();updateMeters();
  const left=c.words.slice(0,4).filter(w=>!c.seen.has(w));
  const btn=$('.cTrace button[aria-pressed=true]');btn.textContent=word+' ✓';
  if(left.length){
   $$('.tools button,#confirm').forEach(e=>e.disabled=true);
   $('.cQuiz h2').textContent='Trace and say · '+(4-left.length)+' / 4';
   const f=$('#feedback');f.className='cWin';
   f.innerHTML='<b>✓ '+esc(word)+'</b>'+cButton('trace','Next · '+esc(left[0])+' →',c.words.indexOf(left[0]),'bigbtn green');
   f.scrollIntoView({block:'nearest'});speak(word);return false
  }
 }
 if(step===4){
  const turns=session.turns9??=[];
  const picks=$$('[data-class=swap]'),picked=picks.find(b=>b.getAttribute('aria-pressed')==='true');
  if(picked&&!turns.includes(picked.textContent))turns.push(picked.textContent);
  if(turns.length<2&&picks.length>1){
   stopVoice();clearRec();c.group=(c.group+1)%picks.length;cTalk();
   $('.r9PairNote').innerHTML='✓ First turn complete. Swap roles and try this card.'+cm('Tukar peranan dan cuba kad yang lain.');
   cZone().scrollIntoView({block:'start'});return false
  }
 }
 return true
}
// These section shortcuts are available only in the temporary classroom demo.
function roadDemo9(n){
 const groups=[
  [[1,'School gate'],[5,'Verse 1'],[8,'Verse 2']],
  [[1,'Vehicles'],[7,'Verse 3'],[9,'Verse 4']],
  [[1,'Speech bubbles'],[6,'Story order']],
  [[1,'Match verses'],[4,'Find words'],[15,'Compare oo']],
  [[1,'Six vehicles'],[2,'Four pupils'],[6,'Write my answer']],
  [[1,'Listen and number'],[7,'Write the bubbles'],[13,'Act it out']],
  [[1,'Read the comic'],[5,'Show proof'],[10,'Fix two sentences']],
  [[1,'Find faces'],[6,'Ask questions'],[11,'Correct the feeling']],
  [[1,'Materials'],[4,'Five steps'],[9,'Copy the plate'],[13,'Present']],
  [[1,'Actions'],[5,'Read and choose'],[9,'Build sentences'],[13,'Help Sam']]
 ][n-88];
 const panel=document.createElement('div');panel.className='r9Jumps';
 panel.innerHTML='<b>Class demo</b>'+groups.map(([start,label])=>'<a href="#page/'+n+'/class/6/'+start+'">'+label+'</a>').join('');
 cZone().before(panel);
}
