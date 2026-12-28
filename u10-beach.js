'use strict';
// Love Our Beach · spreads 55–58. All hot areas use absolute coordinates on the 1200-unit spreads.
(()=>{
 const choose=(pic,ask,ms,opts,key,hint,good,line,read=good)=>({pic,ask,ms,opts,key,hint,good,line,read});
 const picChoices=(pics,order)=>order.map((i,j)=>({text:'ABCDEF'[j],pic:pics[i]}));
 const arrange=(pic,ask,ms,s,hint,extra=[],line=s)=>({pic,ask,ms,build:s.split(' '),extra,hint,line,good:s,read:s});
 const pair=(pic,ask,ms,speak,hint,confirm='We took turns!')=>({pic,ask,ms,speak,hint,confirm,good:speak.at(-1),read:speak.at(-1)});
 const model=(words,ms,pics)=>words.map((w,i)=>[w,ms[i],pics[i]]);
 const phrase=(pic,s,bad,missing,id,hint)=>{
  const opts=id%2?[missing,bad]:[bad,missing];
  return choose(pic,s.replace(missing,'___'),'Pilih perkataan yang hilang. Baca seluruh frasa dan tunjuk aksi sambil duduk.',opts,opts.indexOf(missing),hint,s,s)
 };
 const hunt=(pic,spots,areas,word,key,hint,what='action',cover=true)=>({
  ask:'Listen. Find the '+what+'.',ms:'Dengar dahulu. Tekan sasaran dalam gambar dan ikut sebut.',pic,spots,areas,key,cover,hint,line:word,require:true,good:word,read:word
 });
 const actions=['have a picnic','go swimming','play with a ball','fly a kite','go surfing','collect seashells','make a sandcastle','take a photo','eat ice cream'];
 const bm=['berkelah','berenang','bermain bola','bermain layang-layang','meluncur ombak','mengutip kulit kerang','membina istana pasir','mengambil gambar','makan aiskrim'];
 const detail=[
  [55,60,249,203,119],[55,442,184,124,51],[55,320,281,218,143],[55,379,0,172,182],
  [55,959,106,145,128],[55,581,258,150,161],[55,677,324,190,195],[55,865,306,136,194],[55,1004,233,95,166]
 ];
 const labels=[
  [83,210,145,35],[352,236,144,35],[275,424,172,36],[217,501,120,36],
  [847,153,114,36],[729,267,177,36],[673,523,189,36],[881,501,148,36],[1018,468,151,37]
 ];
 const targets=[
  [[0,211,85,159],[83,244,162,124]],[[450,184,101,50]],
  [[326,292,93,95],[429,279,105,182],[446,460,124,151],[368,364,78,58]],
  [[387,0,96,114],[459,100,88,83],[84,364,136,269],[220,376,59,85],[80,621,182,156]],
  [[967,106,112,124]],[[586,264,88,127],[681,267,50,100],[627,389,87,27]],
  [[731,327,63,104],[696,424,84,68],[776,357,103,155]],[[879,310,96,191],[871,362,52,59]],
  [[1008,232,98,236]]
 ];
 const hints=[
  'Find the family eating together.','Find two heads in the water.','Look for glasses and a red and white ball.','Follow the string from the boy’s hand to the sky.',
  'Look for a board on a wave.','Find two children looking down at little shells.','Find the towers made of sand.','Look for a camera.','Look at the cone in the boy’s hand.'
 ];
 const life=[[55,286,649,75,60],[55,459,641,141,85],[55,688,469,100,52],[55,836,693,286,126],[56,110,677,208,120]];
 const extra=['starfish','crab','bucket','litter','turtle'];
 const extraBM=['tapak sulaiman','ketam','baldi','sampah','penyu'];
 const point=(i,left)=>hunt(left?[55,0,0,601,788]:[55,570,99,630,718],left?labels.slice(0,4):labels.slice(4),left?targets.slice(0,4):targets.slice(4),actions[i],left?i:i-4,hints[i]);
 const spot=[['starfish',[289,648,73,61]],['crab',[456,633,142,89]]];
 const pointAnimal=i=>hunt([55,249,611,351,136],spot.map(r=>r[1]),null,spot[i][0],i,i?'Find the claws.':'Find a star shape.','animal','ring');
 const setWord=(i,bad,missing)=>phrase(detail[i],actions[i],bad,missing,i,hints[i]);
 const actor=(i,question,ms,order)=>choose(null,question,ms,picChoices(detail,order),order.indexOf(i),hints[i],actions[i],actions[i]);
 const invitation=i=>'Let’s '+actions[i]+'!';
 const replies=['Good idea.','I’m not sure.','No, thank you.'];
 const inviteRole=(i,reply)=>[actions[i],detail[i],[invitation(i),replies[reply]]];
 const sand=[55,277,623,322,115],rubbish=[55,659,642,541,178];
 const actWith=(i,cue)=>pair(detail[i],'Show your friend.',cue+' Sebut nama objek. Minta rakan meneka aksi.',[i===2?'A ball!':'A kite!',actions[i]],'A names the object and mimes the action. B says the whole phrase.','We said it!');
 const view98=detail.slice(0,4).concat(life.slice(0,2));
 const view99=detail.slice(4).concat(life.slice(2));
 const listeningCards=(pics,words,sequence,clues)=>sequence.map(([target,...rest],i)=>{
  const order=i%3===0?[rest[0],target,rest[1]]:i%3===1?[target,...rest]:[...rest,target];
  return {...choose(null,'Listen. Which picture?','Dengar tanpa melihat perkataan. Pilih gambar dan sebut.',picChoices(pics,order),order.indexOf(target),clues[target],words[target],words[target]),require:true}
 });
 const p98={
  title:'At the Beach',skills:'LSR',thumb:detail[2],goal:'Find four activities and two animals. Name the actions and mime them.',
  trace:'kite ball swim picnic beach crab play fly sand sea',
  words:model([...actions.slice(0,4),...extra.slice(0,2)],[...bm.slice(0,4),...extraBM.slice(0,2)],view98),
  roles:[inviteRole(0,0),inviteRole(1,1),inviteRole(2,2),inviteRole(3,0)],
  play:'Point, invite and reply. Swap roles.',playBM:'Tunjuk gambar, ajak rakan dan beri jawapan. Tukar peranan.',
  groups:[
   ['Look and point',...[3,0,2,1].map(i=>point(i,true))],
   ['Beach detectives',pointAnimal(1),pointAnimal(0),
    choose(sand,'Which animal is on the right?','Lihat kedua-dua haiwan. Pilih haiwan di sebelah kanan.',['a crab','a starfish'],0,'Look at the side with the claws.','A crab.','crab','crab'),
    actor(1,'Which activity is in the sea?','Pilih aksi di dalam air. Tunjuk dua orang yang berenang.',[3,1,0]),
    actor(0,'Who is having a picnic?','Cari kumpulan yang sedang makan bersama-sama.',[2,3,0])],
   ['Finish the phrases',setWord(0,'ride','have'),setWord(1,'fly','go'),setWord(2,'kite','ball'),setWord(3,'play','fly')],
   ['Show and say',actWith(2,'Tunjuk aksi menangkap bola.'),actWith(3,'Tunjuk aksi menarik tali layang-layang.')]
  ],
  game:['Find my clue',
   ...[[3,'I go up in the sky.','Ikut tali dari tangan budak lelaki.'],[0,'Look for fruit and a mat.','Cari buah dan tikar.'],[1,'Two people are in the water.','Cari dua orang di dalam air.'],[2,'I am round, red and white.','Cari benda bulat berwarna merah dan putih.']].map(([i,ask,ms],j)=>choose(detail[i],ask,ms,j%2?[actions[i],actions[(i+1)%4]]:[actions[(i+1)%4],actions[i]],j%2?0:1,hints[i],actions[i],actions[i])),
   choose(sand,'I have claws.','Apakah nama haiwan yang ada penyepit?',['starfish','crab'],1,'Look at the animal on the right.','crab','crab'),
   {pic:life[0],ask:'Spell the animal.',ms:'Dengar dan susun huruf. Cari dua perkataan kecil dalam namanya.',spell:'starfish',line:'starfish',hint:'Join star and fish.',good:'starfish',read:'starfish'}]
 };
 const p99={
  title:'Beach Explorers',skills:'LSR',thumb:detail[5],goal:'Find five actions. Use the torch clue to discover a hidden animal.',
  trace:'sand shell bucket photo surf eat sea litter turtle ice',
  words:model([...actions.slice(4),...extra.slice(2)],[...bm.slice(4),...extraBM.slice(2)],view99),
  roles:[inviteRole(6,0),inviteRole(7,1),inviteRole(8,2),['The turtle',life[4],['What can you see?','A turtle.','Why is it sad?','There is litter on the beach.']]],
  play:'Take turns with a beach card.',playBM:'Pilih gambar. Baca mengikut watak dan tukar giliran. Gunakan kad penyu untuk cerita tentang pantai.',
  groups:[
   ['Look and point',...[7,4,8,6,5].map(i=>point(i,false))],
   ['What can you see?',
    {...hunt([55,605,310,266,214],[[723,476,48,44],[640,385,51,31],[811,345,40,92]],null,'bucket',0,'Look beside the girl making a sandcastle.','bucket','ring'),ask:'Where is the bucket?'},
    actor(6,'Who is building with sand?','Lihat benda yang dibina dengan pasir.',[6,8,7]),
    actor(7,'Who is holding a camera?','Cari kamera di tangan murid.',[5,6,7])],
   ['Read the labels',setWord(4,'make','go'),setWord(5,'photos','seashells'),setWord(6,'take','make'),setWord(7,'make','take'),setWord(8,'wear','eat')],
   ['Torch clue',
    choose(rubbish,'What is on the sand?','Lihat di sebelah simbol lampu suluh pada halaman 99. Cari botol dan tin.',['food','litter'],1,'Look for used bottles and cans.','litter','litter'),
    {...choose(rubbish,'What could be hiding?','Teka dahulu. Pilih satu haiwan, kemudian semak petunjuk di bawah halaman 100.',['a crab','a turtle','a starfish'],[0,1,2],'Make a guess. Then turn the page.','Look at the litter. Check page 100.','Look at the litter.','Look at the litter.'),
     next:choose(life[4],'Page 100 · Which animal is it?','Semak tekaan dengan petunjuk pada halaman 100. Pilih haiwan yang sebenar.',['a starfish','a crab','a turtle'],2,'Look at the shell and the flippers.','I can see a turtle.','What can you see?','I can see a turtle.')},
    {...choose(life[4],'How does the turtle feel?','Lihat mata dan mulut penyu. Pilih perasaannya.',['sad','happy'],0,'Look at its eyes.','sad','sad'),
     next:choose(rubbish,'Why is it sad?','Cari sebab berdasarkan gambar pada halaman 99.',['There is a kite.','There is litter on the beach.'],1,'Look at the plastic, cans and net.','There is litter on the beach.','Look at the litter.','litter')}
   ]
  ],
  game:['Beach picture bingo',...listeningCards(view99,[...actions.slice(4),...extra.slice(2)],[[5,2,6],[2,0,4],[6,5,3],[1,2,3],[4,1,3],[3,5,7],[0,6,7],[7,6,1]],[...hints.slice(4),'Find a pail.','Find the pile of rubbish.','Find an animal with flippers.'])]
 };
 // Page 100. The ring represents an invitation to swim. All three replies are valid in free practice.
 const props=[[56,58,84,143,73],[56,233,62,122,97],[56,404,71,113,88],[56,132,196,141,90],[56,293,198,182,86]];
 const ids=[1,3,2,6,0],plan=ids.map(i=>actions[i]);
 const friends=[56,99,356,396,285];
 const bubbles=[[124,359,149,38],[204,519,106,42],[318,370,120,43],[354,558,139,44]];
 const speakers=[[56,115,410,121,122],[56,231,411,73,98],[56,302,415,84,110],[56,375,414,98,137]];
 const speakerAreas=[[[123,406,109,217]],[[238,411,65,104],[232,552,79,68]],[[306,413,72,143],[307,554,47,71]],[[381,412,81,143],[383,602,82,30]]];
 const intent=['You want to go.','You need time to think.','You do not want to go.'];
 const intentBM=['Kamu setuju.','Kamu belum pasti.','Kamu mahu menolak dengan sopan.'];
 const advice=['Choose the friendly yes.','Say you are not sure.','Use no and thank you.'];
 const invitations=ids.map(invitation);
 const p100={
  title:'Let’s Play!',skills:'RLS',thumb:props[4],goal:'Read five picture clues. Invite a friend and try three polite replies.',
  trace:'good idea sure kite thank swim ball play fly picnic',
  words:[...model(plan,ids.map(i=>bm[i]),props),...model(replies,['Cadangan yang baik.','Saya kurang pasti.','Tidak, terima kasih.'],speakers.slice(1)),['turtle','penyu',life[4]]],
  roles:ids.map((i,j)=>['Invite '+(j+1),props[j],[invitation(i),replies[[0,1,2,0,1][j]]]]),
  play:'Invite a friend. Swap roles.',playBM:'A ajak B. B boleh setuju, teragak-agak atau menolak dengan sopan. Tukar giliran.',
  groups:[
   ['Look and read',...plan.map((w,i)=>{
    const j=[1,0,2,0,1][i],opts=[plan[(i+2)%5],plan[(i+1)%5]];opts.splice(j,0,w);
    return choose(props[i],'Look. What can we do?','Baca frasa dan pilih aktiviti yang sesuai dengan gambar.',opts,j,['We use a ring in the water.','Look for a string and a tail.','What can you throw and catch?','Look at the towers of sand.','Look for food and a mat.'][i],w,w)
   })],
   ['Who says it?',...[0,2,1,3].map(i=>({
    ...hunt(friends,bubbles,speakerAreas,[invitations[0],...replies][i],i,['Find the boy inviting the others.','Find the girl with her thumb up.','Who has a hand by his glasses?','Who holds up a hand to say no?'][i],'speaker'),
    ask:'Which person speaks?',ms:'Dengar dialog. Pilih watak atau belon pertuturan yang sepadan.'
   }))],
   ['Make an invitation',...invitations.map((s,i)=>arrange(props[i],'Let’s … !','Susun perkataan. Baca ayat untuk mengajak rakan.',s,'Start with Let’s. Then say the activity.',i<2?[]:['take'],s))],
   ['Ask and answer',...[0,1,2].map((i)=>({
    ...choose(props[i],invitations[i]+' '+intent[i],intentBM[i]+' Pilih satu jawapan yang sesuai.',replies,i,advice[i],replies[i],invitations[i]),
    next:pair(props[i],'Act it out.', 'A ajak B. B jawab mengikut kad. Tukar giliran.',[invitations[i],replies[i]],'Listen to both lines. Say one line each.')
   })),
   choose(friends,'Let’s have a picnic!','Berikan jawapan sendiri dan lakonkan. Ketiga-tiga jawapan sopan diterima.',replies,[0,1,2],'Choose the reply that you want to say.',i=>replies[i],invitations[4],i=>replies[i])]
  ],
  game:['Invite and reply',
   ...[2,1,3,4,0].map((i,k)=>{
    const order=[[3,1,2],[1,0,4],[0,3,2],[2,4,0],[0,3,4]][k];
    return {...choose(null,'Listen to the invitation.','Dengar ajakan. Tunjuk gambar aktiviti yang disebut.',picChoices(props,order),order.indexOf(i),hints[ids[i]],invitations[i],invitations[i]),require:true}
   }),
   ...[2,0,1].map(i=>arrange(speakers[i+1],intent[i],intentBM[i]+' Susun jawapan untuk rakan.',replies[i],advice[i],[]))]
 };
 // Page 101. First identify the actor, then move from question to full answer.
 const playPics=[[56,682,81,202,127],[56,940,66,192,143],[56,700,615,177,127],[56,932,616,178,124]];
 const frames=[[56,656,252,268,226],[56,925,276,244,222]];
 const questionMask=[[688,254,118,61],[1052,278,113,62]];
 const actionNow=['making a sandcastle','flying a kite','playing with a ball','taking a photo'];
 const nowBM=['sedang membina istana pasir','sedang bermain layang-layang','sedang bermain bola','sedang mengambil gambar'];
 const gender=['she','he','he','she'];
 const doing=p=>'What’s '+p+' doing?';
 const who=i=>gender[i]==='he'?'He’s':'She’s';
 const nowLine=i=>who(i)+' '+actionNow[i]+'.';
 const talkNow=i=>[doing(gender[i]),nowLine(i)];
 const clueNow=['Find the girl with sand on her hands.','Follow the string to the kite.','Find the boy with glasses and a ball.','Look at the girl holding the camera.'];
 const p101={
  title:'What’s She Doing?',skills:'SLR',thumb:playPics[3],goal:'Ask about four children. Change he or she and say the whole action.',
  trace:'he she making flying kite ball taking photo playing sand',
  words:[...model(actionNow,nowBM,playPics),['she','dia (perempuan)',playPics[0]],['he','dia (lelaki)',playPics[1]]],
  roles:playPics.map((p,i)=>['Picture '+(i+1),p,talkNow(i)]),
  play:'Ask about a child. Swap roles.',playBM:'A tunjuk watak dan tanya soalan. B jawab dengan ayat penuh. Tukar giliran.',
  groups:[
   ['Look at the actions',...actionNow.map((w,i)=>{
    const other=actionNow[[1,0,3,2][i]],opts=i===1||i===2?[w,other]:[other,w];
    return choose(playPics[i],'What is happening?','Pilih perbuatan dalam gambar. Sebut kata kerja yang berakhir dengan ing.',opts,opts.indexOf(w),clueNow[i],w,w)
   })],
   ['Read the two scenes',...[0,1].map(i=>({
    ...choose(frames[i],'Which question fits?','Lihat jawapan dalam belon. Pilih soalan yang betul.',[doing('he'),doing('she')],1-i,'Match he with He’s and she with She’s.',doing(gender[i]),doing(gender[i])),
    blind:questionMask[i],
    next:pair(frames[i],'Read both bubbles.', 'Pilih watak. Baca soalan dan jawapan bersama rakan.',talkNow(i),clueNow[i])
   }))],
   ['Ask a friend',...[2,3,0,1].map(i=>({
    ...choose(playPics[i],'What’s ___ doing?','Lihat watak. Pilih he atau she. Baca soalan kepada rakan.',['he','she'],gender[i]==='he'?0:1,gender[i]==='he'?'The picture shows a boy.':'The picture shows a girl.',doing(gender[i]),doing(gender[i])),
    next:arrange(playPics[i],doing(gender[i]),'Susun jawapan penuh. Mulakan dengan He’s atau She’s.',nowLine(i),clueNow[i],[who(i)==='He’s'?'She’s':'He’s'],nowLine(i))
   }))],
   ['Change the action',...[0,1,2,3].map(i=>{
    const opts=[nowLine(i),who(i)+' '+actionNow[3-i]+'.'];if(i===0||i===2)opts.reverse();
    return {...choose(playPics[i],doing(gender[i]),'Kedua-dua ayat bermula dengan perkataan yang sama. Pilih aksi yang betul.',opts,opts.indexOf(nowLine(i)),clueNow[i],nowLine(i),doing(gender[i])),
     next:pair(playPics[i],'Your turn.','Tanya dan jawab tanpa melihat buku. Tunjuk aksi dan tukar peranan.',talkNow(i),'Use the same person word in the question and answer.')}
   })]
  ],
  game:['Change the verb',
   ...[2,0,3,1].map(i=>{const verb=actionNow[i].split(' ')[0],base=['make','fly','play','take'][i];
    return {pic:playPics[i],ask:base+' → ___',ms:'Tukar kata kerja kepada bentuk yang berakhir dengan ing. Susun huruf.',spell:verb,hint:(i===0||i===3)?'Take off the final e. Add ing.':'Keep every letter. Add ing.',line:actionNow[i],good:nowLine(i),read:nowLine(i)}}),
   ...[2,3].map(i=>arrange(playPics[i],'Now ask the question.','Susun soalan untuk gambar di bawah halaman 101.',doing(gender[i]),clueNow[i],['doing.']))]
 };
 // Page 102. Match the two lists in the book, including objects hidden under other items.
 const beach=[57,48,154,493,241];
 const things=['bottle','crab','turtle','starfish','ball','kite'];
 const thingsMS=['botol','ketam','penyu','tapak sulaiman','bola','layang-layang'];
 const thingRects=[[69,301,35,46],[184,352,63,36],[319,315,68,33],[155,252,34,33],[259,286,57,56],[452,284,78,54]];
 const thingCrops=[[57,50,282,116,109],[57,145,326,132,66],[57,301,249,141,104],[57,111,248,91,78],[57,163,154,160,194],[57,404,265,134,102]];
 const there=['in the basket','under the mat','under the chair','on the sandcastle','under the umbrella','on the sand'];
 const thingHints=['Look beside the grapes.','Look for red claws by the mat.','Look for a shell below the chair.','Look at the top of the little tower.','Follow the umbrella pole down.','Find a tail with bows on the right.'];

 const where=i=>'Where’s the '+things[i]+'?';
 const statement=i=>'The '+things[i]+' is '+there[i]+'.';
 const short=i=>there[i][0].toUpperCase()+there[i].slice(1)+'.';
 const starts=['in','under','under','on','under','on'];
 const spots102=[[55,302,51,61],[165,350,84,42],[300,312,92,42],[139,250,66,54],[245,279,78,69],[442,279,88,72]];
 const p102={
  title:'Where Is It?',skills:'RLSW',thumb:[57,239,176,227,173],goal:'Find six things. Match each one to its place. Ask and answer Where’s …?',
  trace:'bottle crab ball kite under mat chair turtle starfish sand',
  words:[...model(things,thingsMS,thingCrops),['umbrella','payung',[57,141,154,256,69]],['chair','kerusi',[57,315,217,139,98]],['basket','bakul',[57,52,292,112,98]],['mat','tikar',[57,150,317,122,57]]],
  roles:things.map((w,i)=>[w,thingCrops[i],[where(i),statement(i)]]),
  play:'Ask where it is. Give a full answer.',playBM:'Tunjuk satu objek dan tanya rakan tentang tempatnya. Gunakan in, on atau under. Tukar giliran.',
  groups:[
   ['Read and point',...[0,3,1,4,2,5].map(i=>({...hunt(beach,thingRects,spots102.map(r=>[r]),things[i],i,thingHints[i],'object','ring'),ask:'Find the '+things[i]+'.',ms:'Baca nama dan dengar sebutannya. Tekan objek dalam gambar.'}))],
   ['Match the lists',...things.map((w,i)=>{
    const order=[[4,0,3],[1,2,4],[0,4,2],[5,3,0],[2,1,4],[5,3,4]][i];
    return {...choose(thingCrops[i],'The '+w+' is …','Padankan ayat dengan tempat dalam gambar. Baca ayat lengkap.',order.map(j=>there[j]+'.'),order.indexOf(i),thingHints[i],statement(i),where(i)),
     next:choose(beach,'The '+w+' is ___ '+there[i].split(' ').slice(1).join(' ')+'.','Pilih in, on atau under. Tanya dan jawab dengan rakan.', ['in','on','under'],['in','on','under'].indexOf(starts[i]),'Say it with the place. '+short(i),statement(i),statement(i))}
   })],
   ['Ask and answer',...[0,3,2].map(i=>pair(thingCrops[i],'A asks. B answers.','Tanya dan jawab. Ulang tanpa melihat ayat. Kemudian tukar peranan.',[where(i),statement(i)],thingHints[i]))],
   ['Write it',...[1,4,5].map(i=>arrange(thingCrops[i],where(i),'Susun perkataan menjadi ayat lengkap. Salin ayat dalam buku latihan.',statement(i),thingHints[i],i===1?[]:['in'],statement(i)))]
  ],
  game:['Where am I?',...[4,0,5,2,3,1].map((i,j)=>{
   const order=[[0,4,2],[5,3,0],[5,0,3],[1,2,3],[0,5,3],[1,4,5]][j];
   return {...choose(null,'Listen to the place.','Dengar nama tempat. Pilih benda yang berada di situ.',order.map(k=>({text:things[k],pic:thingCrops[k]})),order.indexOf(i),thingHints[i],statement(i),short(i)),require:true}
  })]
 };
 // Page 103. A hunt in each original picture, followed by the five spelling groups.
 const waters=[[57,653,126,253,350],[57,918,126,242,350]];
 const ocean=['surf','snorkel','crown','coins','starfish','brown','oil','turtle','seahorse','shark'];
 const oceanMS=['meluncur ombak','tiub pernafasan untuk berenang','mahkota','duit syiling','tapak sulaiman','coklat','minyak','penyu','kuda laut','ikan yu'];
 const redWords=[
  [716,172,58,31],[706,288,80,31],[771,354,66,31],[689,404,58,32],[797,429,83,34],
  [1067,167,73,33],[952,236,43,32],[1033,265,59,30],[974,352,92,33],[1023,425,64,31]
 ];
 const oceanDetails=[
  [57,765,146,89,109],[57,786,256,112,96],[57,716,338,59,57],[57,727,438,55,31],[57,681,434,46,36],
  [57,970,143,98,88],[57,994,235,110,30],[57,944,291,129,63],[57,935,350,40,78],[57,1018,382,128,43]
 ];
 const column=['ar','or','ur','ow','oi'];
 const groupPairs=[[4,9],[1,8],[0,7],[2,5],[3,6]];
 const redHints=['Find the boy on the board.','Find the swimmer with a mask.','Look on top of the treasure chest.','Look at the bottom left of the chest.','Look in the lower right corner.',
  'Find the colour of the boat.','Look just below the boat.','Find the animal with a shell.','Look above the shark.','Look below the fish with a fin.'];
 const spelling=i=>groupPairs.findIndex(pair=>pair.includes(i));
 const missing=i=>ocean[i].replace(column[spelling(i)],'___');
 const label103=i=>{const [x,y,w,h]=redWords[i];return [57,x-2,y-2,w+4,h+4]};
 const p103={
  title:'Down Under the Sea',skills:'PRW',thumb:[57,662,133,239,163],goal:'Find ten words. Group and write two words for each spelling.',
  trace:'shark surf oil crown coins brown turtle starfish snorkel seahorse',
  words:model(ocean,oceanMS,oceanDetails),
  roles:groupPairs.map(([a,b],i)=>[column[i],label103(a),[ocean[a],ocean[b]]]),
  play:'Read one word. Your partner gives its match.',playBM:'A sebut satu perkataan. B sebut pasangannya dengan huruf merah yang sama. Tukar peranan.',
  groups:[
   ...['Blue water','Brown water'].map((name,j)=>[name,...[0,3,1,4,2].map(k=>{
    const i=j*5+k,group=spelling(i),order=[group,(group+4)%5,(group+1)%5];if(i%3)order.unshift(...order.splice(3-i%3));
    return {...hunt(waters[j],redWords.slice(j*5,j*5+5),null,ocean[i],k,redHints[i],'word',false),ask:'Picture '+(j+1)+' · Listen and point.',ms:'Dengar dan tekan perkataan dalam gambar. Perhatikan dua huruf merah.',
     next:{...choose(label103(i),'Which letters are red?','Pilih kumpulan huruf dan sebut perkataan.',order.map(c=>column[c]),order.indexOf(group),'Read the two red letters together.',ocean[i]+' · '+column[group],ocean[i],ocean[i])}}
   })]),
   ['Find both words',...groupPairs.map(([a,b],j)=>{
    const other=groupPairs[(j+1)%5],options=j%2?[b,other[1],other[0]]:[other[0],other[1],b];
    return {...choose(label103(a),column[j]+' · '+ocean[a]+' and …','Cari perkataan kedua dengan pasangan huruf yang sama.',options.map(i=>ocean[i]),options.indexOf(b),'Find '+column[j]+' in both words.',ocean[a]+' · '+ocean[b],ocean[a],ocean[b]),
     next:{pic:oceanDetails[b],ask:missing(b)+' · Spell it.',ms:'Susun semua huruf untuk perkataan kedua. Tulis kedua-dua perkataan dalam jadual.',spell:ocean[b],hint:'Put '+column[j]+' together in '+ocean[b]+'.',line:ocean[b],good:ocean[b],read:ocean[b]}}
   })],
   ['Compare the pictures',
    choose(waters[0],'Picture 1 · What colour is the water?','Lihat warna air di sekeliling budak lelaki.',['brown','blue'],1,'Look at the waves behind the boy.','blue','blue'),
    choose(waters[1],'Picture 2 · What is on the water?','Lihat kesan gelap di bawah kapal.',['oil','coins'],0,'Find the black layer on the water.','oil','oil')]
  ],
  game:['Fill the letter gap',...ocean.map((w,i)=>{
   const g=spelling(i),order=[(g+2)%5,(g+3)%5];order.splice((i+1)%3,0,g);
   return choose(oceanDetails[i],missing(i),'Cari huruf yang hilang. Eja dan sebut perkataan penuh.',order.map(j=>column[j]),order.indexOf(g),'Listen again. Find the letters '+column[g]+'.',w,w)
  })]
 };
 // Page 104. Read the red letters from the printed group cards. Listen for a recorded key word. Read the full lines in pairs or with the video.
 const calls=['What do you see?','By the shore?','What do you hear?','How do waves go?','What’s that noise?'];
 const echoes=['A shark, a shark, looking at me!','A snorkel, a snorkel, and more.','A turtle is hurt. It is here.','They go up and down. Look at them now.','Ting! Ting! There’s a coin.'];
 const rows=[165,277,392,506,618];
 const callsPic=rows.map(y=>[58,46,y-3,205,108]);
 const responsePic=rows.map(y=>[58,336,y-3,205,108]);
 const both=rows.map(y=>[58,46,y-3,495,108]);
 const echoWords=['shark','snorkel','turtle','hurt','down','coin','shore','waves','noise'];
 const echoMS=['ikan yu','tiub pernafasan untuk berenang','penyu','cedera','ke bawah','duit syiling','pantai','ombak','bunyi'];
 const boxes104=[
  [376,184,59,31],[369,297,75,32],[368,412,54,32],[437,412,39,32],[478,525,55,34],[449,662,47,32],
  [130,323,61,32],[138,548,62,32],[170,662,61,32]
 ];
 const both104=i=>[calls[i],echoes[i]];

 const echoLines=['A ___, a ___, looking at me!','A ___, a ___, and more.','A turtle is ___. It is here.','They go up and ___. Look at them now.','Ting! Ting! There’s a ___.'];
 const leadWords=['shark','snorkel','turtle','down','coin'];
 const finishWords=['shark','snorkel','hurt','down','coin'];
 const clues104=['Find ar in the word shark.','Find or like the letters in shore.','Find ur like the letters in turtle.','Find ow like the letters in how.','Find oi like the letters in noise.'];
 const p104={
  title:'Sea Sounds Fun',skills:'PSLA',thumb:[57,787,254,109,98],goal:'Listen and answer in two groups. Find words with ar, or, ur, ow and oi.',
  trace:'shore hurt down coin shark noise waves turtle snorkel sea',
  words:model(echoWords,echoMS,boxes104.map(([x,y,w,h])=>[58,x,y,w,h])),
  roles:column.map((g,i)=>['Row '+(i+1)+' · '+g,both[i],both104(i)]),
  play:'Group 1 calls. Group 2 replies.',playBM:'Kumpulan 1 sebut bahagian kiri. Kumpulan 2 jawab. Baca huruf merah mengikut contoh video. Tukar kumpulan.',
  groups:[
   ['Match the response',...column.map((g,i)=>{
    const order=[(i+1)%5,(i+3)%5];order.splice((i+2)%3,0,i);
    return {...choose(callsPic[i],'Group 1 · '+calls[i],'Baca soalan kumpulan 1. Dengar kata kunci dan pilih kad jawapan kumpulan 2.',picChoices(responsePic,order),order.indexOf(i),clues104[i],echoes[i],leadWords[i],leadWords[i]),require:true}
   })],
   ['Complete the chant',...finishWords.map((w,i)=>{
    const order=[finishWords[(i+2)%5],finishWords[(i+4)%5]];order.splice((i+1)%3,0,w);
    return {...choose(callsPic[i],echoLines[i],'Dengar dan lengkapkan jawapan. Kemudian cari perkataan itu dalam teks.',order,order.indexOf(w),clues104[i],echoes[i],w,w),
     next:{...hunt(both[i],[
      [[375,187,52,26],[449,187,55,26],[358,214,77,29]],
      [[369,300,69,30],[456,300,71,30],[130,324,60,30]],
      [[368,412,53,32],[437,412,39,32],[189,435,47,31]],
      [[76,551,46,30],[477,529,55,24],[455,554,45,26]],
      [[170,665,61,30],[361,640,44,28],[448,665,44,30]]
     ][i],null,w,[[0,1],[0,1],1,1,2][i],clues104[i],'word',false),ask:'Find “'+w+'”.',ms:'Dengar dan tekan perkataan itu. Jika ada dua, pilih salah satu.'}}
   })],
   ['Two groups',...column.map((g,i)=>({...pair(both[i],g+' · Call and reply','Dengar contoh suara atau video. Baca bahagian kiri dan kanan secara bergilir-gilir. '+['Tunjuk mata.','Tunjuk pantai.','Tunjuk telinga.','Gerakkan tangan seperti ombak.','Buat aksi menjatuhkan syiling.'][i],both104(i),'Point to the red letters. Group 1 reads the left card. Group 2 reads the right card.','We said both lines!'),read:leadWords[i]}))]
  ],
  game:['Find the sound partner',...[['starfish','shark','hurt'],['shore','snorkel','down'],['turtle','hurt','noise'],['brown','down','coin'],['noise','coin','shark']].map(([base,w,other],i)=>{
   const opts=i%2?[w,other]:[other,w];
   return choose(null,base+' and …','Perhatikan bunyi dan huruf yang sama. Cari pasangan perkataan.',opts,opts.indexOf(w),'Find '+column[i]+' in both words.',base+' · '+w,base,w)
  })]
 };
 Object.assign(seaBook10,{98:p98,99:p99,100:p100,101:p101,102:p102,103:p103,104:p104});
})();
