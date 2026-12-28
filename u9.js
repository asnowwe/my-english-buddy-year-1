'use strict';
const roadFilm9=n=>'<button class="lite film" data-do="film" data-i="'+(n===91?91:88)+'">'+icon('play')+(n===91?'On the Road Rap':'Be Safe Every Day')+' · Karaoke</button>';
const roadPDF9=n=>'<a class="lite" href="handouts/Activity_Cards_Unit_9.pdf#page='+({92:1,93:2,95:3,96:4,97:5}[n]||1)+'" target="_blank" rel="noopener">'+icon('printer')+'Activity cards (PDF)</a>';
const roadButton9=(k,s,i=0,cl='lite',atr='')=>cButton('road9',s,i,cl,'data-road="'+k+'" '+atr);
const roadHint9=()=>roadButton9('hint','Hint');
function roadGallery9(){
 const b=cb(),n=cp(),c=choices;
 c.list=b.gallery;
 const t=c.list.map((r,i)=>{
  const thumb=[92,96,97].includes(n)&&(n!==92||i<6);
  return cButton('tile',(thumb?cPhoto(r[2],'','','roadThumb'):'<b>'+(i+1)+'</b>')+'<span>'+u3Mark(r)+'</span>'+icon('sound'),i,'cModel')
 });
 const groups={91:[['ai',0,3],['ee',3,5],['igh',5,7],['oa',7,8],['oo',8,11]],92:[['Transport',0,6],['Our journeys',6,10]],93:[['Class script · a',0,3],['Class script · b',3,6]],96:[['Materials',0,3],['Make it',3,8]]}[n]||[['',0,t.length]];
 const bank=groups.map(([title,a,z])=>'<section>'+(title?'<h3>'+title+'</h3>':'')+'<div class="cModels '+(n===91||n===92&&a===0||n===96?'roadTwin':'')+'">'+t.slice(a,z).join('')+'</div></section>').join('');
 cZone().innerHTML='<div class="cSplit roadGallery roadG'+n+'"><div class="cArt"><div id="roadPanel"></div><div id="cRead" role="status"></div><div class="cControl">'+cButton('playAll',icon('play')+'Play all',0,'lite','aria-pressed="false"')+cProgress()+(n===91?roadFilm9(n):'')+'</div></div><div class="cWork">'+cTitle(b.intro)+bank+'</div></div>';
 cModel(0,false)
}
function roadFocus9(i){
 const [s,,pic,,caption]=choices.list[i],n=cp();
 const note=n===91&&i>=8?'Same letters · Listen to look, zoom and room.':n===90&&i===2?'A car is coming. Wait with an adult.':n===94&&i===1?'What can Rani say instead?':n===93?'Class script · Read with a friend.':'';
 $('#roadPanel').innerHTML='<div class="cRound">'+esc(caption)+'</div>'+cPhoto(pic,s,'','roadPicture')+(note?'<p class="roadCue">'+note+'</p>':'')
}
function roadQuiz9(){
 const c=choices,n=cp(),items=step===1?cb().sets:cb().hunt;
 c.rounds=items.length;
 const row=items[c.round],q=Array.isArray(row)?j9Q(row[0],row[2],row[3],row[4],row[5],row[0],row[1]):row;
 u3Question(q);
 $('.cListen').insertAdjacentHTML('beforeend',roadHint9());
 if(n===94&&c.round<5||n===97&&c.round<4)$('#cSum').insertAdjacentHTML('beforebegin','<div class="roadCue">Textbook · '+(c.round+1)+'</div>');
 if(n===91)$('#cSum').classList.add('roadLetters');
 if(n===93)$('#cSum').insertAdjacentHTML('beforebegin','<div class="roadCue">Class script · '+(c.round<3?'a':'b')+' · '+(c.round+1)+'</div>')
}
function roadDone9(){
 const c=choices;
 const hint=$('[data-road=hint]');if(hint)hint.disabled=true;
 const reply=$('#cDecision span');
 if(cp()===95&&step===2){const s=cb().hunt[c.round].after;reply.insertAdjacentHTML('afterend',sayTile(s,esc(s),'lite'))}
 if(cp()===91||cp()===93||cp()===96||step===2&&[88,89].includes(cp()))$('#cSum').innerHTML='<strong>'+esc(c.model)+'</strong>';
 if(cp()===92&&step===1&&c.round>=6)reply.insertAdjacentHTML('afterbegin','<b>'+esc(j9Kids[c.round-6][0])+' · </b>')
}
function roadPlay9(){
 const n=cp();
 if([90,92,96,97].includes(n))return journeyGame9(n);
 if(n===91||n===93||n===94)return roadTask9(n);
 roadQuiz9()
}
function roadRoles9(b,n){
 if(n===92){
  const selected=(session.rides9||[]).map((w,i)=>['Journey '+(i+1),j9Pics(j9Station)[w],[j9Ask,j9Ride(w)]]);
  return [...selected,...b.roles,['On foot',j9Walk,[j9Ask,'I walk to school.']]]
 }
 if(n===96&&session.plate9)return session.plate9.map((w,i)=>[j9Days[i],j9Pics(j9Feel)[w],[j9Days[i],'On '+j9Days[i]+' I feel '+w+'.']]);
 return b.roles
}
function roadAct9(el,i){
 const c=choices,cmd=el.dataset.road;
 if(!active||c.advancing)return;
 if(c.task9)return roadTaskAct9(cmd,i,el);
 if(cmd==='hint')u3Hint('[data-class=answer][data-n="'+c.opts.indexOf(c.key)+'"]',c.hint)
}
// Numbers refer to the textbook. Letters label shuffled picture cards.
function roadTask9(n){
 const c=choices;
 c.task9=n;c.path9=[];c.pairs9=[];
 if(n===94){
  c.deck9=shuffle([0,1,2,3]);if(c.deck9.every((x,i)=>x===i))c.deck9.reverse()
 }
 roadPanel9()
}
function roadPanel9(){
 const c=choices,n=c.task9,k=c.path9.length;
 let prompt='',deck='',note='',correct,word,help,total;
 const card=(i,inside,attr='')=>roadButton9('pick',inside,i,'roadCard',attr);
 if(n===91){
  total=5;
  if(k<3){
   correct=[1,2,0][k];word=['Stop and wait.','The cars go by.','It is raining.'][k];
   prompt=cPhoto(j9Verses[k],'Verse '+(k+1),'','roadVerse');
   note='Verse '+(k+1)+' · Find the picture.';
   deck=j9Weather.map((p,i)=>card(i,cPhoto(p,'','','roadPlace')+'<b>'+['A','B','C'][i]+'</b>',c.path9.includes(i)?'disabled':'')).join('');
   help=['Cari murid di lintasan.','Cari kereta yang sedang lalu.','Cari baju hujan kuning.'][k]
  }else{
   const pair=k===3?['room','look','zoom']:['light','right','green'];
   word=pair[0];correct=k===3?1:0;
   note='Which word rhymes with '+word+'?';
   prompt='<div class="roadRhyme">'+esc(word)+'</div>'+cm('Dengar bunyi akhir perkataan. Pilih perkataan yang berima.');
   deck=pair.slice(1).map((v,i)=>'<div class="roadSound">'+sayTile(v,icon('play')+' Listen','lite')+card(i,v)+'</div>').join('');
   help=k===3?'Dengar oo panjang dalam room dan zoom.':'Dengar ight pada akhir perkataan.'
  }
 }else if(n===93){
  total=6;correct=k;word=j9Share[k][0];note='Class script · '+(k<3?'a':'b')+' · Bubble '+(k+1);
  const coords=[[143,42],[216,80],[279,114],[169,91],[260,91],[338,91]][k];
  prompt=cPhoto(j9Conflict[+(k>=3)],'Bubble '+(k+1),'<i class="roadBlink" style="left:'+coords[0]/4+'%;top:'+coords[1]/2.45+'%">'+(k+1)+'</i>','roadConflict');
  deck=[1,3,2,0,5,4].map(i=>{
   const used=c.path9.includes(i);
   return card(i,'<b>'+(used?i+1:'?')+'</b><span>'+esc(j9Share[i][0])+'</span>',used?'disabled':'')
  }).join('');
  help=j9Share[k][1]
 }else{
  total=4;correct=k;word=['Goodbye!','Look out!','I’m sorry.','Let’s use the zebra crossing.'][k];
  note='What comes '+(k===0?'first':k===3?'last':'next')+'?';
  help=['Cari pintu pagar sekolah.','Penunggang memberi amaran.','Rani meminta maaf.','Mereka menggunakan lintasan belang.'][k];
  deck=c.deck9.map((i,j)=>{
   const [x,y]=[[6.6,23],[9.1,28.3],[7.6,25.8],[7.5,23.4]][i];
   const marker='<i class="roadLabel" style="left:'+x+'%;top:'+y+'%">'+('ABCD'[j])+'</i>';
   return card(i,cPhoto(j9Event[i],'Picture '+'ABCD'[j],marker,'roadScene')+'<b>'+('ABCD'[j])+'</b><strong>'+(i<k?i+1:'?')+'</strong>',i<k?'disabled':'')
  }).join('')
 }
 c.target9=correct;c.help9=help;c.question=word;c.total9=total;
 const rail=c.pairs9.map((s,i)=>'<span>'+esc(s)+'</span>').join('');
 const body='<div class="roadMatch roadM'+n+(n===91&&k>=3?' roadRhymes':'')+'"><div class="roadPrompt">'+prompt+'<h3>'+note+'</h3><div class="cListen">'+cListen()+roadHint9()+'</div></div><div class="roadDeck">'+deck+'</div></div>';
 cZone().innerHTML='<div class="cQuiz roadTask">'+cTitle(cb().play)+'<div class="cControl">'+cProgress()+(n===91?roadFilm9(n):'')+'</div>'+body+'<div class="roadTrail" aria-live="polite">'+rail+'</div><div id="cDecision" aria-live="polite"></div></div>';
 cUpdateMeter(k,total);
 if(n===93||n===91&&k>=3)speak(word,1,$('[data-class=listen]'))
}
function roadTaskAct9(cmd,i,el){
 const c=choices,k=c.path9.length,n=c.task9;
 if(cmd==='continue'){stopVoice();resetMessage();c.found9=false;roadPanel9();return}
 if(c.found9)return;
 if(cmd==='hint')return u3Hint('[data-road="pick"][data-n="'+c.target9+'"]',c.help9);
 if(cmd!=='pick')return;
 if(i!==c.target9){cError(c.help9,el);speak(c.question,.85);return}
 c.found9=true;resetMessage();c.path9.push(i);el.classList.remove('toyHint');el.classList.add('roadPicked');
 let label='',say=c.question;
 if(n===94){label=(k+1)+' · '+say;$('strong',el).textContent=k+1}
 if(n===93){label='Bubble '+(k+1)+' · '+say;$('b',el).textContent=k+1}
 if(n===91){
  if(k<3)label='Verse '+(k+1)+' → '+('ABC'[i])+' · '+say;
  else {say=k===3?'zoom':'right';label=c.question+' + '+say}
 }
 c.pairs9.push(label);
 $$('.roadCard,[data-road=hint]').forEach(b=>b.disabled=true);
 const more=k+1<c.total9,decision=$('#cDecision');
 decision.innerHTML='<span>'+icon('check')+esc(label)+'</span>'+(more?roadButton9('continue','Next →',0,'bigbtn green'):'');
 speak(say);cUpdateMeter(k+1,c.total9);
 if(more&&decision.getBoundingClientRect().bottom>innerHeight)decision.scrollIntoView({block:'nearest'})
}
