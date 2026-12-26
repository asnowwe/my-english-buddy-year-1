'use strict';
// Cooperative tasks for the printed path on page 78 and the three water trials on page 85.
function playSpace8(){
 const zone=cZone();
 zone.innerHTML='<section class="g8">'+cTitle(cb().play)+'<div class="g8Game"></div></section>';
 const root=$('.g8Game',zone);
 const key=(name,i,body,css='g8Card',attrs='')=>'<button type="button" data-g8="'+name+'" data-i="'+i+'" class="'+css+'" '+attrs+'>'+body+'</button>';
 const get=(name,i=0)=>$('[data-g8="'+name+'"][data-i="'+i+'"]',root);
 const bind=fn=>root.onclick=e=>{
  const b=e.target.closest('[data-g8]');
  if(b&&!b.disabled&&root.isConnected&&root.contains(b))fn(b.dataset.g8,+b.dataset.i,b)
 };
 const move=(el,target=el)=>{
  if(!target||modal.open||document.hidden)return;
  target.focus({preventScroll:true});
  if(el.getBoundingClientRect().top<header.offsetHeight+3||el.getBoundingClientRect().bottom>innerHeight-6)el.scrollIntoView({block:'nearest'})
 };
 const audio=(help=true)=>'<div class="cControl">'+key('listen',0,icon('sound')+'Listen','sayBtn')+key('slow',0,icon('slow')+'Slow','sayBtn')+(help?key('hint',0,'Hint','lite'):'')+'</div>';
 const say=(line,button,slow=false)=>speak(line,slow?.73:1,button);
 const note=(en,bm,good=false)=>{
  const msg=$('.g8Note',root);
  msg.innerHTML=en+cm(bm);
  msg.classList.toggle('g8OK',good)
 };
 return {root,key,get,bind,move,audio,say,note}
}
function clothesBoard8(){
 const {root,key,get,bind,move,audio,say,note}=playSpace8();
 // Each stop has one easy sentence and one longer model. The three pairs of shoes are separate squares.
 const stops=[
  ['shoes','blue shoes','kasut biru',119,413,54,54,5],
  ['a T-shirt','a green T-shirt','kemeja-T hijau',181,412,64,64,3],
  ['a cap','a red and blue cap','topi merah dan biru',248,383,64,60,6],
  ['a shirt','a blue shirt','kemeja biru',312,349,65,68,1],
  ['a jacket','a yellow jacket','jaket kuning',376,373,73,65,3],
  ['socks','white socks','stoking putih',364,447,89,52,0],
  ['a hat','a black hat','topi hitam',324,490,82,54,2],
  ['shoes','pink shoes','kasut merah jambu',224,489,89,56,5],
  ['shorts','blue shorts','seluar pendek biru',162,542,73,79,9],
  ['a skirt','a purple skirt','skirt ungu',193,622,90,61,11],
  ['shoes','red shoes','kasut merah',289,642,82,62,8],
  ['a dress','an orange dress','gaun jingga',376,606,67,88,9]
 ];
 const question='What are you wearing?';
 const answer=(i,long=false)=>'I’m wearing '+stops[i][long?1:0]+'.';
 const photo=i=>cPhoto([45,...stops[i].slice(3,7)],'Square '+(i+1),'','g8Clothes');
 const centres=stops.map(([,,,x,y,w,h])=>'left:'+(x+w/2-43)*100/515+'%;top:'+(y+h/2-307)*100/420+'%');
 let turn=0,ready=false;
 root.innerHTML='<div class="g8Split"><div class="g8Track">'+
  cPhoto([45,43,307,515,420],'Clothes path from Start to Finish',stops.map((_,i)=>'<span class="g8Tick" style="'+centres[i]+'" hidden>✓</span>').join('')+
  key('hear',0,'<b></b>','g8Ring','aria-label="Listen to this square"'),'g8Map')+
  '<div class="g8Meter"><span></span><div><i></i></div><strong></strong></div></div>'+
  '<div class="g8Side"></div></div>';
 const panel=$('.g8Side',root),marker=get('hear'),progress=$('.g8Meter',root);
 function next(){
  ready=false;
  const name='AB'[turn%2],partner='BA'[turn%2];
  const other=stops[turn][7];
  marker.style.cssText=centres[turn];
  marker.classList.toggle('g8Last',turn===11);
  $('b',marker).textContent=turn+1;
  $('i',progress).style.width=turn/12*100+'%';
  $('strong',progress).textContent=turn+' / 12';
  $('span',progress).textContent='Square '+(turn+1);
  panel.innerHTML='<div class="g8Turn"><b>'+name+' · Ask</b>'+key('ask',0,question+icon('sound'),'g8Ask')+'</div>'+
    '<div class="g8Target">'+photo(turn)+'</div><h3 tabindex="-1">'+partner+' · I’m wearing ___.</h3>'+
    '<div class="g8Options">'+shuffle([turn,other]).map(i=>key('piece',i,stops[i][0])).join('')+'</div>'+
    audio()+'<div role="status" class="g8Note"></div>';
 }
 function pair(){
  ready=true;
  const name='AB'[turn%2],partner='BA'[turn%2];
  panel.innerHTML='<div class="g8Turn"><b>'+name+' · Ask</b>'+key('ask',0,question+icon('sound'),'g8Ask')+'</div>'+
   '<div class="g8Target">'+photo(turn)+'</div><h3 tabindex="-1">'+partner+' · '+answer(turn)+'</h3>'+
   audio(false)+'<div class="g8Plus"><p>Add a colour</p>'+key('colour',0,answer(turn,true)+icon('sound'),'g8Card')+'</div>'+
   cm('Sebut ayat kepada rakan sebelum bergerak. Cuba tambah warna.')+
   key('move',0,'I said it! '+(turn===11?'Finish':'Move →'),'bigbtn green');
  move(panel,$('h3',panel));say(answer(turn),get('listen'))
 }
 function finish(){
  root.innerHTML='<h3>Finish · 12 / 12</h3>'+cm('Tekan gambar dan ulang ayat dengan warna.')+
    '<div class="g8Collection">'+stops.map((row,i)=>key('review',i,photo(i)+'<span>'+row[1]+icon('sound')+'</span>')).join('')+'</div>';
  classWin()
 }
 bind((k,i,b)=>{
  if(k==='review'){say(answer(i,true),b);return}
  if(!active)return;
  if(k==='listen'||k==='hear'||k==='slow')say(answer(turn),b,k==='slow');
  if(k==='ask')say(question,b);
  if(k==='colour')say(answer(turn,true),b);
  if(!ready&&(k==='hint'||k==='piece')){
   if(k==='piece'&&turn===i){pair();return}
   if(k==='hint'){
    get('piece',turn).classList.add('g8Hint');
    note(stops[turn][0],stops[turn][2])
   }else{
    b.classList.add('g8Try');
    note('Look at the picture. Try again.','Lihat gambar. Cuba lagi.')
   }
   say(answer(turn),get('slow'),true)
  }
  if(k==='move'&&ready){
   stopVoice();
   $$('.g8Tick',root)[turn].hidden=false;
   if(++turn===stops.length){finish();return}
   next();move(root,get('ask'));say(question,get('ask'))
  }
 });
 next()
}
function waterFlows8(){
 const {root,key,get,bind,move,audio,say,note}=playSpace8();
 const rounds=[[0,1],[2,1],[0,2]];
 const primary=['red','yellow','blue'],result=['orange','green','purple'];
 const ink={red:'#ec3b47',yellow:'#ffda18',blue:'#0967dc',green:'#1ba64f',orange:'#ff8420',purple:'#883ec0',water:'#8addfa'};
 const dot=word=>'<i aria-hidden="true" class="g8Dot" style="--dye:'+ink[word]+'"></i>';
 const swatch=(k,i,word)=>key(k,i,dot(word)+word);
 const count=()=>rounds[trial];
 const pair=n=>rounds[n].map(i=>primary[i]).join(' and ');
 const question=n=>'What do '+pair(n)+' make?';
 const answer=n=>'They make '+result[n]+'.';
 let trial=0,phase='',source='',guess=-1,wet=[],dyes=[];
 const record=[];
 root.innerHTML='<div class="g8Split g8Lab"><div class="g8View"><div class="g8Tabs"></div>'+
  '<div class="g8Tank"></div><div class="g8Legend"></div></div><div class="g8Side"></div></div>';
 const panel=$('.g8Side',root),scene=$('.g8Tank',root),legend=$('.g8Legend',root);
 const tabs=$('.g8Tabs',root);
 const x=[105,300,495];
 // Young pupils can tap any part of a cup as well as the keyboard-accessible plus sign.
 scene.onclick=e=>{
  if(phase!=='fill'||e.target.closest('button')||!root.isConnected||!active)return;
  const r=$('.g8Glass',scene).getBoundingClientRect();
  const px=(e.clientX-r.left)*600/r.width,py=(e.clientY-r.top)*335/r.height;
  if(py<80||py>315)return;
  const i=x.findIndex(c=>Math.abs(c-px)<81);
  if(i>=0&&!wet[i])get('fill',i).click()
 };
 const hue=i=>i===1?result[trial]:dyes[i/2]||'water';
 function label(){
  const words=phase==='cups'?['1','2','3']:x.map((_,i)=>i===1?(['observe','flow'].includes(phase)?'?':phase==='read'?result[trial]:'empty'):wet[i]?hue(i):'empty');
  legend.innerHTML=words.map(w=>'<b>'+(ink[w]?dot(w):'')+w+'</b>').join('');
  $('.g8Glass',scene).setAttribute('aria-label',words.join(', '))
 }
 // The front of each clear cup is drawn over the submerged ends of the two folded strips.
 function render(){
  const draw=phase!=='cups',strips=['predict','wait','flow','observe','read'].includes(phase);
  const strip='M112 292 C124 114 139 41 198 41 S258 91 272 292';
  const edge='M-77 99 L-58 296 Q-57 308 0 308 Q57 308 58 296 L77 99';
  const surface='M-77 99 A77 15 0 0 0 77 99';
  const gradient=(id,stops)=>'<linearGradient id="g8'+id+'">'+stops.map(([offset,c,a])=>'<stop offset="'+offset+'" stop-color="'+c+'" stop-opacity="'+a+'"/>').join('')+'</linearGradient>';
  const defs=gradient('clear',[[0,'#4a89a2',.24],[.06,'white',.89],[.16,'white',.05],[.3,'white',.6],[.4,'white',.15],[.89,'white',0],[.94,'#4294b8',.3],[1,'white',.47]])+
    gradient('shade',[[0,'#111967',.18],[.2,'white',.09],[.76,'white',0],[1,'#10034f',.28]])+
    '<clipPath id="g8Cup"><path d="'+edge+' A77 15 0 0 0 -77 99 Z"/></clipPath>';
  const back=(cx,i)=>'<g transform="translate('+cx+' 0)" stroke="#5f90b3" stroke-width="3">'+
    '<ellipse cy="306" rx="76" ry="14" fill="#5992b5" fill-opacity=".18" stroke="none"/>'+
    (draw?'<path d="'+edge+'" fill="#ffffff" fill-opacity=".53"/><ellipse cy="99" rx="77" ry="15" fill="#d1edf9"/><ellipse cy="296" rx="58" ry="10" fill="#cae8f7" stroke="white"/>':
      '<path d="'+edge+'" fill="white" fill-opacity=".42" stroke-dasharray="8 7"/><ellipse cy="99" rx="77" ry="15" stroke-dasharray="8 7" fill="white"/>')+'</g>';
  const towel=flip=>'<g '+(flip?'transform="translate(600 0) scale(-1 1)"':'')+' fill="none">'+
   '<path d="'+strip+'" stroke="#628098" stroke-width="38" opacity=".27"/>'+
   '<path d="'+strip+'" stroke="white" stroke-width="33"/>'+
   '<path class="g8Wick" d="'+strip+'" stroke="'+ink[hue(flip?2:0)]+'" stroke-width="33" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="1"/>'+
   '<path d="'+strip+'" stroke="#296796" stroke-width="23" stroke-opacity=".08" stroke-dasharray="2 4"/>'+
   '<path d="'+strip+'" stroke="white" stroke-width="7" opacity=".34"/></g>';
  const front=(cx,i)=>'<g transform="translate('+cx+' 0)"><g clip-path="url(#g8Cup)"><g class="g8Water" fill="'+ink[hue(i)]+'">'+
    '<rect x="-76" width="152" height="214" fill-opacity=".81"/><rect x="-76" width="152" height="214" fill="url(#g8shade)"/>'+
    '<ellipse rx="73" ry="10" stroke="white" stroke-opacity=".58" stroke-width="2"/><ellipse rx="73" ry="10" fill="white" fill-opacity=".19"/></g>'+
    '<path d="'+edge+'" fill="url(#g8clear)"/><path d="M-49 132 L-41 241" stroke="white" opacity=".62" stroke-width="6" stroke-linecap="round"/>'+
    '</g><path d="'+edge+'" stroke="#6396b9" stroke-width="3" fill="none"/>'+
    '<path d="'+surface+'" stroke="#5697c1" stroke-width="8" fill="none"/><path d="'+surface+'" stroke="white" stroke-width="4" fill="none"/></g>';
  scene.classList.toggle('g8Pour',phase==='fill');
  scene.innerHTML='<svg class="g8Glass" viewBox="0 0 600 335" aria-label="Three spaces" role="img"><defs>'+defs+'</defs>'+x.map(back).join('')+
    (strips?towel(false)+towel(true):'')+(draw?x.map(front).join(''):'')+'</svg>'+
    (phase==='fill'?x.map((cx,i)=>key('fill',i,(wet[i]?'✓':'+'),'g8Fill','style="left:'+cx/6+'%" aria-label="Add water to cup '+(i+1)+'" '+(wet[i]?'disabled':''))).join(''):'');
  label();
  const water=$$('.g8Water',scene),papers=$$('.g8Wick',scene);
  function setLevel(progress){
   const transfer=Math.max(0,(progress-.52)/.48);
   papers.forEach(el=>el.setAttribute('stroke-dashoffset',Math.max(0,1-progress*1.95)));
   water.forEach((el,i)=>{
    const amount=i===1?96*transfer:wet[i]?139-43*transfer:0;
    el.style.visibility=amount>0?'visible':'hidden';
    el.setAttribute('transform','translate(0 '+(304-amount)+')')
   })
  }
  setLevel(['observe','read'].includes(phase)?1:0);
  return setLevel
 }
 function puzzle(k,heading,bm,buttons,line){
  phase=k;source=line;
  tabs.innerHTML='<b>Test '+(trial+1)+' / 3</b>'+rounds.map((_,i)=>'<span class="'+(i===trial?'g8Now':'')+'">'+(i<trial||i===trial&&phase==='read'?'✓':i+1)+'</span>').join('');
  panel.innerHTML='<h3 tabindex="-1">'+heading+'</h3>'+cm(bm)+buttons+audio(!['predict','wait','read'].includes(k))+'<div class="g8Note" role="status"></div>';
  render();
  if(k!=='cups'||trial>0)move(root,$('h3',panel))
 }
 const choices=(items,kind='')=>'<div class="g8Options '+kind+'">'+items.join('')+'</div>';
 const pickColour=k=>choices(result.map((word,i)=>swatch(k,i,word)),'g8Three');
 function begin(){
  wet=[];dyes=[];guess=-1;
  puzzle('cups','1 · How many cups?','Berapa cawan plastik yang kita perlukan?',
   choices([2,3,4].map(n=>key('cups',n,'<span class="g8Cups">'+'<i></i>'.repeat(n)+'</span>'+n)),'g8Three'),'Line up three cups.')
 }
 function fill(){
  puzzle('fill','2 · Add water','Tekan dua cawan di hujung. Biarkan cawan tengah kosong.',
   '<p>Tap the two end cups.</p>'+key('middle',0,'Leave the middle cup empty.'+icon('sound'),'g8Ask g8Empty'),'Add water.')
 }
 function colour(){
  const id=count()[dyes.length];
  puzzle('dye','3 · Add '+pair(trial),'Pilih warna pertama untuk cawan kiri. Pilih warna kedua untuk cawan kanan.',
    '<p>'+ (dyes.length?'Right':'Left')+' cup · '+primary[id]+'</p>'+choices(primary.map((word,i)=>swatch('dye',i,word)),'g8Three'),
    'Add '+pair(trial)+' food colouring.')
 }
 function towels(){
  puzzle('towels','4 · Join the cups','Apa yang menyambungkan cawan? Pilih bahan.',
    choices([['cups',[48,658,249,101,47]],['paper towels',[48,939,237,99,60]]].map(([s,rect],i)=>key('towels',i,cPhoto(rect,'','','g8Material')+s)),'g8Stuff'),
    'Place paper towels.')
 }
 function predict(){
  puzzle('predict',question(trial),'Teka warna yang akan muncul di tengah.',
    '<p>Make a guess.</p>'+pickColour('predict'),question(trial))
 }
 function wait(){
  puzzle('wait','Wait for one hour','Dalam eksperimen sebenar, tunggu satu jam. Tekan untuk melihatnya dengan cepat.',
    '<p class="g8Guess">I think it is '+dot(result[guess])+result[guess]+'.</p>'+key('wait',0,'Skip ahead 1 hour →','bigbtn blue'),'Wait for one hour.')
 }
 function flow(){
  phase='flow';stopVoice();
  const level=render();
  panel.innerHTML='<h3>Watch the water</h3>'+cm('Perhatikan air bergerak melalui tuala kertas.')+'<div class="g8Time"><span></span><b></b></div>';
  const bar=$('.g8Time span',panel),clock=$('.g8Time b',panel);
  const start=performance.now();
  function tick(now){
   if(!root.isConnected||!active||phase!=='flow')return;
   const p=matchMedia('(prefers-reduced-motion:reduce)').matches?1:Math.max(0,Math.min(1,(now-start)/3200));
   level(p);bar.style.width=p*100+'%';clock.textContent=Math.floor(p*60)+' min';
   if(p===1){
    puzzle('observe','What colour is in the middle?','Selepas satu jam, lihat cawan tengah. Pilih warna yang terbentuk.',
     '<p>After 1 hour</p>'+pickColour('observe'),question(trial));
    return
   }
   requestAnimationFrame(tick)
  }
  tick(start)
 }
 function read(){
  const y=guess===trial;
  record.push(guess);
  puzzle('read',answer(trial),'Baca jawapan kepada rakan. Catat warna baharu.',
    '<p class="g8Guess">I guessed '+dot(result[guess])+result[guess]+'.</p><p class="g8Guess">I see '+dot(result[trial])+result[trial]+'.</p>'+
    key('next',0,trial<2?'Next test →':'My results →','bigbtn green'),answer(trial));
  note(y?'You predicted it!':'Now you know!',y?'Tepat sekali!':'Bagus memerhati.',true);
  say(answer(trial),get('listen'))
 }
 function summary(){
  root.innerHTML='<h3>My results · 3 / 3</h3>'+cm('Tekan setiap baris dan sebut warna baharu bersama rakan.')+
   '<div class="g8Results">'+rounds.map(([a,b],i)=>{
    const cell=w=>'<span>'+dot(w)+w+'</span>';
    return key('review',i,'<span>'+cell(primary[a])+' + '+cell(primary[b])+' = '+cell(result[i])+icon('sound')+'</span><small>My guess · '+result[record[i]]+'</small>')
   }).join('')+'</div>';
  classWin()
 }
 bind((k,i,b)=>{
  if(k==='review'){say(answer(i),b);return}
  if(!active)return;
  if(k==='listen'||k==='slow'){say(source,b,k==='slow');return}
  if(k==='middle'){say('Leave the middle cup empty.',b);return}
  if(k!=='hint'&&k!==phase&&!(k==='next'&&phase==='read'))return;
  const tip=(idx,msg,text=source)=>{
   if(k!=='hint')b.classList.add('g8Try');
   get(phase,idx).classList.add('g8Hint');note(k==='hint'?text:'Try again. '+text,msg);say(text,get('slow'),true)
  };
  if(phase==='cups'){
   if(i!==3){tip(3,'Gunakan tiga cawan.');return}
   say(source);fill();return
  }
  if(phase==='fill'){
   if(k==='hint'||i===1){tip(wet[0]?2:0,'Pilih cawan di hujung.','Leave the middle cup empty.');return}
   wet[i]=true;say(source);
   if(wet[0]&&wet[2])colour();
   else{render();note('One more cup.','Isi satu lagi cawan di hujung.');move(scene,get('fill',i?0:2))}
   return
  }
  if(phase==='dye'){
   if(k==='hint'||i!==count()[dyes.length]){tip(count()[dyes.length],'Ikut susunan warna.');return}
   dyes.push(primary[i]);say(source);
   if(dyes.length===2)towels();else colour();
   return
  }
  if(phase==='towels'){
   if(i!==1){tip(1,'Gunakan dua helai tuala kertas.');return}
   say(source);predict();return
  }
  if(phase==='predict'){guess=i;say(result[i]);wait();return}
  if(phase==='wait'){flow();return}
  if(phase==='observe'){
   if(k==='hint'||i!==trial){tip(trial,'Lihat warna dalam cawan tengah.',answer(trial));return}
   read();return
  }
  if(phase==='read'){
   stopVoice();
   if(++trial===3)summary();else begin()
  }
 });
 begin()
}
