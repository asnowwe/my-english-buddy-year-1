'use strict';
const zooBtn=(act,label,i=0,style='lite',attrs='')=>cButton('zoo',label,i,style,'data-zoo="'+act+'" '+attrs);
function zooGallery(){
 const b=cb(),n=cp(),c=choices;
 c.list=b.gallery;
 const tiles=c.list.map((r,i)=>{
  const label=n===53?r[4]:n===50&&i<4?'Clue '+(i+1):n===48?r[4]+' · '+(i%2?'−':'+'):u3Mark(r);
  return cButton('tile','<b>'+(i+1)+'</b><span>'+label+'</span>'+icon('sound'),i,'cModel')
 }).join('');
 cZone().innerHTML='<div class="cSplit zooLearn"><div class="cArt"><div id="zooPanel"></div><div id="cRead" role="status"></div><div class="cControl">'+cButton('playAll',icon('play')+'Play all',0,'lite','aria-pressed="false"')+cProgress()+(n===47?funFilm():'')+'</div></div><div class="cWork">'+cTitle(b.intro)+'<div class="cModels '+([47,48,51,52].includes(n)?'zooTwin':'')+'">'+tiles+'</div></div></div>';
 cModel(0,false)
}
function zooFocus(i){
 const [w,,pic,,cap]=choices.list[i],n=cp();
 let art=cPhoto(pic,cap||w,'','zooView');
 if(n===53)art=zooPosterView(i);
 if(n===50&&i<4)art='<div class="zooShadow">'+art+zooBtn('shadow','Show animal',i,'lite','aria-expanded="false"')+'</div>';
 if(n===48)art='<div class="zooPair">'+zooSmiles[i>>1][5].map((p,k)=>'<div class="'+(i%2===k?'zooOn':'')+'">'+cPhoto(p,cap,'','zooFace')+'<span>'+(k?'don’t like':'like')+'</span></div>').join('')+'</div>';
 $('#zooPanel').innerHTML='<div class="cRound">'+esc(cap)+'</div>'+art
}
function zooPosterView(i){
 const [,x,y,w,h]=zooPoster,[,a,b,v,u]=zooDetails[i][4];
 return cPhoto(zooPoster,'Animal Show poster','<div class="zooFrame" style="left:'+100*(a-x-5)/w+'%;top:'+100*(b-y-1)/h+'%;width:'+100*(v+10)/w+'%;height:'+100*(u+2)/h+'%"></div>','zooPoster')
}
function zooPractice(){
 const c=choices,q=cb().sets[c.round];c.rounds=cb().sets.length;
 u3Question(q);
 if(cp()===49&&c.round<3){
  $$('.cChoices .cAns').forEach((b,i)=>b.insertAdjacentHTML('beforeend','<strong>'+(c.round+1)+'ab'[i]+'</strong>'));
  $('.cChoices').classList.add('zooLabels')
 }
 if(cp()===53&&c.round<5)$('.toyClue').classList.add('zooFull');
 if(cp()===50&&c.round<4)$('.toyPrompt').innerHTML=zooBtn('peek','Show shadow',c.round);
}
function zooGame(){
 const n=cp(),c=choices,b=cb();
 if(n===44||n===45)return zooHunt();
 if(n===46)return zooPuzzle();
 if(n===47||n===49)return u3Build();
 if(n===48)return zooLikes();
 if(n===50){
  c.rounds=b.rules.length;
  u3Question(b.rules[c.round]);
  $('.cListen').insertAdjacentHTML('beforeend',zooBtn('hint','Hint'));return
 }
 if(n===51||n===52)return u5Torch();
 if(n===53)return zooWrite()
}
function zooHunt(){
 const b=cb(),c=choices,[,left,top,width,height]=b.clip,rows=b.animals;
 if(!c.round)c.deck=shuffle(rows.map((_,i)=>i));
 const k=c.deck[c.round],[w,,,,,hint]=rows[k];
 c.rounds=rows.length;c.opts=rows.map(r=>r[0]);c.key=w;c.question=c.model=zooI(w);c.hint=hint;c.autoListen=true;
 const pins=rows.map((row,i)=>{
  const [,,x,y]=b.lines[i];
  const found=c.deck.indexOf(i)<c.round;
  return cButton('answer',found?'✓':String(i+1),i,'cAns cDot zooPin'+(found?' cCorrect':''),'aria-label="Spot '+(i+1)+'" style="left:'+100*(x-left)/width+'%;top:'+100*(y-top)/height+'%" '+(found?'disabled':''))
 }).join('');
 cZone().innerHTML='<div class="cSplit zooHunt"><div class="cArt">'+cPhoto(b.clip,'Zoo map',pins,'cHero')+'</div><div class="cQuiz">'+cNr(c.round,c.rounds)+cTitle(b.play)+
 '<div class="cListen">'+cListen()+cButton('reveal','Show words',0,'lite','aria-expanded="false"')+zooBtn('hint','Hint')+'</div><div id="cSum" hidden>'+esc(c.question)+'</div><div id="cDecision" aria-live="polite"></div></div></div>';
 const panel=$('.zooHunt .cHero');
 panel.addEventListener('click',ev=>{
  if(ev.target.closest('button')||!active||c.advancing)return;
  const rect=panel.getBoundingClientRect(),u=left+width*(ev.clientX-rect.left)/rect.width,v=top+height*(ev.clientY-rect.top)/rect.height;
  const [dist,index]=rows.map(([,,,x,y],i)=>[Math.hypot(u-x,(v-y)*.76),i]).sort((a,b)=>a[0]-b[0])[0];
  if(dist<105)$$('button',panel)[index].click();else if(shownBM)toast('Tekan nombor pada haiwan.')
 });
 if(!c.round)speak(c.question,1,$('[data-class=listen]'))
}
function zooPuzzle(){
 const c=choices;
 c.left=0;c.matched=new Set();
 const right=[1,2,0];
 const part=(k,i,isRight)=>{
  const label=isRight?'abc'[i]:String(i+1);
  return zooBtn(isRight?'right':'left','<span>'+label+'</span>'+cPhoto(zooPieces[k][isRight?2:1],'','','zooHalf'),k,'zooPiece','aria-label="Piece '+label+'"'+(isRight?'':' aria-pressed="false"'))
 };
 cZone().innerHTML='<div class="cQuiz">'+cTitle(cb().play)+'<div class="zooPuzzle">'+right.map((k,i)=>part(i,i,false)+part(k,i,true)).join('')+'</div><div class="cControl">'+zooBtn('hint','Hint')+cProgress()+'</div><div class="zooMatches" aria-live="polite"></div></div>';
 zooSelect(0);cUpdateMeter(0,3)
}
function zooSelect(i){
 choices.left=i;resetMessage();$$('.zooPiece').forEach(e=>e.classList.remove('toyHint'));
 $$('[data-zoo=left]').forEach(el=>el.ariaPressed=String(+el.dataset.n===i))
}
function zooLikes(){
 const c=choices,r=zooSmiles[c.round],[name,a,b,,,pics]=r;
 c.rounds=zooSmiles.length;c.autoListen=false;c.question=zooBut(r);
 c.parts=[];c.words=[a,b];c.order=shuffle([0,1]);
 cZone().innerHTML='<div class="cQuiz">'+cNr(c.round,c.rounds)+cTitle(cb().play)+'<div class="zooName">'+name+'</div><div class="zooPair">'+pics.map((pic,i)=>'<div>'+cPhoto(pic,name,'','zooFace')+'<span>'+(i?'don’t like':'like')+'</span></div>').join('')+'</div><div class="zooSentence" aria-live="polite"></div><div class="cChoices">'+c.order.map(i=>zooBtn('like',c.words[i],i,'cAns')).join('')+'</div><div class="cControl">'+cListen()+zooBtn('undo',icon('undo')+'Undo')+zooBtn('hint','Hint')+'</div><div id="cDecision" aria-live="polite"></div></div>';
 zooSlots()
}
function zooSlots(){
 const c=choices,k=c.parts.length;
 const slot=i=>'<b class="'+(i===k?'zooActive':'')+'">'+(i<k?c.words[i]:'___')+'</b>';
 $('.zooSentence').innerHTML='I like '+slot(0)+' but I don’t like '+slot(1)+'.';
 $$('[data-zoo=like]').forEach(e=>{e.disabled=+e.dataset.n<k;e.classList.toggle('cCorrect',e.disabled);e.classList.remove('toyHint')});
 $$('.zooPair>div').forEach((e,i)=>e.classList.toggle('zooOn',k===i));
 $('[data-zoo=undo]').disabled=!k||k===2;
 if(k===2){speak(c.question);cRoundDone(c.question)}
}
const zooGaps=['Animal Show','National Zoo','Sunday','8','RM5'];
function zooWrite(){
 const c=choices,i=c.round;
 c.autoListen=false;c.rounds=5;c.key=zooGaps[i];c.opts=shuffle([c.key,['Sports Day','School','Monday','9','RM2'][i]]);
 c.question=zooDetails[i][2];c.model=zooNote[i+1];c.hint='Cari '+zooDetails[i][1]+' pada poster.';
 const blank=k=>'<strong class="zooGap '+(k===i?'zooActive':'')+'" data-gap="'+k+'">'+(k<i||k===4&&i<4?zooGaps[k]:'___')+'</strong>';
 cZone().innerHTML='<div class="cSplit zooWrite"><div class="cArt">'+cPhoto(zooPoster,'Animal Show poster','','zooPoster')+'</div><div class="cQuiz">'+cNr(i,5)+cTitle(cb().play)+
 '<div class="zooNote">Hi Jon,<br>Let’s go and watch the '+blank(0)+'.<br>It is held at the '+blank(1)+'. It’s on '+blank(2)+'.<br>Let’s meet at '+blank(3)+' o’clock in the morning.<br>Please bring '+blank(4)+' too.<br>See you soon.<br>Ana</div>'+
 '<div id="cSum">'+esc(c.question)+'</div><div class="cChoices">'+c.opts.map((v,j)=>cButton('answer',v,j,'cAns')).join('')+'</div><div class="cControl">'+cListen()+zooBtn('hint','Hint')+'</div><div id="cDecision" aria-live="polite"></div></div></div>';
}
function zooDone(btn){
 const n=cp(),c=choices;
 if(step===1&&n===50&&c.round<4){
  const w=zooRiddles[c.round][0];
  $('.toyPrompt').innerHTML=cPhoto(zooPic[w],w,'','zooReveal')
 }
 if(step!==2)return;
 if(n===44||n===45)btn.textContent='✓';
 if(n===53){
  const blank=$('.zooGap.zooActive');blank.textContent=c.key;blank.classList.remove('zooActive');
  if(c.round===4)$('#cDecision').insertAdjacentHTML('afterend','<div class="cControl">'+zooBtn('read','Read the note')+'</div>')
 }
 $$('[data-zoo=hint]').forEach(b=>b.disabled=true)
}
function zooAct(el,i){
 const n=cp(),c=choices,k=el.dataset.zoo;
 if(k==='shadow'){
  const show=el.ariaExpanded!=='true';el.ariaExpanded=String(show);el.textContent=show?'Show shadow':'Show animal';
  $('.zooShadow .zooView').outerHTML=cPhoto(show?zooPic[zooRiddles[i][0]]:zooRiddles[i][4],show?zooRiddles[i][0]:'Shadow','','zooView');
  speak(show?zooIt(zooRiddles[i][0]):zooRiddles[i][3]);return
 }
 if(k==='read'){cStage(4);choices.group=5;cTalk();return}
 if(!active||c.advancing)return;
 if(k==='peek')return el.outerHTML=cPhoto(zooRiddles[i][4],'Shadow','','zooReveal');
 if(k==='hint'){
  if(n===46)return u3Hint('[data-zoo=right][data-n="'+c.left+'"]',zooPieces[c.left][3]);
  if(n===48)return u3Hint('[data-zoo=like][data-n="'+c.parts.length+'"]',c.parts.length?'Lihat muka masam.':'Lihat senyuman.');
  if(n===53)$('.zooPoster').outerHTML=zooPosterView(c.round);
  u3Hint('[data-class=answer][data-n="'+c.opts.indexOf(c.key)+'"]',c.hint);speak(c.question,.73);return
 }
 if(k==='left')return zooSelect(i);
 if(k==='right'){
  if(c.left!==i){cError(zooPieces[c.left][3],el);return}
  resetMessage();c.matched.add(i);
  const l=$('[data-zoo=left][data-n="'+i+'"]'),[w]=zooPieces[i],s=zooIt(w);
  for(const e of [l,el]){e.disabled=true;e.classList.add('zooFound');e.classList.remove('toyHint')}
  l.ariaPressed='false';
  $('.zooMatches').insertAdjacentHTML('beforeend',sayTile(s,cPhoto(zooPic[w],'','','zooWhole')+'<span>'+Number(i+1)+' + '+['c','a','b'][i]+' · '+esc(s)+'</span>','lite'));
  speak(s);
  if(c.matched.size<3)zooSelect(zooPieces.findIndex((_,j)=>!c.matched.has(j)));
  cUpdateMeter(c.matched.size,3);if(!active)$('[data-zoo=hint]').disabled=true;return
 }
 if(k==='undo'||k==='like'){
  if(k==='like'&&i!==c.parts.length){cError('Mula dengan haiwan yang disukai. Lihat senyuman.',el);return}
  resetMessage();
  if(k==='like'){c.parts.push(i);if(i===0)speak(zooLike(c.words[0],false))}else c.parts.pop();
  zooSlots()
 }
}
