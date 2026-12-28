'use strict';
const $=(sel,el=document)=>el.querySelector(sel), $$=(sel,el=document)=>[...el.querySelectorAll(sel)];
const app=$('#app'), header=$('#header'), modal=$('#modal'), bg=$('#music'), player=$('#speaker');
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;");
const icons={
 printer:'<path d="M6 8V3h12v5M6 17H3a1 1 0 0 1-1-1v-6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v6a1 1 0 0 1-1 1h-3M6 14h12v7H6zm11-3h2"/>',
 download:'<path d="M12 2v13m-5-5 5 5 5-5M4 15v5h16v-5"/>',
 home:'<path fill="#209bfa" stroke="#1b87e6" d="M3 10 12 2l9 8v10q0 1-1 1h-5v-7H9v7H4q-1 0-1-1Z"/><path stroke="#1263c7" d="M1.5 10.5 12 2l10.5 8.5"/>',
 units:'<g stroke-width="1.4"><rect x="2" y="4" width="5" height="16" rx="1.5" fill="#ff8c4a" stroke="#fa6530"/><rect x="8" y="2" width="5" height="18" rx="1.5" fill="#33c5aa" stroke="#0bb29f"/><path d="m14 6 4-1 4 14-4.5 1Z" fill="#9b78ed" stroke="#8559d6"/><path d="M3 8h3m3-2h3m4 3 2.5-.6M3 17h3m3 0h3" stroke="#fff"/></g>',
 star:'<path fill="#ffcf23" stroke="#f5980c" stroke-width="1.35" d="M10.5 3q1.5-3 3 0l2.15 4.45 4.85.72q3.1.4.85 2.7l-3.56 3.52.85 4.9q.55 3.08-2.23 1.65L12 18.62l-4.41 2.32q-2.8 1.45-2.23-1.65l.85-4.9-3.56-3.52q-2.25-2.3.85-2.7l4.85-.72Z"/><path d="m11.6 6-1.8 3.5-3.4.48" stroke="#fff7bd" stroke-width="1.8"/>',
 music:'<path d="M9 17V6l12-3v12M9 10l12-3"/><ellipse cx="5.7" cy="17.9" rx="3.3" ry="2.5" fill="currentColor"/><ellipse cx="17.7" cy="15" rx="3.3" ry="2.5" fill="currentColor"/>',
 help:'<path d="M7.6 8a4.4 4.4 0 1 1 6.9 3.5c-2 1.4-2.5 1.4-2.5 4" stroke-width="3"/><circle fill="currentColor" cx="12" cy="20" r=".8"/>',
 play:'<path d="M6 4q0-2 2-1l13 8q1.6 1 0 2L8 21q-2 1-2-1Z" fill="currentColor" stroke="none"/>',
 book:'<path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1Zm0 0v14"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="1.6"/><rect x="14" y="3" width="7" height="7" rx="1.6"/><rect x="3" y="14" width="7" height="7" rx="1.6"/><rect x="14" y="14" width="7" height="7" rx="1.6"/>',
 close:'<path d="m6 6 12 12M6 18 18 6"/>',
 check:'<path d="m4 12 5 5 11-11" stroke-width="3"/>',
 sound:'<path fill="currentColor" d="M3 9h4l5-4v14l-5-4H3Z"/><path d="M16 8q4 4 0 8m3-11q7 7 0 14"/>',
 mic:'<rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 11a7 7 0 0 0 14 0m-7 7v4m-4 0h8"/>',
 listen:'<path d="M3 16V12a9 9 0 0 1 18 0v4"/><rect x="3" y="12" width="5" height="9" rx="2"/><rect x="16" y="12" width="5" height="9" rx="2"/>',
 write:'<path d="M4 15 16 3q1.5-1.5 3 0l2 2q1.5 1.5 0 3L9 20l-6 1Zm10-10 5 5M5 15l4 4"/>',
 heart:'<path d="M12 21C9 18 2 14 2 8a5 5 0 0 1 10-1A5 5 0 0 1 22 8c0 6-7 10-10 13Z"/>',
 undo:'<path d="M4 11c2-5 6-7 11-5 8 3 6 14-2 14H7M3 4v8h8"/>',
 erase:'<path d="M7 20h6l9-10L14 2 2 15Zm0-10 8 8M7 20h15"/>',
 slow:'<circle cx="12" cy="14" r="8"/><path d="M12 14V9m0 5 3 2M10 2h4"/>',
 zoom:'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M7 10h6m-3-3v6"/>',
 stop:'<rect x="5" y="5" width="14" height="14" fill="currentColor" rx="2"/>',
};
const icon=(id,cls='')=>`<svg class="icon ${cls}" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2">${icons[id]||icons.book}</svg>`;
const emojiRx=/(?:[\u{1F1E6}-\u{1F1FF}]{2}|[\u{1F300}-\u{1FAFF}\u2600-\u27BF]\ufe0f?)/gu;
function art(s){
 const code=stickers[s.replaceAll('\ufe0f','')];
 return code?`<img class="sticker" draggable="false" alt="" src="stickers/${code}.svg">`:esc(s);
}
const imageText=s=>esc(s).replace(emojiRx,e=>art(e));
const clean=s=>s.toLowerCase().replace(/\ba4 paper\b/g,'a four paper').replace(/[^a-z ]/g,'').trim();
const shades={red:'#ff494c',blue:'#218bff',yellow:'#ffda27',white:'#fff',green:'#29c772',black:'#28334b',pink:'#ff85be',purple:'#9b5add',orange:'#ff9328',brown:'#9f5932'};
function picture(s,colour=false){
 if(!s)return '';
 if(s.match(emojiRx))return imageText(s);
 if(current?.id==='27'&&['orange','black','pink','green','purple','blue'].includes(clean(s)))colour=true;const x=clean(s),mark=wordPics[x]||wordPics[x.replace(/s$/,'')];
 if(current?.id==='77'&&['shirt','shorts','skirt','trousers'].includes(x)){
  return `<span class="clothesPic crop-${x}"><img src="pages/49.jpg" alt=""></span>`
 }
 if(x==='desk')return '<span class="deskPic"><img src="pages/15.jpg" alt=""></span>';
 if(x==='sandcastle')return '<span class="sandPic"><img src="pages/56.jpg" alt=""></span>';
 return shades[x]&&(colour||x!=='orange')?`<i class="colour-dot" style="--swatch:${shades[x]}"></i>`:mark?art(mark):'';
}
const shuffle=items=>{let a=[...items];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const labels={cover:'Front cover',rukun:'Rukun Negara',loan:'Book loan',back:'Back cover'};
const pgLabel=id=>labels[id]||'Page '+id;
const span=u=>u.first?'Pages '+u.first+'–'+u.last:'Covers, i–viii & 112';
const idFor=(id)=>Object.hasOwn(pages,id)?pages[id]:null;
const skillIcons={L:'listen',S:'mic',R:'book',W:'write',P:'sound',A:'heart'};
const tags=(s)=>[...s].map(k=>`<span class="skill sk-${k}">${icon(skillIcons[k])}${skills[k]}</span>`).join('');
const demoMode=new URLSearchParams(location.search).get('demo')==='1';
let saved=emptyProgress(),device=!demoMode;
if(demoMode){
 const note=document.createElement('div');note.className='demoBar';note.lang='en';
 note.innerHTML='Class demo · Progress is not saved. <a href="./">Exit demo</a>';
 document.body.prepend(note)
}
function emptyProgress(){return {done:[],last:null,steps:{},ph:{},rhymes:{}}}
const progressKey='my-buddy-1';
const levelKey=()=>classOn?'class':exploring?'explore':easyMode?'easy':'more';
const exploreCount=id=>((saved.steps[id]?.mask||0).toString(2).match(/1/g)||[]).length;
const exploreOn=id=>(saved.steps[id]?.level||'explore')==='explore';
const pageIsEasy=id=>(saved.steps[id]?.level??levelKey())==='easy';
// Keep the original key and stars. Numeric ids from older versions become strings.
function readProgress(raw){
 const state=emptyProgress();
 if(!raw)return state;
 let old;
 try{old=JSON.parse(raw)}catch{return state}
 if(!old||typeof old!=='object')return state;
 if(Array.isArray(old.done))state.done=[...new Set(old.done.map(String).filter(idFor))];
 state.last=idFor(old.last)?.id||null;
 state.ph=PH.read(old.ph);
 state.rhymes=NR.read(old.rhymes);
 for(const [id,s] of Object.entries(old.steps||{})){
  const p=idFor(id);
  if(!p||!s)continue;
  const valid=k=>Number.isInteger(s[k])?Math.max(0,Math.min(s[k],p[k].length)):0;
  const mask=Number.isInteger(s.mask)?s.mask&63:0;
  state.steps[id]={easy:valid('easy'),more:valid('more'),mask,at:Math.min(5,Math.max(0,Number.isInteger(s.at)?s.at:0)),
    lesson:inOne(id)&&Number.isInteger(s.lesson)?s.lesson&classFull(id):0,seat:inOne(id)&&Number.isInteger(s.seat)?Math.min(classLength(id)-1,Math.max(0,s.seat)):0,
    ...(isWorkshop(p.unit.id)?roadRead9(id,s):{}),
    level:s.level==='class'&&inOne(id)?'class':s.level==='explore'?'explore':s.level==='more'?'more':'easy'};
 }
 return state
}
function refreshSaved(){
 if(!device)return;
 try{saved=readProgress(localStorage.getItem(progressKey))}
 catch{device=false}
}
refreshSaved();
function save(){
 if(!device)return;
 try{localStorage.setItem(progressKey,JSON.stringify(saved))}
 catch{device=false;toast('Progress is available during this visit only.')}
}
const done=id=>saved.done.includes(String(id)),total=u=>u.pages.filter(done).length;
const stepsDone=(id,k=levelKey())=>k==='class'?classCount(id):k==='explore'?exploreCount(id):saved.steps[id]?.[k]||0;
function rememberStep(success=false){
 refreshSaved();
 const id=current.id,k=levelKey(),s=saved.steps[id]??={easy:0,more:0};
 saved.last=id;s.level=k;
 if(classOn){
  if(isWorkshop(current.unit.id))s.version9=2;
  if(success)s.lesson=(s.lesson||0)|(1<<step);
  if(success&&isWorkshop(current.unit.id)&&step===5)s.read9=roadTotal9(id);
  if(s.lesson===classFull(id)&&!done(id))saved.done.push(id);
  s.seat=success?classNext(step,s.lesson):step;save();return
 }
 if(exploring){
  if(success)s.mask=(s.mask||0)|(1<<step);
  if(s.mask===63&&!done(id))saved.done.push(id)
  s.at=success?nextMission(step,s.mask):step;save();return
 }
 if(success){
  // Advancing is sequential. A replay or a level change cannot mint extra stars.
  s[k]=Math.max(s[k],step+1);
  if(s[k]===current[k].length&&!done(id))saved.done.push(id)
 }
 save()
}
function resumeStep(){
 if(classOn&&isWorkshop(current.unit.id))return roadResume9(current.id);
 if(classOn)return classMask(current.id)===classFull(current.id)?0:saved.steps[current.id]?.seat||0;
 if(exploring)return saved.steps[current.id]?.mask===63?0:saved.steps[current.id]?.at||0;
 const n=stepsDone(current.id);
 return n<current[levelKey()].length?n:0
}
function resumePage(){
 const order=units.flatMap(u=>u.pages),last=saved.last;
 if(last&&!done(last))return last;
 if(last){
  const k=saved.steps[last]?.level;
  if(k&&stepsDone(last,k)>0&&stepsDone(last,k)<pages[last][k].length)return last;
 }
 return order.find(id=>!done(id)&&saved.steps[id]&&pageShare(id)>0)
  ||order.find(id=>!done(id))||'1'
}
// Each page is worth one star. All levels lead to that same star.
const classPortion=id=>(classCount(id)+(isWorkshop(pages[id]?.unit.id)?roadPartial9(id):0))/classLength(id);
function pageShare(id){
 if(done(id))return 1;
 const p=pages[id];return Math.max(classPortion(id),exploreCount(id)/6,stepsDone(id,'easy')/p.easy.length,stepsDone(id,'more')/p.more.length)
}
const unitShare=u=>u.pages.reduce((sum,id)=>sum+pageShare(id),0)/u.pages.length;
const pct=f=>f>=1?100:f<=0?0:Math.min(99,Math.max(1,Math.round(f*100)));
const unitName=u=>u.id===11?'Other pages':'Unit '+u.id;
const bar=(count,max,label='Activities')=>{
 const fraction=Math.max(0,Math.min(count/max,1));
 return `<div class="bar" role="progressbar" aria-label="${esc(label)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct(fraction)}"><i style="width:${fraction*100}%"></i></div>`
};
function progressRow(f,label){
 return `<div class="progressRow${f>0?' started':''}">${bar(f,1,label)}<span>${pct(f)}%</span></div>`
}
const unitRow=u=>progressRow(unitShare(u),unitName(u)+' progress');
function pageRow(p){
 const f=pageShare(p.id);
 if(!f||done(p.id))return '';
 return `<div class="pagePartial"><span>Continue</span>${progressRow(f,pgLabel(p.id)+' progress')}</div>`
}
function liveUnit(u){
 const f=unitShare(u);
 return `<a class="liveUnit" href="${u.id===11?'#reference':'#unit/'+u.id}" aria-live="polite">${unitName(u)}<b>${pct(f)}%</b></a>`
}
function updateMeters(){
 if(!current)return;
 const meter=$('.steptrack .bar');
 if(!meter)return;
 const n=classOn?classCount(current.id):exploring?exploreCount(current.id):Math.max(step+(active?0:1),stepsDone(current.id)<current.tasks.length?stepsDone(current.id):0);
 const f=classOn?classPortion(current.id):n/current.tasks.length;
 meter.setAttribute('aria-valuenow',pct(f));$('i',meter).style.width=f*100+'%';
 const badge=$('.steptrack .liveUnit b');if(badge)badge.textContent=pct(unitShare(current.unit))+'%'
}

let statusTimer;
function toast(msg){
 const box=$('#status');clearTimeout(statusTimer);
 // A modal hides messages outside the dialog from sight and assistive technology.
 if(modal.open){
  let note=$('#dialogHint');
  if(!note){
   note=document.createElement('p');note.id='dialogHint';note.className='guide';
   note.setAttribute('role','status');$('.dialogbar',modal).after(note)
  }
  box.className='';note.textContent=msg;statusTimer=setTimeout(()=>note.remove(),3500);return
 }
 box.textContent=msg;box.className='shown';statusTimer=setTimeout(()=>box.className='',3500)
}
function readHint(word){
 if((classOn||exploring)&&$('#speechNote')&&!modal.open){$('#speechNote').textContent='Read aloud — '+word;return}
 const feedback=$('#feedback');
 if(!feedback||modal.open){toast('Read aloud — '+word);return}
 const hint=document.createElement('p');hint.id='readHint';hint.className='guide';
 hint.setAttribute('role','status');hint.textContent='Read aloud — '+word;
 feedback.before(hint);
 if(!active&&feedback.getBoundingClientRect().bottom>innerHeight)feedback.scrollIntoView({block:'nearest'})
}
let musicOn=false,rec=null,url=null,micRequest=0,micTimer,speaking=false,voiceGen=0;
bg.volume=.17;
function musicUI(){
 const b=$('#musicButton');if(!b)return;
 b.classList.toggle('playing',musicOn);b.ariaPressed=String(musicOn);
 b.title=b.ariaLabel=musicOn?'Turn music off':'Turn music on';
}
function manageMusic(){
 if(musicOn&&!rec&&!studio&&!NR.playing()&&!document.hidden){
  bg.volume=speaking?.022:.17;
  if(bg.paused)bg.play().catch(err=>{
   // Pausing to play a lesson can interrupt a pending play request.
   if(err.name==='AbortError'||!bg.paused||studio||rec||NR.playing()||document.hidden)return;
   musicOn=false;musicUI()
  })
 }
 else bg.pause();
}
function stopVoice(){
 PH.silence();
 $('#readHint')?.remove();if($('#speechNote'))$('#speechNote').textContent='';
 ++voiceGen;player.onended=player.onerror=null;player.pause();
 window.speechSynthesis?.cancel();
 speaking=false;$$('.talking').forEach(e=>e.classList.remove('talking'));manageMusic()
}
function speak(word,rate=1,button=null,blob=false){
 if(rec){toast('Stop recording first.');return}
 stopVoice();const gen=voiceGen;speaking=true;manageMusic();button?.classList.add('talking');
 function end(){if(gen!==voiceGen)return;speaking=false;button?.classList.remove('talking');manageMusic()}
 function fallback(){
  if(gen!==voiceGen)return;
  if(!blob&&window.speechSynthesis&&window.SpeechSynthesisUtterance){
   const u=new SpeechSynthesisUtterance(word);
   u.lang='en-GB';u.rate=.86*rate;u.onend=end;u.onerror=()=>{if(voiceGen===gen){end();readHint(word)}};
   window.speechSynthesis.speak(u)
  }else{end();if(blob)toast('Try recording again.');else readHint(word)}
 }
 const clip=Object.hasOwn(clips,clean(word))?clips[clean(word)]:undefined;
 if(clip===undefined&&!blob){
  const entry=Object.hasOwn(wordAudio,clean(word))?wordAudio[clean(word)]:null;
  if(!entry){fallback();return}
  const playPart=src=>{
   if(gen!==voiceGen)return;
   const failed=()=>{if(gen===voiceGen&&player.onerror===failed){player.onerror=null;fallback()}};
   player.onended=end;player.onerror=failed;player.src=src;player.playbackRate=rate;
   player.play().catch(failed)
  };
  const ready=voiceURLs.get(entry);
  if(ready)playPart(ready);else loadVoice(entry).then(playPart,fallback);
  return
 }
 player.src=blob?word:'sound/'+clip+'.mp3';player.playbackRate=rate;
 player.onended=end;
 const failed=()=>{if(gen===voiceGen&&player.onerror===failed){player.onerror=null;fallback()}};
 player.onerror=failed;
 player.play().catch(failed)
}
function clearRec(keepPlayback=false){
 micRequest++;clearTimeout(micTimer);
 if(rec){if(rec.state==='recording')rec.stop();rec.stream.getTracks().forEach(t=>t.stop());rec=null}
 if(url&&!keepPlayback){URL.revokeObjectURL(url);url=null}manageMusic()
}
function interruptMic(){
 if(rec?.state==='recording'){rec.stop();return}
 const b=$('[data-do=record],[data-recorder]');
 if(!rec&&(active||b?.hasAttribute("data-recorder"))&&b?.disabled){
  ++micRequest;b.disabled=false;
  $('#recHint').textContent='Tap Record me when you are ready.'
 }
}
async function record(button){
 if(rec){if(rec.state==='recording')rec.stop();return}
 stopVoice();clearRec(true);const token=micRequest;
 const note=$('#recHint');button.disabled=true;note.textContent='Allow microphone access, or practise out loud.';
 let stream;
 try{
  stream=await navigator.mediaDevices.getUserMedia({audio:true});
  if(micRequest!==token){stream.getTracks().forEach(t=>t.stop());return}
  const recorder=new MediaRecorder(stream),chunks=[];rec=recorder;manageMusic();
  recorder.ondataavailable=ev=>{if(ev.data.size)chunks.push(ev.data)};
  recorder.onstop=()=>{
   stream.getTracks().forEach(t=>t.stop());
   if(token!==micRequest)return;
   rec=null;clearTimeout(micTimer);manageMusic();button.innerHTML=icon('mic')+'Record again';button.classList.remove('recording');
   if(!chunks.length){$('#playback').hidden=!url;note.textContent='Try again or practise out loud.';return}
   if(url)URL.revokeObjectURL(url);
   url=URL.createObjectURL(new Blob(chunks,{type:recorder.mimeType}));$('#playback').hidden=false;note.textContent='Listen to yourself. Try again if you like.';
  };
  $('#playback').hidden=true;note.textContent='Listening… up to 10 seconds.';button.classList.add('recording');button.innerHTML=icon('stop')+'Stop';button.disabled=false;recorder.start();micTimer=setTimeout(()=>{if(recorder.state==='recording')recorder.stop()},10000)
 }catch{
  stream?.getTracks().forEach(t=>t.stop());if(token!==micRequest)return;
  rec=null;manageMusic();button.disabled=false;button.classList.remove('recording');
  button.innerHTML=icon('mic')+(url?'Record again':'Record me');$('#playback').hidden=!url;
  note.textContent='Microphone unavailable. Practise aloud with a friend.'
 }
}
function nav(active){
 header.innerHTML=`<div class="wrap top">
 <a class="brand" href="#home" aria-label="My English Buddy Year 1 home"><img src="art/logo.svg" alt=""><span>English <b>Buddy</b> <small>Year 1</small></span></a>
 <nav>${[['home','Home','home'],['units','My Units','units'],['phonics','Phonics','sound'],['nursery','Nursery Rhymes','music'],['stars','My Stars','star']].map(([id,t,ic])=>`<a href="#${id}" ${active===id?'aria-current="page"':''}>${icon(ic)}${t}</a>`).join('')}</nav>
 <div class="right"><button class="round music" id="musicButton" data-do="music">${icon('music')}</button><button class="round help" data-do="help" aria-label="Help and teacher guide" title="Help and teacher guide">${icon('help')}</button></div></div>`;
 musicUI()
}
const jump=()=>`<form id="jump"><label for="pagenum">${icon('book')}<span>Go to page</span></label><input type="text" inputmode="numeric" autocomplete="off" id="pagenum" maxlength="3" placeholder="1–112" aria-label="Page number 1 to 112" required><button>Go</button></form>`;
const rays=`<svg class="rays" aria-hidden="true" viewBox="0 0 37 42" fill="none" stroke="#ffad13" stroke-width="5.8" stroke-linecap="round"><path d="M5 32l10 2M8 13l12 10M26 4l3 12"/></svg>`;
const wave=`<svg class="wave" aria-hidden="true" preserveAspectRatio="none" viewBox="0 0 1440 40"><path fill="var(--sky)" d="M0 20Q112 -8 243 16T510 18T780 21T1060 16T1300 14Q1380 28 1440 13V40H0Z"/></svg>`;
function card(u){
 if(u.id===11)return PH.card();
 const count=total(u);
 return `<a class="unitcard" href="${u.id===11?'#reference':'#unit/'+u.id}" style="--unit:${u.colour}"><div class="cardart"><img src="art/u${u.id}.webp" alt="" ${u.id>4?'loading="lazy"':''}><span class="unitno">${u.id===11?'Bonus':'Unit '+u.id}</span></div><div class="cardtext"><h3>${u.name}</h3><div class="metarow"><span>${span(u)}</span><span class="count">${icon('star')} ${count}/${u.pages.length}</span></div>${unitRow(u)}</div></a>`;
}
function home(){
 nav('home');
 let cont=resumePage();
 app.innerHTML=`<section class="hero"><div class="scenery"></div>
 <div class="intro">
 <h1 aria-label="My English Buddy Year 1 by Mr.Asnawi Romly"><span class="line">My English</span><span class="buddy">Buddy <span class="yearOne">Year 1</span><svg class="yay" viewBox="0 0 65 66" fill="none" stroke="#ffb217" stroke-width="9" stroke-linecap="round"><path d="M9 24 17 6m8 30 25-18M35 52l21-1"/></svg></span></h1>
 <div class="author">by Mr.Asnawi Romly</div>
 <a class="start bigbtn green" href="#page/${cont}">${icon('play')}${saved.last?'Keep learning':'Start learning'}</a>
 </div>
 <svg class="plane" viewBox="0 0 160 128" fill="none" aria-hidden="true"><path d="M-2 113C29 105 68 68 41 66S36 131 103 54" stroke="#fff" stroke-width="3.6" stroke-linecap="round" stroke-dasharray="6 9"/><path d="M77 32 152 6l-30 63-12-22-13 7-1-14Z" fill="white"/><path d="m96 40 56-34-42 41-13 7Z" fill="#85d5fb"/><path d="m110 47-13 7 55-48Z" fill="#4aa4e8"/></svg>
 ${wave}</section>
 <section id="unitmenu" class="wrap catalogue"><div class="section-head"><h2>${rays}Choose a unit</h2><div class="jumpExtra"><a class="lite film jumpSongs" href="#songs" title="Songs and chants" aria-label="Songs and chants">${icon("music")}<span>Songs</span></a>${jump()}</div></div>
 <div class="grid">${units.map(card).join('')}<a href="#stars" class="unitcard"><div class="cardart"><img alt="" loading="lazy" src="art/u12.webp"></div><div class="cardtext"><h3>My Stars</h3><div class="metarow">Stars collected <span class="count">${icon('star')} ${saved.done.length}/124</span></div>${progressRow(saved.done.length/124,"Stars collected")}</div></a></div>
 </section>`;
}
function unitScreen(u){
 if(u.id===10)return seaMenu10(u);
 if(u.id===9)return roadMenu9(u);
 nav('units');app.innerHTML=`<div class="wrap pagewrap" style="--unit:${u.colour}"><div class="toolbar"><a class="lite" href="#units">${icon('grid')}All units</a>${jump()}</div>
 <section class="unit-banner"><div class="about"><div class="eyebrow">${u.id===11?'Bonus':'Unit '+u.id} &nbsp; • &nbsp; ${span(u)}</div>
 <h1>${u.name}</h1><p>${u.goal}</p><div class="meter">${icon('star')} ${total(u)} / ${u.pages.length} ${unitRow(u)}</div></div><img src="art/u${u.id}.webp" alt=""></section>
 ${inOne(u.first)?classBanner(u):''}
 <div class="section-head"><h2>${rays}Choose a page</h2><a class="lite film" href="#songs">${icon("music")}Songs</a></div>
 <div class="pagegrid">${u.pages.map(id=>{const p=pages[id],easy=pageIsEasy(id);return `<a class="pagecard" href="#page/${p.id}"><span class="pagetop">${pgLabel(id)}${songFor(id)?'<span class="pageSong">'+icon("music")+'</span>':""}${done(id)?icon('star'):''}</span><h3>${inOne(id)?esc(classBook[id].title):exploreOn(id)?esc(pictureLessons[id].title):easy?p.simpleName:p.name}</h3><div class="tags">${tags(inOne(id)?classBook[id].skills:exploreOn(id)?'LSRW':easy?Array.from(new Set(p.easy.map(task=>easySkills(task,p)).join(""))).join(""):p.skills)}</div><span class="mapCount">${icon('sound')} ${inOne(id)?'Class '+classCount(id)+'/'+classLength(id)+' · Explore '+exploreCount(id)+'/6':pictureLessons[id].items.length+' words &amp; phrases · Explore '+exploreCount(id)+'/6'}</span>${pageRow(p)}</a>`}).join('')}</div></div>`
}
function rewards(){
 nav('stars');app.innerHTML=`<div class="wrap pagewrap narrow"><div class="toolbar"><a class="lite" href="#units">${icon('grid')}All units</a></div><section class="unit-banner"><div class="about"><h1>My Stars</h1><p>Earn a star for every page you finish.</p><div class="meter">${icon('star')} ${saved.done.length} / 124 ${progressRow(saved.done.length/124,"Stars collected")}</div></div><img src="art/u12.webp" alt=""></section>
 ${PH.rewards()}${NR.rewards()}<div class="rewards">${units.map(u=>`<section><a href="${u.id===11?'#reference':'#unit/'+u.id}"><b>${u.name}</b><span>${total(u)} / ${u.pages.length}</span></a>${unitRow(u)}<div class="starrow">${u.pages.map(id=>`<a href="#page/${id}" aria-label="${pgLabel(id)} ${done(id)?'complete':pct(pageShare(id))+'%'}" title="${pages[id].name}" class="${done(id)?'earned':pageShare(id)?'begun':''}">${icon('star')}<span>${labels[id]||id}</span></a>`).join('')}</div></section>`).join('')}</div>
 <p class="centre">${device?'Stars are saved in this browser on this device.':'Stars are available during this visit only.'}</p><div class="row"><button class="lite" data-do="reset">Reset stars</button></div></div>`
}


let current=null,step=0,stage=null,active=false,choices={},session={},pageToken=0,shownBM=true;
function pdf(id){
 const front=['cover','rukun','i','ii','iii','iv','v','vi','vii','viii'];
 if(front.includes(id))return Math.floor((front.indexOf(id)+1)/2)+1;
 return id==='loan'?62:id==='back'?63:Math.floor(Number(id)/2)+6
}
function side(id){return ['cover','back'].includes(id)?'single':(+id%2===1||['i','iii','v','vii','loan'].includes(id))?'rightpage':'leftpage'}
function bookImg(id,full=false){
 const n=pdf(id);
 return `<div class="sheet ${full?'spread':side(id)}"><img src="pages/${n}.jpg" alt="English Year 1 textbook, ${pgLabel(id)}"></div>`
}
function dialog(title,body,bc=''){
 interruptMic();
 modal.className=bc;modal.innerHTML=`<div class="dialogbar"><h2 id="dialogTitle">${title}</h2><button class="round" aria-label="Close" data-do="close">${icon('close')}</button></div>${body}`;
 if(!modal.open)modal.showModal();
 if(bc==='guidebox')modal.scrollTop=0;
}
const hasBank=id=>['3','6','7'].includes(id);
function soundBank(){
 const numbers=current.id==='3',items=numbers?'one two three four five six seven eight nine ten'.split(' '):[...('abcdefghijklmnopqrstuvwxyz')];
 dialog(numbers?'Count to ten':'A to Z',`<div class="soundbank"><p>Tap a card and say it back.</p><div class="soundgrid ${numbers?'numgrid':''}">${items.map((word,i)=>`<button class="tile" data-do="phon" data-key="${word}">${numbers?`<b>${i+1}</b><span>${word}</span>`:`<b>${word.toUpperCase()} ${word}</b>`}</button>`).join('')}</div></div>`,'wordbank')
}
function openBook(full=classOn&&[1,10,11,20,21,22,23,28,29,32,33,44,45,51,52,54,55,58,59,66,67,76,77,88,89,98,99].includes(+current?.id),zoom=false){
 const id=current.id;
 dialog(`${icon('book')} ${pgLabel(id)}`,`<div class="readerTools">${side(id)!=='single'?`<button class="lite" data-do="spread" data-i="${full?0:1}">${icon('book')}${full?'One page':'Both pages'}</button>`:''}<button class="lite" data-do="zoom" data-i="${full?1:0}" data-zoom="${zoom?0:1}">${icon('zoom')}${zoom?'Fit page':'Zoom in'}</button></div>
 <div class="reader ${zoom?'zoomed':''}">${bookImg(id,full)}</div>`,'bookmodal')
}
const guide={
 quiz:'Pilih jawapan yang betul. Cuba lagi jika tersilap.',
 echo:'Dengar dan sebut semula. Jika mahu, rakam dan dengar suara sendiri. Tekan “I said it!” setelah mencuba.',
 pair:'Tekan satu kad di kiri dan satu kad di kanan untuk memadankannya.',
 pick:'Pilih jawapan sendiri. Baca ayat yang terhasil dengan kuat.',
 order:'Tekan kad mengikut urutan. Tekan semula kad di atas untuk mengeluarkannya.',
 trace:'Ikut garisan putus-putus dengan jari atau tetikus. Tekan “Check” apabila siap.',
 draw:'Pilih warna dan lukis mengikut arahan. Tunjukkan hasil kepada guru.',
 spin:'Tekan “Spin”. Sebut atau lakukan arahan yang muncul. Minta bantuan guru jika perlu.',
 hunt:'Tekan setiap petak gelap untuk mencari haiwan. Sebut nama haiwan yang ditemui.',
 name:'Taip nama panggilan. Baca kad dengan kuat. Nama hanya dipaparkan semasa latihan ini.',
 place:'Pilih tempat kucing berdasarkan arahan dalam bahasa Inggeris.',
 sandwich:'Pilih dua atau tiga inti sandwic, kemudian baca ayat yang terhasil.',
 mix:'Pilih dua warna untuk menghasilkan warna yang diminta.',
 sort:'Pilih tong yang betul bagi setiap bahan mengikut kod warna buku teks.'
};
const readControls=()=>`<div class="row soundrow"><button class="bigbtn blue" data-do="hear">${icon('sound')}Listen</button><button class="lite" data-do="slow">${icon('slow')}Slow</button></div>`;
const confirmBtn=(txt='Done',disabled=false)=>`<button id="confirm" class="bigbtn blue" data-do="confirm" ${disabled?'disabled':''}>${icon('check')}${txt}</button>`;
function choiceGrid(opts,kind='answer',colour=false){
 return `<div class="options">${opts.map((o,i)=>{let pic=easyMode&&stage?.type==="quiz"?"":picture(o,colour);return `<button class="choice ${pic?'picoption':''}" data-do="${kind}" data-i="${i}">${pic?'<span class="art">'+pic+'</span>':''}<span>${esc(o)}</span></button>`}).join('')}</div>`
}
const tile=(s,k,i,cl='')=>`<button ${s.match(emojiRx)?'aria-label="Picture '+(i+1)+'"':''} class="tile ${cl}"  data-do="${k}" data-i="${i}">${imageText(s)}</button>`;
function pairCols(){
 const rows=stage.pairs, left=rows.map((r,i)=>tile(r[0],'matchL',i)).join(''),right=shuffle(rows.map((r,i)=>tile(r[1],'matchR',i))).join('');
 return `<div class="pairarea"><div>${left}</div><div>${right}</div></div>`
}
function orderMarkup(){
 const a=choices.chosen,b=choices.pool,t=stage.items;
 return `<div class="target">${a.length?a.map((i,j)=>tile(t[i],'remove',j,'take')).join(''):'<small>Tap the cards below</small>'}</div>
 <div class="pool">${b.filter(i=>!a.includes(i)).map(i=>tile(t[i],'take',i)).join('')}</div><div class="row"><button class="lite" data-do="again">${icon('undo')}Try again</button>${confirmBtn('Check',a.length<t.length)}</div>`
}
function wordcard(txt){return `<div class="wordcard">${picture(txt)?'<span class="art">'+picture(txt)+'</span>':''}<strong>${esc(txt)}</strong></div>`}
const sortBank=[['newspaper','blue'],['plastic bottle','orange'],['glass jar','brown'],['paper','blue'],['plastic bag','orange'],['glass bottle','brown']];
function sortMarkup(){
 const i=choices.index,item=choices.sortlist[i];return `<div class="sortitem"><span class="art">${art(item[0]==='newspaper'?'🗞️':item[0]==='paper'?'📄':item[0]==='plastic bag'?'🛍️':item[0]==='glass jar'?'🫙':item[0]==='glass bottle'?'🍾':'🧴')}</span>${item[0]} <small>${i+1} / ${choices.sortlist.length}</small></div><div class="bins">${['blue','brown','orange'].map((c,i)=>`<button class="bin" data-do="bin" data-col="${c}" style="--bin:${shades[c]}"><div>♻</div>${c} bin</button>`).join('')}</div>`
}
const basicColours=['red','yellow','blue','white'];
const fillings=['lettuce','tomatoes','pineapple','onion','corn','egg','chicken'];
function widget(t){
 choices={};switch(t.type){
 case 'quiz':
  choices.options=shuffle(t.options);
  if(easyMode)return lessonPicture()+choiceGrid(choices.options);
  return (t.picture?`<div class="stimulus">${picture(t.picture)||esc(t.picture)}</div>`:'')+(t.story?`<div class="story">${esc(t.story)} <button class="round" aria-label="Read the text" data-do="readStory">${icon('sound')}</button></div>`:'')+(t.audio?'<div class="hearart">'+art('🎧')+'</div>'+readControls():'')+ choiceGrid(choices.options,'answer',current.id==='27'||current.id==='5');
 case 'act':return lessonPicture()+readControls()+confirmBtn('I did it!');
 case 'echo':return (easyMode?`<div class="wordcard">${lessonPicture()}<strong>${esc(t.word)}</strong></div>`:wordcard(t.word))+readControls()+`<div class="recbox"><div class="row"><button class="lite record" data-do="record">${icon('mic')}Record me</button><button class="lite" data-do="playback" id="playback" hidden>${icon('play')}My voice</button></div><p id="recHint">Optional • Only on this device</p></div>${confirmBtn('I said it!')}`;
 case 'pair':choices.count=0;return pairCols();
 case 'order':{
  let pool=shuffle(t.items.map((s,i)=>i));if(pool.every((i,j)=>t.items[i]===t.items[j]))pool.push(pool.shift());
  choices={pool,chosen:[]};
  return (t.picture?`<div class="stimulus">${picture(t.picture)||esc(t.picture)}</div>`:'')+'<div id="orderbox">'+orderMarkup()+'</div>'
 }
 case 'pick':return choiceGrid(t.options,'choose',t.frame.includes('robot')||t.prompt.includes('colour'))+`<div id="response" class="sentence">${esc(t.frame.replace('_','…'))}</div>${confirmBtn('I said it!',true)}`;
 case 'name':return `<div class="badge"><strong>Hello! My name is</strong><input maxlength="20" autocomplete="off" aria-label="Nickname" placeholder="Your nickname" id="nickname">${t.full?`<label>I am <input type="text" inputmode="numeric" maxlength="2" placeholder="7" aria-label="Age" id="years"> years old.</label><div class="row">${['blue','yellow','red','green'].map(c=>`<button class="swatch" data-do="cardColour" data-col="${c}" style="--colour:${shades[c]}" aria-label="${c}"></button>`).join('')}</div><div id="fav">Pick a colour.</div>`:''}</div><p class="hint">Use a nickname. Your card is not saved.</p>${confirmBtn('Read my card',true)}`;
 case 'trace':case 'draw':return `<div class="pad"><canvas id="paper" width="960" height="${t.type==='draw'?530:385}" aria-label="${t.word?'Trace '+t.word:'Drawing pad'}"></canvas></div><div class="row tools">${['blue','red','green','purple','yellow','black'].map((c,i)=>`<button class="swatch ${i?'':'selected'}" style="--colour:${shades[c]}" data-col="${c}" data-do="pen" aria-label="${c}"></button>`).join('')}<button class="lite" data-do="undo" aria-label="Undo">${icon('undo')}</button><button class="lite" data-do="clear" aria-label="Clear">${icon('erase')}</button></div>${confirmBtn(t.word?'Check':'All done',true)}`;
 case 'spin':{
  choices.angle=0;const n=t.items.length,cols=['#ffcd52','#61cbfe','#ff9c8c','#8de1ba','#c1a1ff','#ffc276','#ffa5de'];
  return `<div class="wheelbox"><span class="needle"></span><div id="wheel" style="background:conic-gradient(from ${-180/n}deg, ${t.items.map((o,i)=>cols[i]+' '+360*i/n+'deg '+360*(i+1)/n+'deg').join(',')})">${t.items.map((o,i)=>`<span style="transform:rotate(${360*i/n}deg) translateY(-76px)">${i+1}</span>`).join('')}</div><button class="spinbutton" data-do="spin">Spin</button></div><div class="sentence" id="spinResult">Tap Spin!</div>${confirmBtn('I did it!',true)}`}
 case 'place':return `<div class="stimulus" id="looseCat">${art('🐈')}</div><div class="places">${['on','in','under'].map((x,i)=>`<button class="place" data-do="place" data-col="${x}"><span class="scene"><span class="tome ${x}"><img src="pages/15.jpg" alt=""></span></span>${['desk','bag','chair'][i]}</button>`).join('')}</div>`;
 case 'hunt':choices.seen=0;return `<div class="cages">${t.items.map((s,i)=>`<button data-do="find" data-i="${i}" class="cage" aria-label="Window ${i+1}"><span class="front">${art('🔦')} ${i+1}</span><span class="inside">${picture(s)}${s.endsWith('s')?picture(s):''}<strong>${s}</strong></span></button>`).join('')}</div><div class="sentence" id="found">0 / ${t.items.length}</div>`;
 case 'sandwich':choices.fills=[];return `<div class="toastplate" id="plate">${art('🍞')}${art('🍞')}</div><div class="row smallchoice">${fillings.map((s,i)=>`<button class="tile" data-do="fill" data-i="${i}">${s==='chicken'?art('🍗'):picture(s)}${s}</button>`).join('')}</div><div class="sentence" id="sandtext">My sandwich</div>${confirmBtn('All done',true)}`;
 case 'mix':choices.colours=[];return `<div class="paints">${basicColours.map(c=>`<button class="paint" data-do="mix" data-col="${c}">${picture(c,true)}${c}</button>`).join('')}</div><div class="sentence" id="painted">Pick two colours.</div><button class="lite" data-do="again">${icon('undo')}Clear</button>`;
 case 'sort':choices={index:0,sortlist:shuffle(easyMode?[sortBank[1],sortBank[3]]:sortBank)};return `<div id="sorter">${sortMarkup()}</div>`;
 }
}
function exercise(){
 if(classOn)stopClassSequence();
 clearTimeout(missionTimer);
 stopVoice();clearRec();pageToken++;active=true;stage=current.tasks[step];
 if(classOn){renderClass();return}
 if(exploring){renderMission();return}
 const u=current.unit,t=stage;
 let bm=t.bm|| (t.audio?'Tekan “Listen” untuk mendengar. Pilih perkataan atau gambar yang betul.':(t.book?'Lihat halaman buku. Tekan gambar untuk membesarkannya. ':'')+guide[t.type]);
 app.innerHTML=`<div class="wrap lesson ${easyMode?'simple':''}" style="--unit:${u.colour}"><div class="toolbar">
 <a class="lite" href="${u.id===11?'#reference':'#unit/'+u.id}">${icon('grid')}${u.id===11?'Other pages':'Unit '+u.id} <span class="wideonly">· ${u.name}</span></a>
 <div class="row"><button data-do="bm" class="lite bm ${shownBM?'selected':''}" aria-label="Panduan Bahasa Melayu" aria-pressed="${shownBM}">BM</button><button data-do="book" class="lite">${icon('book')}Book</button></div></div>
 <div class="lesson-head"><div><span class="pageid">${pgLabel(current.id)}</span><h1>${exploring?esc(pictureLessons[current.id].title):easyMode?current.simpleName:current.name}</h1></div><div class="tags">${tags(easyMode?easySkills(t):current.skills)}</div></div>
 ${resourceRow(current.id)}
 <div class="steptrack"><span>${step+1} / ${current.tasks.length}</span>${bar(step,current.tasks.length)}${icon('star')}${liveUnit(u)}</div>
 <section class="practice ${t.book?'withbook':''}">
 ${t.book?`<button class="bookThumb" data-do="book" aria-label="Enlarge textbook page">${bookImg(current.id)}<span>${icon('zoom')}Look closer</span></button>`:''}
 <div class="work"><h2>${esc(t.prompt)}${t.audio||t.type==='echo'||t.type==='act'?'':` <button class="round pronounce" aria-label="Read the question aloud" data-do="question">${icon('sound')}</button>`}</h2>
 <p lang="ms" class="guide" ${shownBM?'':'hidden'}>${bm}</p>
 <div id="game">${widget(t)}</div>
 <div id="feedback" role="status" aria-live="polite"></div></div></section>
 <div class="stepfoot"><button class="textbtn" data-do="prev" ${step===0?'disabled':''}>Previous</button><button class="textbtn" data-do="again">${icon('undo')}Restart step</button></div>
 </div>`;
 updateMeters();
 if(['draw','trace'].includes(t.type))drawPad(t);
 if(t.type==='name')$$('.badge input').forEach(el=>el.addEventListener('input',nameReady));
}
function nameReady(){
 const ageOK=!stage.full||(/^[1-9]\d?$/.test($('#years').value)&&choices.colour);
 $('#confirm').disabled=!$('#nickname').value.trim()||!ageOK
}
function bad(message='Try again!',el){
 const feedback=$('#feedback');feedback.className='error';feedback.innerHTML=`<span>${esc(message)}</span>`;
 if(el){el.classList.remove('wrong');void el.offsetWidth;el.classList.add('wrong');setTimeout(()=>el.classList.remove('wrong'),580)}
 if(navigator.vibrate)navigator.vibrate(40);
}
function good(message='Well done!',voice=''){
 if(!active)return;if(classOn){classWin();return}if(exploring){finishMission();return}active=false;clearRec();
 rememberStep(true);updateMeters();
 $$('#game button, #game input').forEach(el=>el.disabled=true);
 $('#game').classList.add('solved');const f=$('#feedback');f.className='success';
 f.innerHTML=`<div>${icon('check')}${esc(message)}</div><button class="bigbtn green" data-do="next">${step+1===current.tasks.length?'Get my star':'Next'}</button>`;
 if(voice)speak(voice);else if(stage.type!=='echo')speak('Well done!');
 if(f.getBoundingClientRect().bottom>innerHeight-10)f.scrollIntoView({block:'nearest',behavior:'smooth'});
}
function celebrate(){
 stopVoice();clearRec();pageToken++;let u=current.unit;
 const next=u.id===11?u.pages[u.pages.indexOf(current.id)+1]:String(+current.id+1);
 app.innerHTML=`<div class="wrap victory"><div class="party"><img src="art/u12.webp" alt="A smiling star trophy"><div class="winbody"><div class="eyebrow">${pgLabel(current.id)} &nbsp; • &nbsp; ${exploring?esc(pictureLessons[current.id].title):easyMode?current.simpleName:current.name}</div><h1>Great work!</h1><div class="meter">${icon('star')} ${total(u)} / ${u.pages.length} ${unitRow(u)}</div>
 <div class="row">${next?`<a class="bigbtn green" href="#page/${next}">${icon('play')}${pgLabel(next)}</a>`:'<a href="#stars" class="bigbtn green">My Stars</a>'}<a class="lite" href="${u.id===11?'#reference':'#unit/'+u.id}">${icon('grid')}Pages</a>${sheetLink(current.id)}<button class="lite" data-do="redo">${icon('undo')}Play again</button></div></div></div></div>`;
 speak('Well done!');window.scrollTo(0,0)
}


const lines={
 '-':'M16 66 H64',
 D:'M12 7 V103 M12 7 H30 C84 7 84 103 30 103 H12',
 E:'M13 7 V103 M13 7 H68 M13 54 H55 M13 103 H68',
 G:'M68 22 C49 -8 9 5 9 54 C9 105 49 117 69 91 V58 H43',
 H:'M11 7 V103 M69 7 V103 M11 54 H69',
 I:'M13 7 H67 M40 7 V103 M13 103 H67',
 K:'M12 7 V103 M68 7 L12 63 M35 40 L71 103',
 L:'M13 7 V103 H69',
 N:'M11 7 V103 M11 7 L69 103 M69 7 V103',
 O:'M40 6 C-3 6 -3 104 40 104 C83 104 83 6 40 6',
 P:'M13 7 V103 M13 7 H42 C79 7 79 57 42 57 H13',
 Q:'M40 6 C-3 6 -3 104 40 104 C83 104 83 6 40 6 M44 76 L73 109',
 R:'M13 7 V103 M13 7 H42 C79 7 79 55 42 55 H13 M38 55 L71 103',
 U:'M10 7 V72 C10 115 70 115 70 72 V7',
 V:'M6 7 L40 103 L74 7',
 W:'M6 7 L21 103 L40 37 L59 103 L74 7',
 X:'M8 7 L72 103 M72 7 L8 103',
 Y:'M7 7 L40 57 L73 7 M40 57 V103',
 Z:'M9 7 H71 L9 103 H71',
 '0':'M40 6 C5 6 5 104 40 104 C75 104 75 6 40 6',
 '3':'M12 24 C16 1 65 -3 65 30 C65 44 53 52 34 52 C82 52 77 104 39 104 Q17 104 10 85',
 '4':'M43 7 L8 73 H73 M57 7 V103',
 '5':'M65 7 H18 L14 50 C36 35 69 42 69 72 C69 107 26 114 10 89',
 '6':'M62 15 C43 -7 11 15 11 69 C11 115 68 115 68 73 C68 37 23 35 11 66',
 '8':'M40 6 C11 6 3 40 40 53 C84 69 75 104 40 104 C5 104 -4 69 40 53 C77 40 69 6 40 6',
 '9':'M68 39 C68 -5 11 -5 11 37 C11 74 57 75 68 42 M68 39 C68 95 38 116 16 95',
 F:'M13 7 V103 M13 7 H69 M13 53 H56',
 q:'M65 35 V137 M65 50 C49 21 11 29 11 69 C11 106 51 116 65 89',
 J:"M23 7 H69 M56 7 V79 Q56 105 32 104 Q8 103 8 80", M:"M8 7 V103 M8 7 L40 62 L72 7 V103", T:"M5 7 H75 M40 7 V103",S:"M67 20 C48 -8 6 6 12 34 C15 52 69 51 69 79 C69 107 22 117 8 90", y:"M8 34 L39 102 M69 34 L30 122 Q23 138 8 133", "1":"M16 26 L40 7 V103 M16 103 H63", "2":"M10 32 C10 2 64 -6 68 28 Q70 44 45 66 L10 103 H70",
 A:'M5 103 L40 6 L75 103 M21 65 H59',B:'M13 8 V103 M13 8 H42 C78 8 79 53 42 53 H13 M42 53 C83 53 82 103 42 103 H13',C:'M69 23 C52 -5 9 2 9 55 C9 107 50 118 71 87',
 a:'M65 49 C54 21 11 30 11 68 C11 106 51 116 65 89 M65 34 V103',b:'M12 6 V103 M12 51 C23 23 66 31 66 68 C66 104 25 116 12 87',
 c:'M66 47 C50 22 10 30 10 68 C10 106 49 115 66 90',d:'M65 49 C54 21 11 30 11 68 C11 106 51 116 65 89 M65 6 V103',
 e:'M10 68 H68 C68 19 10 21 10 68 C10 104 44 115 66 90',f:'M57 11 Q27 -7 27 30 V103 M9 37 H53',
 g:'M65 49 C54 21 11 30 11 68 C11 106 51 116 65 89 M65 34 V108 Q65 152 15 129',
 h:'M12 6 V103 M12 55 C24 26 64 25 64 56 V103',i:'M24 8 l0 1 M24 35 V103',j:'M40 8l0 1 M40 35 V109Q40 146 9 131',
 k:'M12 6 V103 M66 35 L12 75 M34 59 L67 103',l:'M24 6 V103',
 m:'M8 35 V103 M8 54 C18 26 52 27 52 55 V103 M52 54 C62 26 96 27 96 55 V103',
 n:'M12 35 V103 M12 55 C24 26 64 25 64 56 V103',o:'M40 33 C0 33 0 104 40 104 C80 104 80 33 40 33',
 p:'M12 35 V137 M12 51 C23 23 66 31 66 68 C66 104 25 116 12 87',
 r:'M14 35 V103 M14 60 Q25 29 57 35',s:'M62 44 C49 23 4 33 16 56 C23 69 65 63 64 85 C62 107 23 111 10 92',
 t:'M29 10 V82 Q29 111 54 99 M7 37 H53',u:'M12 35 V80 C12 112 52 111 65 83 M65 35 V103',
 v:'M7 35 L38 103 L70 35',w:'M6 35 L26 103 L51 40 L75 103 L97 35',x:'M10 35 L68 103 M68 35 L10 103',
 z:'M9 35 H67 L9 103 H67','7':'M6 8 H70 L24 103'
};
function drawPad(t){
 const canvas=$('#paper'),c=canvas.getContext('2d',{willReadFrequently:true}),w=canvas.width,h=canvas.height,trace=!!t.word;
 const mask=document.createElement('canvas');mask.width=w;mask.height=h;
 const m=mask.getContext('2d',{willReadFrequently:true}),strokes=[];let drawing=null,colour=shades.blue;
 const width=k=>'mw'.includes(k)?105:'il'.includes(k)?48:'fjrt'.includes(k)?60:80;
 const word=t.word||'',units=[...word].reduce((s,k)=>s+width(k),0),scale=Math.min(2.20,840/units),shift=(w-units*scale)/2;
 function template(ctx,check=false){
  ctx.save();ctx.lineCap='round';ctx.lineJoin='round';
  if(!check){ctx.strokeStyle='#c7e1f3';ctx.lineWidth=2;[6,35,103,137].forEach(y=>{ctx.setLineDash(y===35?[12,10]:[]);ctx.beginPath();ctx.moveTo(20,32+y*scale);ctx.lineTo(w-20,32+y*scale);ctx.stroke()})}
  ctx.translate(shift,32);ctx.scale(scale,scale);
  for(const k of word){
   let d=lines[k],path=new Path2D(d);
   ctx.setLineDash([]);ctx.lineWidth=check?2:12;ctx.strokeStyle=check?'#000':'#e4effb';ctx.stroke(path);
   if(!check){ctx.lineWidth=3.2;ctx.strokeStyle='#7196bd';ctx.setLineDash([2,6]);ctx.stroke(path);
    let [,x,y]=d.match(/^M(\d+) (\d+)/);ctx.fillStyle='#13b398';ctx.beginPath();ctx.arc(+x,+y,4,0,Math.PI*2);ctx.fill()}
   ctx.translate(width(k),0)
  }
  ctx.restore()
 }
 function stroke(ctx,s,check=false,onlyLast=false){
  ctx.save();ctx.strokeStyle=check?'#000':s.col;ctx.lineWidth=check?51:trace?17:10;ctx.lineJoin='round';ctx.lineCap='round';ctx.beginPath();
  let a=onlyLast?s.p.slice(-2):s.p;ctx.moveTo(...a[0]);if(a.length===1)ctx.lineTo(a[0][0]+.1,a[0][1]);else a.slice(1).forEach(p=>ctx.lineTo(...p));
  ctx.stroke();ctx.restore()
 }
 function refresh(){c.clearRect(0,0,w,h);if(trace)template(c);strokes.forEach(s=>stroke(c,s));$('#confirm').disabled=!strokes.length}
 const point=e=>{let b=canvas.getBoundingClientRect();return [(e.clientX-b.left)*w/b.width,(e.clientY-b.top)*h/b.height]};
 canvas.onpointerdown=e=>{if(!active||drawing||e.button>0)return;e.preventDefault();canvas.setPointerCapture(e.pointerId);drawing={p:[point(e)],col:colour,id:e.pointerId};strokes.push(drawing);stroke(c,drawing);$('#confirm').disabled=false;resetMessage()};
 canvas.onpointermove=e=>{if(!drawing||drawing.id!==e.pointerId||!active)return;drawing.p.push(point(e));stroke(c,drawing,false,true)};
 canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=e=>{if(drawing?.id===e.pointerId)drawing=null};
 choices.pad={clear(){strokes.length=0;refresh()},undo(){strokes.pop();refresh()},pen(v){colour=v},check(){
  if(!trace)return true;
  m.clearRect(0,0,w,h);template(m,true);let a=m.getImageData(0,0,w,h).data;
  m.clearRect(0,0,w,h);strokes.forEach(s=>stroke(m,s,true));let b=m.getImageData(0,0,w,h).data;
  // Keep the generous pen tolerance but require a trace on every character.
  let all=0,hit=0,area=0,end=shift;
  const letters=[...word].map(ch=>{
   end+=width(ch)*scale;
   return {ch,end,all:0,hit:0}
  });
  for(let y=0;y<h;y++){
   let j=0;
   for(let x=0,i=4*y*w+3;x<w;x++,i+=4){
    if(b[i])area++;
    if(!a[i])continue;
    while(j+1<letters.length&&x>=letters[j].end)j++;
    all++;letters[j].all++;
    if(b[i]){hit++;letters[j].hit++}
   }
  }
  const missed=letters.find(l=>!l.all||l.hit/l.all<(easyMode ? .28 : .4));
  if(letters.length>1&&missed){
   bad(easyMode?'Sambung surihan “'+missed.ch+'”.':'Trace “'+missed.ch+'” a little more.');return false
  }
  if(hit/all<(easyMode?.52:.69)){bad(easyMode?'Surih lagi sedikit mengikut titik.':'Follow a little more of the dotted line.');return false}
  if(area>all*(easyMode?27:19)){bad(easyMode?'Cuba lagi dekat dengan titik.':'Stay close to the dots. Clear and try again.');return false}
  return true
 }};
 refresh()
}
function resetMessage(){const x=$('#feedback');if(x&&active){x.className='';x.innerHTML=''}}
function sentence(s){return `${esc(s)} <button class="round pronounce" data-do="readReply" aria-label="Read my sentence">${icon('sound')}</button>`}
function submit(){
 const t=stage;
 if(t.type==='order'){
  if(choices.chosen.some((idx,i)=>t.items[idx]!==t.items[i])){bad('Try a different order. Tap a card to move it.');return}
  good('In order!',t.items.join(t.picture?'':' '));return
 }
 if(t.type==='trace'||t.type==='draw'){
  if(!choices.pad.check())return;
  if(t.type==='draw'&&current.id==='8'&&session.card)$('#game').insertAdjacentHTML('afterbegin',`<p class="sentence">${esc(session.card)}</p>`);
 }
 if(t.type==='name'){
  if(!$('#nickname').value.trim())return;
  let reply='My name is '+$('#nickname').value.trim()+'.'+(t.full?' I am '+$('#years').value+' years old. I like '+choices.colour+'.':'');
  session.card=reply;$('.badge').innerHTML=esc(reply);$('.hint').textContent='Say it to a friend.';
  good('Nice to meet you!');return
 }
 good(t.type==='echo'?'Great practice!':t.type==='draw'?'Show your picture!':'Well done!')
}
function turnWheel(button){
 const n=stage.items.length,idx=Math.floor(Math.random()*n),angle=(n-idx)*360/n;
 let result=$('#spinResult');result.textContent='Spinning…';
 button.disabled=true;$('#confirm').disabled=true;choices.angle=choices.angle+1080+angle-(choices.angle%360);
 $('#wheel').style.transform='rotate('+choices.angle+'deg)';
 const g=pageToken;
 setTimeout(()=>{
  if(g!==pageToken)return;button.disabled=false;$('#confirm').disabled=false;
  choices.reply=stage.items[idx];result.innerHTML=(idx+1)+' • '+sentence(choices.reply);speak(choices.reply)
 },matchMedia('(prefers-reduced-motion: reduce)').matches?50:1250)
}
function matchPair(b){
 const side=b.dataset.do==='matchL'?'l':'r';
 const c=choices;if(c[side])c[side].classList.remove('selected');
 c[side]=b;b.classList.add('selected');
 if(c.l&&c.r){
  if(c.l.dataset.i===c.r.dataset.i){
   const left=c.l,right=c.r;left.disabled=right.disabled=true;left.className=right.className='tile matched';c.count++;
   if(c.count===stage.pairs.length)good('All matched!');
   else{const s=stage.pairs[+left.dataset.i];let v=s[0].match(emojiRx)||/^\d+$/.test(s[0])?s[1]:s[0];if(clips[clean(v)]!==undefined)speak(v)}
  }else{bad('Try another pair.',b);c.l.classList.remove('selected');c.r.classList.remove('selected')}
  c.l=c.r=null;
 }
}
function paint(b){
 let s=choices.colours;if(s.length===2){s.length=0;$$('.paint').forEach(x=>x.classList.remove('selected'))}
 if(s.includes(b.dataset.col))return;
 s.push(b.dataset.col);b.classList.add('selected');$('#painted').textContent='Choose one more colour.';
 if(s.length===2){
  let result=({redyellow:'orange',bluered:'purple',blueyellow:'green',redwhite:'pink',bluewhite:'light blue',whiteyellow:'light yellow'})[[...s].sort().join('')];
  $('#painted').innerHTML=picture(s[0],true)+' + '+picture(s[1],true)+' = '+(shades[result]?picture(result,true):'')+result;
  if(result===stage.goal)good('You made '+result+'!',result);else bad('Try two other colours.')
 }
}
function selectFood(b,i){
 const f=choices.fills;
 if(f.includes(i)){f.splice(f.indexOf(i),1);b.classList.remove('selected')}
 else if(f.length<3){f.push(i);b.classList.add('selected')}else{bad('Pick up to three. Tap one to remove it.');return}
 $('#plate').innerHTML=art('🍞')+f.map(k=>k===6?art('🍗'):picture(fillings[k])).join('')+art('🍞');
 const opts=f.map(j=>fillings[j]);let text=opts.length>1?opts.slice(0,-1).join(', ')+' and '+opts.at(-1):opts[0];
 choices.reply='I’ve got '+text+' in my sandwich.';$('#sandtext').innerHTML=opts.length?sentence(choices.reply):'My sandwich';
 $('#confirm').disabled=f.length<2;
}
function help(){
 dialog('Teacher guide',`<div class="helptext cNotes appGuide" lang="en">
 <h3>Nursery Rhymes</h3>
 <p>Tap a picture to play a narrated word video in the app. Use <b>Add videos</b> to pair your own classroom videos with the topics. Play one or choose <b>Play all</b> for the group. In <b>Word video &amp; quiz</b>, pupils can repeat three words and answer two questions. Each completed quiz counts once.</p>
 <div class="row"><a class="lite" href="#nursery">Nursery Rhymes</a><a class="lite" href="#nursery/bus">First word video</a></div>
 <h3>Phonics · Page vii</h3>
 <p>Choose <a href="#phonics"><b>Phonics</b></a> for sound practice, picture cards and a word mapper. Open the Phonics teacher guide for teaching prompts, sound contrasts and print sheets. Phonics progress is shown separately from textbook stars.</p>
 <div class="row"><a class="lite" href="#phonics/sounds">Sound map</a><a class="lite" href="#phonics/clip/0">Blend and clip</a><a class="lite" href="#phonics/map/holidays">Word mapper</a></div>
 <h3>Unit 1 · Hello, Friends!</h3>
 <p>Choose <b>Class</b> on pages 1–9. Each page has five activities. Model the language, practise together, play a game, trace and talk. Select <b>Teacher guide</b> beside <b>Print</b> for the lesson plan and answer key. Print one worksheet or all nine.</p>
 <div class="row">${guidePDF()}${demoMode?'':'<a class="lite" href="?demo=1#page/1/class" target="_blank" rel="noopener">Class demo</a>'}</div>
 <h3>Unit 2 · My Happy Classroom</h3>
 <p>Use <b>Class</b> on pages 10–21. Explore the classroom, act out Ming’s story, follow instructions and build sentences. Rehearse the board questions on page 20, then play in two teams on page 21. Choose <b>Print</b> for one worksheet or all twelve. The teacher guide includes the answers.</p>
 <div class="row">${guidePDF(10)}${demoMode?'':'<a class="lite" href="?demo=1#page/10/class" target="_blank" rel="noopener">Class demo</a>'}</div>
 <h3>Unit 3 · Playtime</h3>
 <p>On pages 22–31, choose <b>Class</b> to explore toys, read picture words, compare sizes and colours and act out a story. Use <b>Karaoke</b> on pages 22 and 23 for the chant. On pages 30 and 31, pupils complete a pretend class chat. The messages stay on the screen and are never sent. Choose <b>Print</b> for one worksheet or all ten.</p>
 <div class="row">${guidePDF(22)}${demoMode?'':'<a class="lite" href="?demo=1#page/22/class" target="_blank" rel="noopener">Class demo</a>'}</div>
 <h3>Unit 4 · My Fun Day</h3>
 <p>Select <b>Class</b> on pages 32–43. Point to park activities, make a diary, read two timetables and play Word Swatter or Snakes and Ladders. The listening tasks on pages 32, 33 and 39 use the app’s own practice scripts. Open <b>Teacher guide</b> for the cues and answer keys. Jon’s holiday plan on page 35 differs from his timetable on page 37. Page 42 reviews toys.</p>
 <div class="row">${guidePDF(32)}${demoMode?'':'<a class="lite" href="?demo=1#page/32/class" target="_blank" rel="noopener">Class demo</a>'}</div>
 <h3>Unit 5 · Animals Everywhere!</h3>
 <p>Open <b>Class</b> on pages 44–53. Tap the zoo picture, match animal halves and build sentences about likes and dislikes. For page 49, use the three app practice cues in the <b>Teacher guide</b>. Try the torch on page 51, then flip the pictures on page 52. Finish by helping Ana write an invitation. Choose <b>Print</b> for one worksheet or all ten.</p>
 <div class="row">${guidePDF(44)}${demoMode?'':'<a class="lite" href="?demo=1#page/44/class" target="_blank" rel="noopener">Class demo</a>'}</div>
 <h3>Unit 6 · Yummy Food Time!</h3>
 <p>Use <b>Class</b> on pages 54–65. Number the four stalls, talk about favourite foods and put Alex’s story in order. Use the app listening scripts in the <b>Teacher guide</b> on pages 54 and 60. The families on pages 60 and 61 have different food in their fridges. Match the lunch boxes, make a sandwich note and play both dice games with a partner. Choose <b>Print</b> for one worksheet or all twelve.</p>
 <div class="row">${guidePDF(54)}${demoMode?'':'<a class="lite" href="?demo=1#page/54/class" target="_blank" rel="noopener">Class demo</a>'}</div>
 <h3>Unit 7 · My Body</h3>
 <p>Choose <b>Class</b> on pages 66–75. Point to body parts, spell the robot labels and solve four riddles. Compare what Rani can do in each picture on pages 70 and 71. Page 72 uses an app listening script. Read the four cues in <b>Teacher guide</b> if needed. Let children point or use seated gestures for any action. End with Robo’s story, a shape hunt and the Action Spinner. Choose <b>Print</b> to print one worksheet or all ten.</p>
 <div class="row">${guidePDF(66)}${demoMode?'':'<a class="lite" href="?demo=1#page/66/class" target="_blank" rel="noopener">Class demo</a>'}</div>
 <h3>Unit 8 · Dress Up Time!</h3>
 <p>Choose <b>Class</b> on pages 76–87. Find the clothes in the bedroom and follow the game path. On pages 79 and 80, listen to the key words and read the story aloud with a partner. Use only the phone number in the story. Practise the chant actions on page 81 and read about the four outfits on pages 82 and 83. Read Ana’s story before trying the three water experiments. Prepare a set an hour early. The animation shows a shorter demonstration. Review body parts on page 86. Print the cards for the two group games on pages 86 and 87.</p>
 <div class="row">${guidePDF(76)}${d8PDF()}${demoMode?'':'<a class="lite" href="?demo=1#page/76/class" target="_blank" rel="noopener">Class demo</a>'}</div>
 <h3>Unit 9 · Stay Safe, Stay Happy</h3>
 <p>Select <b>Textbook</b> first on pages 88–97. Use the other five tabs to revisit a skill. Trace the first four words and take two different speaking turns. Open the classroom companion for a script, an error to listen for and an independent check. Point to the school gate scene and practise the actions at your seats. Use the board indoors. Turn the rap into a picture match, then interview a partner about a journey. Page 93 uses a classroom reading of the six lines. If you use the publisher’s recording, follow its order. Read Rani’s story before asking about the five people on page 95. Finish with an emotion plate and four ideas for the Calm Down Corner. Pupils may always answer as a character.</p>
 <div class="row">${guidePDF(88)}${roadPDF9()}${roadSheetLink9()}${roadTeacherLink9()}${demoMode?'':'<a class="lite" href="?demo=1#page/88/class/6" target="_blank" rel="noopener">Class demo</a>'}</div>
 <h3>Unit 10 · Love Our Beach</h3>
 <p>Open <b>Class → Textbook</b> for pages 98–111. In <b>Class demo</b>, choose a section to start there without changing pupil progress. Model one round first. Invite pupils to point, choose, then say a word before they try a sentence. Choose a second activity for pair work or use the print packs to practise away from the screen. Assess speech by listening to pupils.</p>
 <div class="row">${seaResources10(98)}${seaDemoLink10(98)}</div>
 <h3>Teaching with the textbook</h3>
 <p>Choose <b>My Units</b> or enter the printed page number in <b>Go to page</b>. The opening picture belongs to the unit that starts on the right. Use <a href="#reference"><u>Other pages</u></a> for the opening pages and page 112.</p>
 <p>The skills for each activity appear at the top. Tap <b>Book</b> to open the textbook and <b>Both pages</b> to view a full spread. Select <b>BM</b> to show or hide Malay support for pupils. Use <b>Class demo</b> to practise in a separate tab without changing pupils’ progress.</p>
 <h3>Explore</h3>
 <p>Choose the activities in any order. A green tick marks each completed activity.</p>
 <ul>
 <li><b>Words</b> · Tap a numbered dot to hear a word or phrase. Choose <b>Hide dots</b> for a clear view of the picture.</li>
 <li><b>Find</b> · Play a word and ask pupils to point to the picture before choosing a number.</li>
 <li><b>Match</b> · Pair each English word or phrase with its meaning in Malay.</li>
 <li><b>Quiz</b> · Ask pupils to answer three questions. Use <b>Hint</b> if they need a clue.</li>
 <li><b>Trace</b> · Choose a word, start at the green dot and follow the dotted line.</li>
 <li><b>Talk</b> · Model the dialogue. Let partners practise both parts.</li>
 </ul>
 <h3>Easy and More</h3>
 <p>For a short session, choose <b>Easy</b>. Listen and repeat, choose between two answers and try a short task. Choose <b>More</b> for further practice on the same page.</p>
 <h3>Printing A4 handouts</h3>
 <p>Use <b>Print Handout (PDF)</b> for the original two-sided worksheet. Print on both sides of one A4 sheet and flip on the long edge. On side A, read the examples aloud and name the colours if the copy is in black and white. On side B, pupils trace words and sentences before copying them. The complete set starts on page 1 and ends with the bonus pages.</p>
 <div class="row">${sheetLink(null,'All handouts (PDF)')}</div>
 <h3>Listening and speaking</h3>
 <p>Try <b>1 to 10</b> on page 3 or <b>A to Z</b> on pages 6 and 7. Tap a number or letter to hear it. Select <b>Listen</b> or <b>Slow</b> for a spoken example. Some questions and words use the device’s English voice when available. The music note switches background music on or off.</p>
 <p>For speaking, drawing and movement tasks, pupils confirm when they have tried the activity. Listen to each pupil to assess pronunciation. The app does not score speech.</p>
 <h3>Songs and pronunciation</h3>
 <p>Open <b>Songs</b> for 13 <b>Listen &amp; repeat</b> videos with rhythmic vocabulary practice. Listen when the headphones appear. Repeat when you see the microphone. Select a word and tap <b>Loop</b> to repeat it or <b>Slow</b> to reduce the speed.</p>
 <p><b>Karaoke</b> shows the textbook lyrics with music and four spoken examples at the start. In <b>Sea Sounds Fun</b> on page 104, pupils can also hear each line. Tap <b>Replay line</b> to hear it again.</p>
 <p><b>Record along</b> starts after a count of three. Use headphones. Select <b>My take</b> to listen with the video or <b>Save voice</b> to keep the recording on the device. Choose <b>Open recording</b> on the same video to play the saved file. The player clears the temporary recording when it closes.</p>
 <div class="row"><a href="#songs" class="lite film">${icon('music')}Textbook songs</a></div>
 <h3>Privacy and progress</h3>
 <p>Use nicknames. Short voice recordings are optional and last up to 10 seconds. They play on the same device and clear when you change activities. Video recordings stop by the end of the song. Pupils can practise aloud without a microphone.</p>
 <p>Each page contributes equally to the unit progress bar. The app uses the highest progress reached in Class, Explore, Easy or More. Finish any one mode to earn a star for that page. Repeating the page keeps the same star.</p>
 <p>Tap <b>Keep learning</b> to resume. Progress is shared by everyone using this browser profile. <b>Reset stars</b> in <b>My Stars</b> clears stars and unfinished work.</p>
 <h3>Credits</h3><p>These activities draw on <i>English Year 1 Bright Minds</i>, KP2027, Dewan Bahasa dan Pustaka, 2026. The page images and lyrics come from the teacher’s copy. The music and practice recordings were created for this app.</p>
 <p>Phonics uses selected <a href="ph-licence.txt" target="_blank" rel="noopener">Noto Emoji graphics © Google Inc. (Apache 2.0)</a> with adaptations.</p>
 <p>Twemoji illustrations © Twitter and contributors, with some colours adapted, licensed under <a href="stickers/LICENSE.txt" target="_blank" rel="noopener">CC BY 4.0</a>. The app uses Fredoka and Nunito.</p></div>`,'guidebox')
}
function act(b){
 const {do:action,col}=b.dataset,i=+b.dataset.i,t=stage;
 switch(action){
 case 'playback':if(url)speak(url,1,b,true);return;
 case 'level':{
  if(b.dataset.level===levelKey())return;
  document.body.classList.remove('projector');
  classOn=b.dataset.level==='class';
  const nextEasy=b.dataset.level!=='more';exploring=b.dataset.level==='explore';
  easyMode=nextEasy;step=resumeStep();rememberStep();session={};
  if(inOne(current.id)||location.hash.endsWith('/explore'))history.replaceState(null,'','#page/'+current.id+(classOn?'/class':exploring?'/explore':isWorkshop(current.unit.id)?'/'+b.dataset.level:''));
  shownBM=easyMode;document.title=pgLabel(current.id)+' · '+selection(current)+' | My English Buddy Year 1';exercise();return}
 case 'sayFilm':case 'sayAudio':openStudio(i,action==='sayAudio',true);return;
 case 'film':case 'audio':openStudio(i,action==='audio');return;
 case 'sayItem':case 'loopSay':case 'singRecord':case 'singPlay':case 'openVoice':case 'tempo':case 'jumpLyrics':case 'repeat-line':studioAct(action,b);return;
 case 'music':musicOn=!musicOn;musicUI();manageMusic();toast(musicOn?'Music on':'Music off');return;
 case 'help':NR.pause();help();return;
 case 'close':modal.close();return;
 case 'book':openBook();return;
 case 'bank':soundBank();return;
 case 'phon':speak(b.dataset.key,1,b);return;
 case 'spread':openBook(!!i);return;
 case 'zoom':openBook(!!i,b.dataset.zoom==='1');return;
 case 'bm':shownBM=!shownBM;if(classOn||exploring){$('.pdpLesson').classList.toggle('noBM',!shownBM)}else $('.work .guide').hidden=!shownBM;b.classList.toggle('selected',shownBM);b.ariaPressed=String(shownBM);return;
 case 'reset':dialog('Reset stars?',`<div class="helptext centre"><p>This clears all ${saved.done.length} stars, unfinished steps, Phonics progress and Nursery Rhymes quiz results in this browser.</p><div class="row"><button class="lite" data-do="close">Keep my stars</button><button class="bigbtn blue" data-do="yesreset">Reset stars</button></div></div>`);return;
 case 'yesreset':classOn=false;saved=emptyProgress();exploring=true;easyMode=true;shownBM=true;save();modal.close();rewards();return;
 case 'redo':step=0;exercise();return;
 case 'again':exercise();return;
 case 'prev':if(step>0){step--;exercise();scrollTo(0,0)}return;
 case 'next':if(exploring)return; if(active||!stage)return;if(step+1===current.tasks.length)celebrate();else{step++;exercise();scrollTo(0,0)}return;
 case 'question':speak(easyMode&&t.prompt.includes('_')?t.prompt.replace(/_+/,t.ans):t.prompt.replaceAll('…','blank'),1,b);return;
 }
 if(!active)return;
 resetMessage();
 switch(action){
 
 case 'readStory':speak(t.story,1,b);break;
 case 'readReply':speak(choices.reply,1,b);break;
 case 'slow':case 'hear':speak(t.audio||t.word||current.easy[0].word,action==='slow'?.75:1,b);break;
 case 'record':record(b);break;

 case 'answer':{
  const value=choices.options[i];if(value===t.ans){b.classList.add('correct');good('That’s right!',t.audio||'')}else{bad(easyMode?'Cuba lagi. Dengar dan lihat gambar.':'Try again!',b);if(easyMode)speak(current.easy[0].word,.85);else if(t.audio)speak(t.audio,.82);else speak('Try again!')}break
 }
 case 'matchL':case 'matchR':matchPair(b);break;
 case 'choose':$$('.choice').forEach(x=>x.classList.remove('selected'));b.classList.add('selected');choices.reply=t.frame.replace('_',t.options[i]);$('#response').innerHTML=sentence(choices.reply);$('#confirm').disabled=false;speak(choices.reply);break;
 case 'take':case 'remove':
  if(action==='take')choices.chosen.push(i);else choices.chosen.splice(i,1);
  $('#orderbox').innerHTML=orderMarkup();break;
 case 'cardColour':choices.colour=col;$('#fav').textContent='I like '+col+'.';$$('.swatch').forEach(x=>x.classList.toggle('selected',x===b));nameReady();break;
 case 'pen':choices.pad.pen(col);$$('.swatch').forEach(x=>x.classList.toggle('selected',x===b));break;
 case 'undo':case 'clear':choices.pad[action]();break;
 case 'spin':turnWheel(b);break;
 case 'place':if(col===t.target){$('#looseCat').innerHTML=`<div class="catplace ${col}"><img src="pages/15.jpg" alt="${esc(t.prompt)}"></div>`;b.classList.add('correct');good('That’s right!')}else bad('Try a different place.',b);break;
 case 'find':
  if(!b.classList.contains('revealed')){
   choices.seen++;b.classList.add('revealed');b.ariaLabel=t.items[i];$('#found').textContent=choices.seen+' / '+t.items.length;
   if(choices.seen===t.items.length)good('You found them all!',t.items[i]);else speak(t.items[i])
  }else speak(t.items[i]);break;
 case 'mix':paint(b);break;
 case 'fill':selectFood(b,i);break;
 case 'bin':if(choices.sortlist[choices.index][1]===col){choices.index++;if(choices.index===choices.sortlist.length){b.classList.add('correct');good('All sorted!')}else{$('#sorter').innerHTML=sortMarkup();speak('Well done!')}}else bad('Try another bin.',b);break;
 case 'confirm':submit();break;
 }
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button[data-do]');if(b&&!b.disabled)act(b);
 const a=e.target.closest('a[href^="#"]');
 if(a&&a.hash===location.hash){
  e.preventDefault();
  if(modal.open&&a.closest('.mediaLesson'))modal.close();
  else route()
 }
});
document.addEventListener('submit',e=>{
 if(e.target.id!=='jump')return;e.preventDefault();let input=$('#pagenum'),id=input.value.trim().toLowerCase();if(/^\d+$/.test(id))id=String(+id);
 if(idFor(id))location.hash='page/'+id;else{toast('Choose a page from 1 to 112.');input.focus();input.select()}
});
modal.addEventListener('close',()=>{
 if(modal.open)return;
 closeStudio();
 // A queued close event must not cancel audio started in the next lesson.
 if(modal.classList.contains('wordbank')&&modal.querySelector('.talking'))stopVoice();
 if(pendingProgress)syncProgress()
});
modal.addEventListener('click',e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}});
document.addEventListener('visibilitychange',()=>{if(document.hidden){studio?.main.pause();stopVoice();interruptMic()}manageMusic()});
window.addEventListener('pagehide',e=>{
 if(studio&&modal.open)modal.close();
 closeStudio();stopVoice();
 if(e.persisted)interruptMic();else clearRec();
 bg.pause()
});
function route(){
 NR.pause();
 stopClassSequence();refreshSaved();
 if(modal.open)modal.close();closeStudio();stopVoice();clearRec();pageToken++;active=false;session={};step=0;stage=null;current=null;
 $('#status').className='';document.title='My English Buddy Year 1 by Mr.Asnawi Romly';
 classOn=false;document.body.classList.remove('projector');
 const [key,id,mode,part]=location.hash.slice(1).split('/');
 if(key==='phonics'||key==='unit'&&id==='11')PH.render(key==='unit'?'clip':id,mode,part);
 else if(key==='nursery')NR.render(id);
 else if(key==='reference')unitScreen(units[10]);
 else if(key==='unit'&&units[+id-1])unitScreen(units[+id-1]);
 else if(key==='page'&&idFor(id)){
  current=pages[id];
  classOn=inOne(id)&&(mode==='class'||(!mode&&(isWorkshop(current.unit.id)||!saved.steps[id]||saved.steps[id].level==='class')));
  exploring=!classOn&&((exploreOn(id)&&!(isWorkshop(current.unit.id)&&['easy','more'].includes(mode)))||mode==='explore');
  easyMode=classOn||exploring||(isWorkshop(current.unit.id)&&mode==='easy')||(!(isWorkshop(current.unit.id)&&mode==='more')&&pageIsEasy(id));shownBM=easyMode;
  step=classOn&&/^[1-6]$/.test(part)&&+part<=classLength(id)?+part-1:resumeStep();
  if(demoMode&&classOn&&isWorkshop(current.unit.id)&&step===5&&part==='6'){
   const round=Number(location.hash.split('/')[4]);
   if(Number.isInteger(round)&&round>0&&round<=roadTotal9(id))session.demoRound9=round-1
  }
  if(classOn&&part)history.replaceState(null,'','#page/'+id+'/class');
  rememberStep();document.title=pgLabel(id)+' · '+selection(current)+' | My English Buddy Year 1';nav('units');exercise()
 }else if(key==='songs')songLibrary();else if(key==='stars')rewards();else{home();if(key==='units')nav('units')}
 if(key==='units')$('#unitmenu').scrollIntoView({block:'start'});else scrollTo(0,0);
}
$('#footer').innerHTML=`<div class="wrap foot"><span>My English Buddy Year 1 by Mr.Asnawi Romly</span><div class="row"><a href="${allPdf}" target="_blank" rel="noopener" class="textbtn">All handouts (PDF)</a><button class="textbtn" data-do="help">Teacher guide</button></div></div>`;
// Keep open menus in sync without interrupting an active exercise or video.
let pendingProgress=false;
function syncProgress(){
 if(!device)return;
 if(modal.open){pendingProgress=true;return}
 pendingProgress=false;
 const before=JSON.stringify(saved);refreshSaved();
 if(before===JSON.stringify(saved))return;
 if(current&&$('.steptrack')){
  if(!saved.last&&!saved.done.length&&!Object.keys(saved.steps).length){route();return}
  if(classOn)classMeter();else if(exploring)refreshMissionProgress();updateMeters();return
 }
 if(location.hash==='#songs')return;
 if(location.hash.split('/')[0]==='#nursery'){NR.sync();return}
 const y=scrollY;
 if(current&&$('.victory')){const m=$('.winbody .meter');if(m)m.innerHTML=`${icon('star')} ${total(current.unit)} / ${current.unit.pages.length} ${unitRow(current.unit)}`}
 else route();
 scrollTo(0,y)
}
window.addEventListener('storage',e=>{if(e.key===progressKey||e.key===null)syncProgress()});
window.addEventListener('pageshow',e=>{if(e.persisted)syncProgress()});
window.addEventListener('hashchange',route);route();

