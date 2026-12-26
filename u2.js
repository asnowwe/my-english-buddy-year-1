'use strict';
// Class lessons share the existing progress, voice, trace and recording controls.
const u2Button=(action,label,i=0,cls='lite',extra='')=>cButton('u2',label,i,cls,'data-u2="'+action+'" '+extra);
const u2Mark=([s,,,k])=>k===undefined?esc(s):esc(s.slice(0,k))+'<em>'+s[k]+'</em>'+esc(s.slice(k+1));
function u2Gallery(){
 const b=cb(),c=choices,phon=cp()===13;
 c.list=b.gallery;
 const rows=c.list.map((r,i)=>cButton('tile','<b>'+(i+1)+'</b><span>'+u2Mark(r)+'</span>'+icon('sound'),i,'cModel')).join('');
 const film=cp()===16?'<button class="lite film" data-do="film" data-i="16">'+icon('play')+'Ready to Learn</button>':'';
 cZone().innerHTML='<div class="cSplit u2Gallery"><div class="cArt"><div id="twoPanel"></div><div id="cRead" role="status"></div><div class="cControl">'+cButton('playAll',icon('play')+'Play all',0,'lite','aria-pressed="false"')+film+cProgress()+'</div></div><div class="cWork">'+cTitle(b.intro)+'<div class="cModels '+(phon?'u2Letters':'')+'">'+rows+'</div></div></div>';
 cModel(0,false)
}
function u2Focus(i){
 const [,,clip]=choices.list[i],p=cp();
 const number=p===14?[1,1,2,2,3,3,4][i]:p===15?[5,5,6,7,8][i]:p===20?[1,7,8,9,10,11][i]:p===21?[2,3,4,5,6,12][i]:i+1;
 const title=(p>=20?'Space ':p===16?'Action ':p===14||p===15?'Scene ':'Picture ')+number;
 $('#twoPanel').innerHTML='<span class="cRound">'+title+'</span>'+cPhoto(clip,title,'','u2Feature')+(p===16?'<p class="u2Think">'+esc(twoActions[i][2])+'</p>':'')+(p===15&&i===3?'<p class="u2Think">Think · What does Ming remember?</p>':'')
}
// Conceal printed labels in the picture quiz, keeping the whole object in view.
function u2Photo(pic,alt,cls){
 const word=twoRoom.find(r=>r[4]===pic)?.[0];
 const masks={desk:[789,506,64,37],bag:[896,644,58,36],whiteboard:[659,87,106,38]};
 const mask=masks[word];
 const cover=mask?'<i class="u2Cover" style="left:'+100*(mask[0]-pic[1])/pic[3]+'%;top:'+100*(mask[1]-pic[2])/pic[4]+'%;width:'+100*mask[2]/pic[3]+'%;height:'+100*mask[3]/pic[4]+'%"></i>':'';
 return cPhoto(pic,alt,cover,cls)
}
function u2Choices(q){
 const c=choices;
 c.opts=shuffle(q.opts||[q.answer,q.other]);c.key=q.answer;c.question=q.voice;c.model=q.model||q.answer;c.hint=q.hint;
 c.autoListen=!!q.hidden;
 const art=q.pic?u2Photo(q.pic,'Picture clue','u2Clue'+(cp()===19?' u2Wide':'')):'';
 const show=q.hidden?cButton('reveal','Show words',0,'lite','aria-expanded="false"'):'';
 const img=!!(q.pictures||q.pairPics);
 const view=w=>q.action?'<span class="u2Mime" aria-hidden="true">'+['🧍 🧍 🧍','🧽','📖','🪑'][twoActions.findIndex(a=>a[2].startsWith(w))]+'</span>'+esc(w):img?u2Photo(q.pairPics?q.pairPics[w]:q.pictures.find(r=>r[0]===w)[4],q.pairPics?twoWhere(twoPlaces[w]):w,'u2Option'):esc(w);
 const choicesHTML=cOptions(q,c.opts,view);
 const sized=q.action?' u2ActChoices':img?' u2Look':c.opts.some(x=>String(x).length>11)?' u2Long':c.opts.length>2?' u2Short':'';
 const label=q.display||q.voice;
 const boom=step===2&&cp()===13?'<div class="cControl">'+sayTile('Boom! Clap!', 'Boom! Clap!','lite')+'<span class="cRound">'+(['Middle','Middle','End','End','Start','Start','End','Start'][cb().game.indexOf(q)])+'</span></div>':'';
 cZone().innerHTML='<div class="cQuiz u2quiz'+sized+'">'+cNr(c.round,c.rounds)+cTitle(step===1?cb().practise:cb().play)+art+boom+
 '<div class="cListen">'+cListen()+show+'</div><div id="cSum" '+(q.hidden?'hidden':'')+'>'+esc(label)+'</div>'+choicesHTML+'<div id="cDecision" aria-live="polite"></div></div>';
 if(q.hidden&&c.round===0)speak(q.voice,1,$('[data-class=listen]'))
}
function u2Question(){
 const c=choices,b=cb();c.rounds=b.sets.length;u2Choices(b.sets[c.round])
}
function u2Game(){
 const c=choices,b=cb(),n=cp();c.autoListen=false;
 if(n===21)return u2Board();
 if(n===10)return u2Find();
 if(b.build)return u2Build();
 if(b.order)return u2Sequence();
 if(n===11&&!c.round)c.deck=shuffle(b.room);
 if(n===11){
  const [w,,,,pic]=c.deck[c.round],other=w==='whiteboard'?'bag':shuffle(b.room.filter(r=>r[0]!==w&&r[0]!=='whiteboard'))[0][0];c.rounds=c.deck.length;
  return u2Choices({voice:twoAsk,pic,answer:twoReply(w),other:twoReply(other),hint:twoHint[w]})
 }
 if(!c.round)c.deck=[13,18].includes(n)?shuffle(b.game):b.game;
 c.rounds=c.deck.length;u2Choices(c.deck[c.round])
}
// P.10. Remove the printed labels for the second look. Numbering is reshuffled each game.
function u2Find(){
 const c=choices,b=cb(),[,x,y,w,h]=b.clip;
 if(!c.round){c.targets=shuffle(b.room);c.deck=shuffle(b.room)}
 c.rounds=b.room.length;
 const [word]=c.deck[c.round];
 c.question=word;c.opts=c.targets.map(r=>r[0]);c.key=word;c.hint=twoHint[word];c.model=twoReply(word);
 const points=c.targets.map(([key,,u,v],i)=>cButton('answer',String(i+1),i,'cDot u2Spot','aria-label="Spot '+(i+1)+'" style="left:'+100*(u-x)/w+'%;top:'+100*(v-y)/h+'%"')).join('');
 const covers=[[352,83,59,37],[275,193,79,38],[201,512,61,39],[360,512,107,39],[354,634,144,40]].map(([a,k,p,q])=>'<i class="u2Cover" style="left:'+100*(a-x)/w+'%;top:'+100*(k-y)/h+'%;width:'+100*p/w+'%;height:'+100*q/h+'%"></i>').join('');
 cZone().innerHTML='<div class="cSplit u2Find"><div class="cArt">'+cPhoto(b.clip,'Find the object',covers+points,'cHero')+'</div><div class="cQuiz">'+cNr(c.round,c.rounds)+cTitle(b.play)+'<div id="cSum">'+esc(word)+'</div>'+cListen()+u2Button('hint','Hint')+'<div id="cDecision" aria-live="polite"></div></div></div>';
 speak(word,1,$('[data-class=listen]'))
}
function u2Sequence(){
 const b=cb(),c=choices,offset=cp()===14?0:4;
 const pics=twoScenes.slice(offset,offset+4),start=offset+1;
 const tiles=shuffle([0,1,2,3]);if(tiles.every((k,i)=>k===i))tiles.push(tiles.shift());
 const cards=tiles.map((k,i)=>{
  const [pg,x,y,w,h]=pics[k];
  const art=cPhoto([pg,x+19,y+6,w-21,h-6],'Picture '+'ABCD'[i]);
  return u2Button('scene',art+'<b>'+'ABCD'[i]+'</b>',k,'u2Scene')
 }).join('');
 cZone().innerHTML='<div class="cQuiz">'+cTitle(b.play)+'<div class="u2Story">'+cards+'</div><div id="u2Retell" aria-live="polite"></div><div class="cControl">'+u2Button('hint','Hint')+cProgress()+'</div></div>';
 cUpdateMeter(0,4);
 c.clues=cp()===14?['Ming sedang mencari pensel.','Ming menyentuh telinganya.','Ibu melambai dari pintu.','Seekor kucing melintas.']:['Ming menyapa kawannya.','Ming mencari buku.','Ming teringat perjalanan ke sekolah.','Ming menyentuh dahinya.'];
 c.nextScene=start
}
function u2Build(){
 const c=choices,b=cb(),r=b.build[c.round];c.rounds=b.build.length;c.parts=[];c.question=r.voice;
 const random=shuffle(r.parts.map((_,i)=>i));if(random.every((k,i)=>k===i))random.reverse();
 cZone().innerHTML='<div class="cQuiz u2Builder">'+cNr(c.round,c.rounds)+cTitle(b.play)+cPhoto(r.pic,'Picture clue','','u2Clue u2Wide')+
 '<div class="u2Sentence" aria-live="polite"></div><div class="cControl u2Tiles">'+random.map(i=>u2Button('part',esc(r.parts[i]),i,'cAns')).join('')+'</div><div class="cControl">'+cButton('listen',icon('sound')+'Listen',0,'lite')+u2Button('undo',icon('undo')+'Undo')+u2Button('hint','Hint')+'</div><div id="cDecision" aria-live="polite"></div></div>';
 u2Phrase()
}
function u2Phrase(){
 const c=choices,q=cb().build[c.round],n=c.parts.length;
 $('.u2Sentence').innerHTML=q.parts.map((w,i)=>i<n?'<span>'+esc(w)+'</span>':'<i aria-label="Gap '+(i+1)+'"></i>').join(' ');
 $$('[data-u2=part]').forEach(b=>{b.disabled=+b.dataset.n<n;b.classList.toggle('cCorrect',b.disabled)});
 $('[data-u2=undo]').disabled=n===0||n===q.parts.length;
 if(n===q.parts.length){speak(q.voice);cRoundDone(q.voice)}
}
function u2Help(t){
 const el=$('#feedback');el.className='cExit';el.textContent=shownBM?t:'Look for the gold outline.'
}
function u2Act(btn,i){
 const k=btn.dataset.u2,c=choices,b=cb(),size=c.seen.size;
 if(!active||c.advancing)return;
 if(k==='hint'){
  if(b.order)u2Help(c.clues[size]);
  else if(b.build){const q=b.build[c.round];u2Help(q.hint+' Pilih “'+q.parts[c.parts.length]+'”.')}
  else u2Help(c.hint);
  const match=b.order?'[data-u2=scene][data-n="'+size+'"]':b.build?'[data-u2=part][data-n="'+c.parts.length+'"]':'[data-class=answer][data-n="'+c.opts.indexOf(c.key)+'"]';
  $(match)?.classList.add('u2Hint');return
 }
 if(k==='scene'){
  if(i!==size){cError(c.clues[size],btn);return}
  resetMessage();c.seen.add(i);btn.disabled=true;btn.classList.remove('u2Hint');
  $('b',btn).textContent=c.nextScene+i+' ✓';btn.classList.add('u2Done');speak(b.order[i]);
  $('#u2Retell').insertAdjacentHTML('beforeend',sayTile(b.order[i],'<b>'+(c.nextScene+i)+'</b><span>'+esc(b.order[i])+'</span>'));
  cUpdateMeter(c.seen.size,4)
 }
 if(k==='part'||k==='undo'){
  if(k==='part'&&i!==c.parts.length){cError(b.build[c.round].hint+' Cuba bahagian lain.',btn);return}
  resetMessage();$$('.u2Hint').forEach(e=>e.classList.remove('u2Hint'));
  if(k==='part')c.parts.push(i);else c.parts.pop();
  u2Phrase()
 }
}
