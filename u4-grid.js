'use strict';
// Textbook pages 37–39. Only completing the guided questions earns the step.
// The optional partner grid is blank each time and stays on screen only.
function u4Grid(){
 const n=cp(),zone=cZone(),days=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
 const actors=['Ana','Rani','Ming','Jon'];
 const faces=[[25,338,171,74,81],[25,434,172,78,81],[25,437,390,79,82],[25,330,391,81,86]];
 // Jon and Ming have different schedules. Use the symbols on page 37, not the holiday plan.
 const actions=['play football','read a book','listen to music','play the piano','play hide-and-seek','ride a bike','watch TV'];
 const charts=[[0,1,2,3,4,5,6],[3,4,1,5,0,6,2]];
 const names=['Jon','Ming'];
 const replies=['Yes, I do.','No, I don’t.'];
 const requests=[[1,5,6],[0,5,6],[1,0,0],[0,0,0],[1,1,1],[0,1,1],[0,4,4],[1,4,4]];
 const pupils=[[0,2,3,1],[1,2,3,0]],games=['chess','football'];
 const gaps=[[0,0],[0,3],[1,1],[1,2]];
 const routines=['read books','ride a bike','play with friends','listen to music','play hide-and-seek'];
 const prompts=routines.map((act,i)=>'I '+act+' on '+days[i]+'s.');
 const survey=Array(5).fill(-1);
 const total=n===37?requests.length:n===38?gaps.length:routines.length;
 let turn=0,solved=false,partner=false;
 zone.innerHTML='<div class="wgLesson wg'+n+'"><div class="wgTable"></div><div class="wgWork"></div></div>';
 const root=$('.wgLesson',zone),chart=$('.wgTable',root),work=$('.wgWork',root);
 const btn=(key,i,txt,cls='lite',attrs='')=>'<button type="button" class="'+cls+'" data-grid="'+key+'" data-i="'+i+'" '+attrs+'>'+txt+'</button>';
 const play=(text,body,cls='wgSound')=>sayTile(text,body,cls);
 const photo=(i,alt='')=>cPhoto(faces[i],alt,'','wgFace');
 const shortDay=i=>days[i].slice(0,3);
 const hearDay=(i,title)=>'<button type="button" class="wgDay" data-class="say" data-text="'+days[i]+'" aria-label="Listen to '+days[i]+'">'+title+'</button>';
 const ask=i=>'When do you '+routines[i]+'?';
 const schoolLine=i=>'On '+days[i]+'s.';
 const count=()=>turn+Number(solved);
 function task(){
  if(n===37){
   const [person,day,wanted]=requests[turn],actual=charts[person][day];
   return {voice:names[person]+', do you '+actions[wanted]+' on '+days[day]+'?',answer:+(actual!==wanted),person,day,actual}
  }
  if(n===38){
   const [row,day]=gaps[turn];
   return {voice:'Who plays '+games[row]+' on '+days[day]+'s?',answer:pupils[row][day],row,day}
  }
  return {voice:prompts[turn],answer:turn*5+turn,row:turn,day:turn}
 }
 const table=(label,headers,rows)=>'<table aria-label="'+label+'"><thead><tr>'+headers.map(h=>'<th scope="col">'+h+'</th>').join('')+'</tr></thead><tbody>'+rows.map(([title,cells])=>'<tr><th scope="row">'+title+'</th>'+cells.join('')+'</tr>').join('')+'</tbody></table>';
 function schedule(q){
  const top=names.map((name,j)=>'<span class="wgName '+(j===q.person?'wgRole':'')+'">'+photo(3-j)+name+'</span>');
  const rows=days.map((day,i)=>{
   const cells=charts.map((ids,j)=>{
    const frame=[24,j?1060:805,[147,181,212,245,278,311,346][i],48,30];
    const label=names[j]+' · '+day+' · '+actions[ids[i]];
    return '<td>'+btn('look',i*2+j,cPhoto(frame,'','','wgSymbol'),'wgLook','aria-label="'+label+'"')+'</td>'
   });
   return [hearDay(i,'<span class="wgLong">'+day+'</span><span class="wgShort">'+shortDay(i)+'</span>'),cells]
  });
  chart.innerHTML=table('Jon and Ming’s activities',['Day',...top],rows)+'<div class="wgCaption" role="status">Tap a day or a picture to listen.</div>';
 }
 function puzzles(q){
  const rows=games.map((game,row)=>[game,days.slice(0,4).map((_,col)=>{
   const pos=gaps.findIndex(([r,c])=>r===row&&c===col);
   const missing=pos>=count(),label=actors[pupils[row][col]];
   const body=missing?(pos===turn?'?':'…'):label;
   return '<td class="'+(missing?(pos===turn?'wgNow':'wgEmpty'):pos<0?'':'wgTick')+'">'+body+'</td>'
  })]);
  chart.innerHTML=table('Name the pupils',['Game',...days.slice(0,4).map((_,i)=>hearDay(i,shortDay(i)))],rows);
  const game=games[q.row],first=q.row*2,day0=q.row;
  const question='Do you play '+game+' on '+days[day0]+'s?';
  const noLine='I play '+game+' on '+days[q.row?2:3]+'s.';
  const answerCard=(person,yes)=>'<div class="wgBubble" data-person="'+person+'">'+photo(person,actors[person])+
   '<div>'+play(replies[yes?0:1],replies[yes?0:1])+(yes?'':play(noLine,noLine))+'</div></div>';
  chart.insertAdjacentHTML('beforeend','<div class="wgScene"><div class="wgTeacher">'+cPhoto([25,132,151,69,73],'Mr Omar','','wgFace')+
   play(question,question)+'</div>'+answerCard(first,true)+answerCard(first+1,false)+'</div>');
 }
 function week(){
  const titles=['Activity',...days.slice(0,5).map((d,i)=>hearDay(i,shortDay(i)))];
  const rows=routines.map((action,i)=>{
   const name=partner?ask(i):action;
   const cells=days.slice(0,5).map((day,j)=>{
    const marked=partner?survey[i]===j:i<count()&&i===j;
    const content=marked?icon('check'):'<span></span>';
    return '<td>'+btn(partner?'survey':'pick',5*i+j,content,'wgBox'+(marked?' wgTick':''),'aria-pressed="'+marked+'" aria-label="'+action+' · '+day+'" '+(!partner&&(solved||i<count())?'disabled':''))+'</td>'
   });
   return [play(name,action,'wgRow'),cells]
  });
  chart.innerHTML=table(partner?'Ask a partner':'Listen and point',titles,rows)
 }
 function hint(q,wrong){
  const note=$('.wgNote',work);
  let en='',bm='';
  if(n===37){
   const b=$('[data-grid=look][data-i="'+(q.day*2+q.person)+'"]',chart);
   b.classList.add('wgMark');
   en=names[q.person]+' · '+days[q.day]+' · '+actions[q.actual]+'.';
   bm='Lihat gambar yang ditanda. Adakah aktiviti sama dengan soalan?'
  }else if(n===38){
   $('[data-person="'+q.answer+'"]',chart).classList.add('wgMark');
   en='Find the speaker for '+days[q.day]+'.';
   bm='Lihat watak yang ditanda. Siapakah yang bermain pada hari itu?'
  }else{
   const row=$$('tbody tr',chart)[q.row];
   row.classList.add('wgGuide');
   en=q.voice;
   bm='Cari baris aktiviti itu. Tekan petak di bawah '+shortDay(q.day)+'.'
  }
  if(wrong)wrong.classList.add('wgMiss');
  note.innerHTML=(wrong?'Try again. ':'')+en+cm(bm);
  speak(q.voice,.73)
 }
 function draw(){
  const q=task();
  if(n===37)schedule(q);else if(n===38)puzzles(q);else week();
  const bm=n===37?'Jawab sebagai '+names[q.person]+'. Semak hari dan gambar dalam jadual.':n===38?'Pilih nama murid untuk mengisi petak bertanda soal.':'Dengar ayat, kemudian tandakan petak aktiviti dan hari yang betul.';
  const sound=btn('voice',0,icon('sound')+'Listen','sayBtn')+btn('voice',1,icon('slow')+'Slow','sayBtn');
  const choices=n===37?replies.map((r,i)=>btn('pick',i,r,'wgAnswer')).join(''):n===38?shuffle([q.row*2,q.row*2+1]).map(i=>btn('pick',i,photo(i)+'<span>'+actors[i]+'</span>','wgAnswer')).join(''):'';
  work.innerHTML='<div class="wgHead"><span class="cPart">'+(turn+1)+' / '+total+'</span><span>'+(n===37?'Be '+names[q.person]:n===38?'Name the pupil':'Listen and point')+'</span></div>'+
   (n===39?cPhoto([25,812,237,189,173],'Jon and Ming','','wgFriends'):'')+
   '<h2 tabindex="-1">'+(n===39?'Listen. Tick one box.':esc(q.voice))+'</h2>'+cm(bm)+'<div class="wgTools">'+sound+btn('hint',0,'Hint')+'</div>'+
   '<div class="wgPicks">'+choices+'</div><div class="wgNote" role="status"></div><div class="wgStep"></div>';
  if(n===39)speak(q.voice,1,$('[data-grid=voice]',work))
 }
 function finish(q){
  solved=true;
  let phrase;
  if(n===37){
   phrase=replies[q.answer];
   const target=$('[data-grid=look][data-i="'+(q.day*2+q.person)+'"]',chart);
   target.classList.add('wgTick');
   $('.wgCaption',chart).textContent=names[q.person]+' · '+days[q.day]+' · '+actions[q.actual]
  }else if(n===38){puzzles(q);phrase=actors[q.answer]}
  else{week();phrase=q.voice}
  $$('[data-grid=pick],[data-grid=hint]',root).forEach(b=>b.disabled=true);
  $('[data-grid=pick][data-i="'+q.answer+'"]',root).classList.add('wgTick');
  const box=$('.wgNote',work);
  box.classList.add('wgGood');
  box.innerHTML=icon('check')+play(phrase,esc(phrase));
  speak(phrase);
  const bar=$('.wgStep',work);
  if(count()===total){
   if(n===39)bar.innerHTML=btn('partner',0,'Ask a partner','lite');
   classWin()
  }else{
   bar.innerHTML=btn('next',0,'Next →','bigbtn blue');
   const next=$('button',bar);
   next.focus({preventScroll:true});
   if(next.getBoundingClientRect().bottom>innerHeight-8)next.scrollIntoView({block:'nearest'})
  }
 }
 function partnerMode(){
  partner=true;week();
  work.innerHTML='<h2>Ask a partner</h2><p>Tap an activity. Ask a friend and tick a day.</p>'+
   cm('Tekan aktiviti dan tanya rakan. Tandakan jawapan untuk hari Isnin hingga Jumaat. Pilihan kamu tidak disimpan.')+
   '<div class="wgNote" role="status"></div><div class="wgTools">'+btn('clear',0,'Clear')+btn('return',0,'Back to answers')+'</div>'
 }
 root.addEventListener('click',e=>{
  const el=e.target.closest('[data-grid]');
  if(!el||!root.contains(el)||el.disabled)return;
  const action=el.dataset.grid,i=Number(el.dataset.i),q=task();
  if(action==='look'){
   const row=Math.floor(i/2),person=i%2,v=actions[charts[person][row]];
   $('.wgCaption',chart).textContent=names[person]+' · '+days[row]+' · '+v;
   speak(v,1,el);return
  }
  if(action==='voice'){speak(q.voice,i?.73:1,el);return}
  if(partner){
   if(action==='return'){
    stopVoice();partner=false;week();
    work.innerHTML='<h2>My week</h2>'+cm('Tekan setiap ayat untuk mendengar semula jawapan.')+
     '<div class="wgReview">'+prompts.map(p=>play(p,p)).join('')+'</div>'+btn('partner',0,'Ask a partner');return
   }
   if(action==='clear'){stopVoice();survey.fill(-1);partnerMode();return}
   if(action==='survey'){
    const r=Math.floor(i/5),day=i%5;
    survey[r]=day;week();
    const text=schoolLine(day);
    $('.wgNote',work).innerHTML=play(ask(r),ask(r))+play(text,text);
    speak(text);$('[data-grid=survey][data-i="'+i+'"]',chart).focus({preventScroll:true})
   }
   return
  }
  if(action==='partner'&&n===39&&count()===total){stopVoice();partnerMode();return}
  if(!active)return;
  if(action==='next'&&solved&&count()<total){
   stopVoice();turn++;solved=false;draw();
   $('h2',work).focus({preventScroll:true});
   if(root.getBoundingClientRect().top<0)root.scrollIntoView({block:'start'});
   return
  }
  if(solved)return;
  $$('.wgMiss,.wgMark,.wgGuide',root).forEach(b=>b.classList.remove('wgMiss','wgMark','wgGuide'));
  if(action==='hint'){hint(q);return}
  if(action==='pick'){
   if(i!==q.answer){hint(q,el);return}
   finish(q)
  }
 });
 draw()
}
