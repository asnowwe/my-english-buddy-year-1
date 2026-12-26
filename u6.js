'use strict';
const mealButton=(cmd,title,i=0,cls='lite',attrs='')=>cButton('meal',title,i,cls,'data-meal="'+cmd+'" '+attrs);
const mealTarget=(cmd,i)=>'[data-meal="'+cmd+'"][data-n="'+i+'"]';
const mealPicture=(pic,label,cls='mfCard')=>pic===mealArt.onion?'<div class="mfOnion '+cls+'" role="img" aria-label="Onion"></div>':cPhoto(pic,label,'',cls);
function mealGallery(){
 const b=cb(),c=choices,n=cp();c.list=b.gallery;
 const story=n===58||n===59;
 const tiles=c.list.map((r,i)=>{
  const label=n===56?r[4]+' · '+r[0].split('like ')[1].replace('.',''):n===62?r[4]+' · '+(i%2?'−':'+'):u3Mark(r);
  return cButton('tile','<b>'+(story?r[4].split(' ')[1]:i+1)+'</b><span>'+label+'</span>'+icon('sound'),i,'cModel')
 }).join('');
 const twin=[56,57,60,62,63].includes(n);
 cZone().innerHTML='<div class="cSplit mfLearn '+(story?'mfBook':'')+'"><div class="cArt"><div id="mealPanel"></div><div id="cRead" role="status"></div><div class="cControl">'+cButton('playAll',icon('play')+'Play all',0,'lite','aria-pressed="false"')+cProgress()+(n===57?funFilm():'')+'</div></div><div class="cWork">'+cTitle(b.intro)+'<div class="cModels '+(twin?'mfTwin':'')+'">'+tiles+'</div></div></div>';
 cModel(0,false)
}
function mealFocus(i){
 const [s,,p,,cap]=choices.list[i],n=cp();
 let art=mealPicture(p,s,'mfImage');
 if(n===56){
  art='<div class="mfFaces">'+[i&~1,i|1].map(k=>'<div class="'+(k===i?'mfOn':'')+'">'+cPhoto(mealFaces[k][2],mealFaces[k][0],'','mfFace')+'<b>'+(k%2?'don’t like':'like')+'</b></div>').join('')+'</div>'
 }
 if(n===60){
  const loc=mealShelf[i];
  const frame=loc?'<div class="mfFrame" style="left:'+100*(loc[1]-201)/193+'%;top:'+100*(loc[2]-226)/406+'%;width:'+100*loc[3]/193+'%;height:'+100*loc[4]/406+'%"></div>':'';
  art='<div class="mfFridge">'+cPhoto([36,201,226,193,406],'Fridge on page 60',frame,'mfFridgePic')+'<div>'+mealPicture(p,s,'mfSample')+'<b>'+(loc?'✓ In the fridge':'Not in the fridge')+'</b></div></div>'
 }
 $('#mealPanel').innerHTML='<div class="cRound">'+esc(cap)+'</div>'+art
}
function mealPractice(){
 const c=choices,q=cb().sets[c.round];c.rounds=cb().sets.length;
 u3Question(q);
 if(cp()===63)c.opts.forEach((w,i)=>{if(w==='onion')$$('.cChoices .cAns')[i].innerHTML=mealPicture(mealArt.onion,w,'toyOption')});
 if(cp()===61&&c.round<3)$('.toyPrompt').classList.add('mfWide')
}
function mealPlay(){
 const n=cp(),c=choices,b=cb();
 if(n===61)return u3Build();
 if(n>=63)return foodGame();
 c.autoListen=false;
 if(n===54||n===60)return mealBoard();
 if(n===55||n===56)return mealPair();
 if(n===57)return mealPick();
 if(n===58)return mealSort();
 if(n===59||n===62)return mealComplete()
}
const mealHelp=()=>mealButton('hint','Hint');
const mealFeedback='<div id="cDecision" aria-live="polite"></div>';
const mealWords=()=>'<div class="cListen">'+cListen()+cButton('reveal','Show words',0,'lite','aria-expanded="false"')+mealHelp()+'</div><div id="cSum" hidden>'+esc(choices.question)+'</div>';
function mealBoard(){
 const c=choices,stall=cp()===54,r=c.round,items=stall?mealStalls.map(a=>a[0]):mealCold,order=stall?mealOrder:mealStock;
 const last=r===order.length;
 c.rounds=stall?4:6;c.opts=items;c.key=items[last?2:order[r]];
 c.question=stall?mealStallCue(r):last?'Which food did you not hear?':mealGot(c.key);
 c.model=stall?'I can see the '+c.key+'.':last?'We haven’t got any apples.':c.question;
 c.autoListen=true;
 c.hint=stall?'Cari '+mealStalls[order[r]][1]+'.':last?'Cari buah yang tidak disebut.':'Cari '+mealNames[c.key]+'.';
 const cards=items.map((word,i)=>{
  const mark=order.indexOf(i),past=!last&&mark!==-1&&mark<r;
  const pic=stall?mealStalls[i][2]:mealArt[word];
  return cButton('answer','<b>'+('abcdef'[i])+'</b>'+mealPicture(pic,'Picture '+('abcdef'[i]))+'<strong>'+(past?stall?mark+1:'✓':'')+'</strong>',i,'cAns mfOption'+(past?' cCorrect':''),'aria-label="Picture '+('abcdef'[i])+(past?' marked':'')+'" '+(past?'disabled':''))
 }).join('');
 const title=last?['What is missing?','Tunjuk makanan yang tidak disebut dalam lima ayat tadi.']:cb().play;
 const sample=stall?'':'<div class="mfCue">'+mealButton('noun',icon('sound')+' Food word')+'</div>';
 const ref=stall?cPhoto([33,16,176,1174,315],'The four stalls on Canteen Day','','mfSigns'):cPhoto([36,104,217,381,438],'Page 60 fridge','','mfCold');
 cZone().innerHTML='<div class="cQuiz mfBoard '+(stall?'mfStalls':'mfKitchen')+'">'+cNr(r,c.rounds)+cTitle(title)+'<div class="mfPanel"><div class="mfRef">'+ref+'</div><div class="mfTask">'+(last?'<div id="cSum">'+esc(c.question)+'</div>':mealWords()+sample)+'<div class="mfGrid">'+cards+'</div>'+mealFeedback+'</div></div></div>';
 if(!r)speak(c.question,1,$('[data-class=listen]'))
}
function mealPair(){
 const c=choices,survey=cp()===56;
 c.responses=[];
 const items=survey?[2,3,0,7].map(i=>[mealFaces[i][0],mealFaces[i][2]]):mealTables.slice(3).map(w=>[w,mealArt[w]]);
 c.data=items;
 cZone().innerHTML='<div class="cQuiz mfPair">'+cTitle(cb().play)+'<div class="mfTalk"></div><div class="mfLog"></div><div class="cControl">'+mealButton('undo',icon('undo')+' Undo')+mealButton('confirm','We said it!',0,'bigbtn green')+'</div></div>';
 mealTurn()
}
function mealTurn(){
 const c=choices,survey=cp()===56,i=c.responses.length,done=i===(survey?4:2);
 const log=c.responses.map(([q,a,k])=>'<div class="mfReply">'+mealPicture(c.data[k][1],c.data[k][0],'mfTiny')+'<div>'+sayTile(q)+' '+sayTile(a)+'</div></div>').join('');
 $('.mfLog').innerHTML=log;
 const s=done?'':survey?mealDo(c.data[i][0]):i?mealLike:mealSee;
 $('.mfTalk').innerHTML=done?'<h3>Read your answers together.</h3>':cNr(i,survey?4:2)+sayTile(s,esc(s),'cLine mfAsk')+
 (survey?mealPicture(c.data[i][1],c.data[i][0],'mfFace')+'<div class="cChoices">'+[mealYes,mealNo].map((text,k)=>mealButton('reply',text,k,'cAns')).join('')+'</div>':
 '<div class="mfGrid">'+c.data.map(([w,p],k)=>mealButton('reply',mealPicture(p,w)+esc(w),k,'mfFood')).join('')+'</div>');
 c.question=s;
 $('[data-meal=undo]').disabled=!i;
 $('[data-meal=confirm]').hidden=!done
}
function mealPick(){
 const c=choices;
 cZone().innerHTML='<div class="cQuiz mfPick">'+cTitle(cb().play)+'<div class="cControl">'+funFilm()+'</div><div class="mfGrid">'+mealSong.map((w,i)=>mealButton('pick','<b>'+('abcd'[i])+'</b>'+mealPicture(mealSongPics[w],'Food '+('abcd'[i]))+'<strong></strong>',i,'mfOption','aria-pressed="false"')).join('')+'</div><div class="cControl">'+mealHelp()+mealButton('check','Check',0,'bigbtn green')+'</div><div id="mfSong" aria-live="polite"></div></div>'
}
function mealSort(){
 const c=choices,items=shuffle([0,1,2,3,4]);
 if(items.every((k,i)=>k===i))items.reverse();
 cZone().innerHTML='<div class="cQuiz mfSort">'+cTitle(cb().play)+'<div class="mfScenes">'+items.map((k,i)=>mealButton('scene',cPhoto(mealFrame(k+1),'Picture '+'ABCDE'[i],'','mfScene')+'<b>'+'ABCDE'[i]+'</b>',k,'mfPiece')).join('')+'</div><div class="cControl">'+mealHelp()+cProgress()+'</div><div class="mfLog" aria-live="polite"></div></div>';
 cUpdateMeter(0,5)
}
function mealComplete(){
 const c=choices,r=c.round,story=cp()===59;
 c.rounds=story?5:4;
 if(story&&r===4){
  cZone().innerHTML='<div class="cQuiz mfEnd">'+cNr(r,5)+'<h2>Do you like the story?</h2>'+cm('Pilih jawapan sendiri. Tunjuk satu gambar untuk menerangkan sebabnya.')+'<div class="mfEndPics">'+[1,5,8].map(k=>cPhoto(mealFrame(k),'Picture '+k,'','mfEndPic')).join('')+'</div><div class="cChoices">'+[mealYes,mealNo].map((s,i)=>mealButton('opinion',s,i,'cAns')).join('')+'</div>'+mealFeedback+'</div>';return
 }
 if(story){
  const [gap,word,other,k,full,hint]=mealGaps[r];
  u3Question({...mealQ(full,word,other,mealFrame(k),hint,full,gap),tag:'abcd'[r]+' · Picture '+k});
  $('.cListen').insertAdjacentHTML('beforeend',mealHelp());return
 }
 const row=mealBoxes[r];
 c.opts=['Jon','Ming','Ana','Rani'];c.key=c.model=row[0];c.question='Whose lunch box is it?';c.hint='Cari '+row[3]+'. Bekal ini tiada '+row[4]+'.';
 const past=mealBoxes.slice(0,r).map((a,i)=>'<span>'+('abcd'[i])+' · '+a[0]+' ✓</span>').join('');
 cZone().innerHTML='<div class="cQuiz mfBox">'+cNr(r,4)+cTitle(cb().play)+cPhoto(mealArt.lunch,'Jon, Ming, Ana and Rani','','mfClass')+
 '<div class="mfSteps">'+past+'</div><div class="cLines">'+mealClues(row).map(s=>sayTile(s)).join('')+'</div><div class="cControl">'+sayTile(c.question,esc(c.question),'sayBtn')+mealHelp()+'</div>'+
 '<div class="mfGrid">'+c.opts.map((name,k)=>cButton('answer',cPhoto(mealBoxes[[2,3,0,1][k]][5],name,'','mfOwner')+name,k,'cAns mfFood')).join('')+'</div>'+mealFeedback+'</div>'
}
function mealDone(button){
 if(step!==2)return;
 const c=choices,n=cp();
 if(n===54)$('strong',button).textContent=c.round+1;
 if(n===60){
  $('strong',button).textContent=c.round===5?'–':'✓';
  if(c.round===5){
   const cards=$$('.mfGrid .mfOption');
   for(const i of mealStock)$('strong',cards[i]).textContent='✓'
  }
 }
 $$('[data-meal=hint]').forEach(b=>b.disabled=true)
}
function mealAct(el,i){
 const c=choices,n=cp(),act=el.dataset.meal;
 if(act==='noun'){speak(c.key,.88,el);return}
 if(!active||c.advancing)return;
 if(act==='hint'){
  const k=c.seen.size;
  if(n===57){$('#mfSong').innerHTML='<div class="cExit">Verse 2 · corn<br>Verse 3 · eggs and rice</div>';return}
  if(n===58)return u3Hint(mealTarget('scene',k),['Cari mangkuk kosong.','Cari kotak yang masih jauh.','Alex sudah mencapai meja.','Alex memegang balang.','Jem tertumpah.'][k]);
  u3Hint('[data-class=answer][data-n="'+c.opts.indexOf(c.key)+'"]',c.hint);return
 }
 if(act==='reply'||act==='undo'){
  resetMessage();
  if(act==='reply'){
   const k=n===55?i:c.responses.length,w=c.data[k][0];
   const answer=n===55?(c.responses.length?mealLikes(w):mealSeeIt(w)):i?mealNo:mealYes;
   c.responses.push([c.question,answer,k]);speak(answer)
  }else c.responses.pop();
  mealTurn();
  const top=$('.mfTalk');
  if(top.getBoundingClientRect().top<45)top.scrollIntoView({block:'start'});
  return
 }
 if(act==='confirm'){
  if(c.responses.length!==(n===55?2:4))return;
  $$('[data-meal=confirm],[data-meal=undo]').forEach(b=>b.disabled=true);classWin();return
 }
 if(act==='pick'){
  resetMessage();const set=c.hits;
  if(set.has(i))set.delete(i);else set.add(i);
  el.ariaPressed=String(set.has(i));$('strong',el).textContent=set.has(i)?'✓':'';
  speak(mealSong[i],1,el);return
 }
 if(act==='check'){
  if(c.hits.size!==3||c.hits.has(3)){cError(c.hits.has(3)?'Dengar semula. Ikan tidak disebut.':'Cari tiga makanan daripada rangkap kedua dan ketiga.',el);return}
  $$('.mfPick [data-meal]').forEach(b=>b.disabled=true);$('#mfSong').innerHTML='<div class="cExit">a · rice &nbsp; b · eggs &nbsp; c · corn</div>';
  classWin();return
 }
 if(act==='scene'){
  const k=c.seen.size;
  if(i!==k){cError('Lihat susunan gambar di halaman 58. Cuba Hint.',el);return}
  resetMessage();c.seen.add(i);el.disabled=true;el.classList.add('mfFound');el.classList.remove('toyHint');$('b',el).textContent=(i+1)+' ✓';
  const a=mealStory[i],s=a[i===0?2:1][0];
  $('.mfLog').insertAdjacentHTML('beforeend',sayTile(s,'<b>'+(i+1)+'</b><span>'+esc(s)+'</span>'));speak(s);
  if(i===4)$('[data-meal=hint]').disabled=true;cUpdateMeter(i+1,5);return
 }
 if(act==='opinion'){
  const answer=i?mealNo:mealYes;el.classList.add('cCorrect');speak(answer);cRoundDone(answer)
 }
}
