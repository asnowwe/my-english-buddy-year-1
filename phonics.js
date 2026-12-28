'use strict';
// The page-vii sequence is distinct from the page stars. One check per unit spelling
// (ck is revisited in Unit 4) and one per physical clip card, including review words.
const PH=(()=>{
 const D=PHData, {decks,deckUnit,sets,words}=D, M=PHMouth;
 const dictionary=Object.assign(Object.create(null),window.PHExtra||{},words);
 const contrasts={three:'mouth',this:'mother',moon:'food',book:'foot',surf:'turn'};
 const illustrated=new Set([...Object.keys(words),...Object.values(contrasts)]);
 const unitsForWord=w=>sets.find(s=>s.words.includes(w))?.number||0;
 const refs=sets.flatMap(s=>s.focus.map((g,i)=>({g,i,u:s.number,examples:s.words.filter(w=>words[w].parts.includes(g))})));
 const names=decks.map((ws,i)=>deckUnit[i]?'Unit '+deckUnit[i]+' · '+'ABC'[i-deckUnit.indexOf(deckUnit[i])]:'Starter');
 const pack='handouts/Phonics_Blend_and_Clip.pdf';
 const pad=x=>('0'+x).slice(-2);
 const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
 const ids=new Set([...Array.from({length:decks.length*4},(_,i)=>'c'+i),...refs.map((_,i)=>'s'+i)]);
 const read=p=>Object.fromEntries(Object.keys(p||{}).filter(key=>ids.has(key)&&p[key]===1).map(k=>[k,1]));
 const hit=k=>!!saved.ph[k], score=()=>Object.keys(saved.ph).length;
 const count=(start,len,code='c')=>Array.from({length:len},(_,i)=>hit(code+(start+i))).filter(Boolean).length;
 const firstDeck=()=>{let d=decks.findIndex((_,i)=>count(4*i,4)<4);return d<0?0:d};
 const deckDone=i=>count(4*i,4);
 const clipId=i=>'c'+(deck*4+i);
 const chosen=(a,len)=>/^\d+$/.test(a)&&+a<len?+a:0;
 const showMS=s=>'<span lang="ms" class="phMs">'+esc(s)+'</span>';
 const labelFocus=i=>deckUnit[i]?sets[deckUnit[i]-1].focus:['a'];
 const nextOpen=()=>{const i=refs.findIndex((_,i)=>!hit('s'+i));return i<0?0:i};
 const tick=k=>hit(k)?'<span class="phTick" aria-label="Done">✓</span>':'';
 let view='clip',deck=0,focus=0,currentWord='hat',bm=true,challenge=null,hiddenPics=false,soundWord='',soundKey=0;
 let context=null,run=0,sources=[],timers=[],signals=new Map(),sample=0;
 const guideLink=()=>'<button class="lite phTeacher" data-ph="guide">'+icon('book')+'Teacher guide</button>';
 const printLink=()=>'<button class="lite print" data-ph="paper">'+icon('printer')+'Print</button>';
 const refLink=()=>'<button class="lite" data-ph="ref">'+icon('book')+'Page vii</button>';
 const link=(path,name,cl='lite')=>'<a class="'+cl+'" href="#phonics/'+path+'">'+name+'</a>';
 const ctl=(cmd,body,extra='',cl='lite')=>'<button type="button" class="'+cl+'" data-ph="'+cmd+'" '+extra+'>'+body+'</button>';
 const meter=()=>'<div class="phMeter" aria-live="polite">'+icon('star')+'<b>'+score()+' / '+ids.size+'</b>'+progressRow(score()/ids.size,'Phonics progress')+'</div>';
 const peg='<svg class="phPeg" aria-hidden="true" viewBox="0 0 40 106"><path d="M8 2H32L35 46L31 101Q20 105 9 101L5 46Z" fill="#c68440" stroke="#865020" stroke-width="2"/><path d="M8 3H29L30 32L26 37V42H31L28 98H10L8 43H12V37L8 32Z" fill="#ffe0a4"/><path d="M12 8L13 30M15 52V89M24 63L23 94" stroke="#e7ae6c" stroke-width="2" stroke-linecap="round"/><path d="M6 36H33M6 40H33M8 40L8 52L15 60" stroke="#485667" stroke-width="3" fill="none"/><circle cx="19" cy="58" r="5" fill="#d4dce3" stroke="#475866" stroke-width="2"/></svg>';
 const arrow='<svg class="phArrow" viewBox="0 0 120 21" aria-hidden="true"><path d="M4 11H115M103 3L115 11L103 19" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
 function card(){return '<a class="unitcard phUnit" href="#phonics" style="--unit:#6e47c9"><div class="cardart"><div class="phShelf"><i>h</i><i>a</i><i>t</i>'+PHPic('hat')+peg+'</div><span class="unitno">a • b • c</span></div><div class="cardtext"><h3>Phonics</h3><div class="metarow"><span>Units 1–10</span><span class="count">'+icon('star')+' '+score()+'/'+ids.size+'</span></div>'+progressRow(score()/ids.size,'Phonics progress')+'</div></a>'}
 function rewards(){return '<section class="phRewards"><a href="#phonics"><b>Phonics</b> · '+count(0,96)+'/96 cards · '+count(0,46,'s')+'/46 sound checks →</a>'+meter()+'</section>'}
 function win(id){
  if(!ids.has(id))return;
  refreshSaved();saved.ph[id]=1;save();
  const m=$('.phMeter');if(m)m.outerHTML=meter();
 }
 function silence(){
  run++;for(const node of sources){try{node.stop()}catch{}}
  sources=[];timers.forEach(clearTimeout);timers=[];
  $$('.phNow,.phPlaying').forEach(a=>a.classList.remove('phNow','phPlaying'));
  const b=$('[data-ph="stop"]');if(b)b.hidden=true
 }
 function schedule(f,sec,id){timers.push(setTimeout(()=>{if(id===run)f()},Math.round(sec*1000)))}
 async function decode(type,key){
  const cache=type+':'+key;
  if(signals.has(cache))return signals.get(cache);
  const get=async()=>{
   const entry=type==='sound'?PHSounds[key]:type==='chunk'?window.PHRimes?.[key]:wordAudio[key];
   let buff;
   if(type==='word'&&Object.hasOwn(clips,key)){
    const r=await fetch('sound/'+clips[key]+'.mp3');if(!r.ok)throw Error('word');buff=await r.arrayBuffer()
   }else{
    if(!entry)throw Error('clip');
    const src=await loadVoice(entry);buff=await (await fetch(src)).arrayBuffer()
   }
   return context.decodeAudioData(buff)
  };
  const promise=get().catch(err=>{signals.delete(cache);throw err});
  signals.set(cache,promise);return promise
 }
 function annotate(key,g,i,root,ms){
  if(root?.isConnected){
   $$('.phNow',root).forEach(x=>x.classList.remove('phNow'));
   $$('[data-part="'+i+'"]',root).forEach(el=>el.classList.add('phNow'))
  }
  const face=$('#phFace');if(!face)return;
  sample=i;if(view==='map')$$('.phTile',root).forEach((el,j)=>el.setAttribute('aria-pressed',i===j));
  M.animate(face,key,ms);
  $('#phSymbol').textContent=g;$('#phIPA').textContent='/'+M.ipa(key)+'/';
  $('#phTip').innerHTML='<b>'+esc(M.tip(key))+'</b>'+showMS(M.bm(key))
 }
 // Decode the short recordings once. Schedule the whole sequence on the audio clock
 // so rapid taps, pausing a recording and moving between screens cannot overlap.
 async function play(w,mode,root,button,index=0,slot=null){
  if(rec){toast('Stop recording first.');return}
  stopVoice();const token=run, model=dictionary[w];if(!model)return;
  const {parts,sounds,breakAt}=model;
  if(!Number.isInteger(index)||index<0||index>=sounds.length)index=0;
  let plan=[],slow=mode==='slow';
  const tiles=(a,b,pause)=>{for(let i=a;i<b;i++)plan.push(['sound',sounds[i],i,pause])};
  const whole=()=>plan.push(['word',w,-1,0]);
  if(mode==='one')tiles(index,index+1,0);
  else if(mode==='word')whole();
  else if(mode==='two'){
   tiles(0,breakAt,.04);plan.at(-1)[3]=.28;
   if(window.PHRimes?.[w])plan.push(['chunk',w,breakAt,.28]);else {tiles(breakAt,parts.length,.005);plan.at(-1)[3]=.28}
   whole()
  }else{tiles(0,parts.length,slow?.23:.08);plan.at(-1)[3]=.34;whole()}
  const end=()=>{if(token===run){silence();speaking=false;manageMusic()}};
  if(button)button.classList.add('phPlaying');
  const stop=$('[data-ph="stop"]');if(stop)stop.hidden=false;
  try{
   if(!context||context.state==='closed')context=new (window.AudioContext||window.webkitAudioContext)();
   if(context.state!=='running')await context.resume();
   const useSpeech=plan.at(-1)?.[0]==='word'&&!hasWord(w);
   if(useSpeech)plan.pop();
   const clips=await Promise.all(plan.map(([t,k])=>decode(t,k)));
   if(token!==run)return;
   speaking=true;manageMusic();
   let when=context.currentTime+.04;
   plan.forEach(([type,key,i,pause],j)=>{
    const source=context.createBufferSource(),sound=clips[j],rate=slow?.84:1;
    source.buffer=sound;source.playbackRate.value=rate;source.connect(context.destination);
    const seconds=sound.duration/rate,due=Math.max(0,when-context.currentTime);
    schedule(()=>{
     if(i>=0){
      annotate(sounds[i],parts[i],slot??i,root,Math.max(460,seconds*1000));
      if(type==='chunk')$$('[data-part]',root).filter(e=>+e.dataset.part>=i).forEach(e=>e.classList.add('phNow'))
     }else if(root?.isConnected){
      $$('.phNow',root).forEach(e=>e.classList.remove('phNow'));
      $$('[data-whole]',root).forEach(e=>e.classList.add('phNow'))
     }
    },due,token);
    source.start(when);sources.push(source);
    when+=Math.max(seconds,type==='sound'&&mode!=='two'?.39:.15)+pause
   });
   schedule(()=>{end();if(useSpeech)speak(w,slow?.8:1,button)},when-context.currentTime+.11,token)
  }catch{
   if(token!==run)return;
   end();
   if(mode!=='word')annotate(sounds[index],parts[index],index,root,650);
   if(mode==='one')toast('Sound clip unavailable. Say /'+M.ipa(sounds[index])+'/ with your teacher.');
   else speak(w,slow?.8:1,button)
  }
 }
 function page(n){return '<a class="lite" href="#page/'+n+'/class">'+icon('book')+'Page '+n+'</a>'}
 function tools(){
  return '<div class="phTools">'+ctl('stop',icon('stop')+'Stop','hidden')+guideLink()+printLink()+ctl('ms','BM','aria-pressed="'+bm+'"','lite phBm')+'</div>'
 }
 function heading(){
  const links=[['clip','Blend & clip','check',deck],['map','Word mapper','sound',currentWord],['sounds','Sound map','grid',focus],['build','Build a word','write',currentWord]];
  return '<div class="phHeadline"><div class="phTitle"><h1>Phonics</h1>'+tags('PLSR')+'</div>'+tools()+'</div>'+
  '<div class="phTop"><div class="phTabs">'+links.map(([k,title,ic,to])=>'<a href="#phonics/'+k+'/'+to+'" '+(k===view?'aria-current="page"':'')+'>'+icon(ic)+title+'</a>').join('')+'</div>'+meter()+'</div>'
 }
 function hint(title,ms){return '<div class="phHint"><b>'+title+'</b>'+showMS(ms)+'</div>'}
 function pager(){return '<div class="phPager">'+(deck?link('clip/'+(deck-1),'‹','phPage'):'<span></span>')+'<select aria-label="Choose four cards" id="phDeck">'+decks.map((a,i)=>'<option '+(i===deck?'selected':'')+' value="'+i+'">'+pad(i+1)+' · '+names[i]+'   '+deckDone(i)+'/4</option>').join('')+'</select>'+(deck<decks.length-1?link('clip/'+(deck+1),'›','phPage'):'<span></span>')+'</div>'}
 function strip(w,i){
  const {parts,breakAt}=words[w],z=hit(clipId(i)),pair=D.pair(w);
  const group=parts.map((v,k)=>ctl('one',esc(v)+'<i></i>','aria-label="Sound '+(k+1)+' · '+v+'" data-part="'+k+'"','phPart')).join('');
  const chunk=[parts.slice(0,breakAt),parts.slice(breakAt)].map((t,j)=>'<span>'+t.map((l,k)=>'<span data-part="'+(k+(j?breakAt:0))+'">'+l+'</span>').join('')+'<i></i></span>').join('');
  return '<article class="phStrip tone'+i+(z?' clipped':'')+'" data-row="'+i+'" data-w="'+w+'" aria-label="Card '+(i+1)+' · '+w+'" style="--letters:'+w.length+';--tiles:'+parts.length+'">'+
  '<div class="phCells">'+group+'</div>'+ctl('two',chunk,'aria-label="Blend '+w+'"','phDuo')+
  ctl('word','<span>'+esc(w)+'</span><i></i>'+arrow,'data-whole aria-label="Read '+w+'"','phRead')+
  '<div class="phPair">'+pair.map((key,j)=>ctl('choose','<span class="phChoiceName">'+('AB'[j])+'</span>'+PHPic(key)+(z&&key===w?peg:''),'data-answer="'+j+'" aria-label="Picture '+('AB'[j])+', '+key+'" aria-pressed="'+(z&&key===w)+'"','phImage')).join('')+
  (hiddenPics?ctl('show','Show pictures','','phCover'):'')+'</div>'+
  '<div class="phUnder">'+ctl('blend',icon('play')+'Blend all','','phSmall')+link('map/'+w,icon('sound')+'Map','phSmall')+'<output aria-live="polite">'+(z?answer(w):'')+'</output></div></article>'
 }
 const answer=w=>'✓ '+w+showMS(words[w].bm);
 function clipFoot(matched=deckDone(deck)){
  const all=matched===4,next=decks.findIndex((_,i)=>i!==deck&&deckDone(i)<4);
  return '<div class="phFoot"><b>'+(all?'Great work! ':'')+matched+' / 4</b>'+bar(matched,4,'Cards matched')+
   (all?ctl('replay',icon('undo')+'Try again'):'')+(all&&next===-1?link('sounds/'+nextOpen(),'Sound map →','bigbtn blue'):link('clip/'+(all&&next>=0&&deckDone((deck+1)%24)===4?next:(deck+1)%24),'Next set →','bigbtn blue'))+'</div>'
 }
 function clipView(){
  const n=deckUnit[deck],focus=labelFocus(deck);
  return '<div class="phDeckBar">'+pager()+'<div class="phFocus">'+focus.map(g=>link('sounds/'+refs.findIndex(r=>r.u===(n||1)&&r.g===g),g,'phChip')).join('')+'</div>'+
   ctl('mask',hiddenPics?'Show pictures':'Hide pictures','aria-pressed="'+hiddenPics+'"')+'</div>'+
   '<div class="phDesk"><div class="phSteps"><span><b>1</b>Tap the dots</span><span><b>2</b>Blend</span><span><b>3</b>Read</span><span><b>4</b>Clip a picture</span></div>'+
   showMS('Tekan titik warna, cantum bunyi dan baca. Tekan gambar yang betul atau seret penyepit ke gambar.')+
   '<div class="phPegDock"><div class="phGrip" title="Drag a peg onto a picture" aria-hidden="true">'+peg+'</div><small>Drag or tap</small></div>'+
   decks[deck].map(strip).join('')+'</div>'+clipFoot()
 }
 function drop(row,j){
  const i=+row.dataset.row,w=row.dataset.w,target=D.pair(w)[j],el=$$('[data-answer]',row)[j];
  if(!el||$('.phCover',row))return;
  if(row.classList.contains('clipped')){play(w,'word',row);return}
  const out=$('output',row);
  $$('.phImage',row).forEach(b=>b.classList.remove('miss'));
  if(w!==target){
   el.classList.add('miss');out.innerHTML='Try again.'+showMS('Dengar dan cuba lagi.');
   play(w,'word',row);return
  }
  win(clipId(i));row.classList.add('clipped');
  if(!$('.phPeg',el))el.insertAdjacentHTML('beforeend',peg);
  el.setAttribute('aria-pressed','true');out.innerHTML=answer(w);
  $('.phFoot').outerHTML=clipFoot($$('.phStrip.clipped').length);
  $('#phDeck').selectedOptions[0].textContent=pad(deck+1)+' · '+names[deck]+'   '+deckDone(deck)+'/4';
  play(w,'word',row)
 }
 function pegDrag(){
  const grip=$('.phGrip');if(!grip)return;
  let ghost=null,hover=null;
  const clear=()=>{ghost?.remove();ghost=null;hover?.classList.remove('hover');hover=null};
  const over=e=>document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-answer]');
  grip.onpointerdown=e=>{
   if(e.button!==0||!e.isPrimary)return;
   e.preventDefault();clear();grip.setPointerCapture(e.pointerId);
   ghost=grip.cloneNode(true);ghost.className='phDrag';$('.phDesk').append(ghost);grip.onpointermove(e)
  };
  grip.onpointermove=e=>{
   if(!ghost)return;
   ghost.style.left=e.clientX+'px';ghost.style.top=e.clientY+'px';
   hover?.classList.remove('hover');hover=over(e);hover?.classList.add('hover')
  };
  grip.onpointerup=e=>{if(!ghost)return;const hit=over(e);clear();if(hit)drop(hit.closest('[data-row]'),+hit.dataset.answer)};
  grip.onpointercancel=grip.onlostpointercapture=clear
 }
 function face(w,i){
  const o=dictionary[w],k=o.sounds[i];
  return '<div class="phVisual"><div id="phFace">'+M.render(k)+'</div><div class="phSoundTip">'+
  ctl('again','<b id="phSymbol">'+o.parts[i]+'</b><span id="phIPA">/'+M.ipa(k)+'/</span>'+icon('sound'),'aria-label="Hear the selected sound again"','phReplay')+
  '<p id="phTip"><b>'+M.tip(k)+'</b>'+showMS(M.bm(k))+'</p></div></div>'
 }
 const hasWord=w=>Object.hasOwn(wordAudio,w)||Object.hasOwn(clips,w);
 const synthNote=w=>hasWord(w)?'':'<small class="phNote">The whole word uses your device voice when available.</small>';
 function search(){
  return '<form id="phSearch"><div class="phInput"><input name="word" placeholder="'+(view==='build'?'New word':'Type a word')+'" aria-label="Type an English word" autocomplete="off" spellcheck="false" maxlength="28" value="'+(view==='build'?'':currentWord)+'">'+ctl('find',view==='build'?'Build →':'Map →','','bigbtn blue')+'</div>'+ctl('bank','Word bank '+icon('book'))+'<div id="phSuggest" aria-live="polite"></div></form>'
 }
 const basic=['hat','cab','lab','mat','ship','light','holidays'];
 const picks=list=>list.map(w=>link(view+'/'+w,w,'phPill'+(view!=='build'&&w===currentWord?' on':''))).join('');
 function mapper(){
  const model=dictionary[currentWord],{word:w,parts,bm:meaning}=model;
  const pic=illustrated.has(w)?'<div class="phModelPic">'+PHPic(w)+'</div>':'';
  sample=0;
  return search()+'<div class="phSuggestions">'+picks(basic)+'</div>'+
   '<div class="phMapBox" data-w="'+w+'"><div class="phModel">'+pic+'<div><h2 data-whole>'+w+'</h2>'+showMS(meaning)+'</div></div>'+
   '<div class="phTileLine">'+parts.map((g,i)=>ctl('one','<b>'+g+'</b>'+icon('play'),'data-part="'+i+'" aria-label="Play sound '+(i+1)+', '+g+'" aria-pressed="'+(i===0)+'"','phTile')).join('')+'</div>'+
   '<div class="phMapperGrid">'+face(w,0)+'<div class="phRec">'+hint('Tap a tile. Watch my mouth.','Tekan jubin, lihat pergerakan mulut dan ikut sebut.')+
   '<div class="row">'+ctl('blend',icon('play')+'Blend all','','bigbtn blue')+ctl('slow',icon('slow')+'Slow')+ctl('word',icon('sound')+'Word')+'</div>'+synthNote(w)+
   '<div class="row"><button class="lite record" data-ph="rec" data-recorder>'+icon('mic')+'Record me</button><button class="lite" data-do="playback" id="playback" hidden>'+icon('play')+'My voice</button></div>'+
   '<small id="recHint">Optional · Listen back on this device.</small>'+link('build/'+w,'Build this word →','phNext')+'</div></div></div>'
 }
 function choices(text){
  const q=text.toLowerCase().trim(),all=Object.keys(dictionary).sort();
  if(!q)return basic;
  const first=all.filter(w=>w.startsWith(q));
  return first.concat(all.filter(w=>!w.startsWith(q)&&w.includes(q)),all.filter(w=>w[0]===q[0]&&!w.includes(q))).slice(0,9)
 }
 function findWord(value,submit){
  const q=value.trim().toLowerCase();
  if(submit&&Object.hasOwn(dictionary,q)){location.hash='phonics/'+view+'/'+q;$('#phSuggest').innerHTML='';return}
  const result=choices(q);
  if(!q&&!submit){$('#phSuggest').innerHTML='';return}
  $('#phSuggest').innerHTML=(submit?'<p role="alert">Choose a word from our word bank.'+showMS('Pilih perkataan yang tersedia supaya bunyinya tepat.')+'</p>':'')+picks(result.length?result:basic)
 }
 function bank(){
  const all=Object.keys(dictionary).sort();
  dialog('Word bank · '+all.length,'<div class="helptext phBank"><label>Find a word <input type="search" id="phLookup" placeholder="e.g. ship" maxlength="28"></label><div id="phAllWords"></div></div>','guidebox');
  const input=$('#phLookup'),list=$('#phAllWords');
  function fill(){
   const q=input.value.toLowerCase().trim();
   list.innerHTML=picks(all.filter(w=>w.includes(q)))||'<p>No match. Try one sound.</p>'
  }
  input.oninput=fill;fill()
 }
 const script=[
  ['Show a sun and an ant. Keep the first sound going in sun. Make the short a sound in ant.','Use the starter strip. Change hat to mat. Ask which sound changed.','Give two words beginning with different sounds. Ask pupils to point to the matching letters.'],
  ['Say bin, then pen. Ask which word has the short i sound. Tap n at the end of pen.','Say map and man slowly. Ask your partner to keep the first two sounds and change the last one.','Point to d in dog and bed. Ask whether d comes first or last.'],
  ['Show cap, key and sock. Touch c, k and ck. Say the same short sound each time.','Ask one pupil to say a word and the other to point to c, k or ck. Compare the vowel in pot with the one in log.','Ask for the last sound in duck. Accept one short sound for ck.'],
  ['Revisit ck in lock and rock. Ask pupils to keep ock and change only the first sound.','Use egg and cup. Model the short vowel in each. Let pairs sort red and bus by vowel.','Ask a pupil to say run and show where r belongs. Replay only the sound they need.'],
  ['Say fish and puff. Touch f, then ff. Give both spellings one sound.','Find the last sound in bell and kiss. Cover a letter with a finger, then reveal the complete spelling.','Ask a pupil to build hill or puff. Check that the last two letters stay together.'],
  ['Show jam, van, web and fox. Listen for the start of each word and the end of fox.','Contrast v and w. For v, touch the lower lip with the upper teeth. For w, round the lips.','Ask a pupil to say six. Point to x and listen for /k/ followed by /s/.'],
  ['Show yarn, zip and buzz. Model y at the start of yarn and the buzzing sound shared by z and zz.','Keep qu together for queen. Say /k/ and glide into /w/. Let pupils point to the queen or the quilt.','Ask a partner to build buzz. Check the final sound and both letters.'],
  ['Say chip and ship. Stop and release the air for ch. Keep the air moving for sh.','Compare three with this. Touch your own throat gently. Feel the voice in this. Keep ng together at the end of ring.','Ask pupils to choose chip or ship without seeing a picture, then say one word ending in ng.'],
  ['Use rain, feet, light, boat and moon. Touch each vowel spelling once. Keep igh on one tile.','Compare book with moon. Match each word with its own oo sound. Then let pupils build light.','Cover the picture. Ask a pupil to read boat, then point to the two letters for the middle sound.'],
  ['Show star, fork, surf, cow and coin. Say the middle or final vowel sound, then blend the word.','Ask one pupil to say cow and coin. The partner points to ow and oi, then chooses the picture.','Ask for the spelling in shark, corn and surf. Return to the two sea pictures on page 103.']
 ];
 function controls(){
  const r=refs[focus];
  return '<div class="phFocusLine"><div class="phUnitLine">'+sets.map(s=>link('sounds/'+refs.findIndex(a=>a.u===s.number),'Unit '+s.number,'phUnitChip'+(s.number===r.u?' on':''))).join('')+'</div>'+
  '<div class="phSoundBar"><div><b>'+esc(sets[r.u-1].name)+'</b><div class="phFocus">'+refs.map((t,i)=>t.u===r.u?link('sounds/'+i,t.g+tick('s'+i),'phChip'+(i===focus?' on':'')):'').join('')+'</div></div><div class="row">'+page(sets[r.u-1].page)+refLink()+'</div></div></div>'
 }
 function soundView(){
  const r=refs[focus],w=soundWord||r.examples[0],m=words[w],i=m.parts.indexOf(r.g),k=m.sounds[i];
  soundWord=w;soundKey=sample=i;
  const others=refs.filter(q=>q.u===r.u&&q.g!==r.g&&!q.examples.some(v=>words[v].parts.includes(r.g))).map(q=>q.examples[0]);
  const pos=r.examples.find(v=>v!==w&&words[v].sounds[words[v].parts.indexOf(r.g)]===k)||Object.values(words).find(v=>v.word!==w&&v.sounds[v.parts.indexOf(r.g)]===k)?.word||contrasts[w]||w;
  const neg=({three:'this',this:'three',moon:'book',book:'moon',puff:'fish'})[w]||others.find(v=>!words[v].sounds.includes(k))||decks.flat().find(v=>!words[v].sounds.includes(k)&&!words[v].parts.includes(r.g));
  const quiz=shuffle([pos,neg]);
  const examples=[...new Set(r.examples.concat(Object.values(words).filter(o=>o.parts.includes(r.g)).map(o=>o.word)))].slice(0,8);
  return controls()+'<div class="phSoundBox" data-w="'+w+'"><div class="phFocusStudy">'+face(w,i)+
   '<div class="phExamples"><div class="phWordBar">'+PHPic(w)+'<div><h2 data-whole>'+m.parts.map((s,j)=>'<span data-part="'+j+'" class="'+(s===r.g?'phMark':'')+'">'+s+'</span>').join('')+'</h2>'+showMS(m.bm)+'</div></div>'+
   '<div class="row">'+ctl('again',icon('sound')+'Hear '+r.g,'','bigbtn blue')+ctl('word',icon('play')+'Word')+link('map/'+w,'Map →')+'</div><div class="phExamplesList">'+examples.map(v=>ctl('example',v,'data-word="'+v+'" aria-pressed="'+(v===w)+'"','phPill')).join('')+'</div></div></div>'+
   '<div class="phTest">'+hint('Find <em>'+r.g+'</em> as in <em>'+w+'</em>.','Cari ejaan dan bunyi yang ditunjukkan.')+
   '<div class="phTestChoices">'+quiz.map(v=>ctl('test',PHPic(v)+'<b>'+v+'</b>','data-key="'+v+'"','phWordTest')).join('')+'</div>'+
   '<output aria-live="polite"></output></div></div>'+
   '<div class="phSoundFoot">'+link('clip/'+deckUnit.indexOf(r.u),'Unit '+r.u+' · Picture cards')+link('sounds/'+((focus+1)%refs.length),'Next sound →','bigbtn blue')+'</div>'
 }
 function buildView(){
  const w=currentWord,m=dictionary[w],bits=m.parts;
  const pool=shuffle(bits.map((part,i)=>({part,i})));
  if(pool.every((v,i)=>v.part===bits[i]))pool.push(pool.shift());
  challenge={pool,used:[],complete:false};
  return search()+'<div class="phSuggestions">'+picks(basic)+'</div><div class="phBuild" data-w="'+w+'">'+hint('Listen. Build the word.','Dengar, kemudian susun jubin dari kiri ke kanan.')+
  (illustrated.has(w)?'<div class="phBuildPic">'+PHPic(w)+'</div>':'')+
  '<div class="row">'+ctl('word',icon('sound')+'Listen','','bigbtn blue')+ctl('slow',icon('slow')+'Slow')+'</div>'+
  '<div class="phSlots" aria-live="polite">'+bits.map((p,i)=>'<span data-part="'+i+'">_</span>').join('')+'</div>'+
  '<div class="phTileLine">'+pool.map((t,i)=>ctl('tile','<b>'+t.part+'</b>','data-i="'+i+'"','phTile')).join('')+'</div>'+
  '<div class="row">'+ctl('undo',icon('undo')+'Undo','disabled')+ctl('check',icon('check')+'Check','disabled','bigbtn green')+'</div>'+
  '<output aria-live="polite"></output>'+synthNote(w)+'</div>'
 }
 function puzzle(action,button,root){
  if(!challenge||challenge.complete)return;
  const {pool,used}=challenge,model=dictionary[currentWord],labels=model.parts;
  const report=$('output',root),value=i=>pool[used[i]]?.part;
  report.innerHTML='';
  if(action==='tile'){
   const j=+button.dataset.i;if(used.includes(j)||used.length>=labels.length)return;
   used.push(j);play(currentWord,'one',root,button,pool[j].i,used.length-1)
  }
  if(action==='undo'){stopVoice();used.pop()}
  if(action==='check'){
   const error=labels.findIndex((p,i)=>value(i)!==p);
   if(error===-1){
    challenge.complete=true;play(currentWord,'blend',root);
    const all=decks.some(list=>list.includes(currentWord))?[...new Set(decks.flat())]:Object.keys(dictionary).sort(),pos=all.indexOf(currentWord);
    report.innerHTML='<b>✓ '+currentWord+'</b>'+showMS(model.bm)+link('map/'+currentWord,'Say it')+link('build/'+all[(pos+1)%all.length],'Next word →','bigbtn blue')
   }else{
    used.length=error;report.innerHTML='<b>Try '+esc(labels[error])+' next.</b>'+showMS('Bahagian yang betul dikekalkan.');
    play(currentWord,'one',root,null,error)
   }
  }
  $$('.phSlots span',root).forEach((e,i)=>e.textContent=value(i)||'_');
  $$('[data-ph=tile]',root).forEach((b,i)=>b.disabled=used.includes(i));
  $('[data-ph=undo]',root).disabled=!used.length||challenge.complete;
  $('[data-ph=check]',root).disabled=used.length!==labels.length||challenge.complete
 }
 function teacher(){
  const u=view==='sounds'?refs[focus].u:view==='clip'||decks[deck].includes(currentWord)?deckUnit[deck]:unitsForWord(currentWord);
  const g=u?script[u-1]:view==='clip'?
   ['Show hat with the pictures hidden. Touch h, a and t. Say each sound, then blend h and at. Let pupils echo hat.',
    'Model cab. Ask pupils to change the first sound to make lab. Give partners time to read the two words and match the pictures.',
    'Ask a pupil to read mat, then hat. Which sound changed? Ask the pupil to point to the two letters that stayed the same.']:
   ['Model '+currentWord+'. Point to each spelling tile as you say the sound. Let pupils echo each one.',
    'Blend '+currentWord+' slowly. Ask a partner to repeat it. Then try the picture cards.',
    'Invite a pupil to rebuild '+currentWord+' from memory and read it aloud.'];
  const basePath=location.hash.startsWith('#phonics/')?location.hash:'#phonics/clip/'+deck;
  dialog('Teacher guide · Phonics','<div class="helptext cNotes phGuide" lang="en"><h2>'+(u?'Unit '+u+' · '+esc(sets[u-1].name):'Blend and clip')+'</h2>'+
   '<div class="row">'+(demoMode?'':'<a class="lite" href="?demo=1'+esc(basePath)+'" target="_blank" rel="noopener">Class demo</a>')+refLink()+printLink()+(u?page(sets[u-1].page):'')+'</div>'+
   '<p><b>Learning objective</b> · Hear a sound, point to its spelling and blend a word before choosing a picture.</p>'+
   '<p><b>Materials</b> · Four picture strips, four pegs and a small mirror per pair. Point or tap if pegs are unavailable.</p>'+
   '<h3>15-minute lesson</h3>'+
   [['3','Listen and watch',g[0]],['4','Blend together','Open Word mapper. Turn off BM if needed. Say, “My turn. Your turn.” Tap one tile at a time. Let pupils watch the lips and try the sound in a mirror. Blue lines show air. Purple waves show voice.'],['5','Work in pairs',g[1]+' Hide the pictures. One pupil blends. The other uncovers the pictures and clips a match. Swap roles.'],['3','Independent check',g[2]]].map(([time,t,b])=>'<div class="cTime"><b>'+time+' min</b><div><strong>'+t+'</strong><p>'+b+'</p></div></div>').join('')+
   '<div class="teacherCue"><b>Say it together</b><p>“Touch the coloured dots. Say each sound. Join the two parts. Slide your finger under the arrow. Say the whole word. Which picture matches?”</p></div>'+
   '<h3>Listen for learning</h3><p>Ask pupils to read three of four cards independently. If they guess, cover the pictures, model one part and try again. For extension, use Build a word and ask what changes if a tile moves.</p>'+
   '<details><summary>Pronunciation and spelling</summary><p>The map follows the ten units on page vii. The book repeats ck in Units 3 and 4. The words include extra practice examples. Some use spellings from later units. Model any unfamiliar sound first.</p><p>A tile shows a spelling unit. Point once for sh or igh. The x in fox represents /ks/ and qu in queen represents /kw/. For th, compare three and this. For oo, compare moon and book. The two black dots show two reading chunks. Use the whole-word model to check the blend.</p><p>The animation is a front view. The short audio clips are synthetic models. Some accents and vowel lengths vary. Say the sounds yourself, especially brief stops. Avoid adding a vowel. Listen to the pupil to assess pronunciation. Recording is optional and local.</p></details>'+
   '<details><summary>Progress and answer key</summary><p>Each of 96 picture matches and 46 spelling checks counts once. Practice in Word mapper and Build a word is unscored. In Class demo, progress disappears when the page reloads.</p><a class="lite" href="'+pack+'#page=25" target="_blank" rel="noopener">Open teacher key</a></details></div>','guidebox')
 }
 function papers(){
  dialog('Print · Blend and clip','<div class="helptext cNotes" lang="en"><h2>Four cards on each A4 sheet</h2><p>Choose a set below. Print in portrait at actual size, with headers and footers off. Use colour for the red card on sheet 08. Cut along the dotted lines and give each pair four pegs.</p><select id="phPaperChoice" aria-label="Choose a print sheet">'+names.map((s,i)=>'<option value="'+i+'" '+(i===deck?'selected':'')+'>'+pad(i+1)+' · '+s+' · '+decks[i].join(', ')+'</option>').join('')+'</select><div class="row">'+ctl('print-one',icon('printer')+'Print this sheet','','bigbtn blue')+
   '<a class="lite" target="_blank" rel="noopener" href="'+pack+'">All cards (PDF)</a></div><p>Print sheets 1–24 for pupils. Keep pages 25–26 for the teacher.</p><div class="row"><a class="lite" href="'+pack+'#page=25" target="_blank" rel="noopener">Teacher key</a></div></div>','guidebox')
 }
 async function printOne(){
  const n=+$('#phPaperChoice').value;modal.close();
  $('#phPrint')?.remove();document.body.insertAdjacentHTML('beforeend',PHPrint.html(n));
  const root=$('#phPrint');await Promise.allSettled([document.fonts.ready,...$$('img',root).map(pic=>pic.decode())]);
  if(!root.isConnected)return;
  const remove=()=>root.remove();
  window.addEventListener('afterprint',remove,{once:true});
  window.print();setTimeout(remove,120000)
 }
 function deckForFocus(w){
  const unit=refs[focus].u;
  let pick=decks.findIndex((d,i)=>d.includes(w)&&deckUnit[i]===unit);
  if(pick<0)pick=decks.findIndex(d=>d.includes(w));
  return pick<0?deckUnit.indexOf(unit):pick
 }
 function render(tab,arg,variant){
  view=['clip','sounds','map','build'].includes(tab)?tab:'clip';
  if(view==='clip'){deck=arg===undefined?firstDeck():chosen(arg,decks.length);currentWord=decks[deck][0];focus=refs.findIndex(q=>q.u===(deckUnit[deck]||1))}
  if(view==='map'||view==='build'){
   currentWord=Object.hasOwn(dictionary,arg)?arg:'hat';
   const pos=decks.findIndex(list=>list.includes(currentWord));if(pos>=0&&!decks[deck].includes(currentWord))deck=pos;
   const f=refs.findIndex(r=>r.u===deckUnit[deck]&&words[currentWord]?.parts.includes(r.g));if(f>=0)focus=f;
  }
  if(view==='sounds'){focus=chosen(arg,refs.length);soundWord=Object.hasOwn(words,variant)&&words[variant].parts.includes(refs[focus].g)?variant:refs[focus].examples[0];currentWord=soundWord;deck=deckForFocus(soundWord)}
  nav('phonics');document.title='Phonics · My English Buddy Year 1';
  app.innerHTML='<div class="wrap ph" data-view="'+view+'" data-bm="'+bm+'">'+heading()+'<div id="phStage">'+
    ({clip:clipView,sounds:soundView,map:mapper,build:buildView})[view]()+'</div>'+
    '<div class="phEnd">'+link('sounds/'+nextOpen(),'Page vii · Sound map →')+'<a href="#units">All units</a>'+
    (demoMode?'':'<a href="?demo=1#phonics/'+view+'/'+(view==='clip'?deck:view==='sounds'?focus+'/'+soundWord:currentWord)+'" target="_blank" rel="noopener">Class demo</a>')+'</div></div>';
  if(view==='clip'){pegDrag();$$('.phImage').forEach(x=>x.inert=hiddenPics)}
  const f=$('#phSearch');if(f){
   f.onsubmit=e=>{e.preventDefault();findWord(f.elements.word.value,true)};
   f.elements.word.oninput=e=>findWord(e.target.value,false);
   f.elements.word.onfocus=e=>e.target.select()
  }
  if($('#phDeck'))$('#phDeck').onchange=e=>{location.hash='phonics/clip/'+e.target.value}
 }
 function click(b){
  const cmd=b.dataset.ph,root=b.closest('[data-w]'),w=root?.dataset.w;
  if(cmd==='ms'){bm=!bm;$('.ph').dataset.bm=bm;b.setAttribute('aria-pressed',bm);return}
  if(cmd==='stop'){stopVoice();return}
  if(cmd==='rec'){record(b);return}
  if(cmd==='choose'){drop(root,+b.dataset.answer);return}
  if(cmd==='one'||cmd==='word'||cmd==='two'||cmd==='blend'||cmd==='slow'||cmd==='again'){
   if(cmd==='one'){
    sample=+b.dataset.part;
    if(view==='map')$$('.phTile',root).forEach(el=>el.setAttribute('aria-pressed',el===b))
   }
   play(w,cmd==='again'?'one':cmd,root,b,sample);return
  }
  if(['tile','check','undo'].includes(cmd)){puzzle(cmd,b,root);return}
  if(cmd==='find'){findWord($('#phSearch').elements.word.value,true);return}
  if(cmd==='show'){
   const pair=b.closest('.phPair');b.remove();$$('.phImage',pair).forEach(x=>x.inert=false);
   if(!$('.phCover')){hiddenPics=false;const mask=$('[data-ph=mask]');mask.textContent='Hide pictures';mask.setAttribute('aria-pressed','false')}
   return
  }
  if(cmd==='mask'){
   hiddenPics=!hiddenPics;
   b.textContent=hiddenPics?'Show pictures':'Hide pictures';b.setAttribute('aria-pressed',hiddenPics);
   $$('.phImage').forEach(x=>x.inert=hiddenPics);
   $$('.phPair').forEach(el=>{if(!hiddenPics)$('.phCover',el)?.remove();else if(!$('.phCover',el))el.insertAdjacentHTML('beforeend',ctl('show','Show pictures','','phCover'))});return
  }
  if(cmd==='replay'){
   stopVoice();$$('.phStrip').forEach(row=>{
    row.classList.remove('clipped');$('output',row).innerHTML='';$('.phPeg',row)?.remove();
    $$('.phImage',row).forEach(btn=>{btn.setAttribute('aria-pressed','false');btn.classList.remove('miss')})
   });$('.phFoot').outerHTML=clipFoot(0);return
  }
  if(cmd==='example'){
   stopVoice();soundWord=b.dataset.word;currentWord=soundWord;deck=deckForFocus(soundWord);$('#phStage').innerHTML=soundView();
   const path='#phonics/sounds/'+focus+'/'+soundWord;
   history.replaceState(null,'',path);
   const demo=$('.phEnd a[target]');if(demo)demo.href='?demo=1'+path;
   $('.phTabs a:first-child').href='#phonics/clip/'+deck;
   $('.phTabs a:nth-child(3)').href=path;
   $('.phTabs a:nth-child(2)').href='#phonics/map/'+currentWord;
   $('.phTabs a:nth-child(4)').href='#phonics/build/'+currentWord;
   play(soundWord,'one',$('.phSoundBox'),null,sample);return
  }
  if(cmd==='test'){
   const v=b.dataset.key,yes=dictionary[v].sounds[dictionary[v].parts.indexOf(refs[focus].g)]===words[soundWord].sounds[soundKey],box=$('.phTest output'),id='s'+focus;
   b.classList.add(yes?'rightAnswer':'wrongAnswer');
   if(yes){
    win(id);$$('[data-ph=test]').forEach(node=>node.disabled=true);
    const a=$('.phSoundBar .phChip.on');if(!$('.phTick',a))a.insertAdjacentHTML('beforeend',tick(id));
    box.innerHTML='✓ '+v+showMS(dictionary[v].bm);play(v,'word',b,b)
   }else{box.innerHTML='Try again.'+showMS('Lihat ejaan berwarna.');play(soundWord,'one',root,null,soundKey)}
   return
  }
  stopVoice();
  if(cmd==='guide')teacher();
  if(cmd==='bank')bank();
  if(cmd==='paper')papers();
  if(cmd==='print-one')printOne();
  if(cmd==='ref')dialog('Map of the Book · Page vii','<div class="phBook">'+bookImg('vii')+'<div class="row"><a class="lite" href="#page/vii">Page vii activities</a>'+link('sounds/'+focus,'Sound map')+'</div></div>','guidebox')
 }
 document.addEventListener('click',e=>{
  const b=e.target.closest('button[data-ph]');if(b&&!b.disabled)click(b);
  if(e.target.closest('.phBank a,.phBook a,.phGuide a')&&modal.open)modal.close()
 });
 return {render,card,rewards,read,silence}
})();
