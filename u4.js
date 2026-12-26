'use strict';
const funFilm=()=>'<button class="lite film" data-do="film" data-i="'+cp()+'">'+icon('play')+tracks[cp()].name+' · Karaoke</button>';
function u4Gallery(){
 const b=cb(),c=choices,n=cp();
 c.list=b.gallery;
 const schedule=n===37;
 const card=(r,i)=>{
  const text=schedule?funDays[i%7]:n===41?funBoardWords[i].parts.join(' · '):u3Mark(r);
  return cButton('tile','<b>'+(i+1)+'</b><span>'+text+'</span>'+icon('sound'),i,'cModel')
 };
 const bank=schedule?'<div class="funBoth"><strong>Jon</strong><strong>Ming</strong>'+funDays.map((d,i)=>card(null,i)+card(null,i+7)).join('')+'</div>':
 '<div class="cModels '+([36,40,41].includes(n)?'funTwin':'')+'">'+c.list.map(card).join('')+'</div>';
 const song=n===40||n===34?funFilm():'';
 cZone().innerHTML='<div class="cSplit funLearn funLearn'+n+'"><div class="cArt"><div id="funPanel"></div><div id="cRead" role="status"></div><div class="cControl">'+cButton('playAll',icon('play')+'Play all',0,'lite','aria-pressed="false"')+cProgress()+song+'</div></div><div class="cWork">'+cTitle(b.intro)+bank+'</div></div>';
 cModel(0,false)
}
function u4Focus(i){
 const [w,,pic,,caption]=choices.list[i],n=cp();
 const steps=[34,35,37,43].includes(n)?'<div class="funWeek">'+funDays.map((v,k)=>'<span class="'+(k===i%7?'funHere':'')+'">'+v.slice(0,3)+'</span>').join('')+'</div>':'';
 const isPair=n===42&&i>=4;
 const person=n===37?cPhoto([25,i<7?827:928,576,74,85],i<7?'Jon':'Ming','','funHead'):'';
 const extra=n===41?'<div class="funPhonics">'+funBoardWords[i].parts.map(s=>'<strong>'+s+'</strong>').join('')+'</div>':'';
 const ab=isPair?'<div class="funAB" style="--pair:'+pic[3]+'/'+pic[4]+'"><span class="'+(i%2===0?'hit':'')+'">A</span><span class="'+(i%2?'hit':'')+'">B</span></div>':'';
 $('#funPanel').innerHTML='<div class="funCaption">'+person+'<span class="cRound">'+esc(caption||'Line '+(i+1))+'</span></div>'+cPhoto(pic,caption||w,'','funPicture')+ab+steps+extra
}
function u4Practice(){
 const c=choices,n=cp(),b=cb(),q=b.sets[c.round];
 c.rounds=b.sets.length;
 u3Question(q);
 if(q.ab)$('.toyClue').insertAdjacentHTML('afterend','<div class="funAB" style="--pair:'+q.pic[3]+'/'+q.pic[4]+'"><span>A</span><span>B</span></div>');
 if(n===35)$('.toyPrompt').insertAdjacentHTML('beforebegin','<div class="funPlanHint">Jon’s holiday plan</div>');
 if(n===41)$('#cSum').classList.add('funGap')
}
function u4Game(){
 const n=cp();
 if(n===36)return u4Diary();
 if(n>=37&&n<=39)return u4Grid();
 if(n===41)return u4Board();
 if(n===34||n===35)return u3Build();
 const b=cb(),c=choices;
 c.autoListen=true;
 let title=cTitle(b.play),body='',bar='',listen=cListen(),cls='';
 if(b.park){
  const k=b.park[c.round],r=funPark[k],start=n===32?0:3;
  c.rounds=b.park.length;c.key=r[0];c.question=funNumber(k);c.model='I '+r[0]+'.';c.hint=r[6];
  c.opts=funPark.slice(start,start+c.rounds).map(x=>x[0]);
  cls='funNumber';
  body='<div class="funCards">'+c.opts.map((word,t)=>{
   const i=t+start,[w,m,p,x,y,no]=funPark[i],used=b.park.indexOf(i)<c.round;
   return cButton('answer',cPhoto(p,w,'','funOption')+'<span class="funLetter">'+('abcdefg'[i])+'</span><span class="funLabel">'+w+'</span><strong class="funFill">'+(used?no:'?')+'</strong>',t,'cAns funCard'+(used?' cCorrect':''),used?'disabled':'')
  }).join('')+'</div>';
  bar='<div class="funCue">'+oneNums[r[5]-1]+' · '+r[5]+'</div>'
 }else if(n===40||n===42){
  const phon=n===40,words=phon?funActions.map(r=>r[0]):funColours;
  if(c.round===0){
   c.deck=shuffle(words);
   if(phon)c.deck=['bed','up','rest','pack',...shuffle(['read','run','lock','get'])]
  }
  const len=phon&&c.round<2?2:phon&&c.round<4?4:8;
  c.rounds=8;c.key=c.question=c.model=c.deck[c.round];
  const idx=words.indexOf(c.key);
  c.opts=shuffle([c.key,...shuffle(words.filter(w=>w!==c.key)).slice(0,len-1)]);
  c.hint=phon?'Cari perkataan yang bermula dengan '+c.key[0]+' dan berakhir dengan '+c.key.at(-1)+'.':'Cari warna '+['merah','biru','hijau','kuning','merah jambu','jingga','ungu','hitam'][idx]+'.';
  cls=phon?'funSwat':'funPaint';
  body='<div class="funCards" data-cards="'+len+'">'+c.opts.map((w,j)=>cButton('answer',phon?w:'<span style="background:'+shades[w]+'"></span>',j,'cAns funCard',phon?'':'aria-label="'+w+'"')).join('')+'</div>';
  if(phon)bar='<div class="funLevel">'+len+' cards</div>';
 }else if(n===43){
  c.rounds=7;c.autoListen=false;
  const k=c.round,[word,m]=funChain[k];
  c.key=word;c.question=funAsk(k);c.model=funLine(word,k);c.hint='Cari gambar untuk '+m+'.';
  c.opts=shuffle([word,funChain[(k+3)%7][0]]);
  const order=[0,1,2,3,6,5,4];
  bar='<div class="funPath">'+order.map(i=>{
   const [w,,p]=funChain[i];
   return '<div class="funPathItem '+(i===k?'here':i<k?'past':'')+'"><strong>'+funDays[i].slice(0,3)+'</strong>'+cPhoto(p,w,'','funSign')+'<b>'+(i<k?'✓':i===k?'?':'')+'</b></div>'
  }).join('')+'</div><div class="funQuestion">'+esc(c.question)+'</div>';
  body=cOptions(null,c.opts);
 }
 const reveal=c.autoListen?cButton('reveal','Show words',0,'lite','aria-expanded="false"'):'';
 cZone().innerHTML='<div class="cQuiz funGame '+cls+'">'+cNr(c.round,c.rounds)+title+bar+'<div class="cControl">'+listen+reveal+cButton('u4','Hint',0,'lite','data-fun="hint"')+'</div><div id="cSum" hidden>'+esc(c.question)+'</div>'+body+'<div id="cDecision" aria-live="polite"></div></div>';
 if(!c.round&&c.autoListen)speak(c.question,1,$('[data-class=listen]'))
}
function u4Hint(){
 const c=choices;
 if(!active||c.advancing)return;
 const btn=$('[data-class=answer][data-n="'+c.opts.indexOf(c.key)+'"]');
 if(!btn)return;
 btn.classList.add('funClue');speak(c.question,.73);if(shownBM)toast(c.hint)
}
function u4Done(el){
 const n=cp(),c=choices;
 if(step===1&&n===35)$('#cDecision span').insertAdjacentHTML('afterbegin','<b>'+c.key+'</b> ');
 if(step!==2)return;
 if(cb().park)el.querySelector('.funFill').textContent=funPark[cb().park[c.round]][5];
 if(n===43){
  const tile=$('.funPathItem.here');tile.classList.replace('here','past');$('b',tile).textContent='✓'
 }
}
function u4DiaryRole(){
 const {day,activity}=session.diary4;
 return ['My diary',funChain[activity][2],[funAsk(day),funLine(funChain[activity][0],day)]]
}
