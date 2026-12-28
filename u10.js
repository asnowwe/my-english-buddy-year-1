'use strict';
// The textbook station uses the same six tab URLs and saved counters as Unit 9.
const seaBook10={};
const seaCards10=[1,1,2,2,3,4,4,5,6,6,7,7,8,9];
function seaPdf10(n,file,name,p=n-97){
 return '<a class="lite" href="handouts/'+file+'.pdf#page='+p+'" target="_blank" rel="noopener">'+icon('book')+esc(name)+'</a>'
}
const seaDemoLink10=n=>demoMode?'':'<a class="lite" target="_blank" rel="noopener" href="?demo=1#page/'+n+'/class/6">'+icon('play')+'Class demo</a>';
const seaResources10=n=>seaPdf10(n,'Unit_10_Classroom_Companion','Teaching scripts (PDF)')+seaPdf10(n,'Unit_10_Extra_Practice','Extra practice (PDF)')+seaPdf10(n,'Activity_Cards_Unit_10','Activity cards (PDF)',seaCards10[n-98]);
function seaMenu10(u){
 nav('units');
 const first=u.pages.find(id=>!(classMask(id)&32))||98;
 const cards=u.pages.map(id=>{
  const b=seaBook10[id],t=b.rounds.length,count=classMask(id)&32?t:saved.steps[id]?.read9||0;
  return '<a class="pagecard r9Card seaCard" href="#page/'+id+'/class/6"><div class="r9CardTop">'+cPhoto(b.thumb,'','','r9Thumb')+'<div><span class="pagetop">'+pgLabel(id)+(done(id)?icon('star'):'')+'</span><h3>'+esc(b.title)+'</h3></div></div><div class="tags">'+tags(b.skills)+'</div><p><b>'+esc(b.groups[0][0])+'</b>'+esc(b.goal)+'</p><span class="r9Open"><span>'+icon('book')+' Textbook · '+count+'/'+t+'</span> →</span><span class="mapCount">Class '+classCount(id)+'/6 · Explore '+exploreCount(id)+'/6</span>'+pageRow(pages[id])+'</a>'
 }).join('');
 app.innerHTML='<div class="wrap pagewrap" style="--unit:'+u.colour+'"><div class="toolbar"><a class="lite" href="#units">'+icon('grid')+'All units</a>'+jump()+'</div>'+
 '<section class="unit-banner"><div class="about"><div class="eyebrow">Unit 10 &nbsp; • &nbsp; '+span(u)+'</div><h1>'+esc(u.name)+'</h1><p>'+esc(u.goal)+'</p><div class="meter">'+icon('star')+' '+total(u)+' / '+u.pages.length+' '+unitRow(u)+'</div></div><img src="art/u10.webp" alt=""></section>'+
 '<div class="classBanner r9Start seaBanner"><div><h2>Textbook lessons · 98–111</h2><p>Find the clues. Speak with a friend. Use the last two pages for pair games.</p></div><div class="row"><a class="bigbtn blue" href="#page/'+first+'/class/6">'+icon('play')+'Textbook · Page '+first+'</a>'+seaDemoLink10(98)+'</div>'+
 '<div class="row r9Print">'+cButton('printAll',icon('printer')+'Print 98–111',10,'lite print')+seaResources10(98)+'</div></div>'+
 '<div class="section-head"><h2>'+rays+'Choose a page</h2><a class="lite film" href="#page/104/class/6">'+icon('music')+'Sea Sounds Fun</a></div><div class="pagegrid">'+cards+'</div></div>'
}
function seaDemo10(n){
 const p=document.createElement('nav');p.className='r9Jumps';p.setAttribute('aria-label','Class demo sections');
 let k=1;
 p.innerHTML='<b>Class demo</b>'+seaBook10[n].groups.map(([label,...items])=>{
  let a='<a href="#page/'+n+'/class/6/'+k+'">'+esc(label)+'</a>';k+=items.length;return a
 }).join('');cZone().before(p)
}
function seaLesson10(n){
 if(step===0)return seaWords10(n);
 const b=seaBook10[n];
 if(step===2&&typeof b.game==='string')return seaPlay10(n);
 if(step===5&&demoMode)seaDemo10(n);
 const rounds=step===5?b.rounds:step===2?b.game.slice(1).map(q=>[b.game[0],q]):seaListen10(b);
 const start=step===5?roadStart9():0;
 delete session.demoRound9;delete session.replay9;
 seaRun10(n,rounds,start<rounds.length?start:0)
}
function seaWords10(n){
 const {words}=seaBook10[n],root=cZone(),seen=new Set();
 root.innerHTML='<div class="cSplit t10Words"><div class="cArt"><div id="seaView"></div><div class="cControl"><button class="sayBtn" data-hear>'+icon('sound')+'Listen</button><button class="sayBtn" data-slow>'+icon('slow')+'Slow</button>'+cProgress()+'</div></div><div class="cQuiz"><h2>Look, listen and say</h2>'+cm('Tekan setiap kad. Dengar dan ulang sebut sambil menunjuk gambar.')+'<div class="t10Gloss">'+words.map(([w,m,p],i)=>'<button data-word="'+i+'">'+cPhoto(p,'')+'<span>'+esc(w)+'</span></button>').join('')+'</div></div></div>';
 let chosen=0;
 function select(i){
  chosen=i;const [w,m,p]=words[i];
  $('#seaView').innerHTML=seaPhoto10(p,'Picture '+(i+1))+'<h2>'+esc(w)+'</h2>'+cm(m);
  $$('[data-word]',root).forEach((el,j)=>{el.setAttribute('aria-pressed',String(i===j));el.classList.toggle('checked',seen.has(j))});
  cUpdateMeter(seen.size,words.length)
 }
 select(0);
 $('.t10Words',root).onclick=e=>{
  const a=e.target.closest('button');if(!a)return;
  if(a.hasAttribute('data-word')){
   const i=+a.dataset.word;seen.add(i);select(i);
   if(innerWidth<841&&active)$('#seaView').scrollIntoView({block:'nearest'})
  }
  speak(words[chosen][0],a.hasAttribute('data-slow')?.72:1,a)
 }
}
function seaListen10(b){
 const rows=b.words;
 return shuffle(rows).map(([w,ms,p],i)=>{
  const odd=!!(i%2)||[100,101,104,106,109].includes(cp());
  const group=shuffle([rows.find(r=>r[0]===w),...shuffle(rows.filter(r=>r[0]!==w&&r[2].join()!=p.join())).slice(0,2)]);
  return ['Listen and match',{ask:odd?'Which words did you hear?':'Which picture did you hear?',ms:odd?'Dengar dahulu. Pilih perkataan atau ayat yang disebut.':'Dengar dan cari gambar yang sepadan. Kemudian ikut sebut.',line:w,require:true,opts:group.map((r,j)=>odd?r[0]:{text:'ABC'[j],pic:r[2]}),key:group.findIndex(r=>r[0]===w),good:w,hint:'Listen again. Start with “'+w.split(' ')[0]+'”.',gloss:ms,show:p}]
 })
}
const seaPhoto10=(p,alt,inside='',cl='')=>cPhoto(p,alt,inside,'t10Photo '+cl).replace('--shape:', '--limit:'+Math.min(620,Math.max(118,Math.min(2.2*p[3],380*p[3]/p[4])))+'px;--shape:');
const seaBox10=([x,y,w,h],[,l,t,W,H])=>'left:'+100*(x-l)/W+'%;top:'+100*(y-t)/H+'%;width:'+100*w/W+'%;height:'+100*h/H+'%';
function seaRun10(n,rounds,k){
 const zone=cZone(),root=document.createElement('div'),total=rounds.length,book=seaBook10[n];
 root.className='t10Round';root.dataset.page=n;zone.replaceChildren(root);
 let q,label,heard,stageOK,substep,correct,spoken,deck,used,answer,audio,large=false,drawn,pen;
 const el=s=>$(s,root);
 const all=s=>$$(s,root);
 const btn=(act,text,i=0,cl='t10Pick',extra='')=>'<button type="button" data-sea="'+act+'" data-i="'+i+'" class="'+cl+'" '+extra+'>'+text+'</button>';
 const bar=html=>'<div class="t10Row">'+html+'</div>';
 const voiceBtns=()=>q.line?btn('hear',icon('sound')+'Listen',0,'sayBtn')+btn('slow',icon('slow')+'Slow',1,'sayBtn'):'';
 const flag=(a,i)=>typeof a==='function'?a(i):a;
 const face=happy=>'<svg class="t10Face" aria-hidden="true" viewBox="0 0 64 64"><circle cx="32" cy="32" r="29" stroke="'+(happy?'#e59a0b':'#42a5d7')+'" stroke-width="2" fill="'+(happy?'#ffdf78':'#abddfa')+'"/><g fill="#16395a"><circle cx="21" cy="25" r="3"/><circle cx="43" cy="25" r="3"/></g><path d="'+(happy?'M19 37 Q32 55 45 37':'M19 46 Q32 30 45 46')+'" fill="none" stroke="#16395a" stroke-width="4" stroke-linecap="round"/></svg>';
 function gallery(marked){
  return '<div class="t10Stamps">'+book.words.slice(0,10).map(([w,,p],i)=>'<div class="'+(i===q.stamp?'here':'')+'">'+cPhoto(p,w)+(i<q.stamp||i===q.stamp&&marked?face(book.rounds[i][1].key===0):'<b>'+(i+1)+'</b>')+'</div>').join('')+'</div>'
 }
 function mail(done){
  const shown=Math.min(5,q.mail+Number(done));
  return '<div class="t10Mail"><b>'+icon('write')+' Practice email · Rani → Ana</b><small>Subject · Help the turtles</small>'+book.email.map((s,i)=>'<div class="'+(i===q.mail?'here':'')+'"><b>'+(i+1)+'</b><span>'+(i<shown?esc(s):'___________')+'</span></div>').join('')+'</div>'
 }
 function visual(){
  const parts=[];
  if(q.pic){
   const spots=(q.spots||[]).map((rect,i)=>btn('pick',q.cover==='ring'||q.cover===false?'':String(i+1),i,'t10Spot '+(q.cover===false?'word':q.cover==='ring'?'ring':'label'),'aria-label="Picture area '+(i+1)+'" style="'+seaBox10(rect,q.pic)+'"')).join('');
   const mask=q.blind?'<span class="t10Mask" style="'+seaBox10(q.blind,q.pic)+'">?</span>':'';
   parts.push(seaPhoto10(q.pic,'Textbook picture, page '+n,spots+mask,q.spots?'t10Map':''));
   if(q.spots||q.pic[3]>280)parts.push(bar(btn('zoom',icon('zoom')+'<span>Enlarge</span>',0,'lite')+(q.spots&&q.cover!==false&&q.cover!=='ring'?btn('labels','Show words',0,'lite'):'')))
  }
  if(q.stamp!==undefined)parts.push(gallery(false));
  if(q.mail!==undefined)parts.push(mail(false));
  return parts.length?'<div class="t10Art">'+parts.join('')+'</div>':''
 }
 function task(){
  if(q.spots)return '<div class="t10SpotNote">'+(q.require?'Listen first. ':'')+'Tap the picture.</div>';
  if(q.speak)return '<div class="t10Echo">'+q.speak.map((s,i)=>btn('echo','<b>'+('AB'[i%2])+'</b><span>'+esc(s)+'</span>'+icon('sound'),i)).join('')+'</div>'+bar(btn('confirm',icon('check')+esc(q.confirm||'We said it!'),0,'bigbtn green','disabled'));
  if(q.build||q.spell){
   answer=q.build||[...q.spell];deck=shuffle([...answer,...(q.extra||[])]);
   if(answer.every((w,i)=>w===deck[i]))deck.reverse();
   return '<div class="t10Built" aria-live="polite"></div>'+bar(deck.map((s,i)=>btn('tile',esc(s),i)).join(''))+bar(btn('undo',icon('undo')+'Undo',0,'lite')+btn('check',icon('check')+'Check',0,'bigbtn blue','disabled'))
  }
  const cards=q.opts.some(o=>o.pic);
  return '<div class="'+(cards?'t10Pics':'t10Row')+'">'+q.opts.map((o,i)=>btn('pick',(o.pic?cPhoto(o.pic,''):'')+(q.draw?face(i===0):'')+'<span>'+esc(typeof o==='string'?o:(o.text||''))+'</span>',i)).join('')+'</div>'
 }
 function render(){
  spoken=new Set();heard=false;used=[];stageOK=false;correct=false;large=false;pen=null;drawn=false;
  const art=visual();
  root.className='t10Round';
  root.innerHTML='<div class="t10Head"><span class="cRound">Page '+n+'</span><h2>'+esc(label)+'</h2>'+cProgress()+'</div>'+
  '<div class="t10Split '+(art?'':'single')+'">'+art+'<div class="t10Work">'+(substep||q.next?'<small class="t10Sub">Part '+(substep+1)+'</small>':'')+'<h3>'+esc(q.ask)+'</h3>'+cm(q.ms)+bar(voiceBtns()+btn('hint',icon('book')+'Hint',0,'lite'))+'<div class="t10Choices">'+task()+'</div><div class="t10Note" role="status"></div></div></div>';
  if(q.build||q.spell)build();
  cUpdateMeter(k,total)
 }
 function build(){
  const letters=used.map(i=>deck[i]);
  el('.t10Built').textContent=answer.map((s,i)=>i<letters.length?letters[i]:q.spell?'_':'___').join(q.spell?'':' ');
  all('[data-sea=tile]').forEach((a,i)=>{a.disabled=used.includes(i)||used.length>=answer.length;a.classList.toggle('used',used.includes(i))});
  el('[data-sea=undo]').disabled=!used.length;el('[data-sea=check]').disabled=used.length!==answer.length
 }
 function note(message,right=false){
  const target=el('.t10Note');
  target.className='t10Note '+(right?'t10Yes':'t10Try');target.innerHTML=message;
  if(target.getBoundingClientRect().bottom>innerHeight-3||target.getBoundingClientRect().top<80)target.scrollIntoView({block:'nearest'})
 }
 function feedback(){
  if(!q.next&&step===5)roadSolved9(k,total);
  else if(!q.next)el('#cPart').textContent=(k+1)+' / '+total;
  const next=q.next?'Try the next part':k===total-1?'Finish':'Next';
  note((q.show?seaPhoto10(q.show,'Answer','','t10Result'):'')+'<strong>✓ '+esc(correct)+'</strong>'+(q.gloss?cm(q.gloss):'')+bar((audio?btn('repeat',icon('sound')+'Repeat',0,'sayBtn'):'')+btn('next',next+' →',0,'bigbtn green')),true)
 }
 function drawFace(){
  const wrap=el('.t10Choices');
  wrap.innerHTML='<b>Draw the mouth. Try it on paper, too.</b>'+cm('Lukis mulut mengikut perasaan. Boleh juga lukis pada kertas.')+'<canvas class="t10Canvas" width="300" height="300" aria-label="Draw the mouth"></canvas>'+bar(btn('clear',icon('undo')+'Clear',0,'lite')+btn('finishFace','I drew it!',0,'bigbtn green','disabled')+btn('paper','I drew it on paper',0,'lite'));
  const c=el('canvas'),ctx=c.getContext('2d');
  function clear(){
   ctx.clearRect(0,0,300,300);ctx.fillStyle=q.key===0?'#ffec99':'#c6eaff';ctx.beginPath();ctx.arc(150,150,147,0,Math.PI*2);ctx.fill();ctx.fillStyle='#193b5f';
   for(const x of [100,200]){ctx.beginPath();ctx.arc(x,111,12,0,Math.PI*2);ctx.fill()}
   ctx.lineWidth=10;ctx.lineCap='round';ctx.strokeStyle='#193b5f';el('[data-sea=finishFace]').disabled=true;drawn=false
  }
  clear();pen=clear;
  function coords(e){const r=c.getBoundingClientRect();return [300*(e.clientX-r.left)/r.width,300*(e.clientY-r.top)/r.height]}
  c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);ctx.beginPath();ctx.moveTo(...coords(e))};
  c.onpointermove=e=>{if(c.hasPointerCapture(e.pointerId)){const xy=coords(e);ctx.lineTo(...xy);ctx.stroke();if(xy[1]>143){drawn=true;el('[data-sea=finishFace]').disabled=false}}};
  el('.t10Note').innerHTML='';wrap.scrollIntoView({block:'nearest'})
 }
 function win(i){
  stageOK=true;const opt=q.opts?.[i];
  correct=flag(q.good,i)||opt?.text||opt||q.line||'Well done!';
  audio=flag(q.read,i)||opt?.say||correct;
  all('[data-sea=pick],[data-sea=check],[data-sea=tile],[data-sea=undo],[data-sea=confirm],[data-sea=hint]').forEach(b=>{b.disabled=true;if(+b.dataset.i===i&&b.dataset.sea==='pick')b.classList.add('chosen')});
  if(q.mail!==undefined)el('.t10Mail').outerHTML=mail(true);
  if(q.stamp!==undefined)el('.t10Stamps').outerHTML=gallery(true);
  if(q.draw)drawFace();else feedback();
  if(audio)speak(audio)
 }
 function pick(i,b){
  if(!heard&&q.require){note('Listen first.'+cm('Tekan Listen dahulu.'));return}
  if([q.key].flat().includes(i)){win(i);return}
  b?.classList.add('retry');note('Try again. '+esc(q.hint));
  if(q.line)speak(q.line,.74)
 }
 function listen(s,b,rate=1){if(s)speak(s,rate,b)}
 root.onclick=e=>{
  if(!root.isConnected||!classOn||cp()!==n)return;
  const b=e.target.closest('button[data-sea]');
  if(!b){
   const m=e.target.closest('.t10Map');
   if(!m||!q.areas||stageOK||!active)return;
   const r=m.getBoundingClientRect(),[,l,t,w,h]=q.pic,X=l+w*(e.clientX-r.left)/r.width,Y=t+h*(e.clientY-r.top)/r.height;
   const hits=q.areas.map((list,i)=>list.some(([x,y,a,d])=>X>=x&&X<=x+a&&Y>=y&&Y<=y+d)?i:-1).filter(i=>i>=0);
   if(hits.length)pick(hits.find(i=>[q.key].flat().includes(i))??hits[0]);else note('Try a number or a picture.');return
  }
  if(b.disabled)return;
  const cmd=b.dataset.sea,i=+b.dataset.i;
  if(cmd==='hear'||cmd==='slow'){heard=true;listen(q.line,b,cmd==='slow'?.72:1);return}
  if(cmd==='repeat'){listen(audio,b);return}
  if(cmd==='echo'){
   spoken.add(i);b.classList.add('chosen');listen(q.speak[i],b);
   if(!stageOK&&spoken.size===q.speak.length)el('[data-sea=confirm]').disabled=false;return
  }
  if(cmd==='zoom'){
   large=!large;root.classList.toggle('t10Large',large);$('span',b).textContent=large?'Smaller':'Enlarge';el('.t10Art').scrollIntoView({block:'nearest'});return
  }
  if(cmd==='labels'){const open=root.classList.toggle('t10Clear');b.textContent=open?'Hide words':'Show words';return}
  if(!active)return;
  if(cmd==='next'&&stageOK){
   stopVoice();if(q.next){q=q.next;substep++}
   else{
    k++;if(k===total){b.disabled=true;cUpdateMeter(k,total);return}
    ;[label,q]=rounds[k];substep=0
   }
   render();if(root.getBoundingClientRect().top<75)root.scrollIntoView({block:'start'});return
  }
  if(cmd==='clear'&&pen){pen();return}
  if(cmd==='paper'||cmd==='finishFace'&&drawn){el('.t10Choices').innerHTML='';pen=null;feedback();return}
  if(stageOK)return;
  if(cmd==='hint'){
   note(esc(q.hint));
   if(q.spots)all('.t10Spot').forEach((a,j)=>{if([q.key].flat().includes(j))a.classList.add('t10Hint')});
   return
  }
  if(cmd==='pick'){pick(i,b);return}
  if(cmd==='confirm'&&spoken.size===q.speak.length){win(-1);return}
  if(cmd==='undo'){used.pop();build();el('.t10Note').innerHTML='';return}
  if(cmd==='tile'){used.push(i);build();el('.t10Note').innerHTML='';return}
  if(cmd==='check'&&used.length===answer.length){
   const mismatch=used.findIndex((j,h)=>deck[j]!==answer[h]);
   if(mismatch===-1){win(-1);return}
   used.length=mismatch;build();note('Try “'+esc(answer[mismatch])+'” next.'+cm('Bahagian yang betul disimpan. Cuba sambung.'))
  }
 };
 [label,q]=rounds[k];substep=0;render()
}
