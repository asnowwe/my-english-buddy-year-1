'use strict';
const d8Btn=(k,text,i=0,cl='lite',attr='')=>cButton('dress8',text,i,cl,'data-d8="'+k+'" '+attr);
const d8Hint=()=>d8Btn('hint','Hint');
const d8Decide='<div id="cDecision" aria-live="polite"></div>';
const d8Film=()=>'<button class="lite film" data-do="film" data-i="81">'+icon('play')+'Check My Clothes · Karaoke</button>';
const d8PDF=(page=1)=>'<a class="lite d8CardsLink" href="handouts/Activity_Cards_Unit_8.pdf#page='+page+'" target="_blank" rel="noopener">'+icon('printer')+'Activity cards (PDF)</a>';
const d8RoleText=row=>'<div class="d8Script">'+row[2].map((s,i)=>'<p><b>'+esc(row[3][i])+'</b> '+esc(s)+'</p>').join('')+sayTile(row[4],'Key word · '+esc(row[4]),'lite')+'</div>';
function dressGallery8(){
 const b=cb(),c=choices,n=cp();
 if(n===80)return storyOrder8();
 c.list=b.gallery;
 const tiles=c.list.map((r,i)=>{
  const pic=n===87||n===79||(n===85&&i<4);
  return cButton('tile',(pic?cPhoto(n===79?d8FramePic(i):r[2],'','','d8Thumb'):'<b>'+(i+1)+'</b>')+'<span>'+u3Mark(r)+'</span>'+icon('sound'),i,'cModel')
 });
 const groups=b.groups8||[['',0,tiles.length]];
 const bank=groups.map(([title,a,z])=>(title?'<h3>'+title+'</h3>':'')+'<div class="cModels'+([79,81,87].includes(n)||n===85&&a===0?' d8Pairs':'')+'">'+tiles.slice(a,z).join('')+'</div>').join('');
 cZone().innerHTML='<div class="cSplit d8Gallery d8G'+n+'"><div class="cArt"><div id="d8Panel"></div><div id="cRead" role="status"></div><div class="cControl">'+cButton('playAll',icon('play')+'Play all',0,'lite','aria-pressed="false"')+cProgress()+(n===81?d8Film():'')+'</div></div><div class="cWork">'+cTitle(b.intro)+bank+'</div></div>';
 cModel(0,false)
}
function d8FramePic(i){return [d8Sequence[2][0],d8Sequence[3][0],d8Sequence[0][0],d8Mum,[45,693,605,165,87],d8Sequence[1][0]][i]}
function dressFocus8(i){
 const n=cp();
 if(n===80)return;
 const [s,,pic,,caption]=choices.list[i];
 const note=n===79?'<div class="d8Cue">'+(i===2?'Point to the number in the book. Keep your own number private.':'Read the speech bubbles with a friend.')+'</div>':
  n===81&&i>=8&&i<11?'<div class="d8Cue">th · '+(i<10?'this, that':'three')+'</div>':'';
 $('#d8Panel').innerHTML='<div class="cRound">'+esc(caption)+'</div>'+cPhoto(pic,s,'','d8Picture')+note
}
function d8Paint(v){
 const colours={red:'#d32b39',yellow:'#ffe100',blue:'#037acf',purple:'#8750b2',orange:'#ff9831',green:'#309a4d',white:'#fff',black:'#24243c',pink:'#ff87b5'};
 return colours[v]?'<i class="d8Swatch" style="background:'+colours[v]+'"></i>':''
}
function dressQuestion8(q){
 const c=choices,n=cp();
 u3Question(q);
 const listen=$('.cListen'),art=$('.toyPrompt');
 listen.insertAdjacentHTML('beforeend',d8Hint());
 if(q.keyword)$('[data-class=listen]').innerHTML=icon('sound')+'Key word';
 if(q.mix){
  art.innerHTML='<div class="d8Mix">'+q.mix.map(w=>'<div>'+d8Paint(w)+esc(w)+'</div>').join('<b>+</b>')+'<b>=</b><div id="d8Result"><strong>?</strong></div></div>';
  if(q.wash)art.insertAdjacentHTML('beforebegin','<div class="d8WashPair">'+cPhoto(d8White,'White T-shirt','','d8Pair')+cPhoto(d8Red,'Red T-shirt','','d8Pair')+'</div>')
 }
 if(q.faces){
  art.innerHTML='<div class="cRound">Picture '+(q.frame+1)+'</div>';
  $('.toyQuiz').classList.add('d8Cast')
 }
 $$('.cAns').forEach((el,i)=>{
  const w=c.opts[i];
  if(q.faces)el.insertAdjacentHTML('afterbegin',cPhoto(d8Cast[w],w,'','d8Face'));
  else if(!q.pics)el.insertAdjacentHTML('afterbegin',d8Paint(w))
 });
 if(n===80){
  const note=['Look at the shoes.','Look at Rani’s head.','Look at Mum.','Shirt or dress?'][c.round];
  art.insertAdjacentHTML('afterend','<div class="d8Cue">'+note+'</div>')
 }
}
function dressPractice8(){const c=choices;c.rounds=cb().sets.length;dressQuestion8(cb().sets[c.round])}
function dressDone8(){
 const n=cp(),c=choices,q=(step===1?cb().sets:cb().hunt)?.[c.round];
 const hint=$('[data-d8=hint]');if(hint)hint.disabled=true;
 if(q?.faces)$('.toyPrompt').innerHTML=cPhoto(d8FramePic(q.frame),'Picture '+(q.frame+1),'','d8Answer');
 if(q?.mix)$('#d8Result').innerHTML=d8Paint(c.key)+esc(c.key);
 if(n===80&&step===1)$('#cDecision span').insertAdjacentHTML('afterbegin','<strong>'+c.key+' · </strong>');
 if(n===80&&step===2){
  const k=c.round;
  const gap=$('[data-gap="'+k+'"]');gap.className='d8Filled';gap.textContent=c.key;
  $('#cDecision span').textContent='✓ '+(k===2?'She’s wearing a pink T-shirt and black trousers.':c.model);
  if(k===2)$('#d8Copy').hidden=false
 }
 if(n===81&&step===1)$('#cSum').innerHTML=u3Mark([q.voice,null,null,q.answer])
}
function dressPlay8(){
 const c=choices,b=cb();c.autoListen=false;
 if(b.hunt){c.rounds=b.hunt.length;return dressQuestion8(b.hunt[c.round])}
 switch(cp()){
 case 78:return clothesBoard8();
 case 80:return writeRani8();
 case 81:return chantActions8();
 case 82:return costumeMatch8();
 case 83:return festivalGaps8();
 case 84:return storyOrder8();
 case 85:return waterFlows8();
 case 86:return bodyChallenge8();
 case 87:return detective8()
 }
}
// Page 80 numbers only the four selected events. Page 84 has its own five-panel sequence.
function storyOrder8(){
 const c=choices,rani=cp()===80;
 c.deck8=rani?[2,3,0,1]:[0,1,2,3,4];
 c.list=rani?cb().gallery:d8WashPics.map((p,i)=>[[ 'Ana helps Mum.','Do not mix the T-shirts.','Ana puts the T-shirts together.','It is pink.','Sorry, Mum!'][i],['Ana membantu ibu.','Asingkan baju putih.','Ana mencampurkan baju.','Baju menjadi merah jambu.','Maaf, ibu!'][i],p]);
 let arrangement=rani?[0,1,2,3]:shuffle(c.deck8.slice());
 if(!rani&&arrangement.every((v,i)=>v===i))arrangement.reverse();
 const cards=arrangement.map(i=>{
  const label=rani?'abcd'[i]:'ABCDE'[arrangement.indexOf(i)];
  return '<div class="d8Slot">'+d8Btn('pick','<b>'+label+'</b>'+cPhoto(c.list[i][2],'Picture '+label,'','d8Event')+'<strong>?</strong>',i,'d8EventBtn','aria-label="Picture '+label+'"')+sayTile(c.list[i][0],icon('sound')+'Listen','lite')+'</div>'
 });
 cZone().innerHTML='<div class="cQuiz d8Order">'+cTitle(rani?cb().intro:cb().play)+'<div class="cControl">'+cProgress()+d8Hint()+'</div><div class="d8Deck '+(rani?'d8Four':'')+'">'+cards.join('')+'</div><div id="d8Trail"></div><div id="cRead" role="status"></div></div>';
 $('#cRead').textContent=rani?'Which picture comes first?':'Start with Ana offering to help.';
 cUpdateMeter(0,c.deck8.length)
}
function writeRani8(){
 const c=choices,r=c.round,[line,word,other,,hint]=d8Fill[r];
 c.rounds=3;c.opts=shuffle([word,other]);c.key=word;c.model=line;c.question=line;c.hint=hint;
 const gap=i=>'<b data-gap="'+i+'" class="'+(i===r?'d8Now':i<r?'d8Filled':'')+'">'+(i<r?d8Fill[i][1]:'____')+'</b>';
 cZone().innerHTML='<div class="cQuiz d8Write">'+cNr(r,3)+cTitle(cb().play)+'<div class="d8Page">'+cPhoto(d8Pair,'Rani and Mum','','d8Picture')+'<div class="d8Text"><p>My name is Rani.</p><p>I’m wearing a red '+gap(0)+'.</p><p>This is my mother.</p><p>She’s wearing a '+gap(1)+' T-shirt and black '+gap(2)+'.</p></div></div><div class="cListen">'+cListen()+d8Hint()+'</div>'+cOptions(null,c.opts)+d8Decide+'<div id="d8Copy" hidden>Now copy the words and read all four sentences.</div></div>'
}
function dressAct8(el,i){
 const c=choices,cmd=el.dataset.d8;
 if(!active||c.advancing)return;
 if(cmd==='hint'){
  if(c.deck8){
   const cues=cp()===80?['Rani menangis dahulu.','Rani bercakap dengan polis.','Polis menulis.','Ibu memeluk Rani.']:['Ana mahu membantu ibu.','Ibu menunjukkan dua helai baju.','Ana mengisi mesin basuh.','Ibu memegang baju merah jambu.','Ana meminta maaf.'];
   return u3Hint('[data-d8=pick][data-n="'+c.deck8[c.seen.size]+'"]',cues[c.seen.size])
  }
  return u3Hint('[data-class=answer][data-n="'+c.opts.indexOf(c.key)+'"]',c.hint)
 }
 if(cmd==='pick'){
  const k=c.seen.size;
  if(i!==c.deck8[k]){cError('Semak turutan cerita. Tekan Hint untuk bantuan.',el);return}
  const [s,m]=c.list[i];
  c.seen.add(i);el.disabled=true;el.classList.remove('toyHint');el.classList.add('d8Picked');$('strong',el).textContent=k+1;
  $('#d8Trail').insertAdjacentHTML('beforeend','<span><b>'+(k+1)+'</b> '+esc(cp()===80?'abcd'[i]+' · '+s:s)+'</span>');
  $('#cRead').innerHTML='<div><strong>'+esc(s)+'</strong>'+cm(m)+'</div>'+sayTile(s,icon('sound')+'Replay','lite');
  resetMessage();speak(s,1,el);
  if(k+1===c.deck8.length)$('[data-d8=hint]').disabled=true;
  cUpdateMeter(k+1,c.deck8.length)
 }
}
