'use strict';
// The songs are optional outbound links. Word videos use the app’s spoken vocabulary.
// Three key words and two independent checks per topic, with separate progress.
const NR=(()=>{
 const songs=[
  ['bus','The Wheels on the Bus','oLnd4G7dsHg','move','bus yellow wheel',
   'Turn an imaginary steering wheel.','Pusing stereng sambil berlakon memandu.',
   'What colour is the bus?','yellow','blue','What goes round?','wheel','window',
   'Let one pupil drive an imaginary school bus while a partner points to a wheel. Swap roles.'],
  ['body','Head, Shoulders, Knees and Toes','ZanHgPprl-0','move','head knees toes',
   'Touch the spot with the arrow.','Sentuh anggota badan yang ditunjukkan oleh anak panah.',
   'Where do you wear a hat?','head','knees','What is inside your shoes?','toes','ears',
   'Pause on each arrow. Ask pupils to point to the same body part on themselves or on the screen.'],
  ['farm','Old MacDonald Had a Farm','_6HzoUcx3eo','animals','cow bell grass',
   'Point to the bell on the cow.','Tunjuk loceng pada leher lembu.',
   'Which animal is here?','cow','cat','What does the cow eat?','grass','cake',
   'Model a cow sound and invite pupils to name the animal. Ask a partner to point to something green.'],
  ['shark','Baby Shark Dance','XqZsoesa55w','animals','shark tail fish',
   'Move your hands like a swimming fish.','Gerakkan tangan seperti ikan berenang.',
   'Which animal has a tail fin?','shark','duck','What moves at the back?','tail','nose',
   'Trace the path of the large shark with a finger. Ask pupils to find a small fish and show the difference in size.'],
  ['star','Twinkle, Twinkle, Little Star','yCjJyiqpAuU','outside','star moon night',
   'Find the moon. Make a star with your hands.','Cari bulan. Bentukkan bintang dengan tangan.',
   'What has five points?','star','moon','When is the sky dark?','night','day',
   'Ask a pupil to count the points on the star. Have a partner trace the curve of the moon in the air.'],
  ['ducks','Five Little Ducks','pZw9veQ76fo','animals','ducks five water',
   'Count the ducks on the pond.','Kira anak itik di kolam.',
   'How many ducks do you see?','five','two','Where are the ducks swimming?','water','grass',
   'Freeze the pond scene. Count the back row first, then the front row. Invite pupils to show the total on one hand.'],
  ['happy','If You’re Happy','l4WNrvVjiTw','move','happy sun face',
   'Give a friend a big smile.','Senyum lebar kepada rakan.',
   'How does the sun feel?','happy','sad','What is smiling in the sky?','sun','moon',
   'Show a happy face and a sad face. Ask pupils to copy the one in the word video. Let a pupil lead the next turn.'],
  ['rain','Rain, Rain, Go Away','LFrKYjrIDs8','outside','rain umbrella duck',
   'Pretend to open an umbrella.','Buat gaya membuka payung.',
   'What falls from the cloud?','rain','sand','What keeps you dry?','umbrella','ball',
   'Wiggle your fingers to show rain. Invite pupils to shelter under an imaginary umbrella and name the object.'],
  ['finger','One Little Finger','eBVqcTEC3zQ','move','hand one fingers',
   'Point up with one finger.','Tunjuk ke atas dengan satu jari.',
   'How many fingers point up?','one','five','Where are your fingers?','hand','foot',
   'Model one raised finger. Point to a classroom object and let a partner follow. Invite pupils to exchange roles.'],
  ['spider','The Itsy Bitsy Spider','9SATf5vDf4M','outside','spider web down',
   'Follow the spider with your finger.','Ikut pergerakan labah-labah dengan jari.',
   'Which animal is hanging here?','spider','cow','What does a spider make?','web','nest',
   'Hold a finger high and slowly lower it. Say “down”. Ask a partner to find the web in the corner.'],
  ['dog','BINGO','9mmF8zOlh_g','animals','dog ears ball',
   'Point to the dog’s ears.','Tunjuk telinga anak anjing.',
   'Which pet can you see?','dog','bird','What bounces on the grass?','ball','book',
   'Ask pupils to name the pet. Invite a partner to mime throwing a ball, then spell the name BINGO together.'],
  ['boat','Row, Row, Row Your Boat','7otAJa3jui8','outside','boat bear water',
   'Pretend to row a boat.','Buat gaya mendayung sampan.',
   'What floats on the water?','boat','bus','Who is rowing?','bear','cat',
   'Let pairs sit side by side and mime rowing together. Stop and ask one pupil to name the animal and the other to name the vehicle.']
 ].map(([id,title,video,group,words,action,ms,q1,a1,b1,q2,a2,b2,cue],i)=>({
   id,title,video,group,words:words.split(' '),action,ms,cue,i,questions:[[q1,a1,b1],[q2,a2,b2]],
   channel:id==='shark'?'Pinkfong':id==='bus'?'CoComelon · School version':'Super Simple Songs'
 }));
 const find=id=>songs.find(s=>s.id===id);
 const groups=[['all','All'],['move','Move'],['animals','Animals'],['outside','Outdoors'],['mine','My videos']];
 const glossary={bus:'bas',yellow:'kuning',wheel:'roda',head:'kepala',knees:'lutut',toes:'jari kaki',cow:'lembu',bell:'loceng',grass:'rumput',shark:'jerung',tail:'ekor',fish:'ikan',star:'bintang',moon:'bulan',night:'malam',ducks:'itik',five:'lima',water:'air',happy:'gembira',sun:'matahari',face:'muka',rain:'hujan',umbrella:'payung',duck:'itik',hand:'tangan',one:'satu',fingers:'jari tangan',spider:'labah-labah',web:'sarang',down:'ke bawah',dog:'anjing',ears:'telinga',ball:'bola',boat:'sampan',bear:'beruang'};
 let filter='all',bm=true,item=null,round=0,finished=false;
 const num=n=>String(n).padStart(2,'0'),sum=()=>Object.keys(saved.rhymes).length;
 const read=raw=>Object.fromEntries(songs.filter(s=>raw?.[s.id]===1).map(s=>[s.id,1]));
 const external='<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.7" aria-hidden="true"><path d="M5 19 19 5M7 5h12v12"/></svg>';
 const logo='<svg width="23" height="17" viewBox="0 0 26 19" aria-hidden="true"><rect x="0" y="0" width="26" height="19" rx="5" fill="#e10c28"/><path d="M10 5l8 4.5-8 4.5z" fill="#fff"/></svg>';
 const url=s=>'https://www.youtube.com/watch?v='+s.video;
 const link=(s,content,cl='')=>'<a class="nrWatch '+cl+'" aria-label="Watch '+esc(s.title)+' on YouTube (leaves this app)" href="'+url(s)+'" rel="noreferrer external">'+content+'</a>';
 const sub=t=>'<span class="nrBM" lang="ms">'+esc(t)+'</span>';
 const button=(a,t,cl='',extra='')=>'<button type="button" class="'+cl+'" data-nr="'+a+'" '+extra+'>'+t+'</button>';
 const base=s=>'#nursery/'+s.id;
 const poster=s=>'rhymes/'+s.id+'.webp';
 const count=()=>'<div class="nrCount" aria-live="polite">'+icon('star')+'<strong>'+sum()+' / '+songs.length+'</strong>'+progressRow(sum()/songs.length,'Word activities completed')+'</div>';
 const rewards=()=>'<section class="nrRewards"><a href="#nursery">Nursery Rhymes · Word activities →</a>'+count()+'</section>';
 const classLink=()=>demoMode?'':'<a href="?demo=1#nursery'+(item?'/'+item.id:'')+'" rel="noopener" target="_blank" class="lite">Class demo '+external+'</a>';
 function headerTools(){
  return '<div class="nrTools">'+button('guide',icon('book')+'Teacher guide','lite nrGuideBtn')+button('bm','BM','lite nrLang','aria-pressed="'+bm+'"')+'</div>'
 }
 function card(s){
  const checked=saved.rhymes[s.id],mine=local.has(s.id);
  return '<article data-topic="'+s.id+'" data-group="'+s.group+'" class="nrCard">'+
   playButton(s,'<img width="576" height="324" src="'+poster(s)+'" alt="" '+(s.i>5?'loading="lazy"':'')+'><span class="nrNumber">'+num(s.i+1)+'</span><span class="nrBadge">'+icon('play')+kind(s)+'</span>','nrPicture'+(mine?' nrMine':''))+
   '<div class="nrInfo"><h2>'+esc(s.title)+'</h2><p>'+s.words.join(' · ')+'</p>'+
   '<a class="nrPractise" href="'+base(s)+'" aria-label="Word video and quiz for '+esc(s.title)+(checked?', complete':'')+'">'+(checked?icon('check')+'Practise again':icon('book')+'Word video &amp; quiz')+' <span aria-hidden="true">›</span></a></div></article>'
 }
 function choose(key){
  if(!groups.some(([k])=>k===key)||key==='mine'&&!local.size)key='all';
  filter=key;
  $$('[data-nr=filter]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.key===key));
  $$('.nrCard').forEach(el=>el.hidden=!visible(find(el.dataset.topic)));
  const n=songs.filter(visible).length;
  $('.nrFound').textContent=n+(n===1?' video':' videos');
  $('[data-nr=all]').innerHTML=icon('play')+(n===1?'Play video':'Play all')+' ('+n+')'
 }
 function gallery(){
  return '<section class="nrHeading"><div class="nrIntro"><div class="nrTitle"><span class="nrNote">'+icon('music')+'</span><h1>Nursery Rhymes</h1></div><div class="tags">'+tags('LSA')+'</div></div>'+headerTools()+'</section>'+
   '<div class="nrFilters"><div class="nrCats" role="group" aria-label="Choose a topic">'+groups.map(([k,name])=>button('filter',name+' <small>'+(k==='mine'?local.size:songs.filter(s=>k==='all'||k===s.group).length)+'</small>','nrChip','data-key="'+k+'"'+(k==='mine'&&!local.size?' hidden':''))).join('')+'</div>'+
   '<span class="nrFound" role="status"></span>'+count()+'</div>'+
   '<div class="nrStrip"><p class="nrLead">Tap a picture to play here. Add your own song videos for class.'+sub('Tekan gambar untuk tayang video kosa kata. Tambah fail video lagu untuk kelas.')+'</p>'+
   '<div class="nrBar">'+button('all',icon('play')+'Play all','lite nrPrimary')+filesButton()+'</div></div>'+
   '<div class="nrGrid">'+songs.map(card).join('')+'</div>'
 }
 function lesson(s){
  const next=songs[(s.i+1)%songs.length];
  return '<div class="nrBack"><a href="#nursery" class="lite">'+icon('grid')+'All 12 songs</a>'+headerTools()+'</div>'+
    '<div class="nrLessonTitle"><h1>'+esc(s.title)+'</h1><div class="tags">'+tags('LSA')+'</div></div>'+
    '<div class="nrLesson"><div class="nrScreen"><div class="nrPlayer"><video id="wordMovie" playsinline preload="none" poster="'+poster(s)+'" aria-label="Listen and repeat. '+esc(s.words.join(', '))+'. '+esc(s.action)+'"><source src="'+clip(s)+'" type="video/mp4"></video>'+button('start','<span>'+icon('play')+'Play</span>','nrStart','aria-label="Play word video"')+'</div>'+
    '<p id="nrError" hidden role="alert">Video unavailable. Use the picture and tap the three words below.</p>'+
    '<div class="nrMovLabel"><strong>Word video</strong><span>12 s · Listen and repeat</span></div>'+
    '<div class="nrAction">'+s.action+sub(s.ms)+'</div>'+
    songTools(s)+'</div>'+
    '<div class="nrTasks"><h2>'+icon('sound')+'Listen and say</h2>'+sub('Tekan setiap perkataan dan ikut sebut.')+
    '<div class="nrVocab">'+s.words.map(w=>button('hear','<strong>'+w+'</strong>'+sub(glossary[w]),'nrV','data-word="'+w+'" aria-label="Listen to '+w+'"')).join('')+'</div>'+
    '<div class="nrQuiz"></div></div></div>'+
    '<div class="nrNav">'+count()+'<a href="'+base(next)+'" class="lite">Next song →</a></div>'
 }
 function question(){
  const [q,a,b]=item.questions[round];
  $('.nrQuiz').innerHTML='<div class="nrQuizTop"><h2>Quick quiz</h2><b>'+(round+1)+' / 2</b></div>'+
    '<p class="nrQuestion" tabindex="-1">'+esc(q)+'</p>'+sub('Lihat video pendek. Pilih jawapan yang betul.')+
    '<div class="nrOptions">'+shuffle([a,b]).map(w=>button('pick',w,'nrAnswer','data-value="'+w+'"')).join('')+'</div><div class="nrReply" role="status"></div>'
 }
 function answer(b){
  if(finished||b.disabled)return;
  const correct=item.questions[round][1],out=$('.nrReply');
  if(b.dataset.value!==correct){
   b.classList.add('nrMiss');out.innerHTML='Try again.'+sub('Cuba lagi. Tekan perkataan biru untuk mendengar sebutan.');return
  }
  $$('.nrAnswer').forEach(el=>el.disabled=true);
  b.classList.add('nrRight');b.insertAdjacentHTML('afterbegin',icon('check'));
  speak(correct);
  if(round===0){
   out.innerHTML='<div>Well done!</div>'+button('more','Next →','lite');$('[data-nr=more]').focus({preventScroll:true});return
  }
  finished=true;refreshSaved();saved.rhymes[item.id]=1;save();
  $('.nrCount').outerHTML=count();
  out.innerHTML='<div>'+icon('star')+' Both correct!</div>'+button('retry','Try again','lite');$('[data-nr=retry]').focus({preventScroll:true})
 }
 function guide(){
  pause();stopVoice();
  const s=item||songs[0];
  dialog('Teacher guide · Nursery Rhymes','<article class="helptext nrGuide" lang="en"><h2>'+esc(s.title)+'</h2>'+
   '<p><b>Learning goal</b> · Name two things or actions in the picture and respond to one classroom instruction.</p>'+
   '<h3>1 · Watch and move</h3><p>Tap a picture to play a short word video here. To use full songs, choose <b>Add videos</b> in the gallery. Select your own authorised files, check the titles and press <b>Use &amp; play</b>. Files stay on your device. Select them again after a reload or in a new tab.</p>'+
   '<h3>2 · Watch and say</h3><p>Choose <b>Play all</b> to play the current group in order. Choose <b>My videos</b> in the topic list to show only your files. Turn on <b>Repeat</b> to practise one video. In <b>Word video &amp; quiz</b>, pupils hear one word every four seconds. Pause for an echo or tap a word to hear it again.</p>'+
   '<p class="nrTip">'+esc(s.cue)+'</p>'+
   '<h3>3 · Check understanding</h3><p>Read each question aloud and accept pointing first. Let partners take turns to choose an answer. Hide the Malay hints with BM when pupils are ready.</p>'+
   '<p>Both answers must be correct to complete a topic. Only the quiz counts. Progress is separate from textbook stars and Phonics. Use Class demo for group practice.</p>'+
   '<div class="row">'+(!item?'<a class="lite" href="'+base(s)+'">Try the first topic</a>':'')+classLink()+'</div></article>','guidebox')
 }
 function render(slug){
  item=find(slug)||null;round=0;finished=false;
  nav('nursery');document.title=(item?item.title+' · ':'')+'Nursery Rhymes · My English Buddy Year 1';
  app.innerHTML='<div class="wrap nr" data-bm="'+bm+'">'+(item?lesson(item):gallery())+
    '<div class="nrEnd"><a class="lite" href="#songs">'+icon('music')+'Textbook songs</a>'+classLink()+'</div></div>';
  if(!item){choose(filter);return}
  question();
  const video=$('#wordMovie');
  const start=$('.nrStart');
  const failed=()=>{if(video.isConnected){$('#nrError').hidden=false;start.hidden=true;video.controls=true}};
  video.querySelector('source').addEventListener('error',failed);
  video.addEventListener('error',failed);
  start.addEventListener('click',()=>{
   if(!video.paused)return;
   video.controls=true;start.hidden=true;video.focus({preventScroll:true});
   video.play().catch(err=>{if(err.name!=='AbortError')failed()})
  });
  video.addEventListener('play',()=>{
   if(!video.isConnected||document.hidden){video.pause();return}
   stopVoice();start.hidden=true;video.controls=true;
  });
  video.addEventListener('pause',manageMusic);
  video.addEventListener('ended',()=>{
   manageMusic();
   if(!video.isConnected)return;
   start.innerHTML='<span>'+icon('undo')+'Replay</span>';
   start.setAttribute('aria-label','Replay word video');
   start.hidden=false;video.controls=false;
   if(document.activeElement===video)start.focus({preventScroll:true})
  });
 }

// Suggest a topic only when one recognisable title is present. The teacher confirms it.
function matchLocal(filename){
 if(typeof filename!=='string')return '';
 const name=filename.split(/[\\/]/).pop().normalize('NFKD')
  .replace(/\.(?:mp4|m4v|mov|webm|og[gv]|mkv|avi|3gpp?|mpeg|mpg)$/i,'')
  .replace(/([a-z])([A-Z])|([0-9])([A-Za-z])/g,'$1$3 $2$4')
  .replace(/([a-zA-Z])([0-9])/g,'$1 $2')
  .toLowerCase().replace(/[’'\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
 if(!name||/\b(?:medley|compilations?|collection|mix|mash ?up|playlist|more(?: nursery)? (?:songs|rhymes)|non ?stop)\b/.test(name))return '';
 const titles={
  bus:/\b(?:the ?)?wheels? ?on ?(?:the ?)?bus\b/,
  body:/\bhead ?shoulders? ?(?:and ?)?knees? ?(?:and ?)?toes?\b/,
  farm:/\bold ?ma?c ?donalds?(?:had ?a ?farm)?\b/,
  shark:/\bbaby ?shark(?:dance)?\b/,
  star:/\btwinkle ?(?:twinkle ?)?little ?star\b/,
  ducks:/\b(?:five|5) ?little ?ducks?\b/,
  happy:/\bif ?you ?(?:re ?|are ?)?happy\b/,
  rain:/\brain ?(?:rain ?)?go ?away\b/,
  finger:/\b(?:one|1) ?little ?fingers?\b/,
  spider:/\b(?:the ?)?(?:itsy ?bitsy|in[cs]y ?win[cs]y|een[cs]y ?ween[cs]y) ?spider\b/,
  dog:/\bb ?i ?n ?g ?o\b/,
  boat:/\brow ?(?:row ?){0,2}your ?boat\b/
 };
 const stem=name.replace(/^(?:(?:track|video|song|no) ?)?\d+ +/,'')
  .replace(/(?: (?:v|ver|version|copy)? ?\d+| (?:hd|copy))+$/,'');
 if(Object.keys(titles).includes(stem))return stem;
 const hits=Object.keys(titles).filter(id=>titles[id].test(name));
 if(hits.length!==1)return '';
 // BINGO by itself is also used for unrelated classroom games.
 if(hits[0]==='dog'&&stem!=='bingo'&&!/\b(?:song|songs|dog|rhyme|rhymes|nursery|farmer|b i n g o)\b/.test(stem))return '';
 return hits[0];
}

 // Selected files belong to this tab. Never put them in saved progress or send them over the network.
 const local=new Map();
 const clip=s=>'rhymes/'+s.id+'.mp4?v=words2';
 const visible=s=>filter==='all'||(filter==='mine'?local.has(s.id):s.group===filter);
 const kind=s=>local.has(s.id)?'My video':'Word video';
 const choices=(list,current)=>list.map(s=>'<option value="'+s.id+'" '+(s.id===current?'selected':'')+'>'+num(s.i+1)+' · '+esc(s.title)+'</option>').join('');
 const playButton=(s,content,cls)=>button('watch',content,cls,'data-id="'+s.id+'" aria-label="Play '+kind(s).toLowerCase()+' for '+esc(s.title)+' here"');
 const filesButton=()=>button('files',icon('grid')+(local.size?'Manage videos':'Add videos'),'lite nrAdd');
 function songTools(s){
  return '<div class="nrPersonal">'+(local.has(s.id)?playButton(s,icon('play')+'Play my video','lite nrPrimary'):'')+
   button('files',local.has(s.id)?'Manage videos':'+ Add my video','lite','data-id="'+s.id+'"')+
   '<details class="nrSongLink"><summary>External song link</summary><p>'+s.channel+' · Leaves this app</p>'+link(s,logo+'YouTube '+external,'nrOpen')+'</details></div>'
 }
 function refreshLocal(){
  if($('.nrGrid')){
   $('.nrAdd').outerHTML=filesButton();
   const mine=$('[data-key=mine]');mine.hidden=!local.size;$('small',mine).textContent=local.size;
   sync()
  }else if(item&&$('.nrPersonal'))$('.nrPersonal').outerHTML=songTools(item)
 }
 function fileManager(id){
  pause();stopVoice();
  const one=find(id);
  dialog('My videos','<div class="nrManager" data-bm="'+bm+'">'+
   (one?'<h3>'+esc(one.title)+'</h3>':'')+
   '<p>Choose '+(one?'a video':'one or more videos')+' you can use in class. MP4 works best.'+
   sub(one?'Pilih satu fail video dari peranti.':'Pilih beberapa video sekali gus dan semak padanan tajuk.')+'</p>'+
   '<p class="nrPrivate">Only in this tab. Nothing is uploaded. Reloading clears your choices.'+
   sub('Fail kekal pada peranti. Pilih semula selepas memuat semula laman.')+'</p>'+
   '<input type="file" id="nrFiles" accept="video/*,.mp4,.webm,.m4v,.mov" '+(one?'':'multiple')+' hidden>'+
   '<button type="button" class="lite nrPrimary" id="nrBrowse">+ Choose '+(one?'video':'videos')+'</button>'+
   '<div id="nrPair"></div><div id="nrAttached"></div></div>','nrFileBox');
  modal.scrollTop=0;
  const picker=$('#nrFiles'),pair=$('#nrPair'),attached=$('#nrAttached');
  $('#nrBrowse').onclick=()=>picker.click();
  function showFiles(){
   const list=songs.filter(s=>local.has(s.id)&&(!one||s===one));
   attached.innerHTML=list.length?'<h3>Ready to play</h3>'+list.map(s=>'<div class="nrFileRow"><div>'+esc(s.title)+'<small>'+esc(local.get(s.id).name)+'</small></div>'+
     '<button type="button" class="lite" data-forget="'+s.id+'" aria-label="Remove '+esc(s.title)+' from this tab">Remove</button></div>').join(''):''
  }
  showFiles();
  attached.onclick=e=>{
   const control=e.target.closest('[data-forget]');if(!control)return;
   local.delete(control.dataset.forget);refreshLocal();showFiles();pair.onchange?.()
  };
  picker.onchange=()=>{
   const files=[...picker.files];if(!files.length)return;
   const valid=f=>f.size>0&&(/^video\//.test(f.type)||(!f.type&&/\.(mp4|webm|m4v|mov)$/i.test(f.name)));
   pair.innerHTML='<h3>Check the titles</h3>'+files.map((f,i)=>'<label class="nrFileRow"><span>'+esc(f.name)+'</span>'+
    (valid(f)?'<select data-index="'+i+'"><option value="">Skip this file</option>'+choices(one?[one]:songs,one?.id||matchLocal(f.name))+'</select>':'<strong>Choose a video file.</strong>')+'</label>').join('')+
    '<div class="nrApply"><p id="nrMatchNote" role="status"></p><div class="nrBar"><button type="button" id="nrUse" class="lite">Use videos</button><button type="button" id="nrUsePlay" class="lite nrPrimary">'+icon('play')+'Use &amp; play</button></div></div>';
   const entries=()=>$$('select',pair).filter(sel=>sel.value);
   const check=()=>{
    const ids=entries().map(sel=>sel.value),copies=new Set(ids).size!==ids.length;
    $('#nrUse').disabled=$('#nrUsePlay').disabled=copies||!ids.length;
    $('#nrMatchNote').textContent=copies?'Choose a different title for each video or skip a file.':
     !ids.length?'Choose a title for each video you want to use.':ids.length+' of '+files.length+' selected.'+(ids.some(k=>local.has(k))?' This will replace the matching videos in this tab.':'');
    return !copies&&ids.length>0
   };
   pair.onchange=check;check();
   const apply=play=>{
    if(!check())return;
    const selected=entries().map(sel=>{local.set(sel.value,files[+sel.dataset.index]);return find(sel.value)});
    picker.value='';pair.onchange=null;refreshLocal();
    if(play)cinema(selected,0,true);
    else{modal.close();toast(selected.length===1?'Your video is ready.':'Your videos are ready.')}
   };
   $('#nrUse').onclick=()=>apply(false);$('#nrUsePlay').onclick=()=>apply(true);
   $('select',pair)?.focus({preventScroll:true})
  }
 }
 let screen=null;
 function playing(){return !!screen||$('#wordMovie')?.paused===false}
 function release(){
  if(!screen)return;
  const {v,url}=screen;screen=null;
  v.onended=v.onerror=v.onplay=v.ontimeupdate=null;
  v.pause();v.removeAttribute('src');v.load();
  if(url)URL.revokeObjectURL(url);
  manageMusic()
 }
 function cinema(list,index,auto){
  if(index<0||!list.length)return;
  pause();release();stopVoice();
  dialog('Nursery Rhymes',
   '<div class="nrStage">'+
    '<video controls playsinline tabindex="0" id="nrMovie"></video>'+
    '<div class="nrProblem" role="status" hidden></div>'+
    '<div class="nrControls"><div class="nrBar">'+
     '<button type="button" class="lite" id="nrPrev" aria-label="Previous video">‹</button>'+
     '<select aria-label="Choose video" id="nrJump">'+choices(list,list[index].id)+'</select>'+
     '<button type="button" class="lite" id="nrNext" aria-label="Next video">›</button></div>'+
     '<div class="nrBar nrModes"><span id="nrKind" aria-live="polite"></span>'+
     (list.length>1?'<label><input id="nrAuto" type="checkbox" '+(auto?'checked':'')+'> Auto-next</label>':'')+
     '<label><input id="nrLoop" type="checkbox"> Repeat</label>'+
     '<a class="lite" id="nrPractiseNow">'+icon('book')+'Practise</a></div></div></div>','nrCinema');
  modal.scrollTop=0;
  const v=$('#nrMovie'),jump=$('#nrJump'),advance=$('#nrAuto'),repeat=$('#nrLoop'),issue=$('.nrProblem');
  const state=screen={v,url:null};manageMusic();
  v.focus({preventScroll:true});
  const live=()=>screen===state&&modal.open&&v.isConnected;
  function load(i,wordOnly=false){
   if(!live()||i<0||i>=list.length)return;
   index=i;const s=list[i],file=!wordOnly&&local.get(s.id);
   const title=file?'My video':'Word video · 12 s';
   const previous=state.url;
   const request=state.request={};
   state.url=file?URL.createObjectURL(file):null;
   v.poster=poster(s);v.setAttribute('aria-label',s.title+' · '+title);
   // Keep the current word readable even when the browser's controls cover the picture.
   const heading=$('#dialogTitle');
   heading.textContent=s.title;v.ontimeupdate=null;
   heading.classList.toggle('nrSay',!file);
   if(!file){
    heading.innerHTML=s.words.map(w=>'<span>'+esc(w)+'</span>').join('');
    const cues=[...heading.children];
    let current=-1;
    v.ontimeupdate=()=>{
     const slot=Math.min(2,Math.floor(v.currentTime/4));
     if(slot===current)return;
     current=slot;cues.forEach((el,k)=>el.classList.toggle('nrSpoken',k===slot))
    };
    cues[0].className='nrSpoken'
   }
   $('#nrKind').textContent=(i+1)+' / '+list.length+' · '+title;
   $('#nrPractiseNow').href=base(s);jump.value=s.id;
   $('#nrPrev').disabled=i===0;$('#nrNext').disabled=i===list.length-1;
   issue.hidden=true;issue.replaceChildren();
   const fail=()=>{
    if(!live()||state.request!==request||!issue.hidden)return;
    issue.hidden=false;
    issue.textContent=file?'This file cannot play here. Try another video in MP4 format. ':'Video unavailable. Choose Practise to see the picture and words.';
    if(file){
     const alt=document.createElement('button');alt.type='button';alt.className='lite';alt.textContent='Play word video';
     alt.onclick=()=>load(i,true);issue.append(alt)
    }
   };
   v.onerror=fail;v.src=state.url||clip(s);
   if(previous)URL.revokeObjectURL(previous);
   v.play().catch(err=>{
    if(!live()||state.request!==request||err.name==='AbortError')return;
    if(err.name==='NotAllowedError'){issue.textContent='Press Play on the video to start.';issue.hidden=false}
    else fail()
   })
  }
  v.onplay=()=>{if(!live()||document.hidden)v.pause();else issue.hidden=true};
  v.onended=()=>{if(live()&&!document.hidden&&advance?.checked&&!v.loop&&index+1<list.length)load(index+1)};
  jump.onchange=()=>load(jump.selectedIndex);
  $('#nrPrev').onclick=()=>load(index-1);$('#nrNext').onclick=()=>load(index+1);
  repeat.onchange=()=>{v.loop=repeat.checked;if(v.loop){if(advance)advance.checked=false;if(v.ended)load(index)}};
  if(advance)advance.onchange=()=>{if(advance.checked)repeat.checked=v.loop=false};
  load(index)
 }
 function pause(){screen?.v.pause();$('#wordMovie')?.pause()}
 document.addEventListener('close',e=>{
  if(e.target!==modal||modal.open)return;
  release();
  if(modal.matches('.nrCinema,.nrFileBox'))modal.replaceChildren()
 },true);
 window.addEventListener('pagehide',pause);

 document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
 document.addEventListener('click',e=>{
  const yt=e.target.closest('.nrWatch');
  if(yt){pause();stopVoice();if(musicOn){musicOn=false;musicUI();manageMusic()}return}
  const b=e.target.closest('button[data-nr]');if(!b||b.disabled)return;
  switch(b.dataset.nr){
   case 'watch':{
    const s=find(b.dataset.id),list=item?[item]:songs.filter(visible);
    cinema(list,list.indexOf(s),false);break
   }
   case 'all':cinema(songs.filter(visible),0,true);break;
   case 'files':fileManager(b.dataset.id);break;
   case 'filter':choose(b.dataset.key);break;
   case 'guide':guide();break;
   case 'bm':bm=!bm;$('.nr').dataset.bm=bm;b.setAttribute('aria-pressed',bm);break;
   case 'hear':pause();speak(b.dataset.word,1,b);break;
   case 'pick':pause();stopVoice();answer(b);break;
   case 'more':round=1;question();$('.nrQuestion').focus({preventScroll:true});break;
   case 'retry':round=0;finished=false;question();$('.nrQuestion').focus({preventScroll:true});break;
  }
 });
 function sync(){
  const meter=$('.nrCount');if(meter)meter.outerHTML=count();
  if($('.nrGrid')){$('.nrGrid').innerHTML=songs.map(card).join('');choose(filter)}
 }
 return {render,pause,playing,rewards,read,sync};
})();
