'use strict';
// Front-view teaching diagram. A letter group can have more than one sound.
// The selected word, not its spelling alone, determines which pose to show.
window.PHMouth = (() => {
 const sounds = {
  s: ['s','S','air','Keep your teeth close. Hiss like a snake.','Rapatkan gigi. Desis seperti ular.'],
  a: ['æ','A','voice','Open wide. Keep your tongue low and forward.','Buka mulut luas. Rendahkan lidah di depan.'],
  t: ['t','T','pop','Touch the ridge behind your top teeth. Let go quickly.','Sentuh gusi di belakang gigi atas dengan hujung lidah. Lepaskan cepat.'],
  p: ['p','M','pop','Close your lips. Open them with a little puff.','Tutup bibir. Buka sambil hembus sedikit udara.'],
  i: ['ɪ','I','voice','Smile a little. Keep the sound short.','Senyum sedikit. Bunyikan dengan pendek.'],
  n: ['n','T','nose','Tongue tip up behind your top teeth. Hum through your nose.','Letak hujung lidah di belakang gigi atas. Dengungkan melalui hidung.'],
  m: ['m','M','nose','Close your lips gently. Hum through your nose.','Tutup bibir perlahan-lahan. Dengungkan melalui hidung.'],
  d: ['d','T','stop','Touch the ridge behind your top teeth. Use your voice and let go.','Sentuh gusi belakang gigi atas dengan hujung lidah. Suarakan dan lepaskan.'],
  g: ['ɡ','K','stop','Lift the back of your tongue. Use your voice and let go.','Angkat belakang lidah. Suarakan dan lepaskan.'],
  o: ['ɒ','O','voice','Open your mouth. Round your lips a little. Keep it short.','Buka mulut. Bundarkan bibir sedikit. Bunyikan dengan pendek.'],
  k: ['k','K','pop','Lift the back of your tongue. Let the air out quickly.','Angkat belakang lidah. Lepaskan udara dengan cepat.'],
  e: ['e','E','voice','Smile gently. Open your jaw a little.','Senyum sedikit. Buka rahang sedikit.'],
  u: ['ʌ','U','voice','Relax your lips. Open your mouth for a short sound.','Rehatkan bibir. Buka mulut dan bunyikan dengan pendek.'],
  r: ['r','R','voice','Curl your tongue tip up a little. Keep it off the roof of your mouth.','Angkat dan lengkungkan sedikit hujung lidah tanpa menyentuh lelangit.'],
  h: ['h','H','air','Open your mouth. Breathe out as if to mist a mirror.','Buka mulut. Hembus seperti hendak mengaburkan cermin.'],
  b: ['b','M','stop','Close your lips. Use your voice as you open them.','Tutup bibir. Buka bibir sambil bersuara.'],
  f: ['f','F','air','Rest your top teeth on your bottom lip. Blow gently.','Sentuh bibir bawah dengan gigi atas. Hembus perlahan.'],
  l: ['l','L','voice','Touch the ridge behind your top teeth. Let air pass round your tongue.','Sentuh gusi belakang gigi atas dengan hujung lidah. Biarkan udara lalu di sisi lidah.'],
  j: ['dʒ','J','buzz','Push your lips forward a little. Let a short buzz out quickly.','Muncungkan bibir sedikit. Lepaskan bunyi pendek sambil bersuara.'],
  v: ['v','F','buzz','Touch your bottom lip with your top teeth. Add a buzz.','Sentuh bibir bawah dengan gigi atas. Bunyikan dengan getaran suara.'],
  w: ['w','W','glide','Round your lips. Open them as you glide into the next sound.','Bundarkan bibir. Buka bibir sambil menyambung bunyi seterusnya.'],
  x: ['ks','K','ks','Start at the back with k. Go straight into a hiss.','Mulakan bunyi k di belakang lidah. Terus sambung dengan desisan s.'],
  y: ['j','I','glide','Smile a little. Lift the front of your tongue and glide on.','Senyum sedikit. Angkat bahagian depan lidah dan sambungkan bunyi.'],
  z: ['z','S','buzz','Keep your teeth close. Buzz like a bee.','Rapatkan gigi. Berdengung seperti lebah.'],
  qu: ['kw','K','kw','Say k, then round your lips for w. Join the two sounds.','Bunyikan k, kemudian bundarkan bibir untuk w. Cantumkan kedua-dua bunyi.'],
  ch: ['tʃ','J','ch','Round your lips a little. Let the air out in a short burst.','Bundarkan bibir sedikit. Lepaskan udara dengan cepat.'],
  sh: ['ʃ','SH','air','Push your lips forward. Blow softly to tell a friend to be quiet.','Muncungkan bibir. Hembus perlahan seperti meminta kawan diam.'],
  th: ['θ','TH','air','Show just the tip of your tongue between your teeth. Blow gently.','Letakkan hujung lidah sedikit di antara gigi. Hembus perlahan.'],
  dh: ['ð','TH','buzz','Show just the tip of your tongue between your teeth. Add your voice.','Letakkan hujung lidah sedikit di antara gigi. Bunyikan dengan suara.'],
  ng: ['ŋ','K','nose','Lift the back of your tongue. Hum through your nose. Stop there.','Angkat belakang lidah. Dengungkan melalui hidung. Berhenti di situ.'],
  ai: ['eɪ','E','toI','Smile a little. Glide from an open mouth to a smaller smile.','Senyum sedikit. Buka mulut, kemudian kecilkan bukaan sambil bersuara.'],
  ee: ['iː','EE','voice','Spread your lips in a smile. Hold the sound.','Lebarkan bibir seperti tersenyum. Panjangkan bunyi.'],
  igh: ['aɪ','A','toI','Open wide. Glide into a little smile.','Buka mulut luas. Sambung bunyi sambil tersenyum sedikit.'],
  oa: ['əʊ','H','toW','Start with relaxed lips. Slowly round them.','Rehatkan bibir. Bundarkan perlahan-lahan sambil bersuara.'],
  oo: ['uː','W','voice','Make a small circle with your lips. Hold the sound.','Bundarkan bibir menjadi bulatan kecil. Panjangkan bunyi.'],
  book: ['ʊ','B','voice','Round your lips loosely. Make a short sound.','Bundarkan bibir sedikit. Bunyikan dengan pendek.'],
  ar: ['ɑː','AR','voice','Open wide. Keep your tongue low and back. Hold the sound.','Buka mulut luas. Rendahkan lidah ke belakang. Panjangkan bunyi.'],
  or: ['ɔː','OR','voice','Round your lips. Keep your mouth open and hold the sound.','Bundarkan bibir. Kekalkan bukaan mulut dan panjangkan bunyi.'],
  ur: ['ɜː','H','voice','Relax your lips. Hold a steady sound in the middle of your mouth.','Rehatkan bibir. Panjangkan bunyi di tengah mulut.'],
  ow: ['aʊ','AR','toW','Open wide. Glide into a small circle with your lips.','Buka mulut luas. Sambung bunyi sambil membundarkan bibir.'],
  oi: ['ɔɪ','OR','toI','Start with round lips. Glide into a little smile.','Bundarkan bibir. Sambung bunyi sambil tersenyum sedikit.'],
  schwa: ['ə','H','voice','Relax your lips. Make a short, soft sound.','Rehatkan bibir. Bunyikan dengan pendek dan lembut.']
 };
 const aliases={c:'k',ck:'k',ff:'f',ll:'l',ss:'s',zz:'z',ay:'ai',er:'ur',ir:'ur',oo2:'book',ou:'ow',oy:'oi',th2:'dh'};
 const sound = id => Object.hasOwn(sounds,id)?sounds[id]:Object.hasOwn(aliases,id)?sounds[aliases[id]]:['','rest','rest','Watch the lips.','Lihat pergerakan bibir.'];
 // Half width, lip gap, roundness, upper teeth, lower teeth, tongue height,
 // tongue extension, smile. Units use the fixed frontal drawing coordinates.
 const poses = {
  rest:[78,2,0,0,0,0,0,1],
  A:   [92,64,0,13,6,19,0,7],
  AR:  [84,66,.14,11,5,13,0,0],
  S:   [88,26,0,14,11,0,0,6],
  T:   [79,30,0,11,6,22,0,2],
  M:   [77,0,0,0,0,0,0,0],
  I:   [86,29,0,12,5,9,0,7],
  K:   [79,40,.05,10,4,13,0,0],
  O:   [68,58,.68,5,1,10,0,0],
  E:   [91,44,0,13,7,11,0,8],
  U:   [82,49,.07,9,4,12,0,1],
  R:   [61,32,.66,6,2,19,0,0],
  H:   [76,38,.18,7,2,10,0,1],
  F:   [82,15,.01,15,0,0,0,3],
  L:   [85,40,0,11,6,33,0,3],
  J:   [70,24,.42,12,9,3,0,2],
  W:   [48,29,1,0,0,1,0,0],
  SH:  [65,28,.62,12,10,1,0,2],
  TH:  [85,31,0,14,5,19,1,4],
  EE:  [100,25,0,12,7,6,0,10],
  B:   [59,35,.75,3,1,7,0,0],
  OR:  [59,46,.87,2,1,6,0,0]
 };
 let serial=0;
 const ids=token=>suffix=>'url(#'+token+suffix+')';
 const grad=(id,...colours)=>'<linearGradient id="'+id+'" x2="0%" y2="100%">'+colours.map((c,i)=>'<stop offset="'+(100*i/(colours.length-1))+'%" stop-color="'+c+'"/>').join('')+'</linearGradient>';
 function defs(k){
   return '<defs><g id="'+k+'upperRow">'+teeth(k)+'</g><g id="'+k+'lowerRow">'+teeth(k,true)+'</g>'+
    grad(k+'skin','#ffbb87','#ffd39f','#ffbf8c')+
    grad(k+'shadow','#e58e69','#ffbc90')+
    grad(k+'cavity','#421c35','#6a243b','#973646')+
    grad(k+'teeth','#e2dbcc','#fffefd','#fff')+
    grad(k+'bottom','#fff','#f4efef','#e6d8d6')+
    grad(k+'up','#e87265','#ce514d')+
    grad(k+'down','#f06961','#ff9681')+
    grad(k+'tongue','#ffa097','#fa6777','#d84461')+
    '<radialGradient id="'+k+'cheeks"><stop stop-color="#ed6f5d" stop-opacity=".48"/><stop offset="1" stop-color="#f46f5d" stop-opacity="0"/></radialGradient>'+
   '</defs>';
 }
 const cheek=ref=>`<ellipse cx="114" cy="39" rx="46" ry="39" fill="${ref('cheeks')}"/>
   <g fill="#d17b5b" opacity=".68"><circle cx="112" cy="34" r="2.3"/><circle cx="101" cy="42" r="2.7"/><circle cx="122" cy="43" r="2.5"/></g>
   <path d="M9 27 C13 25 22 20 27 24 C26 30 18 32 9 27" fill="#ab5946"/>
   <path d="M29 32 Q46 28 32 12 Q40 26 29 32" fill="#d27952"/>`;
 function face(k){
  const ref=ids(k);
  return `<rect x="-200" width="400" height="200" fill="#d5f7fb"/>
  <path fill="#2a969f" opacity=".13" d="M-175 0 Q-172 158 -81 204 H81 Q172 158 175 0"/>
  <path fill="${ref('skin')}" d="M-169 0 Q-165 172 -59 205 H59 Q165 172 169 0"/>
  <g>${cheek(ref)}</g><g transform="scale(-1 1)">${cheek(ref)}</g>
  <path d="M-20 22 Q0 32 20 22 Q0 44 -20 22" fill="#e98d61"/>
  <ellipse rx="13" ry="6" cy="10" fill="#ffe5b7"/>
  <path d="M-9 32 Q-14 41 -8 48 H8 Q14 41 9 32 Q0 39 -9 32" fill="${ref('shadow')}" opacity=".38"/>`;
 }
 // Upper and lower incisors follow two shallow arcs. Clip both rows to
 // the changing aperture so a closed lip always covers teeth and tongue.
 function teeth(k,lower=false){
  let side='',x=0;
  for (const w of lower?[18,17,17,17,17,15]:[25,22,19,16,14,12]){
    const y=-.0023*x*x;
    side+=`<path d="M${x} ${y-28}v23q0 5 4 5h${w-8}q4 0 4 -5v-23z"/>`;x+=w;
  }
  return `<g stroke="#d9c9c4" stroke-width=".95" fill="${ids(k)(lower?'bottom':'teeth')}">${side}<g transform="scale(-1 1)">${side}</g></g>`;
 }
 function cues(mode,t=0){
  const pre=t===0,weight=pre ? .78 : .67+.33*Math.sin(t*Math.PI*3)**2;
  const air=['air','ch','pop','ks'].includes(mode); const nasal=mode==='nose';
  const x=nasal?46:117,y=nasal?22:92;
  let m='';
  if(air){
    const a=pre?0:7*Math.sin(t*Math.PI*3);
    m=`<path d="M${x+4+a} ${y-14}q14 -6 22 -5 q9 2 5 9 M${x+7+a} ${y}h34 M${x+4+a} ${y+14}q14 6 22 5q9 -2 5 -9"/>`;
  }else if(mode!=='rest'){
    let paths='';
    const count=nasal?2:3;
    for(let i=0;i<count;i++){
      const h=8+7*i, r=nasal?3:6;
      paths+=`<path opacity="${pre?1:Math.min(1,.44+.7*Math.sin(t*Math.PI*3-i*.62)**2)}" d="M${x+i*11} ${y-h} q${r+i*3} ${h} 0 ${2*h}"/>`;
    }
    m=paths+'<g transform="scale(-1 1)">'+paths+'</g>';
  }
  return m?`<g fill="none" stroke-linecap="round" opacity="${weight}"><g stroke="#fff" stroke-width="8">${m}</g><g stroke="${air?'#008bb3':'#7840b2'}" stroke-width="4.2">${m}</g></g>`:'';
 }
 const fixed=n=>+n.toFixed(2);
 function lips(k,pose,mode,t){
  const [w,g,r,top,bottom,high,tip,smile]=pose;
  const ref=ids(k), gap=g>.25;
  const y=89+.12*g+3*r, a=y-.46*g,b=y+.54*g, c=y-smile;
  const i=w*(1-r*.43), shoulder=(.56+r*.21)*i;
  const round=Math.max(0, Math.min(1,(g-10)/57+r*.46));
  const topLine=`M${-i} ${c}C${-shoulder-(i-shoulder)*round*.87} ${a+smile*.21+g*.14*round} ${-i*.39} ${a-2} 0 ${a}C${i*.39} ${a-2} ${shoulder+(i-shoulder)*round*.87} ${a+smile*.21+g*.14*round} ${i} ${c}`;
  const bottomLine=gap?`C${shoulder+(i-shoulder)*round} ${b+3-g*.21*round} ${i*.42} ${b} 0 ${b}C${-i*.42} ${b} ${-shoulder-(i-shoulder)*round} ${b+3-g*.21*round} ${-i} ${c}`:'';
  const aperture=topLine+bottomLine+'Z';
  const up=a-13-6*r,lo=b+18+7*r;
  const bow=`M${-w} ${c}C${-w*(.64+.22*round)} ${c-3-g*.22*round} ${-w*(.46+.14*round)} ${up-11+8*round} ${-w*.16} ${up-3}Q0 ${up+1} ${w*.16} ${up-3} C${w*(.46+.14*round)} ${up-11+8*round} ${w*(.64+.22*round)} ${c-3-g*.22*round} ${w} ${c}`;
  const rim=`M${w} ${c}C${w*(.66+.21*round)} ${c+7+g*.29*round} ${w*(.59+.03*round)} ${lo} 0 ${lo}C${-w*(.59+.03*round)} ${lo} ${-w*(.66+.21*round)} ${c+7+g*.29*round} ${-w} ${c}`;
  const seam=`M${-w} ${c} Q0 ${c-smile*.56} ${w} ${c}`;
  const tuck=tip>.05,ty=b-high,tw=tuck?26:g>49?57:high>18?27:48;
  const tongue=`<g transform="translate(0 ${ty})">
    <path d="M${-tw*1.55} 55 Q${-tw} -1 -8 0 L8 0 Q${tw} -1 ${tw*1.55} 55Z" fill="${ref('tongue')}" stroke="#b24460" stroke-width="2"/>
    <path d="M-2 1 Q0 9 0 19 Q2 9 2 1" fill="#c83f55" opacity=".66"/></g>`;
  const breath=(mode==='pop'||mode==='stop')&&t>0&&t<.43 ? .22 : 1;
  const mouthInside=gap?`<clipPath id="${k}hole"><path d="${aperture}"/></clipPath>
    <path fill="${ref('cavity')}" d="${aperture}"/>
    <g clip-path="url(#${k}hole)">
      ${high>0?tongue:''}
      <g transform="translate(0 ${b-bottom}) scale(1 -1)">${bottom>.9?'<use href="#'+k+'lowerRow"/>':''}</g>
      <g transform="translate(0 ${a+top})">${top>.9?'<use href="#'+k+'upperRow"/>':''}</g>
    </g>`:'';
  return `<ellipse rx="${w*.41}" ry="5" cy="${lo+7}" fill="#c36243" opacity=".25"/>
   <path d="${bow}Q0 ${c+6} ${-w} ${c}Z" fill="${ref('up')}" stroke="#ba5551" stroke-width="1.6"/>
   <path d="${rim}Q0 ${c-3} ${w} ${c}Z" fill="${ref('down')}" stroke="#c85550" stroke-width="1.5"/>
   <path d="${seam}" fill="none" stroke="#852d42" stroke-width="3.4" stroke-linecap="round"/>
   ${mouthInside}
   <path fill="none" d="${gap?aperture:topLine}" stroke="#8d2f3f" stroke-linejoin="round" stroke-width="2.6"/>
   <path d="M${-w*.24} ${lo-8} q${w*.2} 5 ${w*.37} 1" stroke="#ffccc1" stroke-width="3.9" opacity=".88" fill="none" stroke-linecap="round"/>
   ${tuck?`<path d="M-24 ${a+top+1} Q0 ${a+top-1} 24 ${a+top+1} C31 ${b+tip*11} -31 ${b+tip*11} -24 ${a+top+1}" fill="${ref('tongue')}" stroke="#b94558" stroke-width="2.1"/>
   <path d="M-2 ${a+top+1} q2 5 2 12 q2 -7 2 -12Z" fill="#b1445c" opacity=".65"/>`:''}
   <g opacity="${breath}">${cues(mode,t)}</g>`;
 }
 const tasks=new WeakMap();
 function render(id){
  const [,start,mode]=sound(id),k='phm'+(++serial);
  return `<svg class="phMouth" data-pose="${k}" viewBox="-200 0 400 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${sound(id)[3]}">${defs(k)}${face(k)}<g class="phMouthPose">${lips(k,poses[start],mode,0)}</g></svg>`;
 }
 const blend=(a,b,t)=>a.map((v,i)=>fixed(v+(b[i]-v)*t*t*(3-2*t)));
 function phase(start,mode,t){
  const open=start==='K'?'U':'H';
  const end={toI:'I',toW:'W',kw:'W',ks:'S',glide:'H',ch:'SH',buzz:start==='J'?'SH':null,stop:open,pop:open}[mode];
  if(t<.2)return blend(start==='M'?poses.H:poses.rest,poses[start],t/.2);
  if(end&&t>.4)return blend(poses[start],poses[end],Math.min(1,(t-.4)/(mode==='pop'||mode==='stop' ? .19 : .43)));
  return poses[start];
 }
 function animate(root,id,ms=920){
  const svg=root?.matches?.('.phMouth')?root:root?.querySelector?.('.phMouth');
  if(!svg)return;
  const context=svg.querySelector('.phMouthPose'),k=svg.dataset.pose;
  if(!context||!k)return;
  const [,start,mode,tip]=sound(id),old=tasks.get(svg);
  if(old)cancelAnimationFrame(old);
  svg.setAttribute('aria-label',tip);
  const duration=Math.max(1,Number(ms)||920);
  const timer=performance.now();
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function draw(t){
   const effect=mode==='kw'&&t<.42?'pop':mode;
   context.innerHTML=lips(k,phase(start,mode,t),effect,t);
  }
  if(reduced){draw(.34);tasks.delete(svg);return}
  let previous=-Infinity;
  function frame(now){
    if(!svg.isConnected){tasks.delete(svg);return}
    const t=Math.min(1,Math.max(0,(now-timer)/duration));
    if(t===1||now-previous>=30){draw(t);previous=now}
    if(t<1)tasks.set(svg,requestAnimationFrame(frame));
    else tasks.delete(svg);
  }
  frame(timer);
 }
 return Object.freeze({render,animate,tip:id=>sound(id)[3],bm:id=>sound(id)[4],ipa:id=>sound(id)[0]});
})();
