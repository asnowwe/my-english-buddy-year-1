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
 ${mBtn('teacher',icon('book')+'PdP',0,'lite teachButton','aria-label="Panduan PdP"')}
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
function teacherNotes(){
 const p=lessonInfo(),id=current.id,[q,a,tip]=p.talk;
 const vocab=p.items.map(([w,b])=>'<li><b>'+esc(w)+'</b> · '+esc(b)+'</li>').join('');
 const key=p.quiz.map(([q,a],j)=>'<li>'+esc(q)+' <b>'+esc(a)+'</b><br><small>'+esc(p.tips[j])+'</small></li>').join('');
 const model=p.items.slice(0,3).map(x=>x[0]).join(', ');
 const pad=current.explore[4].words;
 const extra=id==='10'?'Letak tiga benda sebenar di atas meja. Sebut “pencil”, “pencil case” atau “coloured pencils” secara rawak. Minta seorang murid tunjuk benda itu dan seorang lagi sebut namanya.':id==='11'?'Tutup nombor pada gambar. Tunjuk kad pada papan putih dari kiri ke kanan. Murid melengkapkan “It’s a …” dengan “ruler”, “rubber” atau “book”. Minta mereka tunjuk objek sebenar pula.':'';
 dialog('PdP · '+pgLabel(id),`<div class="helptext lessonNotes" lang="ms"><h3>${esc(p.title)}</h3>
 <p>Murid mengenal pasti sekurang-kurangnya tiga sasaran pada halaman ini dan memberi satu respons lisan dengan bimbingan.</p>
 <div class="row">${mBtn('print',icon('printer')+'Cetak latihan tambahan',0,'lite print')}${sheetLink(id,'PDF asal')}${demoMode?'':'<a class="lite" target="_blank" rel="noopener" href="?demo=1#page/'+id+'/explore">Demo kelas ↗</a>'}</div>
 <h3>1 · Tunjuk dan sebut <small>5 minit</small></h3>
 <p>Buka Words dalam Explore. Tekan tiga contoh dahulu dan beri masa untuk murid meniru sebutan. Mulakan dengan <b>${esc(model)}</b>. Gunakan Slow jika perlu.</p>
 ${widePage(id)?'<p>Nombor kuning menandakan halaman ini. Nombor biru muda membuka perkataan pada halaman sebelah. Gunakan Hide dots untuk menunjukkan gambar tanpa nombor.</p>':''}
 <ul class="vocabList">${vocab}</ul>
 ${extra?'<p class="example">'+esc(extra)+'</p>':''}
 <h3>2 · Cari dan padankan <small>5 minit</small></h3>
 <p>Dalam Find, mainkan satu perkataan. Minta murid tunjuk gambar atau teks sebelum memilih nombor. Gunakan Show word sebagai bantuan. Teruskan dengan Match secara berpasangan.</p>
 <h3>3 · Bercakap berpasangan <small>5 minit</small></h3>
 <p>${esc(tip)}</p><p class="example"><b>Guru</b> &nbsp; ${esc(q)}<br><b>Murid</b> &nbsp; ${esc(a)}</p>
 <h3>4 · Tulis dan semak <small>5 minit</small></h3>
 <p>Surih <b>${esc(pad.join(', '))}</b>. Murid yang baru bermula boleh mencuba satu dahulu. Galakkan murid cuba kuiz sendiri. Tekan Hint untuk mendapatkan satu petunjuk dalam bahasa Melayu.</p>
 <details><summary>Jawapan kuiz untuk guru</summary><ol>${key}</ol></details>
 <p>Semak secara lisan sama ada murid boleh menyebut tiga sasaran dan memberi respons. Pilih satu perkataan yang masih sukar untuk diulang bersama kelas.</p></div>`,'guidebox')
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
