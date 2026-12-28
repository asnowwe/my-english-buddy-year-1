'use strict';
// Class is a fourth, page-specific route to the same page star. Personal details live
// only in the open page's session and are never written to the progress record.
let classOn=false;
const isWorkshop=id=>id===9||id===10;
const inOne=id=>Object.hasOwn(classBook,id);
const classMask=id=>saved.steps[id]?.lesson||0;
const classCount=id=>classMask(id).toString(2).split('1').length-1;
const classLength=id=>pages[id]?.class?.length||5;
const classFull=id=>(1<<classLength(id))-1;
function classNext(n,mask){
 const size=classLength(current.id);
 for(let k=1;k<=size;k++){let next=(n+k)%size;if(!(mask&(1<<next)))return next}
 return size===6?5:0
}
const cb=()=>classBook[current.id];
const cp=()=>Number(current.id);
const cButton=(key,body,i=0,cls='lite',attr='')=>'<button type="button" class="'+cls+'" data-class="'+key+'" data-n="'+i+'" '+attr+'>'+body+'</button>';
const sayTile=(s,label=esc(s),cls='cLine')=>cButton('say',label+icon('sound'),0,cls,'data-text="'+esc(s)+'"');
const cm=(t,cl='')=>'<p lang="ms" class="translation '+cl+'">'+esc(t)+'</p>';
const cPick=(b,s)=>b.classList.toggle('isPicked',s);
function cPhoto([n,x,y,w,h],alt,inside='',cl=''){
 return `<div class="cPhoto ${cl}" data-crop="${n}-${x}-${y}" style="aspect-ratio:${w}/${h};--shape:${w}/${h}"><img draggable="false" src="pages/${n}.jpg" alt="${esc(alt)}" style="width:${120000/w}%;left:${-100*x/w}%;top:${-100*y/h}%">${inside}</div>`
}
const cFace=n=>cPhoto(u1People[n],'','', 'cFace');
const cTitle=([h,t])=>'<h2>'+esc(h)+'</h2>'+cm(t);
const cHelp=()=>cButton('help',icon('book')+'Teacher guide',0,'lite teachButton','aria-label="Teacher guide"');
const guidePDF=(n=1,label)=>{
 const u=pages[n].unit;
 return '<a class="lite guidePDF" href="handouts/Teacher_Guide_Unit_'+u.id+'.pdf#page='+(n-u.first+1)+'" target="_blank" rel="noopener">'+icon('book')+(label||'Unit '+u.id+' guide (PDF)')+'</a>'
};
const classPrintMenu=()=>cButton('paper',icon('printer')+'Print',0,'lite print','aria-label="Print Unit '+current.unit.id+'"');
const classLink=id=>'#page/'+id+'/class';
const cGo=(n,t,cl='lite')=>'<a class="'+cl+'" href="'+classLink(n)+'">'+t+'</a>';
const cZone=()=>$('#classZone');
const cColours=(w)=>'<i class="uColour" style="--colour:'+shades[w]+'"></i>';
function classBanner(u){
 if(u.id===9)return roadBanner9(u);
 const resume=u.pages.find(id=>classMask(id)!==31)||u.first;
 return `<div class="classBanner"><div><h2>Class · ${esc(u.name)}</h2><p>Choose a page for five activities based on the textbook.</p></div>
 <div class="row">${cGo(resume,icon('play')+' Class · Page '+resume,'bigbtn blue')}
 ${!demoMode?'<a class="lite" href="?demo=1#page/'+u.first+'/class" target="_blank" rel="noopener">Class demo</a>':''}
 ${guidePDF(u.first,'Teacher guide (PDF)')}${cButton('printAll',icon('printer')+'Print '+u.first+'–'+u.last,u.id,'lite print')}${u.id===8?d8PDF():u.id===9?roadPDF9():''}</div></div>`
}
let classSeq=0;
function stopClassSequence(){
 classSeq++;
 const b=$('[data-class="playAll"]');if(b){b.innerHTML=icon('play')+'Play all';b.ariaPressed='false'}
}
function cStage(i){
 if(i<0||i>=classLength(current.id))return;
 step=i;rememberStep();exercise();
 if(scrollY||innerWidth<790)$('.cSteps').scrollIntoView({block:'start'})
}
function classMeter(){
 if(!classOn||!$('.cSteps'))return;
 $$('.cSteps button').forEach((b,i)=>{
  const ok=!!(classMask(current.id)&1<<Number(b.dataset.n));
  $('b',b).textContent=ok?'✓':String(i+1);b.classList.toggle('isDone',ok)
 });
 $('#classTotal').textContent=classCount(current.id)+' / '+classLength(current.id);updateMeters()
}
function renderClass(){
 const id=current.id,u=current.unit,b=cb(),skillsByStep=b.stepSkills||[b.skills,cp()===9?'PLR':'LR',cp()===8?'WS':cp()===9?'PR':'LS','W','LS'];
 choices={index:0,seen:new Set(),hits:new Set(),errors:0,round:0,group:0,selected:0,advancing:false};
 const c=choices;
 const order=isWorkshop(u.id)?[5,0,1,2,3,4]:b.names.map((_,i)=>i);
 if(cp()===29&&step===4&&session.toyPlan)c.group=session.toyPlan.index;
 let sideTools=cHelp()+classPrintMenu()+'<button data-do="bm" class="lite bm '+(shownBM?'selected':'')+'" aria-label="Panduan Bahasa Melayu" aria-pressed="'+shownBM+'">BM</button><button data-do="book" class="lite">'+icon('book')+'Book</button>';
 app.innerHTML=`<div class="wrap lesson pdpLesson classRoom unit${u.id} ${shownBM?'':'noBM'}" style="--unit:${u.colour}">
 <div class="pdpTop"><a class="unitBack" href="#unit/${u.id}">${icon('grid')}Unit ${u.id}</a><span class="pageid">Page ${id}</span><h1>${esc(b.title)}</h1><div class="tags">${tags(skillsByStep[step])}</div></div>
 <div class="pdpTools">${resourceRow(id).replace(sheetLink(id),'')}<div class="pdpSwitch">${sideTools}</div></div>
 <div class="cSteps" role="group" aria-label="Class activities">${order.map(j=>cButton('step','<b></b><span>'+esc(b.names[j])+'</span>',j,'cStep','aria-pressed="'+(j===step)+'"')).join('')}</div>
 <div class="steptrack"><span id="classTotal"></span>${bar(classCount(id),classLength(id))}${icon('star')}${liveUnit(current.unit)}</div>
 <section class="cBody" id="cBody"><div id="classZone"></div><div id="speechNote" role="status"></div><div id="feedback" role="status"></div></section>
 <div class="stepfoot"><div>${cp()>u.first?cGo(cp()-1,'← Page '+(cp()-1),'textbtn'):'<a class="textbtn" href="#unit/'+u.id+'">← All pages</a>'}</div>
 ${cButton('redo',icon('undo')+'Restart',0,'textbtn')}
 ${cp()<u.last?cGo(cp()+1,'Page '+(cp()+1)+' →','textbtn'):'<a class="textbtn" href="#unit/'+u.id+'">Unit '+u.id+' →</a>'}</div></div>`;
 classMeter();
 if(isWorkshop(u.id)){
  if(u.id===10&&step!==3&&step!==4)return seaLesson10(cp());
  if(step===5)return roadLesson9(cp());
  if(step===3){c.words=b.trace;c.seen=new Set(saved.steps[id]?.trace9||[]);return cDraw(c.words.slice(0,4).find(w=>!c.seen.has(w))||c.words[0])}
  if(step===4){c.group=0;session.turns9=[]}
 }
 if(step===0){if(u.id===9&&b.gallery)roadGallery9();else if(u.id===8&&b.gallery)dressGallery8();else if(u.id===7&&b.gallery)bodyGallery7();else if(u.id===6&&b.gallery)mealGallery();else if(u.id===5&&b.gallery)zooGallery();else if(u.id===4&&b.gallery)u4Gallery();else if(u.id===3&&b.gallery)u3Gallery();else if(b.gallery)u2Gallery();else cLearn()}
 if(step===1)cPractice();
 if(step===2)cPlay();
 if(step===3){c.words=cb().trace;cDraw(c.words[0])}
 if(step===4)cTalk();
}
function classWin(){
 if(!active)return;
 if(rec){toast('Stop recording first.');return}
 if(isWorkshop(current.unit.id)&&!roadComplete9())return;
 if(step===4){
  interruptMic();$('.cSpoken').hidden=true;$('.record').hidden=true;
  if(!url)$('.recbox').hidden=true;else $('#recHint').textContent='Listen to your voice before moving on.'
 }
 if(step===3){
  choices.seen.add(stage.word);$('.cTrace button[aria-pressed=true]').textContent=stage.word+' ✓';
  $$('.tools button,#confirm').forEach(e=>e.disabled=true)
 }
 if(step===4)$$('[data-class=swap]').forEach(e=>e.disabled=true);
 active=false;rememberStep(true);classMeter();
 const b=cb(),mask=classMask(current.id),next=classNext(step,mask);
 const u=current.unit;
 let last=cp()===u.last?'<a href="#unit/'+u.id+'" class="bigbtn blue">Unit '+u.id+' →</a>':cGo(cp()+1,'Page '+(cp()+1)+' →','bigbtn green');
 const f=$('#feedback');f.className='cWin';
 f.innerHTML=mask===classFull(current.id)?`<div><b>${icon('star')} Page ${current.id} complete!</b><p>${esc(b.can)}</p></div>${last}`:`<b>${icon('check')} Well done!</b>${cButton('next','Next · '+esc(b.names[next])+' →',next,'bigbtn green')}`;
 if(f.getBoundingClientRect().bottom>innerHeight-4)f.scrollIntoView({block:'nearest',behavior:'smooth'})
}
function cUpdateMeter(n,total){
 const el=$('#cPart');if(el)el.textContent=n+' / '+total;
 if(n===total&&active)classWin()
}
const cProgress=()=>'<span class="cPart" id="cPart" aria-live="polite"></span>';
function cError(text,button){
 if(!active)return;
 bad(shownBM?text:'Try again. Look and listen.',button);
 choices.errors++
}
const cListen=(key='listen')=>'<div class="cControl">'+cButton(key,icon('sound')+'Listen',0,'sayBtn')+cButton(key,icon('slow')+'Slow',1,'sayBtn')+'</div>';
function cLearn(){
 const b=cb(),c=choices,n=cp(),[sheet,x,y,w,h]=b.clip;
 const byGroup=!!b.groups,lines=b.lines||b.groups.flatMap((g,j)=>[...g].map(s=>[s,'',0,0,j]));
 c.list=lines;
 const ordered=n===3;
 const dots=byGroup||n===8?'':lines.map(([s,,a,k],i)=>cButton('tile',ordered?'':String(i+1),i,ordered?'cCat':'cDot','aria-label="'+esc(s)+'" style="left:'+100*(a-x)/w+'%;top:'+100*(k-y)/h+'%"')).join('');
 const bank=byGroup?b.groups.map((g,j)=>'<div class="cGroup">'+
  (n===9?'<b>'+'satp'[j]+'</b>':'')+
  [...g].map(s=>cButton('tile',esc(s),lines.findIndex(a=>a[0]===s),'cGlyph')).join('')+'</div>').join(''):
  '<div class="cModels '+(ordered?'cNumGrid':'')+'">'+lines.map(([s,m],i)=>cButton('tile',ordered?'<strong>'+(i+1)+'</strong><span>'+s+'</span>':'<b>'+(i+1)+'</b><span>'+esc(s)+'</span>'+icon('sound'),i,'cModel')).join('')+'</div>';
 const aside=byGroup?`<div class="cLetters ${n===9?'cWords':''}">${bank}</div>`:cPhoto(b.clip,b.title,dots,'cHero');
 const buttons=cButton('playAll',icon('play')+'Play all',0,'lite','aria-pressed="false"')+(dots&&!ordered?cButton('hide','Hide dots',0,'lite','aria-pressed="false"'):'');
 const need=byGroup?b.groups.length:lines.length;
 const song=n===22||n===23?u3Film():[88,89,91].includes(n)?roadFilm9(n):n===81?d8Film():n===66||n===67?bodyFilm7():'';
 cZone().innerHTML=`<div class="cSplit"><div class="cArt">${aside}<div class="cControl">${buttons}${cProgress()}${song}</div></div>
 <div class="cWork">${cTitle(b.intro)}${byGroup?'':bank}<div id="cRead" role="status"></div>
 ${byGroup?'<div class="cChecklist">'+b.groups.map((v,i)=>'<span>'+(n===9?'satp'[i]:v[0]+'–'+v[v.length-1])+'</span>').join('')+'</div>'+cm(n===9?'Cuba satu daripada setiap baris. Huruf awal arm ialah a, tetapi bunyinya berbeza daripada apple.':'Cuba sekurang-kurangnya satu huruf daripada setiap baris.'):''}
 </div></div>`;
 // Let the pupil point directly at a figure, even with the number labels hidden.
 if(dots){
  const panel=$('.cHero');
  panel.classList.add('cTouchable');
  panel.addEventListener('click',e=>{
   if(e.target.closest('button'))return;
   const r=panel.getBoundingClientRect(),tx=(e.clientX-r.x)*w/r.width+x,ty=(e.clientY-r.y)*h/r.height+y;
   if(b.areas7||b.targets8||b.targets9){
    const i=(b.targets9||b.targets8||b.areas7).findIndex(boxes=>boxes.some(([a,b,w,h])=>tx>=a&&tx<=a+w&&ty>=b&&ty<=b+h));
    if(i>=0)$$('button',panel)[i].click();
    return
   }
   if(b.hitBoxes){
    const i=b.hitBoxes.findIndex(([a,b,w,h])=>tx>=a&&tx<=a+w&&ty>=b&&ty<=b+h);
    if(i>=0)$$('button',panel)[i].click();
    return
   }
   const people={1:[[274,300],[748,491],[956,498],[854,594]],2:[[93,227],[194,253],[296,253],[394,249],[495,252]],4:[[145,282],[235,282]],5:[[833,200],[975,199],[801,298],[1019,293]]};
   const coords=b.points||people[n]||lines.map(row=>row.slice(2,4));
   const [dist,k]=coords.map(([a,b],j)=>[Math.hypot(tx-a,(ty-b)*.63),j]).sort((u,v)=>u[0]-v[0])[0];
   if(dist<(b.radius||(n===1?150:n===3?75:94)))$$('button',panel)[k].click()
  })
 }
 cUpdateMeter(0,need);cModel(0,false)
}
function cModel(i,play=true,rate=1,auto=false){
 const c=choices,b=cb(),[s,m,,,g]=c.list[i],n=cp();
 c.selected=i;
 const next=c.seen.size;
 if(n===3&&play&&i>next){
  cError('Cari nombor '+(next+1)+' dahulu. Ikut turutan dari kiri ke kanan.');speak(oneNums[next]);return
 }
 if(play){
  resetMessage();
  if(!auto)c.seen.add(b.groups?g:i);
  speak(s,rate)
 }
 $$('[data-class=tile]').forEach(e=>{
  const k=+e.dataset.n;cPick(e,k===i);e.setAttribute('aria-pressed',String(k===i));
  if(k===i&&play&&!auto)e.classList.add('cSeen')
 });
 $$('.cChecklist span').forEach((e,k)=>e.classList.toggle('cSeen',c.seen.has(k)));
 if(b.gallery){if(current.unit.id===9)roadFocus9(i);else if(current.unit.id===8)dressFocus8(i);else if(current.unit.id===7)bodyFocus7(i);else if(current.unit.id===6)mealFocus(i);else if(current.unit.id===5)zooFocus(i);else if(current.unit.id===4)u4Focus(i);else if(current.unit.id===3)u3Focus(i);else u2Focus(i)}
 const big=b.gallery?(current.unit.id>=3?u3Mark(b.gallery[i]):u2Mark(b.gallery[i])):n===9?'<em>'+esc(s[0])+'</em>'+esc(s.slice(1)):esc(s);
 $('#cRead').innerHTML=`<div><strong>${big}</strong>${m?cm(m):''}</div>${cButton('repeat',icon('slow')+'Slow',i,'cSlow')}`;
 cUpdateMeter(c.seen.size,b.groups?b.groups.length:c.list.length)
}
async function cRunAll(button){
 const isOn=button.ariaPressed==='true';
 stopClassSequence();stopVoice();if(isOn)return;
 const token=classSeq,screen=pageToken,c=choices;
 button.ariaPressed='true';button.innerHTML=icon('stop')+'Stop';
 const valid=()=>token===classSeq&&screen===pageToken&&!modal.open&&!document.hidden;
 for(let i=0;i<c.list.length&&valid();i++){
  cModel(i,false);speak(c.list[i][0],.95,button);
  const key=voiceGen;
  for(let n=0;n<100&&speaking&&key===voiceGen&&valid();n++)await new Promise(resolve=>setTimeout(resolve,80));
  if(key!==voiceGen)break;
  await new Promise(resolve=>setTimeout(resolve,cpSafe(c)===3?430:570))
 }
 if(token===classSeq)stopClassSequence()
}
const cpSafe=c=>c.list.length===10?3:0;
const cOptions=(q,opts,view=w=>esc(w))=>'<div class="cChoices">'+opts.map((w,i)=>cButton('answer',view(w),i,'cAns')).join('')+'</div>';
const cNr=(i,k)=>'<div class="cRound">'+(i+1)+' / '+k+'</div>';
function cPractice(){
 if(current.unit.id===9)return roadQuiz9();
 if(current.unit.id===8)return dressPractice8();
 if(current.unit.id===7)return bodyPractice7();
 if(current.unit.id===6)return mealPractice();
 if(current.unit.id===5)return zooPractice();
 if(current.unit.id===4)return u4Practice();
 if(current.unit.id===3)return u3Practice();
 if(current.unit.id===2)return u2Question();
 const b=cb(),c=choices,n=cp(),q=b.sets[c.round],[prompt,right,other,hint,who]=q;
 c.opts=shuffle([right,other]);c.key=right;c.question=n===8?['I’m Jon.','I’m seven.','I like yellow.'][c.round]:prompt;c.hint=hint;
 const soundOnly=[2,3,4,6,9].includes(n);
 const label=soundOnly?cButton('reveal',n===2?'Show name':'Show word',0,'lite','aria-expanded="false"'):'';
 let artPart=who&&n!==7?cFace(who):'';
 if(n===2)artPart='';
 if(n===7)artPart='<div class="cTrail">'+(prompt.includes('after')?who+' → ?':'? ← '+who)+'</div>';
 if(n===8)artPart=cPhoto(b.clip,'Jon reading his name card','','cMini');
 if(n===5)artPart=cPhoto(b.clip,'Which colour?','','cColourPic');
 if(n===3)artPart=cPhoto(b.clip,'Cats numbered one to ten','','cMini');
 if(n===6)artPart='<div class="cTrail">A · · · Z</div>';
 if(n===9)artPart='<div class="cTrail">s a t p</div>'+(right==='a'&&prompt==='arm'?cm('Lihat ejaan arm. Huruf awalnya sama dengan apple, tetapi bunyinya berbeza.'):'');
 const view=w=>n===2?cFace(w):n===5||n===8&&step===1&&c.round===2?cColours(w)+esc(w):esc(w);
 const line=n===5?prompt+' likes …':prompt;
 const choicesHTML=cOptions(q,c.opts,view);
 cZone().innerHTML=`<div class="cQuiz">${cNr(c.round,b.sets.length)}${cTitle(b.practise)}
 ${artPart}<div class="cListen">${cListen()}${label}</div>
 <div id="cSum" ${soundOnly?'hidden':''}>${esc(line)}</div>
 ${choicesHTML}<div id="cDecision" aria-live="polite"></div></div>`;
 if(n===2)$$('.cAns').forEach((el,i)=>el.ariaLabel=c.opts[i]);
 if(n===7)cZone().querySelector('.cQuiz').insertAdjacentHTML('beforeend','<details class="cAlphabet"><summary>abc · Show letters</summary>'+b.groups.map(r=>'<p>'+[...r].join(' ')+'</p>').join('')+'</details>')
}
function cChoose(i,el){
 const c=choices;
 if(!active||c.advancing)return;
 if(c.opts[i]!==c.key){
  cError(c.hint,el);
  if(c.errors>=2&&$('#cSum')?.hidden)$('[data-class=reveal]')?.click();
  speak(c.question,.82);return
 }
 resetMessage();el.classList.add('cCorrect');
 const n=cp();
 let voice=c.key;
 if(step===1&&n===8)voice=c.question;
 if(step===1){
  if(n===2)voice='I’m '+c.key+'.';
  if(n===3)voice=oneNums[+c.key-1];
  if(n===4)voice='I’m '+oneNums[+c.key-1]+'.';
  if(n===5)voice='I like '+c.key+'.';
  if(n===9)voice=c.question
 }else{
  if(n===2)voice=oneNames[c.round];
  if(n===3)voice=oneNums[+c.key-1];
  if(n===5)voice='I spy something '+c.key+'.';
  if(n===9)voice=c.question
 }
 if(n>=10)voice=c.model;
 speak(voice,1,el);cRoundDone(voice);
 if(current.unit.id===3)u3Solved(el);
 if(current.unit.id===4)u4Done(el);
 if(current.unit.id===5)zooDone(el);
 if(current.unit.id===6)mealDone(el);
 if(current.unit.id===7)bodyDone7(el);
 if(current.unit.id===8)dressDone8();
 if(current.unit.id===9)roadDone9();
 if(n===10&&step===2)$$('.u2Spot').forEach(e=>e.disabled=true);
 const after=n>=10&&step===1&&cb().sets[c.round].after;
 if(after)$('#cDecision span').insertAdjacentHTML('afterend',sayTile(after,esc(after),'lite'))
}
function cRoundDone(reply){
 const c=choices,n=cp();
 c.advancing=true;
 $$('.cAns,.cItemTarget').forEach(e=>e.disabled=true);
 const total=step===1?cb().sets.length:c.rounds;
 const word=step===1&&n===9?c.key+' · '+reply:reply;
 const el=$('#cDecision');el.innerHTML='<span>'+icon('check')+esc(word)+'</span>'+(c.round+1<total?cButton('round','Next →',0,'bigbtn blue'):'');
 if(c.round+1>=total)classWin();
 else if(el.getBoundingClientRect().bottom>innerHeight)el.scrollIntoView({block:'nearest',behavior:'smooth'})
}

function cPlay(){
 if(current.unit.id===9)return roadPlay9();
 if(current.unit.id===8)return dressPlay8();
 if(current.unit.id===7)return bodyPlay7();
 if(current.unit.id===6)return mealPlay();
 if(current.unit.id===5)return zooGame();
 if(current.unit.id===4)return u4Game();
 if(current.unit.id===3)return u3Game();
 if(current.unit.id===2)return u2Game();
 const n=cp(),b=cb(),c=choices;
 const header=cTitle(b.play);
 if(n===1){
  cZone().innerHTML=`<div class="cSplit"><div class="cArt">${cPhoto([6,59,100,885,659],'Mr Omar and his class','','cHero')}<div class="cControl">${cProgress()}</div></div>
  <div class="cWork">${header}<div class="cVerse">${b.chant.map((s,i)=>cButton('clap','<b>'+(i+1)+'</b>'+esc(s)+icon('sound'),i,'cLine')).join('')}</div></div></div>`;
  cUpdateMeter(0,8);return
 }
 if(n===4){
  c.age=0;c.candles=0;cZone().innerHTML=`<div class="cQuiz">${header}${cAges()}<div id="cCake"></div></div>`;
  cCake();return
 }
 if(n===8){cCard();return}
 const r=c.round;
 let view=w=>esc(w),extra='',pan='',hint='',opts,q,ans;
 if(n===2){
  c.rounds=4;
  const name=oneNames[r];
  pan=cFace(name)+'<div class="cTrail">_'+name.slice(1)+'</div>';
  ans=name[0];opts=shuffle([ans,'MRAJ'[r]]);
  q=name;hint='Lihat nama pada halaman 2. Cari huruf besar di hadapan.'
 }
 if(n===3){cCount();return}
 if(n===5){
  c.rounds=4;
  const words=['yellow','blue','red','white'];
  ans=words[r];q='I spy something '+ans+'.';opts=shuffle(words);
  view=w=>cColours(w)+'<span class="cName">'+esc(w)+'</span>';
  pan=cPhoto([8,702,503,404,244],'I Spy with Mr Omar','','cMini');
  extra='<div id="cSum" hidden>'+q+'</div>'+cButton('reveal','Show words',0,'lite','aria-expanded="false"');
  hint='Dengar perkataan terakhir. Cuba cari warna '+u1ColourBM[oneColours.indexOf(ans)]+'.'
 }
 if(n===6){
  const gaps=['D','I','M','R','W','Z'];c.rounds=gaps.length;ans=gaps[r];
  const line=b.groups.find(s=>s.includes(ans));
  pan='<div class="cTrail">'+[...line].join(' ').replace(ans,'_')+'</div>';
  opts=shuffle([ans,'GLSPYX'[r]]);q=oneABC[oneABC.indexOf(ans)-1];
  hint='Dengar huruf sebelum tempat kosong. Sambung sebut satu lagi huruf.';
  extra=cm('Tekan Listen untuk mendengar huruf sebelum tempat kosong.')
 }
 if(n===7){
  const rows=['Bbd','Ggq','Rrn','Ttf','Ppq','Dd b'.replace(' ',''),'Fft','Qqp','Yyv','Nnh'];
  c.rounds=rows.length;
  const [v,l,x]=rows[r];q=v;ans=l;opts=shuffle([l,x]);
  pan='<div class="cTrail">'+v+' → ?</div>';hint='Lihat huruf besar. Pilih huruf kecil yang sama namanya.'
 }
 if(n===9){
  c.rounds=u1Read.length;
  const [sentence,last,other]=u1Read[r];q=sentence;ans=last;opts=shuffle([last,other]);
  pan=cPhoto(u1Scenes[last],'Picture '+(r+1),'','cScene');
  extra='<div id="cSum">'+esc(sentence.replace(last,'_____'))+'</div>';
  hint='Lihat gambar dan dengar perkataan di hujung ayat.'
 }
 c.opts=opts;c.key=ans;c.question=q;c.hint=hint;
 cZone().innerHTML=`<div class="cQuiz">${cNr(c.round,c.rounds)}${header}${pan}${cListen()}${extra}${cOptions(q,opts,view)}<div id="cDecision" aria-live="polite"></div></div>`;
 if(n===5)$$('.cAns').forEach((el,i)=>{el.ariaLabel=c.opts[i];$('.cName',el).hidden=true})
}
function cCount(){
 const c=choices,b=cb(),r=c.round,[w,m,arr]=u1Counts[r];
 c.rounds=u1Counts.length;
 const q='How many '+w+'?';
 c.opts=oneNums.map((s,i)=>String(i+1));c.key=String(arr.length);c.question=q;c.hint='Periksa setiap baris dan kira semula tanda kamu.';
 const [x,y,width,height]=[655,414,326,340];
 const spots=u1Counts.flatMap(([label,bm,pts],k)=>pts.map(([a,t],j)=>[a,t,k,j])).sort((a,b)=>a[1]-b[1]);
 const map=spots.map(([a,t,k,j],i)=>cButton('count','',i,'cItemTarget','data-group="'+k+'" style="left:'+100*(a-x)/width+'%;top:'+100*(t-y)/height+'%" aria-label="'+esc(u1Counts[k][0])+' '+(j+1)+'"')).join('');
 cZone().innerHTML=`<div class="cSplit cPuzzle"><div class="cArt">${cPhoto([7,x,y,width,height],'Look and count',map,'cBoard')}</div>
 <div class="cWork">${cNr(r,c.rounds)}<h2>${q}</h2>
 ${cm('Cari '+m+'. Tekan setiap objek sekali dan sebut bilangannya. Kemudian pilih jumlah.')}
 <div class="cControl">${cPhoto([7,1021,455+50*r,52,45],w,'','cExample')}${cListen()}</div>
 <div class="cControl">${cButton('clue',icon('zoom')+'Hint')}<b class="cPart" id="howmany">0</b>${cButton('uncount',icon('undo')+'Clear')}</div>
 <div class="cNums">${cOptions(q,c.opts)}</div><div id="cDecision" aria-live="polite"></div></div></div>`;
 $('.cBoard').addEventListener('click',e=>{
  if(e.target.closest('button')||!active||c.advancing)return;
  const bb=e.currentTarget.getBoundingClientRect(),xx=(e.clientX-bb.x)*width/bb.width+x,yy=(e.clientY-bb.y)*height/bb.height+y;
  const closest=spots.map(([a,t],i)=>[Math.hypot(xx-a,yy-t),i]).sort((a,b)=>a[0]-b[0])[0];
  if(closest[0]<23)$$('.cItemTarget')[closest[1]].click();else cError('Cari '+m+' seperti dalam contoh. Tekan Hint jika perlu.')
 })
}
function cMark(el,i){
 const c=choices;if(c.advancing||!active)return;
 if(+el.dataset.group!==c.round){cError('Cuba cari '+u1Counts[c.round][1]+' seperti gambar contoh.');return}
 if(c.hits.has(i)){speak(oneNums[+el.textContent-1]);return}
 resetMessage();c.hits.add(i);el.classList.remove('cTargetHint');el.classList.add('cFound');
 el.textContent=c.hits.size;$('#howmany').textContent=c.hits.size;
 speak(oneNums[c.hits.size-1])
}
function cAges(){
 return '<div class="cControl cAges">'+[5,6,7,8,9,10].map(a=>cButton('age',String(a),a,'lite','aria-pressed="false"')).join('')+'</div>'
}
function cCake(){
 const c=choices;
 $('#cCake').innerHTML=`<div class="cTrail">I’m ${c.age?oneNums[c.age-1]:'…'}.</div>
 <div class="cCandles">${Array.from({length:c.candles},()=>'<i></i>').join('')}</div>
 <div class="cIcing">${c.candles||'★'}</div>
 <div class="cControl">${cButton('minus','−',0,'lite','aria-label="Remove a candle" '+(!c.candles?'disabled':''))}${cButton('plus','+ Candle',0,'lite',c.age&&c.candles<10?'':'disabled')}
 ${cButton('checkCake','Check',0,'bigbtn green',c.age&&c.candles?'':'disabled')}</div>`
}
function cCard(){
 const c=choices,d=session.myCard||{};
 c.age=d.age||0;c.colour=d.colour||'';
 cZone().innerHTML=`<div class="cSplit cCardBuild"><div class="cWork">${cTitle(cb().play)}
 <div class="cControl">${oneNames.map((name,i)=>cButton('who',name,i,'lite')).join('')}</div>
 <label class="cInput">Name <input type="text" id="cName" maxlength="18" placeholder="Nickname" autocomplete="off" spellcheck="false" value="${esc(d.name||'')}"></label>
 <h3>Age</h3>${cAges()}
 <h3>Colour</h3><div class="cControl">${oneColours.map((w,i)=>cButton('colour',cColours(w)+w,i,'lite','aria-pressed="false"')).join('')}</div></div>
 <div><div id="cBadge"></div>${cm('Butiran kad digunakan pada halaman ini sahaja. Gunakan nama rekaan jika mahu.')}
 <div class="cControl">${cButton('make','My card '+icon('check'),0,'bigbtn green','disabled')}</div></div></div>`;
 $('#cName').addEventListener('input',cPreview);cPreview()
}
function cPreview(){
 const c=choices;
 const nick=$('#cName').value.trim().replace(/\s+/g,' ');
 c.nick=nick.charAt(0).toUpperCase()+nick.slice(1);
 $('#cBadge').innerHTML=cBadge({name:c.nick,age:c.age,colour:c.colour});
 $$('[data-class=age]').forEach(e=>e.ariaPressed=String(+e.dataset.n===c.age));
 $$('[data-class=colour]').forEach(e=>e.ariaPressed=String(oneColours[e.dataset.n]===c.colour));
 $('[data-class=make]').disabled=!c.age||!c.colour||!/^\p{L}[\p{L}\p{M}\s’'.-]*$/u.test(c.nick);
 if(c.nick&&$('[data-class=make]').disabled&&!/^\p{L}[\p{L}\p{M}\s’'.-]*$/u.test(c.nick))cError('Gunakan huruf untuk nama panggilan kamu.')
 else resetMessage()
}
function cBadge({name,age,colour}){
 return `<article class="cBadge" style="--cardink:${shades[colour]||'#89caff'}"><small>Hello, friends!</small>
 <h2>${esc(name||'…')}</h2><div>I’m ${oneNums[age-1]||'…'}.</div><div>I like ${colour||'…'}.</div></article>`
}
function cDraw(word){
 const b=cb(),c=choices;c.selected=c.words.indexOf(word);
 const last=c.seen;
 const t=stage={type:'trace',word};
 const pad=widget(t);choices=c;active=true;resetMessage();
 cZone().innerHTML=`<div class="cQuiz"><h2>Trace and say</h2>${cm('Pilih satu contoh. Mula pada titik hijau. Surih dan tekan Check. Cuba contoh lain selepas berjaya.')}
 <div class="cControl cTrace">${c.words.map((w,i)=>cButton('trace',esc(w)+(last.has(w)?' ✓':''),i,'lite','aria-pressed="'+(w===word)+'"')).join('')}</div>
 <div class="cControl">${cButton('readTrace',icon('sound')+' '+esc(word),0,'lite')}</div>${pad}</div>`;
 drawPad(t);if(isWorkshop(current.unit.id))roadTrace9()
}
function cTalk(){
 const b=cb(),[h,bm,defaultLines]=b.talk,c=choices,n=cp();
 let script8=null,lines=defaultLines,select='',visual='',role=['A','B','A','B'];
 if(n===1){visual=cPhoto([6,59,100,885,659],'Mr Omar and his class','','cHero');role=['A','B','A','B','B']}
 if(n===2)visual=cPhoto([7,51,462,493,268],'Ana and Rani','','cMini');
 if(n===3){let [w,m,pts]=u1Counts[c.group];visual=cPhoto([7,655,414,326,340],'Find and count the objects','','cMini');lines=['How many '+w+'?',oneNums[pts.length-1]+'.'];select=cTalkPick(u1Counts.map(r=>r[0]))}
 if(n===4){visual=cPhoto(b.clip,'Ming and Rani','','cHero');lines=['What’s your name?',c.group?'I’m Ming.':'I’m Rani.','How old are you?',c.group?'I’m six.':'I’m seven.'];select=cTalkPick(['Rani','Ming'])}
 if(n===5){visual=cPhoto(b.clip,'Friends on the roundabout','','cHero');lines=['What colour do you like?','I like '+oneColours[c.group]+'.','What about you?','I like '+oneColours[(c.group+1)%4]+'.'];select=cTalkPick(oneColours);role=['A','B','B','A']}
 if(n===6){const k=[0,6,13,20,24][c.group];lines=[oneABC[k],oneABC[k+1]];select=cTalkPick(['A','G','N','U','Y'])}
 if(n===7)visual=cPhoto(b.clip,'Small letters a to z','','cHero');
 if(n===8){
  const card=session.myCard||{name:'Jon',age:7,colour:'yellow'};
  visual=cBadge(card);lines=['Hello, friends!','I’m '+card.name+'.','I’m '+oneNums[card.age-1]+'.','I like '+card.colour+'.'];role=['1','2','3','4']
 }
 if(n===9){const [q,a]=u1Read[c.group];visual=cPhoto(u1Scenes[a],'Picture '+(c.group+1),'','cScene');lines=[q,a];select=cTalkPick(['Jon','Ana','Rani','Ming'])}
 if(b.roles){
  const roles=current.unit.id===9?roadRoles9(b,n):n===72&&session.action7?[myMove7(),...b.roles]:n===70&&session.moves7?[myPair7(),...b.roles]:n===63&&session.sandwich6?[foodRole(),...b.roles]:n===36&&session.diary4?[u4DiaryRole(),...b.roles]:b.roles;
  const row=roles[c.group];
  select=roles.length>1?cTalkPick(roles.map(r=>r[0])):'';
  visual=n===72&&session.action7&&!c.group?drawingForTalk7():cPhoto(row[1],row[0],'','cMini');
  lines=row[2];role=row[3]||(current.unit.id===10?lines.map((_,i)=>i%2?'B':'A'):role);
  if(n===79)script8=d8RoleText(row);
  if(n===29&&c.group===session.toyPlan?.index)lines=[...lines.slice(0,3),session.toyPlan.reason]
 }
 c.lines=lines;
 cZone().innerHTML=`<div class="cQuiz">${cTitle(b.talk)}${select}${n===22||n===23?u3Film():[88,89,91].includes(n)?roadFilm9(n):n===81?d8Film():n===66||n===67?bodyFilm7():''}<div class="cConvo ${visual?'cSplit':''}">${visual?'<div>'+visual+'</div>':''}
 <div class="cLines">${script8||lines.map((s,i)=>n===8&&i===1&&!oneNames.includes(session.myCard?.name||'Jon')?'<div class="cLine"><b>2</b>'+esc(s)+'</div>':sayTile(s,'<b>'+role[i]+'</b><span>'+esc(s)+'</span>')).join('')}</div></div>
 <div class="cExit"><b>Your turn</b> · ${b.exit}</div>
 <div class="recbox"><div class="row"><button class="lite record" data-do="record">${icon('mic')}Record me</button><button class="lite" data-do="playback" id="playback" hidden>${icon('play')}My voice</button></div><p id="recHint">Optional · Only on this device</p></div>
 ${cButton('spoken',icon('check')+' I said it!',0,'bigbtn green cSpoken')}</div>`;
 if(isWorkshop(current.unit.id))roadTalk9()
}
function cTalkPick(items){
 return '<div class="cControl">'+items.map((name,k)=>cButton('swap',esc(name),k,'lite','aria-pressed="'+(k===choices.group)+'"')).join('')+'</div>'
}


function cGuide(){
 if(current.unit.id===10)return seaGuide10(cp());
 const b=cb(),n=current.id,g=u1Guide[n];
 const timeline=[['3','Warm-up',g.warm],['5','Model',g.model],['8','Pair work',g.pair],['4','Check learning',g.check]];
 const cue=+n===6?'Listen and circle · 6B':+n===9?'Say one at a time':'Read aloud';
 dialog('Teacher guide · Page '+n,`<div class="helptext lessonNotes cNotes" lang="en">
 <h2>${esc(b.title)}</h2>
 <div class="row">${guidePDF(n)}${current.unit.id===9?roadPDF9(n)+roadSheetLink9(n)+roadTeacherLink9(n):''}${n==86||n==87?d8PDF(n==87?3:1):''}${classPrintMenu()}${demoMode?'':'<a target="_blank" rel="noopener" class="lite" href="?demo=1#page/'+n+'/class'+(current.unit.id===9?'/6':'')+'">Class demo</a>'}</div>
 ${current.unit.id===9?teachPanel9(n):''}<h3>Learning objective</h3><p>${esc(g.goal)}</p>
 <p><strong>Materials</strong> · ${esc(g.materials)}</p>
 <h3>20-minute lesson plan</h3>
 ${timeline.map(([time,title,body])=>`<div class="cTime"><b>${time} min</b><div><strong>${title}</strong><p>${esc(body)}</p></div></div>`).join('')}
 <div class="teacherCue"><strong>${cue}</strong><p>${esc(g.say)}</p></div>
 <details><summary>Support and extension</summary><p><strong>Support</strong> · ${esc(g.support)}</p><p><strong>Extension</strong> · ${esc(g.extend)}</p></details>
 <details><summary>Answer key · Textbook and worksheet A–D</summary><p><strong>Textbook</strong> · ${esc(g.key)}</p>
 ${u1PaperKeys[n].map((ans,i)=>'<p><strong>'+('ABCD'[i])+'</strong> · '+esc(ans)+'</p>').join('')}</details>
 <p>Listen to each pupil to assess pronunciation. Pupils tap <b>I said it!</b> to confirm they have practised. Use <b>Class demo</b> to teach without saving stars.</p>
 </div>`,'guidebox')
}
function cPaperDialog(){
 if(current.unit.id===10)return seaPaperDialog10(cp());
 dialog('Print worksheets · Page '+current.id,`<div class="helptext cNotes" lang="en"><h3>Class worksheets</h3>
 <p>Each page has four tasks. Choose A4 paper in portrait orientation and turn off browser headers and footers. To save a copy, choose <b>Save as PDF</b>.</p>
 <div class="row">${cButton('printOne',icon('printer')+'Print page '+current.id,0,'bigbtn blue')}${cButton('printAll','Print pages '+current.unit.first+'–'+current.unit.last,current.unit.id,'lite print')}${current.unit.id===8?d8PDF(+current.id===87?3:1):current.unit.id===9?roadPDF9(current.id)+roadSheetLink9(current.id):''}</div>
 ${current.unit.id===9?'<p><b>Extra practice</b> adds three tasks per page. Print sheets 1–10 for pupils. Keep pages 11 and 12 for the teacher’s scripts and answers.</p>':''}<p>Open the teacher guide for the answer key. The original two-sided handout is also available.</p><div class="row">${cHelp()}${sheetLink(current.id,'Original PDF · Page '+current.id)}</div></div>`,'guidebox')
}
async function u1PrintNow(all,unitId=current?.unit.id||1){
 if($('#u1Print'))return;
 stopVoice();if(modal.open)modal.close();
 const ids=all?units[unitId-1].pages:[current.id],el=document.createElement('div'),original=document.title;
 el.id='u1Print';const sheet=[u1Sheet,u2Sheet,u3Sheet,u4Sheet,u5Sheet,u6Sheet,u7Sheet,u8Sheet,u9Sheet,u10Sheet][unitId-1];el.innerHTML=ids.map(id=>sheet(id)).join('');document.body.append(el);
 const tidy=()=>{el.remove();if(document.title.startsWith('Unit_'+unitId+'_'))document.title=original;window.removeEventListener('afterprint',tidy)};
 try{
  await Promise.all($$('img',el).map(e=>e.decode()));await document.fonts.ready;
  document.title='Unit_'+unitId+'_'+(all?units[unitId-1].name.replace(/[^a-zA-Z ]/g,'').replaceAll(' ','_'):'Page_'+ids[0]);window.addEventListener('afterprint',tidy);
  window.print()
 }catch(e){tidy();toast('Semak sambungan dan cuba cetak semula.')}
}
const traceVoice=w=>oneNums[+w-1]||w;
document.addEventListener('click',e=>{
 const b=e.target.closest('button[data-class]');
 if(!b||b.disabled){
  if(e.target.closest('[data-do]')&&$('[data-class="playAll"][aria-pressed="true"]')){stopClassSequence();stopVoice()}
  return
 }
 const k=b.dataset.class,i=+b.dataset.n,c=choices;
 if(k==='printAll'){u1PrintNow(true,i);return}
 if(!classOn||!current)return;
 if(k==='playAll'){cRunAll(b);return}
 if($('[data-class="playAll"][aria-pressed="true"]'))stopVoice();
 stopClassSequence();
 switch(k){
 case 'u2':u2Act(b,i);break;
 case 'u3':u3Act(b,i);break;
 case 'u4':u4Hint();break;
 case 'zoo':zooAct(b,i);break;
 case 'meal':mealAct(b,i);break;
 case 'body7':bodyAct7(b,i);break;
 case 'dress8':dressAct8(b,i);break;
 case 'road9':roadAct9(b,i);break;
 case 'step':case 'next':cStage(i);break;
 case 'redo':if(isWorkshop(current.unit.id)&&step===5)roadRestart9();exercise();$('.cSteps').scrollIntoView({block:'start'});break;
 case 'paper':cPaperDialog();break;
 case 'printOne':u1PrintNow(false);break;
 case 'help':cGuide();break;
 case 'hide':{
  const state=$('.cHero').classList.toggle('cHidden');b.textContent=state?'Show dots':'Hide dots';b.ariaPressed=String(state);break
 }
 case 'tile':cModel(i);break;
 case 'repeat':cModel(i,true,.73);break;
 case 'answer':
  if(step===2&&cp()===3&&c.hits.size!==u1Counts[c.round][2].length){cError('Masih ada '+u1Counts[c.round][1]+' yang belum ditanda. Tekan Hint untuk mencari satu lagi.');return}
  cChoose(i,b);break;
 case 'listen':speak(c.question,i?.73:1,b);break;
 case 'reveal':{
  const show=$('#cSum').hidden;
  $('#cSum').hidden=!show;$$('.cName').forEach(e=>e.hidden=!show);
  if(!b.dataset.original)b.dataset.original=b.textContent;
  b.textContent=show?'Hide':b.dataset.original;b.setAttribute('aria-expanded',String(show));break
 }
 case 'round':
  if(!c.advancing||!active)return;
  stopVoice();c.round++;c.errors=0;c.hits.clear();c.advancing=false;resetMessage();
  if(step===1)cPractice();else cPlay();
  if(cZone().getBoundingClientRect().top<56)cZone().scrollIntoView({block:'start'});
  if((cp()>=10&&c.autoListen)||(step===1&&[2,3,4,6,9].includes(cp()))||(step===2&&[3,5,9].includes(cp())))speak(c.question,1,$('[data-class=listen]'));
  break;
 case 'clap':
  if(i>c.seen.size){cError('Tekan baris '+(c.seen.size+1)+' dahulu.');break}
  resetMessage();c.seen.add(i);speak(cb().chant[i],1,b);b.classList.add('cSeen');cUpdateMeter(c.seen.size,cb().chant.length);break;
 case 'count':cMark(b,i);break;
 case 'clue':if(!c.advancing){
  const t=$('.cItemTarget[data-group="'+c.round+'"]:not(.cFound)');
  if(t){t.classList.add('cTargetHint');t.scrollIntoView({block:'nearest'})}else speak(oneNums[c.hits.size-1])
 }break;
 case 'uncount':if(active&&!c.advancing){c.hits.clear();resetMessage();cCount()}break;
 case 'age':
  c.age=i;speak('I’m '+oneNums[i-1]+'.');
  if(cp()===8)cPreview();else{
   $$('.cAges button').forEach(e=>e.ariaPressed=String(e===b));c.candles=0;resetMessage();cCake()
  }break;
 case 'plus':case 'minus':
  c.candles+=k==='plus'?1:-1;resetMessage();if(c.candles)speak(oneNums[c.candles-1]);cCake();break;
 case 'checkCake':
  if(c.age!==c.candles){cError(c.candles<c.age?'Tambah lilin lagi. Kira satu demi satu.':'Terlalu banyak lilin. Tekan − untuk mengurangkannya.',b);return}
  $$('.cAges button,#cCake button').forEach(e=>e.disabled=true);speak('I’m '+oneNums[c.age-1]+'.');classWin();break;
 case 'who':$('#cName').value=oneNames[i];cPreview();speak('I’m '+oneNames[i]+'.');break;
 case 'colour':c.colour=oneColours[i];cPreview();speak('I like '+c.colour+'.');break;
 case 'make':
  session.myCard={name:c.nick,age:c.age,colour:c.colour};$$('.cCardBuild input,.cCardBuild button').forEach(e=>e.disabled=true);classWin();break;
 case 'trace':
  if(!active||stage.word!==c.words[i])cDraw(c.words[i]);
  speak(traceVoice(c.words[i]));break;
 case 'readTrace':speak(traceVoice(stage.word),1,b);break;
 case 'say':speak(b.dataset.text,1,b);break;
 case 'spoken':classWin();break;
 case 'swap':if(!rec&&active){stopVoice();clearRec();c.group=i;cTalk()}break;
 }
});
