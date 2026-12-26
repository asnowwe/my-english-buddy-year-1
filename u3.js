'use strict';
// Class keeps the progress record. State for a game lasts for the open step only.
const u3Btn=(action,label,i=0,style='lite',extra='')=>cButton('u3',label,i,style,'data-toy="'+action+'" '+extra);
const u3Film=()=>'<button class="lite film" data-do="film" data-i="22">'+icon('play')+'Fun Toys · Karaoke</button>';
const u3Mark=([s,,,part])=>{
 if(!part||!s.includes(part))return esc(s);
 const i=s.indexOf(part);
 return esc(s.slice(0,i))+'<em>'+esc(part)+'</em>'+esc(s.slice(i+part.length))
};
function u3Gallery(){
 const b=cb(),c=choices;
 c.list=b.gallery;
 const tiles=c.list.map((r,i)=>cButton('tile','<b>'+(i+1)+'</b><span>'+u3Mark(r)+'</span>'+icon('sound'),i,'cModel')).join('');
 cZone().innerHTML='<div class="cSplit toyGallery"><div class="cArt"><div id="toyPanel"></div><div id="cRead" role="status"></div><div class="cControl">'+cButton('playAll',icon('play')+'Play all',0,'lite','aria-pressed="false"')+cProgress()+'</div></div><div class="cWork">'+cTitle(b.intro)+'<div class="cModels '+(cp()===26?'toyTwin':'')+'">'+tiles+'</div></div></div>';
 cModel(0,false)
}
function u3Focus(i){
 const [s,,pic,,caption]=choices.list[i],n=cp();
 const face=n===30&&i>2?toyClass[i-3][3]:n===31&&i&&i%2===0?toyClass.find(r=>r[0]===caption)?.[3]:null;
 const pair=n===26?'<div class="toyPairDemo">'+[i&~1,i|1].map(j=>'<div class="toyRelative '+(i===j?'toyLit':'')+'">'+cPhoto(toyPairs[j][2],toyPairs[j][0],'','toyPairPic')+'</div>').join('')+'</div>':'';
 const captionText=caption||'Line '+(i+1);
 $('#toyPanel').innerHTML='<div class="toyCaption">'+(face?cPhoto(face,caption,'','toyAvatar'):'')+'<span class="cRound">'+esc(captionText)+'</span></div>'+(pair||cPhoto(pic,captionText,'','toyFeature'))+(n===27?'<div class="toyPalette">'+toyPaint.map(([word],k)=>'<i style="background:'+shades[word]+'" class="'+(k===i?'lit':'')+'"></i>').join('')+'</div>':'')
}
function u3Practice(){
 const b=cb(),c=choices;c.rounds=b.sets.length;
 u3Question(b.sets[c.round])
}
function u3Question(q){
 const b=cb(),c=choices,n=cp();
 c.opts=q.ab?['A','B']:shuffle([q.answer,q.other]);c.key=q.answer;c.hint=q.hint;c.question=q.voice;
 c.model=q.model||q.answer;c.autoListen=!!q.hidden;
 const label=q.display||q.voice,art=q.pic?cPhoto(q.pic,q.tag||'Picture clue','','toyClue'):'';
 const show=q.hidden?cButton('reveal','Show words',0,'lite','aria-expanded="false"'):'';
 const view=w=>q.pics?cPhoto(q.pics[w],w,'','toyOption'):esc(w);
 const mode=(q.pics?' toyPhotos':'')+(q.sizes?' toyCompare':'')+(q.tag?' toyWithTag':'')+(q.pic&&q.pics?' toyTwoRows':'');
 const prompt=q.tag?'<strong class="toyTag">'+esc(q.tag)+'</strong>':'';
 cZone().innerHTML='<div class="cQuiz toyQuiz'+mode+'">'+cNr(c.round,c.rounds)+cTitle(step===1?b.practise:b.play)+
 '<div class="toyPrompt">'+art+prompt+'</div><div class="cListen">'+cListen()+show+'</div><div id="cSum" '+(q.hidden?'hidden':'')+'>'+esc(label)+'</div>'+
 cOptions(q,c.opts,view)+'<div id="cDecision" aria-live="polite"></div></div>';
 if(q.hidden&&c.round===0)speak(q.voice,1,$('[data-class=listen]'))
}
function u3Solved(el){
 const n=cp();
 if(n===29&&step===1){
  const result=$('#cDecision span');result.insertAdjacentHTML('afterbegin','<b>'+esc(choices.key)+'</b> ')
 }
 if(n===22&&step===2)$$('.toySpot').forEach(e=>e.disabled=true)
}
function u3Game(){
 const b=cb(),n=cp(),c=choices;c.autoListen=false;
 if(n===22)return u3Hunt();
 if(n===23)return u3Count();
 if(n===24)return u3Match();
 if(n===25||n===27)return u3Build();
 if(n===26){if(!c.round)c.deck=shuffle(b.game);c.rounds=c.deck.length;return u3Question(c.deck[c.round])}
 if(n===28)return u3Order();
 if(n===29)return u3Wish();
 if(n===30||n===31)return u3Chat()
}
function u3Hunt(){
 const b=cb(),c=choices,[,x,y,w,h]=b.clip;
 if(!c.round){c.deck=shuffle(b.items);c.targets=shuffle(b.items)}
 c.rounds=7;
 if(c.round>=5){
  const fly=c.round===5;
  const voice=fly?'kite':'train';
  return u3Question({voice,display:fly?'Fly high. Which toy?':'Choo, choo! Which toy?',answer:voice,other:fly?'train':'kite',pics:toyByName,hint:fly?'Tarik tali dan pandang ke langit.':'Gerakkan tangan seperti roda kereta api.',model:toyAnswer(voice)})
 }
 const [word,bm,tx,ty,pic,hint]=c.deck[c.round];
 c.key=c.question=word;c.model=toyAnswer(word);c.hint=hint;c.opts=c.targets.map(t=>t[0]);
 const covers=[[51,306,68,40],[332,511,67,39],[45,571,67,39],[116,642,69,39],[326,677,68,40]].map(([a,k,p,q])=>'<i class="toyCover" style="left:'+100*(a-x)/w+'%;top:'+100*(k-y)/h+'%;width:'+100*p/w+'%;height:'+100*q/h+'%"></i>').join('');
 const dots=c.targets.map(([key,,u,v],i)=>cButton('answer',String(i+1),i,'cDot toySpot','aria-label="Spot '+(i+1)+'" style="left:'+100*(u-x)/w+'%;top:'+100*(v-y)/h+'%"')).join('');
 cZone().innerHTML='<div class="cSplit toyHunt">'+cPhoto(b.clip,'Find the toy',covers+dots,'cHero')+'<div class="cQuiz">'+cNr(c.round,c.rounds)+cTitle(b.play)+'<div id="cSum">'+esc(word)+'</div>'+cListen()+'<div class="cControl">'+u3Btn('hint','Hint')+u3Film()+'</div><div id="cDecision" aria-live="polite"></div></div></div>';
 speak(word,1,$('[data-class=listen]'))
}
function u3Count(){
 const c=choices,b=cb();c.rounds=3;
 if(c.round<2){
  const hug=c.round===0,answer=hug?'doll':'congkak';
  const q={voice:answer,display:hug?'Hug a toy. Which one?':'Drop one seed. Which game?',pics:toyByName,answer,other:hug?'congkak':'plane',model:toyAnswer(answer),hint:hug?'Tunjuk anak patung dan buat aksi memeluk.':'Cari papan permainan yang berlubang.'};
  u3Question(q);
  $('.toyQuiz').insertAdjacentHTML('beforeend','<div class="cControl">'+u3Film()+'</div>');return
 }
 cZone().innerHTML='<div class="cQuiz toyCount">'+cNr(2,3)+'<h2>One seed in each hole</h2>'+cm('Tekan tiga lubang, satu demi satu. Kira bersama rakan. Kemudian pilih jumlah biji.')+cPhoto(toyByName.congkak,'Congkak','','toyMini')+
 '<div class="toyBoard">'+[0,1,2].map(i=>u3Btn('seed','<span></span>',i,'toyHole','aria-label="Hole '+(i+1)+'" aria-pressed="false"')).join('')+'</div><div id="seedTotal" role="status"></div><div class="cControl">'+u3Btn('clear','Try again')+u3Film()+'</div><div id="cDecision" aria-live="polite"></div></div>'
}
function u3Match(){
 const c=choices,b=cb();c.child=null;c.matched=new Set();
 const pupils=toyChildren.map(([name,w,pic],i)=>u3Btn('child',cPhoto(pic,name,'','toyAvatar')+'<span>'+esc(name)+'</span>',i,'toyChild','aria-pressed="false"')).join('');
 const toys=['robot','congkak','kite','train'].map(w=>u3Btn('match',cPhoto(toyPage24[w],w,'','toyOption')+'<span>'+esc(w)+'</span>',toyChildren.findIndex(r=>r[1]===w),'toyMatch')).join('');
 cZone().innerHTML='<div class="cQuiz">'+cTitle(b.play)+'<div class="toyRack">'+pupils+'</div><div id="toySpeech" aria-live="polite"></div><div class="toyRack">'+toys+'</div><div class="cControl">'+u3Btn('hint','Hint')+cProgress()+'</div></div>';u3Select(0,false);cUpdateMeter(0,4)
}
function u3Select(i,voice=true){
 const c=choices;resetMessage();c.child=i;
 $$('[data-toy=child]').forEach(b=>b.ariaPressed=String(+b.dataset.n===i));
 $$('[data-toy=match]').forEach(b=>b.classList.remove('toyHint'));
 const [name,w]=toyChildren[i],s=toyFav(w);
 $('#toySpeech').innerHTML=sayTile(s,'<span>'+esc(name)+' · '+esc(s)+'</span>','cLine');
 if(voice)speak(s)
}
function u3Build(){
 const c=choices,b=cb(),q=b.build[c.round];c.rounds=b.build.length;c.parts=[];c.question=q.voice;
 const phon=cp()===25||cp()===34||cp()===47;
 const options=q.parts.concat(q.extra||[]),order=shuffle(options.map((_,i)=>i));if(order.every((k,i)=>k===i))order.reverse();
 const tiles=order.map(k=>u3Btn('part',esc(options[k]),k,'cAns')).join('');
 cZone().innerHTML='<div class="cQuiz toyBuild '+(phon?'toySpell':'')+'">'+cNr(c.round,c.rounds)+cTitle(b.play)+cPhoto(q.pic,'Picture clue','','toyClue')+
 '<div class="toySlots" aria-live="polite"></div><div class="cControl toyTiles">'+tiles+'</div><div class="cControl">'+cButton('listen',icon('sound')+'Listen',0,'lite')+u3Btn('undo',icon('undo')+'Undo')+u3Btn('hint','Hint')+'</div><div id="cDecision" aria-live="polite"></div></div>';
 u3Parts()
}
function u3Parts(){
 const c=choices,q=cb().build[c.round],n=c.parts.length;
 $('.toySlots').innerHTML=q.parts.map((w,i)=>i<n?'<span'+(i===q.red?' class="toyRed"':'')+'>'+esc(w)+'</span>':'<i aria-label="Gap '+(i+1)+'"></i>').join(q.join??' ');
 $$('[data-toy=part]').forEach(b=>{b.disabled=+b.dataset.n<n;b.classList.toggle('cCorrect',b.disabled)});
 $('[data-toy=undo]').disabled=n===0||n===q.parts.length;
 if(n===q.parts.length){speak(q.voice);cRoundDone(q.voice)}
}
function u3Order(){
 const b=cb(),c=choices;
 const order=shuffle([0,1,2,3]);if(order.every((k,i)=>k===i))order.reverse();
 c.clues=['Cari gambar dua budak di luar kedai.','Ming menunjuk kapal terbang.','Mereka melihat bot besar.','Ming membuka dompetnya.'];
 cZone().innerHTML='<div class="cQuiz">'+cTitle(b.play)+'<div class="u2Story toyStory">'+order.map((k,i)=>u3Btn('scene',cPhoto(toyScenes[k],'Picture '+'ABCD'[i])+'<b>'+'ABCD'[i]+'</b>',k,'u2Scene')).join('')+'</div><div id="toyRetell" aria-live="polite"></div><div class="cControl">'+u3Btn('hint','Hint')+cProgress()+'</div></div>';cUpdateMeter(0,4)
}
function u3Wish(){
 const c=choices,b=cb();
 cZone().innerHTML='<div class="cQuiz">'+cTitle(b.play)+'<div class="cControl">'+sayTile('What do you want to buy?','Listen','sayBtn')+'</div><div class="toyRack">'+toyWishes.map((r,i)=>u3Btn('wish',cPhoto(r.pic,r.w,'','toyOption')+'<span>'+r.w+'</span>',i,'toyMatch','aria-pressed="false"')).join('')+'</div><div id="toyWhy" role="status"></div></div>'
}
function u3Hint(selector,message){
 const target=$(selector);if(!target)return;
 target.classList.add('toyHint');$('#feedback').className='cExit';$('#feedback').textContent=shownBM?message:'Look for the gold outline.'
}
function u3Act(btn,i){
 const c=choices,b=cb(),n=cp(),key=btn.dataset.toy;
 if(!active||c.advancing)return;
 const count=c.seen.size;
 if(key==='hint'){
  const hint=(s,j,t)=>u3Hint('[data-toy='+s+'][data-n="'+j+'"]',t);
  if(b.build){const q=b.build[c.round];hint('part',c.parts.length,q.hint+' Pilih “'+q.parts[c.parts.length]+'”.')}
  if(b.order)hint('scene',count,c.clues[count]);
  if(n===22)u3Hint('[data-class=answer][data-n="'+c.opts.indexOf(c.key)+'"]',c.hint);
  if(n===24)hint('match',c.child,'Cari '+toyShop.find(r=>r[0]===toyChildren[c.child][1])[1]+'.');
  return
 }
 if(key==='seed'){
  if(c.hits.has(i))return;
  c.hits.add(i);btn.ariaPressed='true';btn.disabled=true;speak(oneNums[c.hits.size-1]);resetMessage();
  $('span',btn).textContent=c.hits.size;
  if(c.hits.size===3){
   c.opts=shuffle(['two','three','four']);c.key='three';c.model='three';c.question='three';c.hint='Kira semua biji dari kiri ke kanan.';
   $('#seedTotal').innerHTML='<h3>How many seeds?</h3>'+cOptions(null,c.opts)
  }return
 }
 if(key==='clear'){c.hits.clear();resetMessage();u3Count();return}
 if(key==='child'){u3Select(i);return}
 if(key==='match'){
  if(c.child!==i){cError('Dengar pilihan '+toyChildren[c.child][0]+' sekali lagi.',btn);speak(toyFav(toyChildren[c.child][1]),.8);return}
  resetMessage();c.matched.add(i);btn.classList.remove('toyHint');btn.disabled=true;
  const child=$('[data-toy=child][data-n="'+i+'"]');child.disabled=true;child.ariaPressed='false';
  $('span',child).textContent=toyChildren[i][0]+' ✓';$('span',btn).textContent=toyChildren[i][0]+' · '+toyChildren[i][1];
  speak(toyChildren[i][1]);
  if(c.matched.size<4)u3Select(toyChildren.findIndex((_,k)=>!c.matched.has(k)),false);
  cUpdateMeter(c.matched.size,4);return
 }
 if(key==='part'||key==='undo'){
  if(key==='part'&&i!==c.parts.length){cError(b.build[c.round].hint+' Cuba kad lain.',btn);return}
  resetMessage();$$('.toyHint').forEach(e=>e.classList.remove('toyHint'));
  if(key==='part')c.parts.push(i);else c.parts.pop();
  u3Parts();return
 }
 if(key==='scene'){
  if(i!==count){cError(c.clues[count],btn);return}
  resetMessage();c.seen.add(i);btn.disabled=true;btn.classList.remove('toyHint');btn.classList.add('u2Done');$('b',btn).textContent=(i+1)+' ✓';speak(b.order[i]);
  $('#toyRetell').insertAdjacentHTML('beforeend',sayTile(b.order[i],'<b>'+(i+1)+'</b><span>'+esc(b.order[i])+'</span>'));
  cUpdateMeter(c.seen.size,4);return
 }
 if(key==='wish'){
  c.want=i;c.because=null;const r=toyWishes[i];speak(r.want);
  $$('[data-toy=wish]').forEach(e=>e.ariaPressed=String(e===btn));
  c.reasons=[r.why,'I like the colour.','I can play with friends.'];
  $('#toyWhy').innerHTML='<div class="cControl">'+sayTile(r.want,esc(r.want),'cLine')+sayTile('Why?','Why?','sayBtn')+'</div><div class="cControl">'+c.reasons.map((text,k)=>u3Btn('why',esc(text),k,'lite')).join('')+'</div><div id="toySay"></div>';return
 }
 if(key==='why'){
  c.because=c.reasons[i];speak(c.because);
  $$('[data-toy=why]').forEach(e=>e.ariaPressed=String(e===btn));
  $('#toySay').innerHTML='<div class="cExit">'+esc(toyWishes[c.want].want)+' '+esc(c.because)+'</div>'+u3Btn('share',icon('check')+' I told my partner!',0,'bigbtn green');return
 }
 if(key==='share'&&c.because){session.toyPlan={index:c.want,reason:c.because};$$('[data-toy]').forEach(e=>e.disabled=true);classWin()}
}
