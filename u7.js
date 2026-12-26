'use strict';
const bodyBtn7=(key,text,i=0,cl='lite',extra='')=>cButton('body7',text,i,cl,'data-b7="'+key+'" '+extra);
const bodyFilm7=()=>'<button class="lite film" data-do="film" data-i="66">'+icon('play')+'Move with Me · Karaoke</button>';
const b7Decision='<div id="cDecision" aria-live="polite"></div>';
const b7Hint=()=>bodyBtn7('hint','Hint');
const b7Find=k=>'[data-b7="'+k+'"]';
const b7WordControl=()=>'<div class="cListen">'+cListen()+cButton('reveal','Show words',0,'lite','aria-expanded="false"')+b7Hint()+'</div><div id="cSum" hidden>'+esc(choices.question)+'</div>';
function bodyGallery7(){
 const c=choices,b=cb(),n=cp();
 c.list=b.gallery;
 const tiles=c.list.map((r,i)=>{
  const label=n===73&&i>3?r[4].slice(-1):i+1;
  return cButton('tile','<b>'+label+'</b><span>'+u3Mark(r)+'</span>'+icon('sound'),i,'cModel')
 });
 const sections=parts=>parts.map(([title,start,end])=>'<div class="bp7Head">'+title+'</div><div class="cModels bp7Twin">'+tiles.slice(start,end).join('')+'</div>').join('');
 const bank=n===73?sections([['Shapes',0,4],['Pictures 1–6',4]]):n===69?sections([['Clues',0,8],['Sound it out',8]]):
 n===71?sections([['Role-play',0,4],['Read and number',4]]):'<div class="cModels '+([72,75].includes(n)?'bp7Twin':'')+'">'+tiles.join('')+'</div>';
 cZone().innerHTML='<div class="cSplit bp7Gallery"><div class="cArt"><div id="bp7Panel"></div><div id="cRead" role="status"></div><div class="cControl">'+cButton('playAll',icon('play')+'Play all',0,'lite','aria-pressed="false"')+cProgress()+'</div></div><div class="cWork">'+cTitle(b.intro)+bank+'</div></div>';
 cModel(0,false)
}
// Outline just the part(s) referred to by the sentence. The base picture stays in place.
function catMarks7(i){
 const parts=['','<circle cx="71" cy="81" r="56"/>','<rect x="40" y="110" width="166" height="89" rx="2"/>',
 '<path d="M17 59L20 7L46 29M96 29L122 7L126 61"/>',
 [44,78,139,174].map(x=>'<rect x="'+x+'" y="199" width="23" height="23"/>').join(''),
 '<circle cx="49" cy="75" r="10"/><circle cx="95" cy="75" r="10"/>'];
 return i?'<svg class="bp7Mark" viewBox="0 0 233 239" aria-hidden="true"><g fill="none" stroke-linejoin="round" stroke-linecap="round"><g stroke="white" stroke-width="7">'+parts[i]+'</g><g stroke="#0054ab" stroke-width="4">'+parts[i]+'</g></g></svg>':''
}
function bodyFocus7(i){
 const [s,,p,,cap]=choices.list[i];
 $('#bp7Panel').innerHTML='<div class="cRound">'+esc(cap)+'</div>'+cPhoto(p,s,cp()===74?catMarks7(i):'','bp7Picture')
}
function bodyPractice7(){
 const c=choices,b=cb(),q=b.sets[c.round];c.rounds=b.sets.length;
 if(cp()===72)return bodyTable7(q);
 u3Question(q);
 if(q.caption)$('.toyPrompt').insertAdjacentHTML('afterend','<div class="bp7Quote">'+sayTile(q.caption)+'</div>');
 if(q.focus)$('.toyClue').insertAdjacentHTML('beforeend',catMarks7(q.focus));
 $('.cListen').insertAdjacentHTML('beforeend',b7Hint())
}
function bodyTable7(q){
 const c=choices,r=c.round;
 c.opts=b7People;c.question=q.voice;c.model=c.key=q.answer;c.hint=q.hint;c.autoListen=true;
 const head='<tr><th scope="col">Action</th>'+b7People.map((name,i)=>'<th scope="col">'+cPhoto(b7Heads[i],name,'','bp7HeadPic')+name+'</th>').join('')+'</tr>';
 const rows=b7Grid.map(([w,,,name],k)=>{
  const abc='abcd'[k],past=k<r;
  return '<tr class="'+(k===r?'bp7Row':'')+'"><th scope="row"><b>'+abc+'</b> '+esc(w)+'</th>'+b7People.map((s,i)=>{
   const label=abc+' · '+s;
   return '<td>'+(k===r?cButton('answer','<span></span>',i,'cAns bp7Cell','aria-label="'+label+'"'):past&&s===name?'<strong>✓</strong>':'<i></i>')+'</td>'
  }).join('')+'</tr>'
 }).join('');
 cZone().innerHTML='<div class="cQuiz bp7Table">'+cNr(r,4)+cTitle(cb().practise)+b7WordControl()+'<table><thead>'+head+'</thead><tbody>'+rows+'</tbody></table>'+b7Decision+'</div>';
 if(!r)speak(c.question,1,$('[data-class=listen]'))
}
function bodyPlay7(){
 const n=cp(),c=choices;c.autoListen=false;
 if(n===68||n===75)return moveGame7();
 if(n===72)return actionSketch7();
 if(n===66)return rhythm7();
 if(n===67||n===73)return sequence7(n);
 if(n===70)return sentence7();
 if(n===69)return guess7();
 if(n===71)return number7();
 if(n===74)return missing7()
}
function rhythm7(){
 const c=choices;c.beats=0;
 const actions=['Clap your hands.','Tap your feet.'];
 cZone().innerHTML='<div class="cQuiz bp7Beat">'+cTitle(cb().play)+'<div class="cControl">'+bodyFilm7()+cProgress()+'</div><div class="bp7Beats">'+actions.map((s,i)=>
 '<div>'+sayTile(s)+'<div class="bp7Counts"><b>1</b><b>2</b><b>3</b></div>'+bodyBtn7('beat',beatArt7(i)+'<span>'+(i?'Tap':'Clap')+'</span>',i,'bp7Drum',i?'disabled':'')+'</div>').join('')+'</div><div id="bp7Echo" role="status"></div></div>';
 cUpdateMeter(0,6)
}
function beatArt7(foot){
 const path=foot?'<path fill="#eda03a" d="M16 12H39V29Q43 37 63 39Q74 41 72 54H12V29L16 22Z"/><path fill="#fff" d="M13 54H72V62H13ZM15 18H39V26H15Z"/><path d="M43 34L36 40M51 37L44 43"/>':
 '<g fill="#ffcd70"><path d="M27 51L36 24Q39 17 44 24L40 39L55 20Q60 16 63 22L54 36L67 25Q73 23 73 30L60 45L70 40Q76 40 75 46L56 64Q45 71 27 51Z"/><path d="M9 51L8 34Q9 28 15 31L19 41L28 17Q34 12 35 19L31 36L45 17Q51 15 51 21L39 39L51 28Q57 26 57 33L45 49L54 43Q61 44 58 50L39 66Q21 73 9 51Z"/></g><path d="M10 17L5 12M20 12L18 5M60 11L63 6"/>';
 return '<svg viewBox="0 0 82 76" fill="none" stroke="#623f65" stroke-linecap="round" stroke-linejoin="round" stroke-width="3" aria-hidden="true">'+path+'</svg>'
}
function sequence7(n){
 const c=choices,story=n===73;
 const rows=story?b7Story.map(([p,...s])=>[p,s[0][0]]):b7Last.map(s=>[null,s]);
 const list=rows.map((_,i)=>i),order=shuffle([...list]);if(order.every((i,j)=>i===j))order.reverse();
 const cards=order.map((i,k)=>{
  const [pic,line]=rows[i];
  return '<div class="bp7Piece">'+bodyBtn7('part',(story?cPhoto(pic,'Story card '+'ABCDEF'[k],'','bp7Scene'):'<span>'+esc(line)+'</span>')+'<b>'+'ABCDEF'[k]+'</b>',i,'bp7Part')+sayTile(line,'Listen','lite bp7Sound')+'</div>'
 }).join('');
 c.orderRows=rows;
 cZone().innerHTML='<div class="cQuiz bp7Order '+(story?'bp7Story':'')+'">'+cTitle(cb().play)+'<div class="cControl">'+(story?'':bodyFilm7())+b7Hint()+cProgress()+'</div><div class="bp7Deck">'+cards+'</div><div class="bp7Log" aria-live="polite"></div></div>';
 cUpdateMeter(0,rows.length)
}
function sentence7(){
 const c=choices;c.selectedMoves=[];
 cZone().innerHTML='<div class="cQuiz bp7Write">'+cTitle(cb().play)+'<div class="bp7Select"></div><div class="bp7Log" aria-live="polite"></div><div class="cControl">'+bodyBtn7('undo',icon('undo')+'Undo')+bodyBtn7('share','I wrote it!',0,'bigbtn green')+'</div></div>';
 sentenceTurn7()
}
function sentenceTurn7(){
 const c=choices,picks=c.selectedMoves,k=picks.length;
 $('.bp7Select').innerHTML=k===2?'<h3>Read and copy.</h3>':cNr(k,2)+'<h3>'+(k?'I can’t ___.':'I can ___.')+'</h3><div class="bp7Moves">'+b7Ability.map(([w,m,p],i)=>bodyBtn7('choose',cPhoto(p,w,'','bp7Demo')+'<span>'+w+'</span>',i,'bp7Choice',picks.includes(i)?'disabled':'')).join('')+'</div>';
 $('.bp7Log').innerHTML=picks.map((i,j)=>sayTile(b7Can(b7Ability[i][0],!j))).join('');
 $(b7Find('undo')).disabled=!k;$(b7Find('share')).hidden=k<2
}
function myPair7(){
 const [a,b]=session.moves7;
 return ['My lines',b7Ability[a][2],['What can you do?',b7Can(b7Ability[a][0]),b7Can(b7Ability[b][0],false)],['A','B','B']]
}
function drawingForTalk7(){
 return session.sketch7?'<img class="bp7Drawing" alt="My drawing" src="'+esc(session.sketch7)+'">':'<div class="sk7Paper"><b>My picture</b>Show your paper.</div>'
}
function myMove7(){
 const {line,index}=session.action7;
 return ['My picture',b7Grid[index][2],[b7Ask(b7Grid[index][0]),line],['A','B']]
}
function guess7(){
 const c=choices,r=c.round,[w,m,p,x,y,chant]=b7Riddles[r];
 c.rounds=4;c.question='What am I?';c.model=chant;c.key=w;c.opts=shuffle([w,b7Riddles[(r+1)%4][0]]);c.hint='Jawapan ialah '+m+'.';
 cZone().innerHTML='<div class="cQuiz bp7Guess">'+cNr(r,4)+cTitle(cb().play)+'<div class="bp7Reveal" hidden>'+cPhoto(p,'Clue '+(r+1),'','bp7Demo')+'</div><div class="cLines">'+sayTile(x)+sayTile(y)+sayTile(c.question)+'</div><div class="cControl">'+bodyBtn7('peek','Show picture',0,'lite','aria-expanded="false"')+b7Hint()+'</div>'+cOptions(null,c.opts)+b7Decision+'</div>'
}
function number7(){
 const c=choices,r=c.round,k=b7Letters[r],row=b7Do[k];c.rounds=4;
 c.opts=['1','2','3','4'];c.key=''+(k+1);c.model=b7Can(row[0],row[4]);c.question=c.model;c.hint='Cari ayat tentang '+row[1]+'.';
 const history=b7Letters.slice(0,r).map((v,i)=>'<b>'+'abcd'[i]+' = '+(v+1)+'</b>').join('');
 const opts=b7Do.map(([w,m,p,name,ok],i)=>'<div>'+cButton('answer',String(i+1),i,'cAns','aria-label="Sentence '+(i+1)+'"')+sayTile(b7Can(w,ok))+'</div>');
 cZone().innerHTML='<div class="cQuiz bp7Number">'+cNr(r,4)+cTitle(cb().play)+'<div class="bp7Trail">'+history+'</div><div class="bp7Match"><div><h3>'+'abcd'[r]+' · '+row[3]+'</h3>'+cPhoto(row[2],row[3],'','bp7Move')+'</div><div class="bp7Options">'+opts.join('')+'</div></div><div class="cControl">'+b7Hint()+'</div>'+b7Decision+'</div>'
}
function missing7(){
 const c=choices,r=c.round,[w,m,k,q,p]=b7Missing[r];
 c.rounds=4;c.question='What is missing?';c.key=q;c.model='The '+w+(r===2?' is':' are')+' missing.';c.opts=shuffle([q,b7Missing[[3,0,1,2][r]][3]]);c.hint='Bandingkan bahagian '+m+' kucing.';
 cZone().innerHTML='<div class="cQuiz bp7Find">'+cNr(r,4)+cTitle(cb().play)+'<div class="bp7Compare"><div><h3>Look</h3>'+cPhoto(b7Cat,'Complete cat','','bp7Cat')+'</div><div id="bp7Gap"><h3>Picture '+(r+1)+'</h3>'+cPhoto(p,'Cat '+(r+1),'','bp7Cat')+'</div></div><div class="cControl">'+sayTile(c.question,esc(c.question),'sayBtn')+b7Hint()+'</div>'+cOptions(null,c.opts,t=>'<span>'+esc(t)+'</span>')+b7Decision+'</div>'
}
function bodyDone7(el){
 const n=cp(),c=choices;
 $$(b7Find('hint')).forEach(b=>b.disabled=true);
 if(n===72&&step===1)el.innerHTML='✓';
 if(n===69&&step===2){$('#cDecision span').insertAdjacentHTML('afterend',sayTile(c.model,'Chant','lite'));$('.bp7Reveal').hidden=false;$(b7Find('peek')).hidden=true}
 if(n===74&&step===2)$('#bp7Gap').innerHTML='<h3>'+c.key+'</h3>'+cPhoto(b7Cat,'Complete cat',catMarks7([3,4,2,5][c.round]),'bp7Cat')
}
function bodyAct7(el,i){
 const c=choices,n=cp(),cmd=el.dataset.b7;
 if(!active||c.advancing)return;
 if(cmd==='hint'){
  if(c.orderRows){
   const h=n===67?['Pusing dahulu.','Tunjuk ke bawah.','Lompat tinggi.','Tunjuk ke langit.']:['Robo sedih sendirian.','Rakannya bertanya mengapa.','Robo kata dia berbeza.','Robo menerangkan bentuknya.','Rakannya memuji Robo.','Robo tersenyum.'];
   const k=c.seen.size;return u3Hint('[data-b7="part"][data-n="'+k+'"]',h[k])
  }
  return u3Hint('[data-class="answer"][data-n="'+c.opts.indexOf(c.key)+'"]',c.hint)
 }
 if(cmd==='peek'){
  const a=$('.bp7Reveal');a.hidden=!a.hidden;el.ariaExpanded=String(!a.hidden);el.textContent=a.hidden?'Show picture':'Hide picture';return
 }
 if(cmd==='beat'){
  if(i!==Math.floor(c.beats/3))return;
  resetMessage();$$('.bp7Counts b')[c.beats].classList.add('done7');
  const k=c.beats%3;
  if(el.animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches)el.animate([{transform:'scale(1)'},{transform:'scale(.93)'},{transform:'scale(1)'}],{duration:200});
  speak(['One.','Two.','Three.'][k],1,el);
  if(k===2){el.disabled=true;if(!i)$$(b7Find('beat'))[1].disabled=false;$('#bp7Echo').innerHTML=sayTile(i?'Tap your feet.':'Clap your hands.')}
  cUpdateMeter(++c.beats,6);return
 }
 if(cmd==='part'){
  const k=c.seen.size;
  if(i!==k){cError(n===73?'Ikut turutan cerita Robo. Cuba Hint.':'Dengar semula rangkap terakhir.',el);return}
  resetMessage();c.seen.add(i);el.disabled=true;el.classList.remove('toyHint');el.classList.add('bp7Done');$('b',el).textContent=(i+1)+' ✓';
  const s=c.orderRows[i][1];
  $('.bp7Log').insertAdjacentHTML('beforeend',sayTile(s,'<b>'+(k+1)+'</b><span>'+esc(s)+'</span>'));speak(s);
  if(c.seen.size===c.orderRows.length)$(b7Find('hint')).disabled=true;
  cUpdateMeter(c.seen.size,c.orderRows.length);return
 }
 if(cmd==='choose'||cmd==='undo'){
  resetMessage();
  if(cmd==='undo')c.selectedMoves.pop();
  else if(!c.selectedMoves.includes(i)&&c.selectedMoves.length<2){
   speak(b7Can(b7Ability[i][0],!c.selectedMoves.length));c.selectedMoves.push(i)
  }
  sentenceTurn7();return
 }
 if(cmd==='share'&&c.selectedMoves.length===2){
  session.moves7=c.selectedMoves.slice();
  $$('[data-b7]').forEach(b=>b.disabled=true);classWin()
 }
}
