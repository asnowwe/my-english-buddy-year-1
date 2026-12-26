'use strict';
let easyMode=true,exploring=true;
const songFor=id=>tracks[({23:22,67:66,89:88})[id]||id];
const songPages=n=>[22,66,88].includes(+n)?'Pages '+n+'–'+(+n+1):'Page '+n;
const allPdf='handouts/My_English_Buddy_Year_1.pdf?v=4';
const sheetLink=(id,title='Print Handout (PDF)')=>`<a class="lite print" href="${id?'handouts/'+id+'.pdf?v=4':allPdf}" target="_blank" rel="noopener" title="Open the printable A4 handout">${icon('printer')}${title}</a>`;
function selection(page){
 if(classOn){page.tasks=page.class;return classBook[page.id].title}
 if(exploring){page.tasks=page.explore;return pictureLessons[page.id].title}
 page.tasks=easyMode?page.easy:page.more;
 return easyMode?page.simpleName:page.name
}
const lessonPicture=()=>`<img class="easyPic" src="cards/${cueImages[current.cue]}" alt="${esc(current.simpleName)}" draggable="false">`;
function easySkills(task,page=current){
 if(task.type==='echo')return 'LS';
 if(task.type==='quiz')return page.skills.includes('P')?'PR':'R';
 if(task.type==='trace'||task.type==='name')return 'W';
 if(task.type==='draw')return 'A';
 if(task.type==='hunt'||task.type==='spin'||task.type==='act')return 'LS';
 return 'RA'
}
function resourceRow(id){
 const media=songFor(id);
 return `<div class="resourceRow"><div class="modegroup" role="group" aria-label="Practice level">
 ${inOne(id)?'<button data-do="level" data-level="class" aria-pressed="'+classOn+'">Class</button>':''}<button data-do="level" data-level="explore" aria-pressed="${exploring}">Explore</button><button data-do="level" data-level="easy" aria-pressed="${!classOn&&!exploring&&easyMode}">Easy</button><button data-do="level" data-level="more" aria-pressed="${!exploring&&!easyMode}">More</button></div>
 ${hasBank(id)?`<button class="lite bankbutton" data-do="bank">${icon('sound')} ${id==='3'?'1 to 10':'A to Z'}</button>`:''}
 ${media?`<button class="lite film" data-do="${sayTracks[media.p]?'sayFilm':'film'}" data-i="${media.p}">${icon('play')}${sayTracks[media.p]?'Listen & repeat':'Lyric video'}</button>
 <button class="lite audio" data-do="${sayTracks[media.p]?'sayAudio':'audio'}" data-i="${media.p}">${icon('listen')}Audio</button>
 ${sayTracks[media.p]?`<button class="lite" data-do="film" data-i="${media.p}">${icon('music')}Karaoke</button>`:''}`:''}
 ${sheetLink(id)}</div>`
}
function songLibrary(){
 nav('units');
 app.innerHTML=`<div class="wrap pagewrap"><div class="toolbar"><a class="lite" href="#units">${icon('grid')}All units</a>${jump()}</div>
 <div class="section-head"><h2>${rays}Songs & chants</h2></div>
 <p class="introGuide" lang="ms">Tekan <b>Listen & repeat</b> untuk mendengar contoh sebutan. Ikut sebut apabila mikrofon muncul. Pilih <b>Karaoke</b> untuk lirik buku teks. Halaman 104 mempunyai suara untuk semua baris lirik.</p>
 <div class="songGrid">${Object.values(tracks).map(s=>{
  const mode=sayTracks[s.p],pic=mode?'say'+s.p:s.p,title=mode?.title||s.name;
  const data=`data-do="${mode?'sayFilm':'film'}" data-i="${s.p}"`;
  return `<section class="songTile"><button class="coverSong" ${data} aria-label="Play ${esc(title)}"><img src="songs/${pic}.jpg" alt=""><span>${icon('play')}</span></button>
  <div><a class="songRef" href="#page/${s.p}">${songPages(s.p)} · ${mode?mode.words.length+' examples':'Full chant'}</a><h3>${esc(title)}</h3>
  <button class="lite film sayButton" ${data}>${icon('play')}${mode?'Listen & repeat':'Lyric video'}</button>
  <div class="row">${mode?`<button class="lite" data-do="film" data-i="${s.p}" title="${esc(s.name)}">${icon('music')}Karaoke</button>`:''}<button class="lite audio" data-do="${mode?'sayAudio':'audio'}" data-i="${s.p}">${icon('listen')}Audio</button></div>
  ${mode?`<button class="songSub" data-do="film" data-i="${s.p}">${esc(s.name)}</button>`:''}</div></section>`
 }).join('')}</div></div>`;
 document.title='Songs & chants | My English Buddy Year 1'
}
let studio=null;
function closeStudio(){
 const st=studio;if(!st)return;
 studio=null;clearTimeout(st.limit);
 if(st.take&&st.take.state!=='inactive')st.take.stop();
 st.mic?.getTracks().forEach(t=>t.stop());
 st.main.pause();st.voice.pause();st.main.removeAttribute('src');st.main.load();
 if(st.pending)URL.revokeObjectURL(st.pending);
 if(st.url)URL.revokeObjectURL(st.url);manageMusic()
}
function openStudio(n,justAudio=false,practice=false){
 const s=tracks[n];if(!s)return;
 if(rec){toast('Stop recording first.');return}
 closeStudio();stopVoice();bg.pause();
 const backTo=current&&songFor(current.id)===s?current.id:s.p;
 const unit=practice?sayTracks[n]:null,base='songs/'+(unit?'say':'')+s.p,src=base+(justAudio?'.mp3':'.mp4'),name=unit?.title||s.name;
 const other=justAudio?(unit?'sayFilm':'film'):(unit?'sayAudio':'audio');
 dialog(esc(name),`<div class="mediaLesson">
 <div class="screen">${justAudio?`<img src="${base}.jpg" alt=""><audio controls id="track" src="${src}" preload="metadata"></audio>`:`<video id="track" src="${src}" poster="${base}.jpg" preload="metadata" playsinline controls aria-label="${esc(name)} ${unit?'practice':'lyric'} video"></video>`}<div id="countIn" hidden></div></div>
 <div class="mixTools row"><button class="lite" data-do="repeat-line">${icon('undo')}${unit?'Repeat':'Replay line'}</button>
 <button class="lite" data-do="tempo" aria-pressed="false">${icon('slow')}Slow</button>
 ${unit?`<button class="lite" data-do="loopSay" aria-pressed="false">${icon('music')}Loop</button>`:`<button class="lite" data-do="jumpLyrics">${icon('music')}Lyrics</button>`}
 <button class="lite film" data-do="${other}" data-i="${n}">${icon(justAudio?'play':'listen')}${justAudio?'Video':'Audio only'}</button>
 <a class="lite" download="Buddy-Year1-${n}${unit?'-Practice':''}.${justAudio?'mp3':'mp4'}" href="${src}">${icon('download')}${justAudio?'MP3':'MP4'}</a></div>
 <div class="mixInfo" lang="ms"><b>${songPages(s.p)} · ${unit?'Dengar dan ikut sebut':n===104?'Suara berirama':'Karaoke'}</b> &nbsp;${unit?'Ikut sebut selepas setiap contoh. Tekan Loop untuk mengulang contoh pilihan.':n===104?'Dengar contoh, kemudian sebut setiap baris bersama suara panduan.':'Dengar empat contoh sebutan dahulu. Selepas itu, sebut lirik buku mengikut muzik.'}</div>
 ${unit?`<div class="sayList">${unit.words.map((w,i)=>`<button class="sayItem" data-do="sayItem" data-i="${i}">${esc(w)}</button>`).join('')}</div>`:''}
 <div class="mixTools row">
 ${sayTracks[n]?`<button class="lite film" data-do="${unit?'film':'sayFilm'}" data-i="${n}">${icon(unit?'music':'mic')}${unit?'Karaoke · '+esc(s.name):'Listen & repeat'}</button>`:''}
 ${!justAudio&&!unit?`<button id="singRecord" class="lite record" data-do="singRecord">${icon('mic')}Record along</button>
 <button id="singPlay" class="lite" data-do="singPlay" hidden>${icon('play')}My take</button>
 <a class="lite" id="singSave" hidden>${icon('download')}Save voice</a>
 <button class="lite" data-do="openVoice" title="Open a recording made with Save voice">Open recording</button><input id="openTake" type="file" accept="audio/*,.webm,.m4a,.oga" hidden>`:''}
 <a href="${classOn&&current?location.hash:'#page/'+backTo+(current&&location.hash.endsWith('/explore')?'/explore':'')}" class="lite">${icon('book')}Page ${backTo}</a>
 </div>
 ${justAudio||unit?'':`<p id="takeMsg" lang="ms" aria-live="polite">Rakam dengan fon kepala. Tekan Save voice sebelum keluar. Tekan Open recording untuk menggunakan semula rakaman di sini.</p>`}
 </div>`,'filmDialog')
 modal.scrollTop=0;
 const v=$('#track'),voice=new Audio(),st=studio={main:v,voice,s,justAudio,unit,loopIndex:null,take:null,duet:false,speed:1,counting:false};
 v.onended=()=>{endTake(st);voice.pause();st.duet=false;v.volume=1};
 v.onpause=()=>{voice.pause();if(v.paused&&st.take?.state==='recording')endTake(st)}
 v.onplay=()=>{if(st.duet)align(st,true)};
 v.onseeked=()=>{if(st.duet)align(st,!v.paused)};
 v.onratechange=()=>{if(!st.take){voice.playbackRate=v.playbackRate;if(studio===st)$('[data-do=tempo]').ariaPressed=String(v.playbackRate!==1)}};
 v.oncanplay=()=>manageMusic();
 if(!justAudio&&!unit){
  const file=$('#openTake');file.onchange=()=>{
   const clip=file.files[0];if(!clip||studio!==st||st.take)return;
   if(clip.size>20000000){$('#takeMsg').textContent='Pilih rakaman audio di bawah 20 MB.';file.value='';return}
   st.duet=false;v.pause();voice.pause();v.volume=1;
   // Keep the previous take available until the selected audio can be opened.
   if(st.pending)URL.revokeObjectURL(st.pending);
   const candidate=st.pending=URL.createObjectURL(clip);
   $('#singRecord').disabled=true;
   $('#singPlay').hidden=$('#singSave').hidden=true;
   voice.onloadedmetadata=()=>{
    if(studio!==st||st.pending!==candidate)return;
    voice.onloadedmetadata=voice.onerror=null;
    if(st.url)URL.revokeObjectURL(st.url);
    st.url=candidate;st.pending=null;st.offset=s.start-3;
    restoreTake(st);$('#takeMsg').textContent='Tekan My take untuk mendengar rakaman bersama video ini.';
   };
   voice.onerror=()=>{
    if(studio!==st||st.pending!==candidate)return;
    voice.onloadedmetadata=voice.onerror=null;
    URL.revokeObjectURL(candidate);st.pending=null;
    if(st.url)voice.src=st.url;
    restoreTake(st);$('#takeMsg').textContent='Pilih rakaman daripada Save voice untuk video ini.'
   };
   voice.src=candidate;file.value='';
  }
 }
 v.ontimeupdate=()=>{
   if(unit&&studio===st){
    let idx=Math.floor((v.currentTime-3)/6);
    if(st.loopIndex!==null&&idx!==st.loopIndex&&!v.seeking){
     if(v.currentTime>=9+st.loopIndex*6 && v.currentTime<10+st.loopIndex*6){
      idx=st.loopIndex;v.currentTime=3+idx*6
     }else if(idx>=0&&idx<unit.words.length)st.loopIndex=idx;
    }
    $$('.sayItem',modal).forEach((b,i)=>b.setAttribute('aria-current',i===idx?'true':'false'));
   }
   if(st.counting&&studio===st){const t=st.s.start-v.currentTime;$('#countIn').textContent=Math.ceil(t);if(t<=0){st.counting=false;$('#countIn').hidden=true;v.muted=false;$('#takeMsg').textContent='Rakaman sedang berjalan. Sebut lirik mengikut rentak.'}}
   if(st.duet&&v.currentTime>=st.offset&&voice.paused&&!v.paused&&!voice.ended)align(st,true)
 }
 v.play().catch(()=>{if(studio===st)toast('Tap Play to start.')})
}
function align(st,play){
 const {main:v,voice:a}=st;if(!st.duet||!st.url)return;
 if(v.currentTime<st.offset){a.pause();a.currentTime=0;return}
 if(Number.isFinite(a.duration)&&v.currentTime-st.offset>=a.duration){a.pause();return}
 a.currentTime=v.currentTime-st.offset;a.playbackRate=v.playbackRate;
 if(play)a.play().catch(()=>{if(studio===st)$('#takeMsg').textContent='Tekan My take untuk mendengar semula.'})
}
function restoreTake(st){
 $('#singRecord').disabled=false;
 $('#singPlay').hidden=!st.url;
 $('#singSave').hidden=!st.url||$('#singSave').href!==st.url
}
function endTake(st){
 if(!st||!st.take)return;
 if(st.take.state==='recording')st.take.stop();
 st.mic?.getTracks().forEach(t=>t.stop());clearTimeout(st.limit);st.counting=false;
 if(studio===st){$('#countIn').hidden=true;st.main.muted=false;st.main.controls=true}
}
async function singRecord(){
 const st=studio;if(!st||st.justAudio)return;
 const v=st.main,btn=$('#singRecord'),note=$('#takeMsg');
 if(st.take){endTake(st);v.pause();return}
 st.duet=false;v.pause();st.voice.pause();v.volume=1;
 $$('.mixTools button',modal).forEach(b=>b.disabled=true);
 note.textContent='Benarkan mikrofon untuk merakam suara sendiri.';
 let stream;
 try{
  stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true}});
  if(studio!==st||document.hidden||!modal.open){stream.getTracks().forEach(t=>t.stop());throw new Error('Recording cancelled')}
  let parts=[];st.mic=stream;let take=st.take=new MediaRecorder(stream)
  take.ondataavailable=e=>{if(e.data.size)parts.push(e.data)};
  take.onstop=()=>{
   stream.getTracks().forEach(t=>t.stop());if(studio!==st||st.take!==take)return;
   st.take=null;btn.classList.remove('recording');btn.innerHTML=icon('mic')+'Record again';btn.disabled=false;
   $$('.mixTools button').forEach(b=>b.disabled=false);
   if(!parts.length||v.currentTime<=st.s.start){
    restoreTake(st);
    note.textContent='Cuba semula. Mula bercakap selepas kiraan tiga.';return
   }
   if(st.url)URL.revokeObjectURL(st.url);
   st.url=URL.createObjectURL(new Blob(parts,{type:take.mimeType}));st.voice.onloadedmetadata=st.voice.onerror=null;st.voice.src=st.url;
   $('#singSave').download='Buddy-voice-'+st.s.p+(take.mimeType.includes('mp4')?'.m4a':take.mimeType.includes('ogg')?'.ogg':'.webm');
   $('#singSave').href=st.url;$('#singPlay').hidden=$('#singSave').hidden=false;
   note.textContent='Tekan My take untuk memainkan suara bersama video. Save voice menyimpan suara sahaja pada peranti ini.'
  }
  st.speed=1;v.playbackRate=1;v.volume=1;st.offset=st.s.start-3;v.currentTime=st.offset;
  $('[data-do="tempo"]').ariaPressed='false';v.controls=false;v.muted=true;st.counting=true;
  $('#countIn').hidden=false;$('#countIn').textContent='3';
  $('#singPlay').hidden=$('#singSave').hidden=true;
  $$('.mixTools button').forEach(b=>b.disabled=b!==btn);
  btn.disabled=false;btn.classList.add('recording');btn.innerHTML=icon('stop')+'Stop';
  note.textContent='Sedia. Mula selepas kiraan tiga.';take.start(1000);st.limit=setTimeout(()=>endTake(st),(st.s.end-st.offset+6)*1000);await v.play()
 }catch{
  stream?.getTracks().forEach(t=>t.stop());if(studio!==st)return;
  endTake(st);st.take=null;restoreTake(st);btn.classList.remove('recording');btn.innerHTML=icon('mic')+(st.url?'Record again':'Record along');$$('.mixTools button').forEach(b=>b.disabled=false);note.textContent='Mikrofon tidak tersedia. Mainkan video dan sebut bersama.'
 }
}
function studioAct(action,b){
 const st=studio;if(!st)return;
 const v=st.main;
 if(action==='singRecord'){singRecord();return}
 if(st.take)return;
 if(action==='openVoice'){$('#openTake').click();return}
 if(action==='tempo'){v.playbackRate=v.playbackRate===1?.75:1;b.ariaPressed=String(v.playbackRate!==1);return}
 if(st.unit){
  let idx=Math.min(st.unit.words.length-1,Math.max(0,Math.floor((v.currentTime-3)/6)));
  if(action==='loopSay'){
   st.loopIndex=st.loopIndex==null?idx:null;b.ariaPressed=String(st.loopIndex!==null);
   if(st.loopIndex===null)return
  }
  if(action==='sayItem')idx=Number(b.dataset.i);
  if(st.loopIndex!=null)st.loopIndex=idx;
  v.currentTime=3+idx*6;v.play().catch(()=>toast('Tap Play.'));return
 }
 if(action==='singPlay'){if(!st.url)return;st.duet=true;v.currentTime=st.s.start;v.volume=.35;align(st,true)}
 if(action==='repeat-line'){v.currentTime=Math.floor(Math.min(v.currentTime,st.s.end-.02)/3)*3}
 if(action==='jumpLyrics'){st.duet=false;st.voice.pause();v.volume=1;v.currentTime=st.s.start}
 v.play().catch(()=>toast('Tap Play.'))
}

