'use strict';
// The songs are ordinary outbound links. All word videos are original MP4s with spoken vocabulary.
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
 const groups=[['all','All'],['move','Move'],['animals','Animals'],['outside','Outdoors']];
 const glossary={bus:'bas',yellow:'kuning',wheel:'roda',head:'kepala',knees:'lutut',toes:'jari kaki',cow:'lembu',bell:'loceng',grass:'rumput',shark:'jerung',tail:'ekor',fish:'ikan',star:'bintang',moon:'bulan',night:'malam',ducks:'itik',five:'lima',water:'air',happy:'gembira',sun:'matahari',face:'muka',rain:'hujan',umbrella:'payung',duck:'itik',hand:'tangan',one:'satu',fingers:'jari tangan',spider:'labah-labah',web:'sarang',down:'ke bawah',dog:'anjing',ears:'telinga',ball:'bola',boat:'sampan',bear:'beruang'};
 let filter='all',bm=true,item=null,round=0,finished=false;
 const num=n=>String(n).padStart(2,'0'),sum=()=>Object.keys(saved.rhymes).length;
 const read=raw=>Object.fromEntries(songs.filter(s=>raw?.[s.id]===1).map(s=>[s.id,1]));
 const external='<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.7" aria-hidden="true"><path d="M5 19 19 5M7 5h12v12"/></svg>';
 const logo='<svg width="23" height="17" viewBox="0 0 26 19" aria-hidden="true"><rect x="0" y="0" width="26" height="19" rx="5" fill="#e10c28"/><path d="M10 5l8 4.5-8 4.5z" fill="#fff"/></svg>';
 const url=s=>'https://www.youtube.com/watch?v='+s.video;
 const link=(s,content,cl='')=>'<a class="nrWatch '+cl+'" aria-label="Watch '+esc(s.title)+' on YouTube (opens in a new tab)" href="'+url(s)+'" target="_blank" rel="noopener noreferrer external">'+content+'</a>';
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
  const checked=saved.rhymes[s.id];
  return '<article data-group="'+s.group+'" class="nrCard">'+
   link(s,'<img width="576" height="324" src="'+poster(s)+'" alt="" '+(s.i>5?'loading="lazy"':'')+'><span class="nrNumber">'+num(s.i+1)+'</span><span class="nrYT">'+logo+' YouTube '+external+'</span>','nrPicture')+
   '<div class="nrInfo"><h2>'+esc(s.title)+'</h2><p>'+esc(s.channel)+'</p>'+
   '<a class="nrPractise" href="'+base(s)+'" aria-label="Word video and quiz for '+esc(s.title)+(checked?', complete':'')+'">'+(checked?icon('check')+'Practise again':icon('play')+'Word video & quiz')+' <span aria-hidden="true">›</span></a></div></article>'
 }
 function choose(key){
  if(!groups.some(([k])=>k===key))key='all';
  filter=key;
  $$('[data-nr=filter]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.key===key));
  $$('.nrCard').forEach(el=>el.hidden=key!=='all'&&key!==el.dataset.group);
  $('.nrFound').textContent=$$('.nrCard:not([hidden])').length+' songs'
 }
 function gallery(){
  return '<section class="nrHeading"><div class="nrIntro"><div class="nrTitle"><span class="nrNote">'+icon('music')+'</span><h1>Nursery Rhymes</h1></div><div class="tags">'+tags('LSA')+'</div></div>'+headerTools()+'</section>'+
   '<div class="nrFilters"><div class="nrCats" role="group" aria-label="Choose a topic">'+groups.map(([k,name])=>button('filter',name+' <small>'+songs.filter(s=>k==='all'||k===s.group).length+'</small>','nrChip','data-key="'+k+'"')).join('')+'</div>'+
   '<span class="nrFound" role="status"></span>'+count()+'</div>'+
   '<p class="nrLead">Tap a picture to watch on YouTube. Try the word video and quiz here.'+sub('Tekan gambar untuk menonton lagu di YouTube. Cuba video kosa kata dan kuiz di sini.')+'</p>'+
   '<div class="nrGrid">'+songs.map(card).join('')+'</div>'
 }
 function lesson(s){
  const next=songs[(s.i+1)%songs.length];
  return '<div class="nrBack"><a href="#nursery" class="lite">'+icon('grid')+'All 12 songs</a>'+headerTools()+'</div>'+
    '<div class="nrLessonTitle"><h1>'+esc(s.title)+'</h1><div class="tags">'+tags('LSA')+'</div></div>'+
    '<div class="nrLesson"><div class="nrScreen"><div class="nrPlayer"><video id="wordMovie" playsinline preload="none" poster="'+poster(s)+'" aria-label="Listen and repeat. '+esc(s.words.join(', '))+'. '+esc(s.action)+'"><source src="rhymes/'+s.id+'.mp4?v=words2" type="video/mp4"></video>'+button('start','<span>'+icon('play')+'Play</span>','nrStart','aria-label="Play word video"')+'</div>'+
    '<p id="nrError" hidden role="alert">Video unavailable. Use the picture and tap the three words below.</p>'+
    '<div class="nrMovLabel"><strong>Word video</strong><span>12 s · Listen and repeat</span></div>'+
    '<div class="nrAction">'+s.action+sub(s.ms)+'</div>'+
    '<div class="nrSongLink"><div><strong>Full song</strong><p>'+s.channel+'</p></div>'+link(s,logo+'Watch on YouTube '+external,'nrOpen')+'</div></div>'+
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
   '<h3>1 · Watch and move</h3><p>Preview the YouTube song before class. Play it in the new tab with adult supervision. Pause the song before you return to this tab.</p>'+
   '<h3>2 · Watch and say</h3><p>Play the word video. Pupils hear one word every four seconds. Pause for the class to repeat it. Tap any word to hear it again.</p>'+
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

 function playing(){return $('#wordMovie')?.paused===false}
 window.addEventListener('pagehide',pause);
 function pause(){const video=document.getElementById('wordMovie');if(video&&!video.paused)video.pause()}
 document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
 document.addEventListener('click',e=>{
  const yt=e.target.closest('.nrWatch');
  if(yt){pause();stopVoice();if(musicOn){musicOn=false;musicUI();manageMusic()}return}
  const b=e.target.closest('button[data-nr]');if(!b||b.disabled)return;
  switch(b.dataset.nr){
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
