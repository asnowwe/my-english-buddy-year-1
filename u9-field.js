'use strict';
// A round may have several connected actions. Preserve the last complete round only.
function fieldLesson9(n){
 const root=document.createElement('div'),total=roadTotal9(n);
 root.className='field9';
 cZone().replaceChildren(root);
 let k=roadStart9(),part=0,won=false,used=[],voice='',keys=[],res=1,hint='',after='',model='';
 if(k>=total)k=0;
 const btn=(type,value,html,cl='f9Pick',attrs='')=>'<button type="button" class="'+cl+'" data-f9="'+type+'" data-key="'+esc(String(value))+'" '+attrs+'>'+html+'</button>';
 const opt=(key,text,cl,attrs)=>btn('pick',key,text,cl,attrs);
 const bar=html=>'<div class="f9Bar">'+html+'</div>';
 const options=(words,prefix='')=>bar(words.map(w=>opt(w,prefix+esc(w))).join(''));
 const photo=(p,alt='',cl='f9Main')=>cPhoto(p,alt,'',cl);
 const play=(s,label)=>btn('hear',s,icon('sound')+label,'sayBtn');
 const deck=(pics,order,labels,cl='')=>'<div class="f9Deck '+cl+'">'+order.map(i=>
  opt(i,photo(pics[i])+'<span>'+esc(labels?labels[i]:String(i+1))+'</span>','f9Image')).join('')+'</div>';
 const show=(title,ms,visual,task,answer,line,correct,tip,complete,reading=complete)=>{
  keys=[String(correct)];voice=line;hint=tip;after=complete;model=reading;
  root.innerHTML='<div class="f9Top"><span class="cRound">Page '+n+'</span><h2>'+title+'</h2>'+cProgress()+'</div>'+
   '<div class="cSplit"><div class="f9Visual">'+visual+'</div><div class="f9Work"><div class="f9Task">'+task+'</div>'+cm(ms)+
   bar((voice?play(voice,'Listen')+btn('slow',voice,icon('slow')+'Slow','sayBtn'):'')+btn('hint','',icon('book')+'Hint','lite'))+
   '<div class="f9Answers">'+answer+'</div><div role="status" class="f9Note"></div></div></div>';
  cUpdateMeter(k,total)
 };
 function arrange(title,ms,visual,task,sentence,spoken,extra=''){
  const words=sentence.split(' '),order=words.map((w,i)=>i);
  // Move the first word and alternate ends so that reading order is never pre-filled.
  const seq=order.filter(i=>i%2).reverse().concat(order.filter(i=>i%2===0));
  show(title,ms,visual,task,'<div class="f9Built" aria-live="polite"></div>'+
   bar(seq.map(i=>opt(i,esc(words[i]))).join('')+btn('undo','',icon('undo')+'Undo','lite')),
   spoken,seq[0],'Listen again. Start with “'+words[0]+'”.',sentence+extra,spoken);
  keys=order.map(String);
  built()
 }
 function built(){
  const line=$('.f9Built',root);
  if(!line)return;
  line.textContent=keys.map((key,i)=>i<used.length?$('[data-key="'+key+'"][data-f9=pick]',root).textContent:'___').join(' ');
  $('[data-f9=undo]',root).disabled=!used.length;
  if(used.length<keys.length)hint='Say it slowly. Find “'+$('[data-key="'+keys[used.length]+'"][data-f9=pick]',root)?.textContent+'”.'
 }
 function proof(){
  if(k<4){
   const speakers=['Mr Omar','Rani','Rider'],items=j9Story.filter(r=>r[2]===k),[s,m,,who]=items[part];
   const lines=items.map(([phrase,,,p],i)=>'<div class="f9Line '+(i===part?'f9Here':'')+'">'+
     (i<part?'✓ '+p+' · ':'')+play(phrase,esc(phrase))+'</div>').join('');
   show('Who says it? · '+(k+1),'Dengar ayat biru. Ikut sebut dan pilih watak yang bercakap.',photo(j9Event[k],'Picture '+(k+1))+lines,
    '“'+esc(s)+'”',options(speakers),s,who,'Follow the speech bubble to the person. '+(k===1?'The rider wears a helmet.':'Mr Omar wears a tie.'),
    items.map(r=>r[3]+' · “'+r[0]+'”').join('  '),s);
   res=items.length;return
  }
  if(k<9){
   const i=k-4,q=cb().sets[i],p=[0,1,2,2,3][i],proof=['the school sign','the motorbike near Rani','Rani saying “I’m sorry.”','Mr Omar asking Rani to look both ways','the white stripes under the pupils'][i];
   const pictures=deck(j9Event,[0,1,2,3],null,part?'':'f9Read');
   show('Check the story · '+(i+1),part?'Pilih gambar yang membuktikan jawapan kamu.':'Baca ayat dan pilih Yes atau No. Kemudian cari bukti dalam gambar.',
    pictures,esc(q.display.replace('picture three','Picture 3')),part?'<div class="f9Built">✓ '+q.answer+' · Find '+proof+'.</div>':options(['Yes','No']),
    q.voice,part?p:q.answer,'Look for '+proof+'.',q.model+' · Picture '+(p+1),q.model);
   if(!part)$$('.f9Read button',root).forEach(b=>{b.dataset.f9='hear';b.dataset.key=j9Story.find(r=>r[2]===+b.dataset.key)[0];b.setAttribute('aria-label','Listen to picture '+b.textContent)});
   res=2;return
  }
  const i=k-9,q=cb().sets[i+2];
  arrange('Fix the sentence · '+(i+1),'Susun perkataan untuk membetulkan ayat yang salah. Baca ayat baharu.',photo(j9Event[2],'Picture 3'),
   '<small>Picture 3 · No</small><s>'+['Rani is happy.','Mr Omar is sad.'][i]+'</s>',q.model.slice(4),q.model)
 }
 function people(){
  const i=k%5,[p,w,other,pic]=j9Field[i],names=j9Feel.map(r=>r[0]),ps=j9Feel.map(r=>r[2]);
  const person=photo(pic,'Person '+(i+1),'f9Person f9P'+i);
  const clue=['His shoulders are down.','Look at the bees and his hands.','Look at her smile and the ball.','He is sitting down. Look at his mouth.','Look at her eyebrows and hands.'][i];
  if(k<5){
   const spot=cb().lines[i],clip=cb().clip;
   const ring='<span aria-hidden="true" class="f9Ring" style="left:'+100*(spot[2]-clip[1])/clip[3]+'%;top:'+100*(spot[3]-clip[2])/clip[4]+'%"></span>';
   show('Find the face · '+(i+1),'Cari nombor yang dibulatkan. Padankan watak itu dengan satu wajah di atas halaman 95.',
    cPhoto(clip,'The five people on the field',ring),'Who is number '+(i+1)+'?',deck(ps,[0,1,2,3,4],names,'f9Faces'),w,names.indexOf(w),clue,j9State(p,w));return
  }
  const question=j9Is(p,w),reply=j9Reply(p,true);
  if(k<10){
   const prompt=['Is ___ ___?','Is '+p+' ___?',question][part],answer=[['he','she'],names,i%2?[reply,j9Reply(p,false)]:[j9Reply(p,false),reply]][part];
   show('Ask a friend · '+(i+1),['Pilih he atau she untuk watak ini.','Pilih perasaan untuk membina soalan.','Baca soalan. Minta rakan menjawab. Pilih jawapan penuh.'][part],
    person,'<small>Number '+(i+1)+'</small>'+prompt,options(answer),question,[p,w,reply][part],
    [i===2||i===4?'This is a girl.':'Look at the man or boy.',clue,'Use the same person word. Say Yes if the feeling matches.'][part],
    question+'  '+reply,reply);
   res=3;return
  }
  const no=j9Reply(p,false),mis=j9Is(p,other);
  show('Change the feeling · '+(i+1),part?'Betulkan perasaan dalam ayat. Tukar giliran.':'Dengar soalan rakan. Pilih jawapan penuh tentang gambar ini.',
   person,'<small>Number '+(i+1)+'</small>'+(part?no+' '+j9State(p,'___'):mis),options(part?names:(i%2?[no,reply,j9Reply(p==='he'?'she':'he',false)]:[reply,j9Reply(p==='he'?'she':'he',false),no])),
   part?no:mis,part?w:no,clue+' Listen for “'+p+'”.',no+' '+j9State(p,w),j9State(p,w));
  res=2
 }
 const colours=['green','red','yellow','blue'],feelings=['happy','angry','happy','sad'];
 function plate(upto){
  const parts=j9Days.map((day,i)=>{
   const filled=i<upto,colour=filled||i===upto&&part?colours[i]:'white';
   return '<div style="--plate:'+({green:'#a0e9b0',red:'#ffaaa7',yellow:'#ffe081',blue:'#90d5ff',white:'#fff'})[colour]+'" class="'+(i===upto?'f9Focus':'')+'">'+
    '<b>'+day+'</b>'+(filled?photo(j9Pics(j9Feel)[feelings[i]],feelings[i],'f9Face'):'<span>?</span>')+'</div>'
  }).join('');
  return '<div class="f9Plate">'+parts+'</div>'
 }
 function project(){
  const pics=j9Plate.map(r=>r[2]);
  if(k<3){
   const [w]=j9Plate[k],why=['Draw four parts on it.','Use these to add colour.','Use this to draw straight lines.'][k];
   show('Pack the materials · '+(k+1),'Baca petunjuk. Dengar nama bahan. Pilih gambar yang betul dan sebut namanya.',
    deck(pics,[2,0,1],['B','C','A'],'f9Kit'),why,'<div class="f9Built">'+(k?j9Plate.slice(0,k).map(r=>'✓ '+r[0]).join(' · '):'Find the picture.')+'</div>',w,k,'Find '+w+'.',w);return
  }
  if(k<8){
   const [s]=j9Plate[k],order=[5,7,3,6,4],seen=j9Plate.slice(3,k);
   show('Make it · Step '+(k-2),'Pilih gambar untuk arahan ini. Buat aksi dengan tangan atau ikut langkah pada pinggan kertas.',deck(pics,order,['','','','C','E','A','D','B'],'f9Steps'),
    s,'<div class="f9List">'+(seen.map(([a],i)=>'<div>✓ '+(i+1)+'. '+a+'</div>').join('')||'Find the first step.')+'</div>',
    s,k,['Find the ruler.','Find the colours with no days.','Look for words around the edge.','Find a pen drawing a face.','Find the plate held up for the class.'][k-3],s);
   $$('.f9Steps button',root).forEach(b=>{if(+b.dataset.key<k){b.disabled=true;b.classList.add('f9Chosen')}});return
  }
  const i=k<12?k-8:k===12?1:3,day=j9Days[i],w=feelings[i],line='On '+day+' I feel '+w+'.';
  if(k<12){
   const cues=bar([2,0,3,1].map(j=>opt(colours[j],'<i class="uColour" style="--colour:'+shades[colours[j]]+'"></i>'+colours[j])).join(''));
   show('Copy the plate · '+(i+1),'Lihat contoh dalam buku. Pilih warna dahulu, kemudian wajah bagi hari ini.',
    '<div class="f9Pair"><div><b>Book</b>'+photo(pics[7],'The finished example')+'</div><div><b>My plate</b>'+plate(i)+'</div></div>',
    '<small>'+day+'</small>'+(part?'How do I feel?':'Which colour?'),
    part?deck(j9Feel.map(r=>r[2]),[0,1,2,3,4],j9Feel.map(r=>r[0]),'f9Faces'):cues,
    part?line:day,part?j9Feel.findIndex(r=>r[0]===w):colours[i],
    'Look at the '+['top left','top right','bottom left','bottom right'][i]+'. '+(part?'Look at the mouth.':'Find '+colours[i]+'.'),line);
   res=2;return
  }
  arrange('Show and tell · '+(k-11),'Susun ayat dan tunjuk bahagian pinggan yang betul. Sebut ayat sebagai watak rekaan.',plate(4),
   'Point to '+day+'.',line,line,k===13?' Now draw your own four faces.':'')
 }
 function calm(){
  const pics=j9Calm.map(r=>r[2]),actions=j9Calm.map(r=>r[0]),hints=['Look for the thought bubble.','Find two people talking.','Look for numbers.','Find the chair in a quiet room.'];
  if(k<4){
   show('Read and mime · '+(k+1),'Perhatikan gambar. Pilih ayat yang sepadan dan tunjuk aksi itu sambil duduk.',
    photo(pics[k],'Action '+(k+1)),'What can he do?',options([actions[1],actions[3],actions[0],actions[2]]),actions[k],actions[k],hints[k],actions[k]);return
  }
  if(k<12){
   const i=k%4,[w,j,other,pic]=j9Cases[i],sentence=j9Sentence(w,j),lead='When I’m '+w+', I ',ending=sentence.slice(lead.length);
   if(k<8){
    const order=[0,3].includes(i)?[ending,other+'.']:[other+'.',ending];
    show('Read and choose · '+(i+1),part?'Sekarang tunjuk gambar tindakan itu.':'Baca kedua-dua pilihan seperti dalam buku. Pilih a atau b.',
     part?deck(pics,[0,1,2,3]):photo(pic,'Child '+(i+1),'f9Child'),lead+(part?ending:'…'),
     part?'<div class="f9Built">Find the action.</div>':bar(order.map((s,a)=>opt(a,'<b>'+(a?'b':'a')+'</b> '+s)).join('')),
     part?sentence:lead,part?j:order.indexOf(ending),hints[j],sentence);res=2;return
   }
   arrange('Say the whole line · '+(i+1),'Susun semua perkataan. Seorang murid baca, rakan tunjuk aksi. Kemudian tukar giliran.',
    '<div class="f9Story">'+photo(pic,'Child '+(i+1),'f9Child')+photo(pics[j],'Action '+(j+1))+'</div>',
    'Feeling + action',sentence,sentence);return
  }
  if(k===12){
   show('Help Sam · Two ideas','Cari kedua-dua tindakan bagi watak yang marah dalam dua soalan buku. Pilih satu demi satu.',
    '<div class="f9Story">'+photo(j9Cases[0][3],'First example','f9Child')+photo(j9Cases[3][3],'Second example','f9Child')+'</div>',
    '“I’m angry.”',deck(pics,[0,1,2,3]),'I’m angry.',0,'Find the numbers and the thought bubble.','Count from one to ten. Stop and think.','Stop and think.');
   keys=['0','2'];return
  }
  show('Help Sam · Find help','Sam rasa sedih. Pilih gambar orang berbual. Pilih ayat untuk membantu Sam.',
   part?photo(pics[1],'Two boys talking'):deck(pics,[0,1,2,3]),
   '“I’m sad.” <small>'+(part?'What can Sam do?':'Sam wants to talk. Find the picture.')+'</small>',
   part?options(['Go to a safe place.','Talk to someone.','Count from one to ten.']):'',
   part?'Talk to someone.':'I’m sad.',part?actions[1]:1,hints[1],'Talk to someone. Practise with a partner. “Can you help me, please?”','Talk to someone.');
  res=2
 }
 function view(){
  used=[];res=1;
  [proof,people,project,calm][n-94]();
 }
 function note(line,ok=false){
  const a=$('.f9Note',root);
  a.className='f9Note '+(ok?'f9Yes':'f9Again');a.innerHTML=line;
  if(a.getBoundingClientRect().bottom>innerHeight-5)a.scrollIntoView({block:'nearest'})
 }
 function finish(){
  won=true;roadSolved9(k,total);
  $$('[data-f9=pick],[data-f9=undo],[data-f9=hint]',root).forEach(b=>b.disabled=true);
  if(n===96&&k>=8&&k<12){part=0;$('.f9Pair .f9Plate',root).outerHTML=plate(k-7)}
  note('<strong>✓ '+esc(after)+'</strong>'+bar(play(model,'Repeat')+btn('next','',k+1===total?'Finish ✓':'Next →','bigbtn green')),true);
  speak(model)
 }
 root.addEventListener('click',e=>{
  const b=e.target.closest('button[data-f9]');if(!b||b.disabled||!root.isConnected||!classOn||step!==5||cp()!==n)return;
  const {f9:cmd,key}=b.dataset;
  if(cmd==='hear'||cmd==='slow'){speak(key,cmd==='slow'?.72:1,b);return}
  if(!active)return;
  if(cmd==='next'&&won){
   stopVoice();k++;roadSave9(k);
   if(k===total){b.disabled=true;cUpdateMeter(k,total);return}
   won=false;part=0;view();
   if(root.getBoundingClientRect().top<0)root.scrollIntoView({block:'start'});
   return
  }
  if(won)return;
  if(cmd==='hint'){note(esc(hint));return}
  if(cmd==='undo'&&used.length){const last=used.pop();last.disabled=false;last.classList.remove('f9Chosen');built();$('.f9Note',root).innerHTML='';return}
  if(cmd!=='pick')return;
  const multi=n===97&&k===12;
  if(multi?!keys.includes(key):keys[used.length]!==key){
   note('Try again. '+esc(hint));return
  }
  b.classList.add('f9Chosen');b.disabled=true;used.push(b);
  if(used.length<keys.length){
   if(multi){speak(j9Calm[+key][0]);note('✓ '+j9Calm[+key][0]+' Find one more.')}
   else{built();$('.f9Note',root).innerHTML=''}
   return
  }
  if($('.f9Built',root)&&$('[data-f9=undo]',root))built();
  if(multi)model=j9Calm[+key][0];
  if(++part<res){
   if(n===94&&k<4)speak(voice);
   view();if($('.f9Visual',root).getBoundingClientRect().top<0){const a=innerWidth<=900&&n===95&&k>=5?$('.f9Work',root):root;a.scrollIntoView({block:'start'})}return
  }
  finish()
 });
 view()
}
