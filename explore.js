'use strict';
// A lesson is complete when each of its six activities has been done, in any order.
const missionNames=['Words','Find','Match','Quiz','Trace','Talk'];
const missionSkills=['LS','LR','R','LR','W','LS'];
const missionIcons=['sound','zoom','grid','check','write','mic'];
const wideStarts=[10,22,32,44,54,66,76,88,98];
const widePage=id=>wideStarts.find(n=>n===+id||n+1===+id);
const lessonInfo=()=>pictureLessons[current.id];
const nextMission=(at,mask)=>{
 for(let i=1;i<=6;i++){let n=(at+i)%6;if(!(mask&(1<<n)))return n}
 return 0
};
const tracingChoices=(id,items)=>{
 const custom={1:['hello','cat','bag'],2:['nice','meet','you'],6:['A','B','M'],7:['a','b','c'],10:['clock','chair','window'],11:['book','desk','ruler'],12:['pen','book','ruler'],24:['kite','train','robot'],26:['ball','doll','robot'],33:['play','tree','mat'],34:['Monday','Friday','Sunday'],37:['play','read','book'],38:['play','chess','football'],50:['bird','fish','rabbit'],54:['fish','salad','juice'],96:['draw','face','pens'],82:['blue','red','sari'],83:['vest','sari','blouse'],90:['wait','look','cross'],93:['help','toy','share'],98:['crab','kite','ball'],99:['sand','bucket','photo'],104:['shark','waves','shore'],109:['help','send','friend'],112:['book','thank','you'],rukun:['king','good','arms'],i:['one','book','writers'],ii:['arms','print','numbers'],iv:['book','user','guide']};
 if(custom[id])return custom[id];
 const exclude=/^(an|and|my|at|the|do|in|on|up|is|are|we|can|your|this|to|with|thank|me|you|of|our|it|let|got|not|mr|has|no|yes|its|her|his|he|she|they|go|ana|omar|jon|ming|rani)$/;
 const list=items.flatMap(([s])=>s.toLowerCase().split(/[ -]/)).filter(w=>/^[a-z]{2,8}$/.test(w)&&!exclude.test(w));
 const choice=[...new Set(list)].sort((a,b)=>Math.abs(a.length-4)-Math.abs(b.length-4)).slice(0,3);
 return choice.length?choice:[pages[id].easy[2].word||'book']
};
for(const [id,data] of Object.entries(pictureLessons)){
 const words=tracingChoices(id,data.items);
 pages[id].explore=[{type:'discover'},{type:'find'},{type:'match'},{type:'quiz'},{type:'trace',words,word:words[0]},{type:'talk'}]
}
// Small audio packs contain complete independent MP3 clips, each accessed by byte range.
// They are loaded on demand. One request supplies several neighbouring words.
const voiceURLs=new Map(),voiceFiles=new Map();
async function loadVoice(entry){
 const [name,start,end]=entry;
 if(!voiceFiles.has(name)){
  const get=fetch('voices/'+name+'.mp3').then(r=>{
   if(!r.ok)throw Error('Audio not available');
   return r.arrayBuffer()
  }).catch(e=>{voiceFiles.delete(name);throw e});
  voiceFiles.set(name,get)
 }
 const file=await voiceFiles.get(name);
 if(file.byteLength<end)throw Error('Audio incomplete');
 if(!voiceURLs.has(entry))voiceURLs.set(entry,URL.createObjectURL(new Blob([file.slice(start,end)],{type:'audio/mpeg'})));
 return voiceURLs.get(entry)
}
const hasClip=word=>clips[clean(word)]!==undefined||!!wordAudio[clean(word)];
const pictureItems=id=>{
 const start=widePage(id),ids=start?[String(start),String(start+1)]:[id];
 return ids.flatMap((key,col)=>pictureLessons[key].items.map(([en,bm,x,y])=>({en,bm,x:(x/6+100*col)/ids.length,y:y/10,owner:key})))
};
let missionTimer;
const mBtn=(action,body,i=0,cls='lite',attr='')=>'<button type="button" class="'+cls+'" data-mission="'+action+'" data-i="'+i+'" '+attr+'>'+body+'</button>';
const bmNote=t=>'<p class="translation" lang="ms">'+esc(t)+'</p>';
const soundBtn=(act,n,txt='Listen',ic='sound')=>mBtn(act,icon(ic)+txt,n,'sayBtn');
const missionMask=()=>saved.steps[current.id]?.mask||0;
const sceneLabel=()=>widePage(current.id)?'Pages '+widePage(current.id)+'–'+(widePage(current.id)+1):pgLabel(current.id);
function photoMarkup(usePins=true,detail=false){
 const id=current.id,wide=widePage(id),single=side(id)==='single',right=!wide&&side(id)==='rightpage';
 const photo='pages/'+pdf(id)+'.jpg';
 const pins=usePins?choices.items.map((o,i)=>{
  const x=Number(o.x.toFixed(3)),y=o.y;
  const label=step===1?'Spot '+(i+1):o.en;
  return mBtn('spot','<span>'+(i+1)+'</span>',i,'spot'+(o.owner!==id?' neighbour':''),'aria-label="'+esc(label)+'" style="left:'+x+'%;top:'+y+'%"')
 }).join(''):'';
 return `<div class="bookScene ${wide?'landscape':'portrait'} ${detail?'detail':''}">
  <div class="frame"><div class="canvasPage">
   <img class="${wide||single?'fullSheet':right?'rightHalf':'leftHalf'}" src="${photo}" alt="${esc(sceneLabel()+' · '+lessonInfo().title)}" draggable="false">
   ${pins}
  </div></div>
  <div class="imageFoot"><span data-pages="${wide?wide+'–'+(wide+1):''}">${icon('book')}${sceneLabel()}</span>
  ${wide?'<a href="#page/'+(+id===wide?wide+1:wide)+'/explore">'+pgLabel(String(+id===wide?wide+1:wide))+' →</a>':''}
  ${usePins&&step===0?mBtn('pins','Hide dots',0,'zoomP','aria-pressed="false"'):''}
  ${usePins?mBtn('zoom',icon('zoom')+'Zoom',0,'zoomP','aria-pressed="false"'):mBtn('openBook',icon('zoom')+'Book',0,'zoomP')}</div>
 </div>`
}
function initMission(){
 const info=lessonInfo(),id=current.id;
 const items=pictureItems(id),own=items.map((t,i)=>t.owner===id?i:-1).filter(n=>n>=0);
 const options=own.filter(i=>!items[i].bm.includes('tidak selamat'));
 const targets=shuffle(options.filter(i=>hasClip(items[i].en))).concat(shuffle(options.filter(i=>!hasClip(items[i].en)))).slice(0,3);
 choices={items,own,targets,selected:own[0],matched:new Set(),visited:new Set(),cursor:0,wrong:0,locked:false};
 if(step===4){
  stage.word=stage.words[0];
  const hold=choices;hold.padHtml=widget(stage);choices=hold
 }
}
function renderMission(){
 const u=current.unit,id=current.id,p=lessonInfo(),wide=widePage(id);
 initMission();
 const large=[0,1,3].includes(step);
 const head=`<div class="pdpTop">
 <a class="unitBack" href="#unit/${u.id}">${icon('grid')}${unitName(u)}</a>
 <span class="pageid">${pgLabel(id)}</span><h1>${esc(p.title)}</h1>
 <div class="tags">${tags(missionSkills[step])}</div></div>
 <div class="pdpTools">${resourceRow(id)}<div class="pdpSwitch">
 ${mBtn('teacher',icon('book')+'Teacher guide',0,'lite teachButton','aria-label="Teacher guide"')}
 <button data-do="bm" class="lite bm ${shownBM?'selected':''}" aria-label="Panduan Bahasa Melayu" aria-pressed="${shownBM}">BM</button>
 <button data-do="book" class="lite">${icon('book')}Book</button></div></div>`;
 app.innerHTML=`<div class="wrap lesson pdpLesson ${shownBM?'':'noBM'}" style="--unit:${u.colour}">${head}
 <div class="missionTabs" role="group" aria-label="Activities">${missionNames.map((name,n)=>mBtn('move',icon(missionIcons[n])+'<span>'+name+'</span><b></b>',n,'missionTab','aria-pressed="'+(n===step)+'"')).join('')}</div>
 <div class="steptrack"><span id="missionCount"></span>${bar(exploreCount(id),6)}${icon('star')}${liveUnit(u)}</div>
 <section id="classActivity" class="lessonBody ${large?'twoCol':''} ${wide?'isWide':'isSingle'} step${step}">
 ${large?photoMarkup(step!==3):''}
 <div class="work missionWork"><div id="game"></div>
 <div id="speechNote" role="status"></div><div id="feedback" role="status"></div></div></section>
 <div class="stepfoot">${mBtn('move','← Previous',step-1,'textbtn',step===0?'disabled':'')}
 <button class="textbtn" data-do="again">${icon('undo')}Restart step</button></div></div>`;
 refreshMissionProgress();updateMeters();
 if(step===0)renderExplore();
 if(step===1)renderFind();
 if(step===2)renderMatch();
 if(step===3)renderQuiz();
 if(step===4)renderWrite();
 if(step===5)renderTalk();
 if(!large)return;
 const img=$('.canvasPage img');
 img.addEventListener('error',()=>{$('.bookScene').classList.add('missing');$('.imageFoot span').textContent='Reload picture';});
 if(step!==3){
  $('.canvasPage').addEventListener('click',pictureTap);
  $('.frame').addEventListener('scroll',()=>$('.frame').classList.add('moved'),{once:true})
 }
}
function refreshMissionProgress(){
 const mask=missionMask();
 $$('.missionTab').forEach((el,i)=>{
  const solved=!!(mask&(1<<i));
  el.classList.toggle('missionDone',solved);
  $('b',el).textContent=solved?'✓':'';
  el.setAttribute('aria-label',missionNames[i]+(solved?' · done':''))
 });
 $('#missionCount').textContent=exploreCount(current.id)+' / 6'
}
function goMission(n){
 if(n<0||n>5||!current||!exploring)return;
 step=n;rememberStep();exercise();
 if(step===1)speak(choices.items[choices.targets[0]].en,1,$('[data-mission=target]'));
 if(scrollY>0||innerWidth<761)$('.missionTabs').scrollIntoView({block:'start'})
}
function finishMission(){
 if(!active)return;
 if(step===4)$$('.tools button,#confirm').forEach(b=>b.disabled=true);
 if(step===3)$$('.quizPick').forEach(b=>b.disabled=true);
 if(step===5){
  interruptMic();$('.record').hidden=true;$('[data-mission=spoken]').hidden=true;
  if(!url)$('.recbox').hidden=true;
  else $('#recHint').textContent='Listen to your recording before moving on.'
 }
 active=false;clearTimeout(missionTimer);
 rememberStep(true);refreshMissionProgress();updateMeters();
 const full=missionMask()===63,next=nextMission(step,missionMask());
 const f=$('#feedback');f.className='pdpSuccess';
 f.innerHTML=`<span>${icon('check')} Well done!</span>${mBtn('continue',full?'Great work! '+icon('star'):'Next · '+missionNames[next]+' →',0,'bigbtn green')}`;
 if(f.getBoundingClientRect().bottom>innerHeight-6)f.scrollIntoView({block:'nearest',behavior:'smooth'})
}
const classroomAreas=[
 [[0,0,280,321],[278,187,354,241]],
 [[418,35,515,151],[352,74,416,129]],
 [[0,622,114,775],[199,503,286,553],[558,526,694,690]],
 [[310,538,418,597],[362,513,472,552]],
 [[340,599,483,678]],
 [[281,533,316,611],[421,453,460,505],[245,445,274,487]],
 [[28,319,200,604],[177,329,266,494],[267,310,404,486],[618,346,746,530]],
 [[551,60,975,432]],
 [[681,143,770,249]],
 [[770,142,868,249]],
 [[868,139,971,249]],
 [[884,379,980,439]],
 [[692,509,931,597],[493,488,580,546]],
 [[812,601,957,821]],
 [[981,88,1159,727],[831,249,1015,329]]
];
function classroomSpot(x,y){
 const hits=[];
 classroomAreas.forEach((areas,i)=>areas.forEach(([l,t,r,b])=>{
  if(x>=l&&x<=r&&y>=t&&y<=b)hits.push([i,(r-l)*(b-t)])
 }));
 return hits.sort((a,b)=>a[1]-b[1])[0]?.[0]
}
function pictureTap(e){
 if(e.target.closest('button')||rec)return;
 const b=e.currentTarget.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top;
 if(widePage(current.id)===10){
  const spot=classroomSpot(1200*x/b.width,821*y/b.height);
  if(spot!==undefined){hitSpot(spot);return}
 }
 const pts=choices.items.map((o,i)=>[Math.hypot((x-o.x*b.width/100)/b.width,(y-o.y*b.height/100)/b.height),i]).sort((a,b)=>a[0]-b[0]);
 if(pts[0][0]<.081)hitSpot(pts[0][1])
}
function markSpot(i,how){
 const el=$('.spot[data-i="'+i+'"]');if(!el)return;
 el.classList.add(how);
 if(how==='currentSpot'&&$('.bookScene.magnified')){
  const f=$('.frame'),r=el.getBoundingClientRect(),b=f.getBoundingClientRect();
  f.scrollBy({left:r.x-b.x-b.width/2+16,top:r.y-b.y-b.height/2+16,behavior:'smooth'})
 }
}
function highlight(i){
 $$('.currentSpot,.nearSpot,.missedSpot').forEach(e=>e.classList.remove('currentSpot','nearSpot','missedSpot'));
 markSpot(i,'currentSpot')
}
function renderExplore(){
 const c=choices;
 $('#game').innerHTML=`<h2>Tap and say</h2>${bmNote('Tekan nombor atau perkataan. Dengar dan ikut sebut.')}
 <div id="wordPanel"></div><div class="spotTitle"><b>${pgLabel(current.id)}</b><span id="discovered"></span></div>
 <div class="pills">${c.own.map(i=>mBtn('spot','<b>'+(i+1)+'</b>'+esc(c.items[i].en),i,'wordPill')).join('')}</div>`;
 showWord(c.selected,false)
}
function showWord(i,play=true,rate=1){
 const c=choices,o=c.items[i];c.selected=i;
 if(play)c.visited.add(i);
 highlight(i);
 $$('.wordPill').forEach(el=>{
  const n=+el.dataset.i,done=c.visited.has(n);
  el.classList.toggle('visited',done);el.setAttribute('aria-pressed',String(i===n));
  if(done)markSpot(n,'seen')
 });
 const count=c.own.filter(n=>c.visited.has(n)).length;
 $('#discovered').textContent=count+' / '+c.own.length;
 $('#wordPanel').innerHTML=`<div class="wordShow"><span>${o.bm.includes('tidak selamat')?'<b class="warning">Not safe!</b>':''}<strong>${esc(o.en)}</strong><span class="translation">${esc(o.bm)}</span></span>
 <div class="playPair">${mBtn('listen',icon('sound'),i,'round repeatWord','aria-label="Listen to '+esc(o.en)+'"')}${mBtn('slowly',icon('slow')+' Slow',i,'slower')}</div></div>`;
 if(play)speak(o.en,rate,rate<1?$('.slower'):$('.repeatWord'));
 if(active&&count===c.own.length)finishMission()
}
function renderFind(){
 const c=choices;
 $('#game').innerHTML=`<div class="serial">Find ${c.cursor+1} / 3</div><h2>Listen and point</h2>
 ${bmNote("Dengar dan cari pada gambar. Tekan nombor yang betul.")}
 <div class="listenCard">${soundBtn('target',0,'Listen')} ${soundBtn('target',1,'Slow','slow')}</div>
 ${mBtn('hint','Show word',0,'lite hintBtn')}<div class="findLabel" aria-live="polite"></div>`;
 $$('.currentSpot,.nearSpot,.missedSpot').forEach(e=>e.classList.remove('currentSpot','nearSpot','missedSpot'));
 const o=c.items[c.targets[c.cursor]];
 if(!hasClip(o.en))showClue()
}
function showClue(){
 const c=choices,o=c.items[c.targets[c.cursor]];
 $('.findLabel').innerHTML='<strong>'+esc(o.en)+'</strong>'+bmNote(o.bm);$('.hintBtn').hidden=true
}
function retry(el,tip){
 el?.classList.add('missedSpot');bad(tip);choices.wrong++
}
function delayed(next,ms=1000){
 const token=pageToken;choices.locked=true;
 missionTimer=setTimeout(()=>{
  if(token!==pageToken||!active)return;
  choices.locked=false;choices.wrong=0;resetMessage();next()
 },ms)
}
function hitSpot(i){
 const c=choices;if(step===0){showWord(i);return}
 if(step!==1||!active||c.locked)return;
 resetMessage();const answer=c.targets[c.cursor],target=c.items[answer];
 if(i!==answer){
  retry($('.spot[data-i="'+i+'"]'),shownBM?'Cuba lagi. Dengar sekali lagi.':'Try again. Listen carefully.');
  if(c.wrong>=2){showClue();markSpot(answer,'nearSpot')}
  speak(target.en,.82);return
 }
 highlight(i);markSpot(i,'seen');showClue();speak(target.en);
 if(c.cursor===2){finishMission();return}
 const entry=wordAudio[clean(target.en)];
 const pause=entry?Math.max(1100,(entry[2]-entry[1])/6+250):1900;
 delayed(()=>{c.cursor++;renderFind();if(!modal.open&&!document.hidden)speak(c.items[c.targets[c.cursor]].en)},pause)
}
function renderMatch(){
 const c=choices,ids=shuffle(c.own).slice(0,Math.min(4,c.own.length)),order=shuffle(ids);
 if(order.every((v,i)=>v===ids[i]))order.push(order.shift());
 c.ids=ids;c.right=order;c.left=null;c.rightPick=null;
 const list=(data,side)=>data.map(i=>mBtn(side,(side==='english'?icon('sound'):'')+esc(c.items[i][side==='english'?'en':'bm']),i,'pairPick')).join('');
 $('#game').innerHTML=`<h2>Match the words</h2>${bmNote('Pilih satu perkataan bahasa Inggeris dan padankan dengan maksudnya.')}
 <div class="pairsGrid"><div><h3>English</h3>${list(ids,'english')}</div><div lang="ms"><h3>Bahasa Melayu</h3>${list(order,'malay')}</div></div>
 <div id="pairTotal">0 / ${ids.length}</div>`
}
function matchWord(side,i,el){
 const c=choices;
 if(side==='english'){c.left=i;speak(c.items[i].en,1,el)}else c.rightPick=i;
 $$('[data-mission="'+side+'"]').forEach(b=>b.classList.remove('chosen'));
 el.classList.add('chosen');
 if(c.left===null||c.rightPick===null)return;
 if(c.left===c.rightPick){
  c.matched.add(i);$$('.chosen').forEach(e=>{e.classList.add('donePick');e.disabled=true});
  $('#pairTotal').textContent=c.matched.size+' / '+c.ids.length;
  if(c.matched.size===c.ids.length)finishMission()
 }else retry(null,shownBM?'Cuba padankan semula.':'Try another pair.');
 $$('.chosen').forEach(e=>e.classList.remove('chosen'));
 c.left=c.rightPick=null
}
function renderQuiz(){
 const c=choices,q=lessonInfo().quiz[c.cursor];
 c.opts=shuffle([q[1],q[2]]);
 $('#game').innerHTML=`<div class="serial">Quiz ${c.cursor+1} / 3</div><h2>${esc(q[0])}</h2>${bmNote(q[3])}
 <div class="listenCard">${soundBtn('readQuiz',0,'Listen')}${soundBtn('readQuiz',1,'Slow','slow')}${mBtn('tip',icon('help')+'Hint',0,'lite tipToggle translation')}</div>
 <p id="quizTip" class="translation" role="status" lang="ms" hidden>${esc(lessonInfo().tips[c.cursor])}</p>
 <div class="quizGrid">${c.opts.map((val,i)=>mBtn('pickAnswer',esc(val),i,'quizPick')).join('')}</div>`
}
function revealTip(){
 const note=$('#quizTip');if(!note)return;
 note.hidden=false;$('.tipToggle').hidden=true;
 if(note.getBoundingClientRect().bottom>innerHeight)note.scrollIntoView({block:'nearest',behavior:'smooth'})
}
function doQuiz(i,b){
 const c=choices,q=lessonInfo().quiz[c.cursor],ok=c.opts[i]===q[1];
 if(!ok){
  retry(b,shownBM?'Cuba lagi.':'Try again.');
  revealTip();return
 }
 b.classList.add('donePick');speak(q[1]);
 if(c.cursor===2){finishMission();return}
 delayed(()=>{c.cursor++;renderQuiz()})
}
function renderWrite(){
 const w=stage.words,letter=stage.word.length===1;
 $('#game').innerHTML=`<h2>Trace a ${letter?'letter':'word'}</h2>${bmNote('Pilih satu '+(letter?'huruf':'perkataan')+'. Ikut garisan putus-putus, kemudian tekan Check.')}
 <div class="pickTrace">${w.map((s,i)=>mBtn('tracing',esc(s),i,'lite','aria-pressed="'+(s===stage.word)+'"')).join('')}</div>
 ${choices.padHtml}`;
 $('#paper').setAttribute('aria-label','Trace '+stage.word);
 drawPad(stage)
}
const sampleReplies={10:[["What colour is the pencil case?","It's blue."],["What's this?","It's a chair."]],11:[["What's this?","It's a book."],["What's this?","It's a ruler."],["What's this?","It's a bag."]]};
function linesForTalk(){
 return sampleReplies[current.id]?.[choices.dialogIndex||0]||lessonInfo().talk
}
function renderTalk(){
 const [q,a]=linesForTalk(),tip=lessonInfo().talk[2],replies=sampleReplies[current.id];
 $('#game').innerHTML=`<h2>Talk together</h2>${bmNote(tip)}
 ${replies?'<div class="pickTrace">'+replies.map(([q,a],i)=>mBtn('dialogue',(current.id==='10'?['Pencil case','Chair']:['Book','Ruler','Bag'])[i],i,'lite','aria-pressed="'+(i===(choices.dialogIndex||0))+'"')).join('')+'</div>':''}
 <div class="talkLines">${[q,a].map((v,i)=>mBtn('line',`<small>${i?'Pupil':'Teacher'}</small><strong>${esc(v)}</strong>${icon('sound')}`,i,'lineBtn')).join('')}</div>
 <p class="sayTip">Listen or read. Say both lines with a friend.</p>
 <div class="recbox"><div class="row"><button class="lite record" data-do="record">${icon('mic')}Record me</button><button class="lite" data-do="playback" id="playback" hidden>${icon('play')}My voice</button></div><p id="recHint">Optional • Only on this device</p></div>
 ${mBtn('spoken',icon('check')+' We said it!',0,'bigbtn green')}`
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-mission]');if(!b||b.disabled||!exploring||!current)return;
 const action=b.dataset.mission,i=+b.dataset.i,c=choices;
 if(action==='move'){goMission(i);return}
 if(action==='teacher'){teacherNotes();return}
 if(action==='tip'){revealTip();return}
 if(action==='print'){printClass();return}
 if(action==='openBook'){openBook(!!widePage(current.id));return}
 if(action==='pins'){
  const hidden=$('.bookScene').classList.toggle('hideDots');
  b.setAttribute('aria-pressed',hidden);b.textContent=hidden?'Show dots':'Hide dots';return
 }
 if(action==='zoom'){
  const zoom=$('.bookScene').classList.toggle('magnified');
  b.setAttribute('aria-pressed',zoom);b.innerHTML=icon('zoom')+(zoom?'Fit':'Zoom');
  if(zoom){const selected=$('.spot.currentSpot');if(selected)markSpot(+selected.dataset.i,'currentSpot');else if(widePage(current.id)&&+current.id%2)$('.frame').scrollLeft=$('.canvasPage').offsetWidth/2}
  return
 }
 if(action==='continue'){
  if(missionMask()===63)celebrate();else goMission(nextMission(step,missionMask()));
  return
 }
 if(action==='spot'){hitSpot(i);return}
 if(action==='listen'||action==='slowly'){showWord(i,true,action==='slowly'?.72:1);return}
 if(action==='tracing'){
  if(active&&stage.word===stage.words[i]){speak(stage.word);return}
  active=true;resetMessage();stage.word=stage.words[i];renderWrite();speak(stage.word);return
 }
 if(action==='dialogue'){
  if(rec){toast('Stop recording first.');return}
  choices.dialogIndex=i;
  const phrases=linesForTalk();
  $$('.lineBtn').forEach((btn,k)=>{$('strong',btn).textContent=phrases[k];btn.classList.remove('heard')});
  $$('[data-mission=dialogue]').forEach(btn=>btn.setAttribute('aria-pressed',btn===b));
  speak(phrases[0],1,$('.lineBtn'));return
 }
 if(action==='line'){speak(linesForTalk()[i],1,b);b.classList.add('heard');return}
 if(action==='readQuiz'){speak(lessonInfo().quiz[c.cursor][0],i?.76:1,b);return}
 if(action==='target'){speak(c.items[c.targets[c.cursor]].en,i?.7:1,b);return}
 if(!active||c.locked)return;
 resetMessage();
 switch(action){
  case 'hint':showClue();break;
  case 'english':case 'malay':matchWord(action,i,b);break;
  case 'pickAnswer':doQuiz(i,b);break;

  case 'spoken':if(rec){toast('Stop recording first.');return}finishMission();break
 }
});
// Each page has a pair activity, then one English prompt per quiz question.
const exploreTeachingNotes={
 1:["Wave as Mr Omar greets the class. Invite pupils to wave back and say the greeting together. Swap roles so a pupil leads the class.", "Find the name after “Mr”.", "Imagine you have just arrived at school.", "Look for two ears by the window."],
 2:["Point to Rani and act out her introduction. In pairs, take turns asking and answering. Use nicknames or make up names.", "Look closely at the eyes of each child in the top row.", "Find the white cloth covering a pupil’s hair.", "Point to the first letter of Rani’s name."],
 3:["Point to each cat on the top branch as you count. Keep counting along the lower branch. Repeat with the whole class, then let pairs take turns.", "Find cat number six. Move one place to the right.", "Start at the top and count the bags with red straps. Leave out the example in the box.", "Keep counting on the lower branch. Do not start again at one."],
 4:["Ask one pupil to play Rani and show her age with their fingers. Partners then ask each other’s age. They can use the ages in the picture.", "Read what the boy with glasses says.", "Follow the speech bubble with the word “seven” to its speaker.", "Look for seats hanging from ropes."],
 5:["Invite pupils to point to a favourite colour on the roundabout. Ask them to find something of the same colour in the classroom.", "Look under Rani’s feet.", "Follow the speech bubble at the top right.", "Read the last word in the teacher’s speech bubble."],
 6:["Ask pupils to point to A and say the next letter. Let one partner choose a capital letter and the other say what comes next.", "Start at the left of the first row.", "Compare the colours of D and F.", "Find Y. Move one letter to the right."],
 7:["Ask pupils to point to s and move one circle to the left. Take turns choosing other letters in the same row.", "Find b. Move one circle to the right.", "Find p. Move one circle to the left.", "Trace the shape of Z in the air. Find the same shape in a small letter."],
 8:["Read Jon’s card aloud. Give pupils a blank card to write a nickname, age and favourite colour. Invite them to introduce themselves to a partner.", "Look at the name badge on his shirt.", "Read the line after Jon’s name.", "Find the word after “I like”."],
 9:["Point to the apple. Say “apple” and “ant” slowly and ask pupils to repeat the first sound. Let partners find another pair of words with the same first sound.", "Stretch the first sound in “sun”. Try both choices.", "Say “teacher” slowly. Listen for the first sound.", "Look for the pen on the desk in the bottom picture."],
 10:["Point to the pencil case on the desk. Accept a colour first, then help pupils give a full sentence.", "Find the round object with two hands and numbers on the wall.", "Look at the nearest seated pupil. What supports their back?", "Look inside the open case on the desk. Find the colourful tips."],
 11:["Point to the book card on the whiteboard. Swap roles and repeat with the ruler and the rubber.", "Read the middle card on the whiteboard.", "Look along the lower edge of the whiteboard for something to write with.", "Compare the bottom of the bag with the top of the desk."],
 12:["Point to the first picture. Take turns holding up real classroom objects and asking a partner to name them.", "Look at the long object the blindfolded boy is holding.", "Check the tip of the object in his hand.", "Look for a blue object in the bottom left picture."],
 13:["Say “ten” and “pen”, stressing the final sound. Ask pupils to clap and hold up the letter n when they hear it.", "Say “bin” slowly. Listen to the middle sound.", "Press your lips together as you start to say “mother”.", "Look at the last letter of each word."],
 14:["Find Ming looking for his pencil. Follow the pictures in order and ask pupils what happens to his bag.", "Follow the speech bubble in picture one to its speaker.", "Look at what Ming is standing on in picture four.", "Look near the front wheel in picture four."],
 15:["Cover the top picture. Ask pupils to name the objects in the four small pictures, then find them in the story.", "Read the friends’ speech bubble in picture five.", "What fell in Ming’s memory of the journey?", "Find a thin strip marked with numbers."],
 16:["Point to the desk. Ask pupils to mime wiping their desks and then opening their books.", "Imagine turning pages.", "Look below the “Sound it out” box.", "Say “down” slowly. Listen to the first sound."],
 17:["One pupil politely asks for a ruler and a partner passes it over. Swap roles and try a different object.", "Find the last word in all four requests.", "Look at the long object between their hands.", "Find the yellow object on the desk."],
 18:["Have pupils put a rubber in a bag, on a desk and under a chair. Ask them to say where it is each time.", "Find the small pink object in picture one.", "Find the yellow strip in picture two.", "Look at the floor in picture three."],
 19:["Point to the book sticking out of the bag. Ask pupils to say where it is before writing a complete sentence.", "Find the pink pencil near the boy with glasses.", "Look at where the blue bag rests.", "Look at the desk legs around the cat."],
 20:["Point to space seven and ask about the cat. Move to space nine and count from one to ten together.", "Try greeting a friend who has just arrived.", "Find 9 in the bottom row. Move one place to the right.", "Look at the cake. What do birthdays tell us?"],
 21:["Point to space five. Invite pupils to point to three real classroom objects as they name them.", "Count each colour once. Include the colour on the moon.", "Find the sad cloud and read its instruction.", "Look at the shape of the two-coloured object on space twelve."],
 22:["Point to the train. Ask pupils to trace the track with a finger and make a train sound.", "Find a toy with a long tail on the left wall.", "Look for the red toy on the bottom shelf.", "Look beside the front wheel for a small toy."],
 23:["Show the plane and the robots. Ask pupils to find another toy and say where it is.", "Look at the row of toys above the bears.", "Find a small face in front of the bear with a red ribbon.", "Look at the board beside the marbles."],
 24:["Ask pupils to point to their favourite toys. Read the speech bubbles and match each child to a toy.", "Read the first speech bubble under “Repeat and match”.", "Follow the bubble below the boy with glasses.", "Find the bubble above the girl in a headscarf."],
 25:["Mime opening a toy box. Have pairs choose two toys from the story and name both in one sentence.", "Find the golden object that fits the keyhole.", "Compare the first letters in the spelling boxes.", "Check the last letter box as well as the sound."],
 26:["Use your hands to show the sizes of the two balls. Ask pairs to compare the lengths of the two congkak boards.", "Compare the paint on the robots.", "Compare the balls in the top row.", "Compare the lengths of the two boards."],
 27:["Point to the car at the bottom. Invite pupils to say its colour, then its name. Repeat with another toy.", "Find the robot on the far right of the first row.", "Match the purple patch to a toy of the same colour.", "Find 7 in the second row and look at the hair colour."],
 28:["Look at Ming’s face in picture four. Ask why he is sad and how the children could get the toys.", "Look through the shop window in picture one.", "Find the toy with wings in picture two.", "Read the suggestion under picture four."],
 29:["Ask pupils to choose a toy at the bottom of the page and tell a partner why they like it.", "Read the time phrase below picture five.", "Look at what both boys are holding.", "Find the boy with glasses and check his hands."],
 30:["Point to Ana’s message. Let pupils finish the answer with the name of her toy. Repeat with the other messages.", "Find the robot and read the name to its left.", "Find Ming’s message and check the round picture.", "Find the board with holes in the last message."],
 31:["Ask pairs to collect three clues from the messages and point to the plane that matches all three.", "Look at the picture in Ana’s reply.", "Find the colour in Rani’s reply.", "Read the last message above the typing area."],
 32:["Point to Ming. Ask one pupil to mime a different park activity while a partner guesses.", "Find the person wearing headphones.", "Look at the boy riding the bike.", "Follow the string from his hand to the sky."],
 33:["Find Rani and mime her action. Ask pupils to name an activity they can do with friends at the park.", "Watch how the children move the ball.", "Who is covering their face near the tree?", "Look at the open object in his hands."],
 34:["Point to the bike and write the matching day. Ask pairs to match the six other pictures in the order of the week.", "Follow the string in the picture beside Monday.", "Find “read” and look at the day before it on the line.", "Say the days in order. Stop just before Sunday."],
 35:["One pupil points to a day in Jon’s holiday plan. The other describes his activity in a full sentence.", "Find Jon writing at a desk. Read the day above him.", "Look at the instrument in Wednesday’s box.", "Check the game board in the bottom right box."],
 36:["Fold a sheet of A4 paper. Have pupils draw an activity, write a sentence and colour the picture before sharing it.", "What is between the hands in picture one?", "Look at the pencil marks in picture two.", "Find the colourful tools in the top row."],
 37:["Give partners the roles of Jon and Ming. Have them use their own timetable to ask and answer questions about activities.", "Follow the first row of Jon’s timetable to the right.", "Find the book in Ming’s timetable and look to the left.", "Find Saturday in Jon’s timetable. Check its picture."],
 38:["Read Ana’s reply and find the Monday chess box. Use the dialogue to fill in the other names.", "Follow the speech bubble that mentions Thursdays.", "Who says “Yes” in the bottom picture?", "Read the reply from the boy without glasses."],
 39:["Read Ming’s reply. Let pupils choose an activity, ask a friend about it and tick the day they hear.", "Read the reply from the boy with glasses on the right.", "Find circle a and read the words next to it.", "Find “Wed”. Move one box to the right."],
 40:["Point to the sink and have pupils mime washing their faces as they answer.", "Look at the movement of his arms in the first picture.", "What does the key touch?", "Say “red” and both choices. Listen to the endings."],
 41:["Point to square seven. Name the object and spell the word together.", "Find the boy in red. Blend the sounds below him.", "Look below the boy reading. When do you use that object?", "Say “lock” slowly. Listen to the ending."],
 42:["Ask pupils to choose a toy that can fly and mime playing with it.", "Check the bottom of each toy for small wheels.", "Find the brown board. What is in the holes?", "Compare the heights of the bears."],
 43:["Follow the coloured lines on the chart. Ask pupils to mime the Friday activity.", "Count the coloured circles down the list of days.", "Find Tuesday and move down one row.", "Follow the line from Friday to the purple circle."],
 44:["Find the striped animal. Ask pupils to name it, then make its sound.", "Find an animal that can fly in the cage on the left.", "Look for a long body under the light.", "Find the spotted animal next to the horse."],
 45:["Point to the pupils in the queue. Ask the class to guess the place and name two animals.", "Whose head nearly reaches the treetop?", "Look at the nose of the large animal by the pond.", "Read the sign above the counter where the pupils are waiting."],
 46:["Mime long ears as in the picture. Give pupils time to answer before swapping roles.", "Check the thick wool and ears on the green card.", "Find black stripes in the top right picture.", "Flap your arms and imagine flying."],
 47:["Say the first sound together. Ask pupils to find another animal on the table with the same first sound.", "Which choice begins like “book”?", "Look in the grass. Make a long “sss” sound.", "Read the cards from top to bottom and check the last letters."],
 48:["Point to the boy with glasses. Help pupils name one animal they like and one they dislike.", "Check the card beside the smiling face at the top left.", "Check the card beside the unhappy face at the top right.", "Compare the two expressions of the girl in a headscarf. Check her cards."],
 49:["Point to picture 2b. Count together, then invite pupils to give a full sentence.", "Say “elephant”. Does it start with a vowel sound?", "Count the monkeys on the branch and on the ground.", "Count the ducks on the left. What do we say for just one?"],
 50:["Mime hopping as you give the clues. Ask pupils to find the matching silhouette and answer.", "Find the fins and tail in the bottom left silhouette.", "Look for a flash above the camera in the top left sign.", "Put a finger to your lips. How can you avoid waking the animal?"],
 51:["Point to the first cage. Ask pupils to name a clue before guessing the animal.", "Look for an orange vegetable in the top row of cages.", "Who could make the fine threads in the corner of cage five?", "Count the top row, then keep counting along the bottom row."],
 52:["Point to the bottom row. Ask pupils to count the dogs and answer. Repeat with another animal.", "Find whiskers and a tail in the middle of the top strip.", "Count heads at the far right of the bottom strip.", "Look for many small legs in the middle of the bottom strip."],
 53:["Have pupils find the day on the poster. Help them complete the place and time in Ana’s note.", "Read the name after “Place”.", "Find “Time” and read the number before “o’clock”.", "Match the number after “RM” on the fee line to Ana’s note."],
 54:["Point to the three plates at the front. Let partners choose a food to buy together.", "Read the word after “Day” on the banner.", "Find the stall with colourful drinks.", "Look at the yellow food with holes on the middle plate."],
 55:["Invite pupils to find a favourite food on the table and take turns asking a friend about theirs.", "Match the food name to the first word on the stall sign.", "Find the fruit in segments at the end of the table.", "Move one plate to the right of the eggs."],
 56:["Read the dialogue at the bottom. Ask pairs to repeat the question about ice cream and give their own answers.", "Look at the fruit held by the smiling girl in a headscarf.", "Find the boy with glasses in the bottom row and check his plate.", "Follow the second question across to its reply."],
 57:["Play the song. Ask pupils to point to the fruit each time they hear its name. Invite them to name one fruit.", "Find the yellow kernels in the third picture on the bottom row.", "Listen again and point to each food as you hear it.", "Look at the white grains in the top left picture."],
 58:["Point to picture two. Have pupils find the jar and say where it is before describing Alex’s actions.", "Why is Alex looking at an empty bowl in picture one?", "What is Alex holding in his front paws in picture four?", "Follow the red marks in picture five to Alex’s paws."],
 59:["Show pictures seven and eight. Ask why Alex’s fur is wet. Invite pupils to copy his expression.", "Find the small animal on the far left of picture six.", "Look at the splash in picture seven. What colour is the liquid?", "Look at Alex’s ears and eyes in picture eight. Is he smiling?"],
 60:["Find the grapes in the fridge. Change the fruit in the question and ask pupils to answer from the picture.", "Look for a bunch of small fruit on the left shelf.", "Find spiky leaves beside the cut orange.", "Match the small pot to picture F below the fridge."],
 61:["Act out the father and daughter’s conversation. Use the ticks and crosses below to ask about other foods.", "Check the tray on the shelf above the girl.", "Find the cross on the bottom row. Look to its left.", "Find the green leaves. What does a tick mean?"],
 62:["Ask pupils to read the name badges and match each child to the food in their lunch box.", "Read the name badge of the pupil with the blue box.", "Look beside the chicken. Are there long strands or small grains?", "Read the name badge of the pupil with the yellow box."],
 63:["Let pupils choose two ingredients, draw a sandwich and finish a short message to a friend.", "Find a fruit that starts with the same sound as “pen”.", "Find “corn” in row two. Move one box left.", "Read the word between the two pencil pictures."],
 64:["Count the dots on the die. Have pupils mime the animal action in the same row.", "Find two dots. Look at the end of that row.", "Find the animal with a mane and count the dots to its left.", "How does the animal with no legs in the purple row move?"],
 65:["Point to two dots on the die. Help pupils ask a partner the question and listen for a yes or no answer.", "Find one dot. Check both pictures at the end of the row.", "Look inside the small container in the purple row.", "Look at the fruit beside the sandwich in the blue row."],
 66:["Ask pupils to touch their own shoulder. Point to the teacher’s shoulder in the picture and say the word together.", "Touch both shoulders. Which part above them can you nod?", "Open one hand. Wiggle all five, one at a time.", "Find the part below the teacher’s shorts. Imagine taking a step."],
 67:["Ask pupils to point to their eyes without touching them. Repeat the question with hands and knees.", "Close your eyes briefly. What do you open to see again?", "Find the bends in the jumping child’s legs.", "Are the shoes of the child with raised arms touching the ground?"],
 68:["Find the robot’s arm. Repeat with the leg and ask pupils to rearrange the letters to spell the word.", "Start with h. Check that all the letters are available.", "Find the part with colourful buttons.", "Put e in the middle. Check the letters on either side."],
 69:["Mime smelling a flower. Repeat with the action of listening to a buzzing sound.", "Imagine hearing a bell. Point to both sides of your head.", "Say your name softly. What moves on your face?", "Match the first letter of “you” to its capital letter."],
 70:["Find Jon by the pool. Ask pupils to describe one thing he can do and one he cannot do.", "Look at the picture where Jon is smiling. What is he doing?", "Find Rani on the left. Read the word after “I”.", "Look at the rope around Rani’s feet. Did she clear it?"],
 71:["Play the part of Rani. Ask pupils to mime skipping and answer a partner’s question.", "Find the pupil holding both ends of a rope.", "Is the child on the far right using a rope?", "Look at the gap between Ana’s fingers and her shoes."],
 72:["Ask about an action on the chart. Have pupils draw an action and write a sentence about what they can or cannot do.", "Count one face per column in the top row.", "Find the pupil with both feet off the ground. Read the name below.", "Can Ana reach the tips of her shoes?"],
 73:["Ask pupils to point to the shape of Robo’s head. Invite them to say one special thing about a friend.", "Look at Robo’s mouth in picture one. Do the corners turn down?", "Count the sides of the yellow shape below Robo’s head.", "Trace the outline of the first shape on the left above the story."],
 74:["Compare the complete cat with the first picture below it. Ask pupils to name the missing shapes and point to where they belong.", "Trace the cat’s face without including the ears.", "Compare picture two with the large cat. Look below the body.", "Compare the gap under the head with the large cat’s body. Count the sides."],
 75:["Have one pupil close their eyes and point to a colour on the wheel. Ask them to name the action and do it if they can.", "What is the girl holding in the pink section?", "Count the feet touching the ground in the green section.", "Follow the fingers of the girl bending down."],
 76:["Ask pupils to point to the cap in the boy’s hand. Compare it with the cap on the floor.", "Compare the clothes on the wall with the shoes under the bed.", "Find a white pair on the floor that you wear on your feet.", "Find the cap in front of the chair. What is it resting on?"],
 77:["Point to the shirt on the hanger. Ask pupils to compare it with the top the girl is holding.", "Look at the blue item the girl is holding.", "Find the purple item near the girl’s feet.", "Look at the length of the clothes on the floor on the right."],
 78:["Move a counter around the board. Have pupils name each item of clothing and its colour before moving on.", "Find START and look one square to the left.", "Look for long sleeves at the top bend.", "Follow the path from the red shoes towards FINISH."],
 79:["Role-play Rani’s conversation with the police officer. Help pupils describe what Rani’s mother is wearing.", "Who is Rani hugging in the last picture?", "Check what Mum is wearing in picture four.", "Look at Rani’s arms in picture six."],
 80:["Put the pictures in the order of the story on page 79. Read each statement and ask pupils to point to the evidence.", "Remember the moment Rani finds her mother.", "Check Rani’s head in the picture below.", "Look at Rani’s outfit. Find a word beginning with d."],
 81:["Clap as you say “shirt” and “shoes”. Ask pupils to repeat the sound both words start with.", "Say “shirt” slowly. Listen for the first sound.", "Find c followed by h at the start of a word.", "Look at the pink object held in both hands."],
 82:["Assign the four roles. Have each pupil name their character’s clothes and the colour of each item.", "Find Ming with his glasses and check his outfit.", "Compare the girl in a headscarf with Jon. Are their outfits the same?", "Find the pupil on the far right. Read the name in sentence four."],
 83:["Complete Jon’s and Rani’s cards orally. Ask pupils about clothes they wear for a celebration.", "Look at the sleeveless item Jon is wearing.", "Find the festival name above Jon’s card.", "Look at the top under Rani’s sari."],
 84:["Act out the final scene. Discuss how to separate white clothes from coloured ones.", "Listen for the name Mum says in picture one.", "Mum is sorting the clothes. Which one is different?", "Look at the item Mum holds in picture four."],
 85:["Point to the two outer cups. Invite pupils to predict the colour in the middle cup before showing the result.", "Count each cup in step one.", "Compare the water levels in step two.", "Match the curved strips to the list of materials."],
 86:["In groups of four, choose a leader to name an action. The others answer and show what they can do. Rotate leaders.", "Follow the line from number one.", "Clap once. Which parts touch?", "Find the rope curving below the pupil’s feet."],
 87:["Give a clue about a garment and its colour. Whoever finds it gives the next clue.", "Find the skirt in the top row. Move one square right.", "Find “blouse” and look directly above it.", "Check the two colours to the left of the purple circle below."],
 88:["Mark a pretend kerb in the classroom. Model stopping, looking both ways and crossing with an adult when it is safe.", "Find the walking figure on the signal at the far left.", "Look at how the pupils wait for the bus.", "Find the handlebars and basket in front of the boy with glasses."],
 89:["Point to the vehicles and ask pairs to match each one to the safety equipment in the picture.", "Read the first letter of the guard’s sign.", "Look at the strap across the passenger’s shoulder.", "Which vehicle has many seats and windows?"],
 90:["Show one picture at a time. Ask pupils to tell Ming when to stop and where to cross.", "Find the word before “light” in picture two.", "Read the words after “Look” in picture three.", "Check the feet and toy of the child at the back in picture five."],
 91:["Read a clue. Have pupils point to the matching picture, then say two words that rhyme.", "Check the weather around the child in a yellow hood.", "Find the pupil waiting at the crossing as a car goes past.", "Say “light”. Find a word with the same ending sound."],
 92:["Have partners ask how they get to school. Each chooses a picture and completes a sentence about their own journey.", "Look for wheels on the toy.", "Find two large wheels. Look at the child holding them.", "Read the sentence about the train. Which word comes before “train”?"],
 93:["Act out both pictures. Ask pairs to practise saying sorry, offering help and thanking a friend.", "Find the small red object between their hands.", "Look at the tears and the shape of the mouth.", "What would you say to a friend who helped you?"],
 94:["Act out Mr Omar’s reminder. Ask pupils to show which picture supports their answer.", "Check the gate and the pupils’ clothes in picture one.", "Find the rider in a helmet. Look at the vehicle.", "Check the road markings under the pupils’ feet in the last picture."],
 95:["Copy a facial expression. Ask a partner to choose the matching number and answer with “he” or “she”.", "Compare the teacher’s face with the five examples.", "Look at the smile of the child playing ball.", "Compare the eyebrows and hands of the girl in a headscarf with the examples."],
 96:["Divide a paper plate into four sections. Have pupils colour them, add days and draw faces. Let them describe the feelings to a partner.", "Find the long tool above the plate in step one.", "Touch each coloured section on the final plate as you count.", "What did the pupil add between steps three and four?"],
 97:["Show a facial expression and ask pupils to choose a way to calm down. Count together from one to ten.", "Find two pupils facing each other.", "Follow the numbers around the boy to the last one.", "Find the child sitting calmly. Where is the child?"],
 98:["Find four activities at the beach. Ask pupils to mime one so their partner can guess it.", "Follow the string upwards from the boy’s hand.", "Are there waves around them?", "Find the star shape in the sand and look to the right."],
 99:["Ask pupils to name the beach activities. Find the litter at the bottom and discuss how it could harm animals.", "Find the person standing on a board in the sea.", "Look at the small objects in the sand between two pupils.", "What has been left behind at the bottom of the picture?"],
 100:["One pupil suggests an activity at the beach. The other accepts, shows uncertainty or politely declines. Swap roles.", "Where would you use a swimming ring?", "Read the reply from the smiling pupil in a headscarf.", "Find the animal with a shell and flippers."],
 101:["Point to an action and ask “What’s he doing?” or “What’s she doing?” Have partners take turns giving complete answers.", "Find the small towers made of sand.", "Follow the string from the boy’s hand to the sky.", "Find the round, colourful object above the hand."],
 102:["Point to objects and ask where they are. Encourage pupils to use “in”, “on” or “under” in their answers.", "Where is the bottle beside the grapes?", "Look at the small shape on the sand tower.", "Find red claws beside the mat."],
 103:["Read two words from each letter group. Then ask pupils to compare the colour of the water in both pictures.", "Match the red letters in “starfish” to a pair in another word.", "Find an animal name with u followed by r.", "Say “brown”. Listen for the same ending sound."],
 104:["Ask one group to say a word. The other group finds another word with the target sound. Swap roles.", "Find the red letters in “shore”. Look for the same pair on the right.", "Say “turtle” slowly. Listen to the sound after t.", "Match the two red letters in “noise” to another word."],
 105:["Ask pupils to draw a happy face for things that belong on the beach and a sad face for litter.", "Which object would become litter if left behind?", "Find number nine at the bottom left. Check the animal’s shape.", "Find the container with sand and a shovel. Read its number."],
 106:["Show the materials numbered one to three. Have pupils name each one and write its number on the matching bin.", "Match the label on the blue bin to a material in the picture.", "Find the bin marked GLASS. Check its colour.", "Read the orange bin label. Find the number beside the matching bottle."],
 107:["Give pairs picture cards of recyclable items. Take turns placing a card under the matching bin colour and saying where it goes.", "Find the bin with a plastic bottle above it.", "Match the jar’s material to the glass bottle below.", "Look at the small object the teacher holds up behind the pupils."],
 108:["Ask pupils to find the time, date and location icons on the poster. Read each detail aloud.", "Find the location symbol and read the name beside it.", "Find the clock and read the first number on that line.", "Find the calendar symbol. Read the word after the number five."],
 109:["Arrange the five parts of the email. Start with the greeting and end with the writer’s name. Write on paper only.", "Read the first line of the reply.", "Find the sentence with eight o’clock. Read the day after “on”.", "Read the name below “Your friend”."],
 110:["Ask pairs to choose a card from one to six and discuss whether the action is safe. Swap roles and name one feeling.", "Imagine a car approaching. Would you have time to stop if you ran?", "Find the pupil walking on white stripes. Read the card number.", "Match the top light to the red word beside it."],
 111:["A pupil silently acts out a card and a partner guesses the action. Then match the three materials to the bin colours.", "Find the string leading to the sky. Read the card number.", "Read the material on the same row as the brown bin.", "Look around the turtle in the bottom right picture."],
 112:["Point to the acknowledgements heading. Have pupils complete a thank-you message for someone who helps them learn.", "Imagine someone helped you. How would you thank them?", "Read the last word in the first paragraph.", "Check the last four letters. Look for two o’s together."],
 cover:["Show the front cover. Ask pupils to find the toys and predict what they will learn about.", "Look for a pink shape below the title.", "Check the shapes and colours in the basket. Can you eat them?", "Count each child’s face once. Leave out the animals."],
 rukun:["Point to the coat of arms and invite the class to say the name of the country together.", "Say the name of our country slowly. What sound comes first?", "Find the two tigers. Are they above or below the words?", "A friend lends you a pencil. What do you say?"],
 i:["Point to the job titles. Ask pupils to mime writing or drawing and have a partner guess the role.", "Read the first letter of the large title at the top.", "Show the number on the kite with your fingers.", "Which choice starts with the same sound as “write”?"],
 ii:["Ask pupils to point to a number and a letter. Read the longer words aloud for them.", "Find the emblem at the top that also appears on the national principles page.", "Find a line with a year. What do you see?", "Compare the letters in the middle paragraph with the colour of charcoal."],
 iii:["Find the animal unit in the contents. Help pupils follow the row and turn to page 45.", "Follow “Hello, Friends!” across to the page number.", "Find 55 and move left to the unit title.", "Which title is closer to the top?"],
 iv:["Point to the three book pictures. Ask pupils to hold up their own textbooks.", "Read the cover of the first book on the left.", "Point to the two outer books. Read the title between them.", "Could you write with the object beside the book?"],
 v:["Point to an icon. Ask one pupil to mime the skill silently while a partner guesses.", "Which part of the body do you use with headphones?", "Hold a pencil and show how to form a letter.", "Imagine using a microphone in front of the class. What are you doing?"],
 vi:["Offer two topics. Have pupils point to their choice and say what they like about it.", "Look for “play” in a unit title.", "Would you find eggs in a kitchen or a wardrobe?", "What word includes your hands, legs and head?"],
 vii:["Find the example of sharing. Model a polite way to offer a toy and take turns.", "Imagine two friends want the same toy. How can they take turns?", "Which snack in your lunch box gives you vitamins?", "Say the first sound in “cat”. What helps you read it?"],
 viii:["Wave like the teacher in the picture and invite the whole class to return the greeting.", "Compare the person at the whiteboard with the pupils at the desks.", "Look above the teacher’s head for a round object.", "Read the word after “Good”. Think of when school starts."],
 loan:["Point to the form without entering any personal details. Ask pupils to show how to turn pages carefully.", "What can you take home from a library?", "Look at “Name”. What does the teacher call out when taking attendance?", "Think about the pupil who will need the book next year."],
 back:["Point to the animal beside the pupil. Ask pairs to match each capital letter to its small letter.", "Find a capital letter the colour of a tomato.", "Say “A, B” and add one more letter.", "Who has a hand raised in greeting?"],
};
function teacherNotes(){
 const p=lessonInfo(),id=current.id,[q,a]=p.talk;
 const [pairTask,...hints]=exploreTeachingNotes[id];
 const vocab=p.items.map(([w])=>'<li><b>'+esc(w)+'</b></li>').join('');
 const key=p.quiz.map(([question,answer],j)=>'<li>'+esc(question)+' <b>'+esc(answer)+'</b><br><small>'+esc(hints[j])+'</small></li>').join('');
 const model=p.items.slice(0,3).map(x=>x[0]).join(', ');
 const pad=current.explore[4].words;
 const extra=id==='10'?'Place a pencil, a pencil case and coloured pencils on a desk. Name them in any order. Ask one pupil to point and another to say the word.':id==='11'?'Hide the dots. Point to the cards on the board from left to right. Ask pupils to complete “It’s a …” with “ruler”, “rubber” or “book”. Find the real objects in the classroom.':'';
 dialog('Teacher guide · '+(id==='rukun'?'National Principles':pgLabel(id)),`<div class="helptext lessonNotes" lang="en"><h3>${esc(p.title)}</h3>
 <p><b>Learning objective</b> · Pupils identify at least three items on the page and give one spoken response with support.</p>
 <div class="row">${mBtn('print',icon('printer')+'Print worksheet',0,'lite print')}${sheetLink(id,'Original PDF')}${demoMode?'':'<a class="lite" target="_blank" rel="noopener" href="?demo=1#page/'+id+'/explore">Class demo</a>'}</div>
 <h3>1 · Point and say <small>5 min</small></h3>
 <p>Open <b>Words</b> in Explore. Start with <b>${esc(model)}</b>. Tap one example at a time and pause for pupils to repeat it. Use <b>Slow</b> if needed.</p>
 ${widePage(id)?'<p>Yellow dots mark this page. Light blue dots mark the facing page. Select <b>Hide dots</b> to show just the picture.</p>':''}
 <ul class="vocabList">${vocab}</ul>
 ${extra?'<p class="example">'+esc(extra)+'</p>':''}
 <h3>2 · Find and match <small>5 min</small></h3>
 <p>In <b>Find</b>, play a word. Ask pupils to point to the picture or text before choosing a number. Select <b>Show word</b> if they need a clue. Continue with <b>Match</b> in pairs.</p>
 <h3>3 · Talk in pairs <small>5 min</small></h3>
 <p>${esc(pairTask)}</p><p class="example"><b>Teacher</b> &nbsp; ${esc(q)}<br><b>Pupil</b> &nbsp; ${esc(a)}</p>
 <h3>4 · Write and check <small>5 min</small></h3>
 <p>Ask pupils to trace <b>${esc(pad.join(', '))}</b>. Beginners can start with one example. Let pupils try the quiz independently. <b>Hint</b> gives pupils a clue in Malay.</p>
 <details><summary>Quiz answers and prompts</summary><ol>${key}</ol></details>
 <p><b>Quick check</b> · Can each pupil say three words or phrases and respond to a partner? Choose one tricky example to practise again together.</p></div>`,'guidebox')
}
function tracePrint(w){
 const width=k=>'mw'.includes(k)?105:'il'.includes(k)?48:'fjrt'.includes(k)?60:80;
 let cursor=14;
 const model=[...w].map(k=>{
  const x=cursor;cursor+=width(k);
  return '<path transform="translate('+x+' 5)" d="'+lines[k]+'"/>'
 }).join('');
 return '<svg class="dottedInk" width="'+(cursor+10)/15+'mm" height="10mm" viewBox="0 0 '+(cursor+10)+' 150" aria-hidden="true" fill="none" stroke="#848484" stroke-linecap="round" stroke-dasharray="3 11" stroke-width="5.8">'+model+'</svg>'
}
function printClass(){
 const p=lessonInfo(),id=current.id,[q,a]=p.talk;
 const items=p.items.slice(0,4),idx=[2,0,3,1];
 const part=(num,name,hint)=>`<h3><b>${num}</b> ${name} <small>${hint}</small></h3>`;
 const opts=p.quiz.map(([question,answer,other,bm],i)=>{
  const order=(pdf(id)+i)%2?[answer,other]:[other,answer];
  return `<div class="printQ"><div><b>${i+1}. ${esc(question)}</b><small>${esc(bm)}</small></div><div>${order.map(s=>'○ '+esc(s)).join('<br>')}</div></div>`
 }).join('');
 const el=document.createElement('article');el.id='classPrint';
 el.innerHTML=`<header><span>My English Buddy Year 1</span><b>${pgLabel(id)} · Explore</b></header>
 <h1>${esc(p.title)}</h1><div class="identity">Name _______________________________ &nbsp; Class __________ &nbsp; Date __________</div>
 ${part('A','Match.','Padankan perkataan dengan maksudnya.')}
 ${items.map(([w],i)=>'<div class="printPair"><span>'+esc(w)+' &nbsp; ●</span><span>● &nbsp; '+esc(items[idx[i]][1])+'</span></div>').join('')}
 ${part('B','Look at your book. Circle the answer.','Rujuk buku dan bulatkan jawapan.')}
 ${opts}
 ${part('C','Trace and copy.','Surih dan salin.')}
 ${current.explore[4].words.map(w=>'<div class="printTrace"><strong>'+esc(w)+'</strong>'+tracePrint(w)+tracePrint(w)+'</div>').join('')}
 ${part('D','Speak with a friend.','Baca bersama rakan. Tukar peranan.')}
 <div class="printTalk"><b>A</b> &nbsp;${esc(q)}<br><b>B</b> &nbsp;${esc(a)}</div>
 <footer>□ I can say three words. &nbsp; □ I can answer my friend. <b>© Mr. Asnawi Romly</b></footer>
 <div class="watermark">© Mr. Asnawi Romly</div>`;
 $('#classPrint')?.remove();document.body.append(el);
 const before=document.title;document.title='English Buddy - '+pgLabel(id)+' - Explore';
 const tidy=()=>{el.remove();document.title=before};
 window.addEventListener('afterprint',tidy,{once:true});window.print()
}
