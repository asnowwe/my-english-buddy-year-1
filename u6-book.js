'use strict';
// Unit 6. Each frame uses the coordinates of the matching 1200-unit spread.
const mealArt={
 banner:[33,7,12,579,118],menu:[33,1,0,1199,779],
 pineapple:[33,30,650,204,88],cheese:[33,244,647,166,89],fish:[33,415,658,181,80],
 eggs:[33,604,655,122,80],beans:[33,733,662,154,75],lettuce:[33,898,631,138,107],oranges:[33,1043,640,156,96],
 rice:[34,681,617,92,61],corn:[34,938,598,69,81],carrots:[36,987,656,111,90],tomatoes:[36,55,134,99,70],
 apples:[36,387,120,80,79],grapes:[36,246,663,83,70],yogurt:[36,433,676,56,54],
 milk:[36,911,356,43,78],egg:[33,615,661,65,57],chicken:[37,234,282,42,35],
 onion:[37,819,228,111,41],fridge:[36,199,226,194,406],family:[36,652,88,501,398],
 lunch:[37,18,98,576,274],sandwich:[38,1000,669,88,56],apple:[38,1087,667,52,60],banana:[38,1048,326,71,59],
 fruit:[38,981,322,145,64],pizza:[38,1002,391,108,63],pair:[38,997,665,144,63],snack:[37,1017,151,150,174],
 salad:[34,440,230,69,39],basket:[34,793,615,110,62],talk:[34,209,587,200,150]
};
const mealNames={'pineapple':'nanas','cheese':'keju','fish':'ikan','eggs':'telur','beans':'kacang','lettuce':'daun salad','oranges':'buah oren',
 rice:'nasi',corn:'jagung',carrots:'lobak merah',tomatoes:'tomato',apples:'epal',grapes:'anggur',yogurt:'yogurt',milk:'susu',onion:'bawang',chicken:'ayam',egg:'telur',banana:'pisang',apple:'epal',sandwich:'sandwic',pizza:'piza',salad:'salad'};
const mealWord=(w,pic=mealArt[w],caption='Food')=>[w,mealNames[w],pic,null,caption];
const mealSee='What can you see?',mealLike='What food do you like?',mealYes='Yes, I do.',mealNo='No, I don’t.',mealHave='Yes, we have.',mealNone='No, we haven’t.';
const mealQ=(voice,answer,other,pic,hint,model=answer,display=voice)=>({voice,answer,other,pic,hint,model,display});
const mealListen=(voice,answer,other,hint,model=answer,pics=mealArt)=>({voice,answer,other,hint,model,pics,hidden:true});
const mealAny=w=>'Have we got any '+w+'?';
const mealGot=w=>'We’ve got '+(w==='pineapple'?'a ':'')+w+'.';
const mealSeeIt=w=>'I can see '+w+'.';
const mealLikes=(w,no=false)=>'I '+(no?'don’t ':'')+'like '+w+'.';
const mealDo=w=>'Do you like '+w+'?';
const mealStalls=[
 ['Salad Bar','gerai salad',[33,24,191,167,89],108,297],
 ['Juice Stand','gerai jus',[33,222,197,145,74],299,285],
 ['Sandwich Corner','gerai sandwic',[33,795,182,135,74],857,277],
 ['Pizza Stall','gerai piza',[33,947,174,154,97],1029,284]
];
const mealOrder=[1,3,0,2];
const mealStallCue=i=>'Number '+['one','two','three','four'][i]+'. '+mealStalls[mealOrder[i]][0]+'.';
const mealTables=['pineapple','cheese','fish','eggs','beans','lettuce','oranges'];
const mealStallPics=Object.fromEntries(mealStalls.map(a=>[a[0],a[2]]));
function mealCanteen(left){
 const foods=mealTables.slice(left?0:3,left?3:7),stalls=mealStalls.slice(left?0:2,left?2:4);
 const signs=stalls.map(([s,m,p,x,y])=>[s,m,x,y]);
 const plates=foods.map((w,i)=>[w,mealNames[w],(left?[126,328,517]:[660,813,971,1151])[i],left?608:589]);
 const quiz=foods.map((w,i)=>mealListen(w,w,foods[(i+1)%foods.length],'Cari '+mealNames[w]+'.',mealSeeIt(w)));
 const names=stalls.map(([s,m],i)=>mealListen(s,s,stalls[1-i][0],'Cari '+m+'.','I can see the '+s+'.',mealStallPics));
 const roles=foods.map(w=>[w,mealArt[w],[mealSee,mealSeeIt(w),mealLike,mealLikes(w)]]);
 if(left)roles.unshift(['Banner',mealArt.banner,['What day is it?','Wednesday','What time does it start?','Half past two.']]);
 return {
  names:['Point','Listen',left?'Order':'Tray','Trace','Talk'],stepSkills:['LR','LR','LS','W','LS'],
  clip:left?[33,0,0,600,781]:[33,603,131,597,650],
  lines:left?[['Canteen Day','Hari Kantin',55,46],['Wednesday','Rabu',41,133],...signs,...plates]:[...signs,...plates],
  hitBoxes:[...(left?[[0,0,510,81],[0,81,244,53]]:[]),...stalls.map(([,,p])=>p.slice(1)),...foods.map(w=>{const [,x,,width]=mealArt[w];return [x,596,width,185]})],
  intro:left?['Read the banner','Tekan tajuk, hari, dua gerai dan tiga makanan. Tunjuk waktu mula dan tamat pada sepanduk.']:['What should we buy?','Tekan dua gerai dan empat hidangan. Dengar, tunjuk dan sebut. Tekan Hide dots untuk melihat gambar penuh.'],
  practise:['Listen and choose','Dengar dan pilih gambar. Kemudian baca soalan dan cari jawapan dalam gambar.'],
  sets:[...quiz,...names,...(left?[
    mealQ('What day is it?','Wednesday','Sunday',mealArt.banner,'Baca perkataan selepas Day.'),
    mealQ('What time does it start?','2:30 p.m.','4:30 p.m.',mealArt.banner,'Masa mula ditulis dahulu.','Half past two.'),
    mealQ('What time does it end?','4:30 p.m.','2:30 p.m.',mealArt.banner,'Cari waktu tamat di hujung sepanduk.','Half past four.')
   ]:[
    mealQ('What colour is the lettuce?','green','red',mealArt.lettuce,'Lihat warna daun salad.'),
    mealQ('What colour are the oranges?','orange','green',mealArt.oranges,'Lihat warna isi buah.')
   ])],
  play:left?['Listen and number','Dengar skrip latihan aplikasi untuk halaman 54 dan 55. Tekan gerai a hingga d yang disebut. Salin nombor pada lembaran.']:['My food tray','Tekan satu makanan yang kamu nampak. Kemudian pilih makanan kegemaran kamu. Baca kedua-dua ayat kepada rakan.'],
  trace:left?'salad juice pineapple cheese fish day Wednesday pizza sandwich':'eggs beans lettuce oranges food like see buy pizza sandwich',
  talk:[left?'At the stalls':'At the food table','A tanya dan B jawab. Tunjuk makanan. Kemudian tukar giliran dan jawab mengikut pilihan sendiri.'],roles,
  exit:left?'Cover the banner. Say the day and name two stalls.':'Point to one food and name another that you would like to buy.',
  can:left?'I can read the banner and number four stalls.':'I can name the food and say what I like.'
 }
}
const mealChildren=[
 ['Ana','bananas','chocolate','pisang','coklat',62,128],
 ['Rani','eggs','ice cream','telur','ais krim',188,111],
 ['Jon','oranges','soft drinks','buah oren','minuman ringan',307,109],
 ['Ming','salad','pizza','salad','piza',420,110]
];
const mealFaces=mealChildren.flatMap(([name,a,b,m,n,x,w])=>[a,b].map((word,i)=>[word,i?n:m,[34,x,i?360:114,w,i?154:161],name,!!i]));
const mealSong=['rice','eggs','corn','fish'],mealSongPics={rice:mealArt.rice,eggs:mealArt.basket,corn:mealArt.corn,fish:[34,1043,622,112,50]};
const mealVerse=[['Sweet and juicy.','Manis dan berjus.','oranges'],['Fresh and crunchy.','Segar dan rangup.','carrots'],['Healthy and yummy.','Sihat dan sedap.','beans']];
const mealStory=[
 [[35,85,132,197,149],['Alex is a cat.','Alex seekor kucing.','x'],['He is hungry.','Dia lapar.','hungry']],
 [[35,338,132,198,149],['He sees a jar of jam.','Dia nampak sebalang jem.','jar'],['The jar is in a box.','Balang itu di dalam kotak.','x']],
 [[35,85,361,197,149],['Alex wants the jam.','Alex mahu jem itu.','jam']],
 [[35,338,361,198,149],['He tries to open the jar.','Dia cuba membuka balang itu.','jar']],
 [[35,308,600,228,126],['Oh, no! What a big mess!','Aduh! Bersepahnya!','mess']],
 [[35,668,76,227,127],['Alex sees a rat.','Alex nampak seekor tikus.','rat'],['He is scared.','Dia takut.','scared'],['He runs and slips.','Dia berlari dan tergelincir.','slips']],
 [[35,948,54,198,145],['Alex hits a vase.','Alex terlanggar pasu.','vase'],['Water goes everywhere.','Air terpercik ke merata-rata.','Water']],
 [[35,838,297,196,148],['Now Alex is wet.','Sekarang Alex basah.','wet'],['He is very sad.','Dia sangat sedih.','very']]
];
const mealFrame=i=>mealStory[i-1][0];
const mealPages=(a,b)=>mealStory.slice(a-1,b).flatMap(([pic,...lines],i)=>lines.map(([s,m,k])=>[s,m,pic,k,'Picture '+(i+a)]));
const mealSounds=['Alex','box','jam','jar','vase','very','water','wet'];
const mealGaps=[
 ['Alex is a ___.','cat','rat',1,'Alex is a cat.','Lihat haiwan berwarna jingga.'],
 ['Alex sees a jar of ___.','jam','milk',2,'He sees a jar of jam.','Apakah isi balang itu?'],
 ['The ___ falls on the floor.','jar','box',5,'The jar falls on the floor.','Cari bekas yang terjatuh.'],
 ['Alex hits a ___.','vase','chair',7,'Alex hits a vase.','Cari bekas yang berisi air.']
];
const mealCold=['tomatoes','pineapple','apples','oranges','grapes','yogurt'],mealStock=[0,1,3,4,5];
const mealShelf=[
 [36,302,332,41,38],[36,337,432,34,70],null,[36,298,380,65,50],[36,226,381,61,49],[36,224,450,58,50]
];
const mealFamily=[
 ['eggs',true,'telur',[36,800,210,94,32]],['yogurt',false,'yogurt',mealArt.yogurt],['milk',true,'susu',mealArt.milk],
 ['lettuce',true,'daun salad',[36,656,662,98,76]],['rice',false,'nasi',[36,831,661,97,77]],['carrots',true,'lobak merah',mealArt.carrots]
];
const mealBoxes=[
 ['Ana','some rice','chicken','nasi','ayam',[37,305,114,140,249],[37,321,280,110,58]],
 ['Rani','an apple','grapes','epal','anggur',[37,446,107,142,256],[37,461,277,102,60]],
 ['Jon','a sandwich','milk','sandwic','susu',[37,19,109,143,254],[37,39,282,108,54]],
 ['Ming','some noodles','fish','mi','ikan',[37,161,96,141,267],[37,183,281,107,53]]
];
const mealClues=([name,a,b])=>['I’ve got '+a+'.','I haven’t got any '+b+'.'];
const mealMoves=[
 ['bird','fly','Fly like a bird.','Terbang seperti burung.',[38,352,324,132,63]],
 ['fish','swim','Swim like a fish.','Berenang seperti ikan.',[38,350,391,160,64]],
 ['lion','roar','Roar like a lion.','Mengaum seperti singa.',[38,387,458,114,65]],
 ['rabbit','hop','Hop like a rabbit.','Lompat seperti arnab.',[38,361,526,137,64]],
 ['snake','slither','Slither like a snake.','Melata seperti ular.',[38,369,595,144,64]],
 ['horse','run','Run fast like a horse.','Berlari pantas seperti kuda.',[38,395,666,130,61]]
];
const mealDice=[
 ['An apple and a banana.','Sebiji epal dan sebiji pisang.',mealArt.fruit,'and','1 · Name'],
 ['Do you like pizza?','Adakah kamu suka piza?',mealArt.pizza,'Do','2 · Ask'],
 ['I like rice.','Saya suka nasi.',mealArt.rice,'like','3 · Example'],
 ['I don’t like salad.','Saya tidak suka salad.',mealArt.salad,'don’t','4 · Example'],
 ['Have we got any eggs?','Adakah kita ada telur?',mealArt.basket,'Have','5 · Ask'],
 ['A sandwich and an apple.','Sandwic dan sebiji epal.',mealArt.pair,'and','6 · Say']
];
const mealLessons={
 54:mealCanteen(true),55:mealCanteen(false),
 56:{
  names:['Look','Reply','Ask','Trace','Talk'],stepSkills:['LR','LS','LS','W','LS'],
  intro:['Read the faces','Tekan nama dan makanan. Sebut ayat sebagai murid dalam gambar. Perhatikan senyuman atau muka masam.'],
  gallery:mealFaces.map(([w,m,p,name,no])=>[mealLikes(w,no),(no?'Saya tidak suka ':'Saya suka ')+m+'.',p,no?'don’t like':'like',name]),
  practise:['Yes or no?','Lihat gambar dan jawab sebagai murid itu. Tekan Listen untuk mendengar soalan sekali lagi.'],
  sets:[1,2,5,7,0,3,6,4].map(i=>{const [w,m,p,name,no]=mealFaces[i];return {...mealQ(mealDo(w),no?mealNo:mealYes,no?mealYes:mealNo,p,'Lihat wajah '+name+'.',mealLikes(w,no)),tag:name}}),
  play:['Ask a friend','Tanya rakan tentang empat makanan. Tekan jawapan rakan. Kedua-dua jawapan boleh dipilih. Kemudian tukar peranan.'],
  trace:'banana eggs oranges salad chocolate ice cream soft drink pizza',
  talk:['My turn, your turn','A tanya dan B jawab sebagai murid pilihan. Kemudian soal rakan sekali lagi untuk mendengar pilihan sebenar.'],
  roles:mealChildren.map(([name,w,v],i)=>[name,mealFaces[2*i][2],[mealDo(w),mealYes,mealDo(v),mealNo]]),
  exit:'Find one food you both like. If your answers differ, say what each of you likes.',can:'I can ask about food and answer for myself.'
 },
 57:{
  names:['Song','Listen','Pick','Trace','Say'],stepSkills:['LA','LR','LR','W','LS'],
  intro:['Healthy and Yummy','Buka Karaoke dan ikut rentak. Tekan setiap kad makanan dan sebut. Lihat gambar apabila mendengar perkataan sifat.'],
  gallery:[...['bananas','pineapples','oranges','carrots','corn','tomatoes','eggs','rice','beans'].map((w,i)=>{
   const base=['banana','pineapple'][i]||w;return [w,mealNames[base],mealArt[base],null,'Verse '+(1+Math.floor(i/3))]
  }),...mealVerse.map(([s,m,w],i)=>[s,m,mealArt[w],'and','Verse '+(i+1)])],
  practise:['Listen for food words','Dengar perkataan dan pilih gambar. Kemudian dengar dua perkataan sifat dan cari makanan yang sepadan dalam lagu.'],
  sets:[...['rice','corn','eggs','carrots','tomatoes','beans'].map((w,i)=>mealListen(w,w,['corn','eggs','cheese','beans','oranges','rice'][i],'Cari '+mealNames[w]+'.')),
   ...mealVerse.map(([s,m,w],i)=>mealListen(s,w,['beans','rice','oranges'][i],m,s))],
  play:['Which foods did you hear?','Dengar lagu. Tandakan semua gambar makanan yang disebut. Tekan semula untuk mengubah pilihan. Kemudian tekan Check.'],
  trace:'rice corn eggs beans sweet juicy fresh crunchy healthy yummy',
  talk:['Describe a food','A tunjuk dan sebut nama makanan. B sebut dua sifat yang digunakan dalam lagu. Tukar peranan.'],
  roles:mealVerse.map(([s,m,w])=>[w,mealArt[w],[w,s]]),
  exit:'Point to the picture you left blank and name it.',can:'I can find three foods from the song.'
 },
 58:{
  names:['Read','Letters','Order','Trace','Tell'],stepSkills:['RL','PR','RS','W','LS'],
  intro:['Alex and the Jar of Jam','Tekan setiap baris untuk membaca gambar 1 hingga 5. Tekan Play all untuk mendengar seluruh bahagian ini.'],
  gallery:mealPages(1,5),
  practise:['Find the red letters','Dengar perkataan. Lengkapkan huruf akhir bagi Alex dan box. Kemudian cari huruf awal bagi enam perkataan lain.'],
  sets:mealSounds.map((w,i)=>{const k=i<2?'x':w[0];return mealQ(w,k,['j','w','v','x','w','j','x','v'][i],mealFrame([1,2,3,4,7,8,7,8][i]),'Cari huruf '+k+' dalam kotak bunyi.',w,w.replace(k,'__'))}),
  play:['First, next, last','Cari gambar pertama. Tekan lima gambar mengikut urutan cerita. Dengar ayat dan ceritakan semula.'],
  trace:'Alex box jam jar vase very water wet cat mess hungry',
  talk:['Retell the story','A baca ayat pertama dan B sambung. Cuba tanpa melihat perkataan. Sebut huruf merah pada perkataan yang dipelajari.'],
  roles:[['1–2',mealFrame(1),['Alex is a cat.','He is hungry.','He sees a jar of jam.','The jar is in a box.']],['3–5',mealFrame(4),['Alex wants the jam.','He tries to open the jar.','Oh, no! What a big mess!']],['x · j',mealFrame(2),mealSounds.slice(0,4)],['v · w',mealFrame(7),mealSounds.slice(4)]],
  exit:'Use three words to retell the story. Try “hungry”, “jar” and “mess”.',can:'I can put five pictures in order and find x, j, v and w.'
 },
 59:{
  names:['Read','Think','Fill','Trace','Talk'],stepSkills:['RL','R','RW','W','LS'],
  intro:['What a mess!','Baca gambar 6 hingga 8. Tunjuk tikus, pasu dan air. Sebut perasaan Alex.'],
  gallery:mealPages(6,8),
  practise:['Read the pictures','Lihat gambar dan jawab soalan. Bandingkan perasaan Alex pada awal dan akhir cerita.'],
  sets:[
   mealQ('Who is Alex?','a cat','a rat',mealFrame(1),'Cari kucing jingga.','Alex is a cat.'),
   mealQ('How does Alex feel?','hungry','happy',mealFrame(1),'Mangkuk Alex kosong.','He is hungry.'),
   mealQ('What is in the jar?','jam','water',mealFrame(5),'Lihat cecair merah.','A jar of jam.'),
   mealQ('What does Alex see?','a rat','a dog',mealFrame(6),'Lihat di bahagian kiri gambar.','Alex sees a rat.'),
   mealQ('How does Alex feel?','scared','happy',mealFrame(6),'Alex terkejut lalu berlari.','He is scared.'),
   mealQ('What does Alex hit?','a vase','a chair',mealFrame(7),'Cari bekas air.','Alex hits a vase.'),
   mealQ('Is Alex wet?','Yes','No',mealFrame(8),'Perhatikan bulu Alex.','Now Alex is wet.'),
   mealQ('How does Alex feel?','sad','happy',mealFrame(8),'Lihat mata Alex.','He is very sad.')
  ],
  play:['Finish the story','Lengkapkan ayat a hingga d. Lihat gambar sebelum mendengar contoh ayat. Akhir sekali, pilih sama ada kamu suka cerita ini.'],
  trace:'cat jam jar vase rat water wet sad scared slips',
  talk:['Do you like the story?','Baca penutup cerita. Tanya pendapat rakan. Pilih Yes atau No dan tunjuk gambar untuk menjelaskan sebabnya.'],
  roles:[['6–7',mealFrame(6),['Alex sees a rat.','He is scared.','He runs and slips.','Alex hits a vase.']],['7–8',mealFrame(8),['Water goes everywhere.','Now Alex is wet.','He is very sad.']],['Yes',mealFrame(1),['Do you like the story?',mealYes]],['No',mealFrame(5),['Do you like the story?',mealNo]]],
  exit:'Name the container and its contents. Show why Alex is wet.',can:'I can complete four story sentences and give my opinion.'
 },
 60:{
  names:['Look','Find','Tick','Trace','Tell'],stepSkills:['LR','LR','LR','W','LS'],
  intro:['Look in the fridge','Tekan gambar a hingga f. Cari makanan yang sama di dalam peti sejuk halaman 60. Satu gambar tiada di dalamnya.'],
  gallery:mealCold.map((w,i)=>mealWord(w,mealArt[w],'Picture '+ 'abcdef'[i])),
  practise:['What is on the shelf?','Dengar dan pilih gambar yang sepadan. Lihat gambar makanan dari dekat dan sebut namanya.'],
  sets:[...mealCold.map((w,i)=>mealListen(w,w,mealCold[[2,4,0,1,3,0][i]],'Cari '+mealNames[w]+'.')),
    ...mealStock.map(i=>mealQ('Which food is it?',mealCold[i],mealCold[(i+1)%6],mealShelf[i],'Cari '+mealNames[mealCold[i]]+'.'))],
  play:['Listen and tick','Dengar lima ayat latihan aplikasi. Tekan gambar a hingga f yang disebut. Lihat semula peti sejuk, kemudian namakan makanan yang tidak disebut.'],
  trace:'tomatoes pineapple apples oranges grapes yogurt fridge apple orange',
  talk:['What have we got?','Tunjuk makanan pada rak dan jawab. Tanya rakan tentang epal. Gunakan gambar halaman 60 sahaja.'],
  roles:mealCold.map((w,i)=>[w,i===2?mealArt.fridge:mealShelf[i],i===2?[mealAny(w),mealNone,'We haven’t got any apples.']:['What have we got?',mealGot(w)],['A','B','B']]),
  exit:'Point to a shelf. Name the food, then name the missing fruit.',can:'I can listen for five foods and name the fruit that is missing.'
 },
 61:{
  names:['Read','Reply','Build','Trace','Act'],stepSkills:['LR','LS','RW','W','LS'],
  intro:['A different fridge','Ini peti sejuk keluarga lain. Ikut dialog tentang telur dan yogurt. Kemudian baca kad lakonan bertanda betul atau salah.'],
  gallery:mealFamily.filter((_,i)=>i!==2).flatMap(([w,yes,m,p],i)=>[[mealAny(w),'Adakah kita ada '+m+'?',p,'any',i<2?'Ask':'Role-play'],[yes?mealHave:mealNone,yes?'Ya, ada.':'Tidak, tiada.',p,yes?'have':'haven’t',yes?'✓ Yes':'✗ No'],...(w!=='yogurt'?[]:[['We’ve got milk.','Kita ada susu.',mealArt.milk,'milk','Offer']])]),
  practise:['Have we got any …?','Jawab sebagai ayah. Rujuk peti sejuk baharu atau tanda pada kad lakonan.'],
  sets:mealFamily.map(([w,yes,m,p],i)=>({...mealQ(mealAny(w),yes?mealHave:mealNone,yes?mealNone:mealHave,i<3?mealArt.family:p,yes?'Ada '+m+'.':'Tiada '+m+'.'),tag:i<3?'Page 61':yes?'✓':'✗'})),
  play:['Build the question','Susun kad untuk bertanya tentang makanan. Perhatikan any sebelum nama makanan. Tanya rakan dan dengar jawapannya.'],
  build:mealFamily.map(([w,yes,m,p])=>({pic:p,voice:mealAny(w),parts:['Have','we','got','any',w+'?'],extra:['Do'],hint:'Mulakan dengan Have.'})),
  trace:'eggs milk yogurt carrots rice lettuce have we got any',
  talk:['Pass the microphone','A tanya sebagai anak. B jawab sebagai ayah. Tawarkan susu jika tiada yogurt. Tukar peranan.'],
  roles:mealFamily.map(([w,yes,m,p])=>[w,p,[mealAny(w),yes?mealHave:mealNone,...(yes?[]:[mealGot(w==='rice'?'lettuce':'milk')])],['A','B','B']]),
  exit:'Ask a new question about rice. Answer and offer something else.',can:'I can ask about food and give a Yes or No answer.'
 },
 62:{
  names:['Look','Read','Match','Trace','Say'],stepSkills:['LR','R','RW','W','LS'],
  intro:['Open the lunch boxes','Lihat bekal setiap murid. Dengar apa yang ada dan apa yang tiada. Tekan ayat dan ulang sebagai murid itu.'],
  gallery:mealBoxes.flatMap((r,i)=>mealClues(r).map((s,j)=>[s,j?'Saya tiada '+r[4]+'.':'Saya ada '+r[3]+'.',r[5],j?'haven’t':'got',r[0]])),
  practise:['Read both clues','Baca petunjuk. Pilih makanan yang ada atau yang tiada. Beri perhatian pada haven’t.'],
  sets:[0,3,4,7,1,2,5,6].map(k=>{const r=mealBoxes[k>>1],neg=k%2,words=[r[1].split(' ').pop(),r[2]],s=mealClues(r)[neg];return {...mealQ(s,words[neg],words[1-neg],r[5],neg?'Pilih makanan yang tiada.':'Lihat isi bekal.',s,s.replace(words[neg],'___')),tag:r[0]}}),
  play:['Whose lunch box is it?','Cari nama bagi setiap pasangan ayat. Mulakan dengan contoh Ana. Pilih nama dan salin tiga jawapan dalam buku.'],
  trace:'rice chicken apple grapes sandwich milk noodles fish lunch box',
  talk:['Guess my name','A baca dua petunjuk. B teka nama berdasarkan bekal. Kemudian tukar giliran.'],
  roles:mealBoxes.map(r=>[r[0],r[6],[...mealClues(r),'Whose lunch box is it?',r[0]],['A','A','A','B']]),
  exit:'Cover the names. Give one positive clue and one negative clue about the same lunch box.',can:'I can use two clues to name the owner of a lunch box.'
 },
 63:{
  names:['Menu','Listen','Make','Trace','Note'],stepSkills:['LR','LR','WA','W','LS'],
  intro:['Choose your fillings','Tekan tujuh inti untuk mendengar nama setiap satu. Pilih dua yang kamu suka sebelum melukis.'],
  gallery:sandwichMenu6.map(w=>mealWord(w,mealArt[w],'Filling')),
  practise:['Choose a filling','Dengar dan pilih inti yang disebut. Buka Make untuk melukis dan menulis nota.'],
  sets:sandwichMenu6.map((w,i)=>mealListen(w,w,sandwichMenu6[(i+1)%7],'Cari '+mealNames[w]+'.')),
  play:['My yummy sandwich','Pilih dua inti. Lukis pada skrin atau kertas, kemudian lengkapkan nota untuk rakan.'],
  trace:'lettuce tomatoes pineapple onion corn egg chicken sandwich friend yummy',
  talk:['Read my note','Baca nota sendiri atau contoh. Rakan tunjuk dua inti semasa mendengar. Kemudian tukar giliran.'],
  roles:[['Example',mealArt.snack,['Hi, Jon.','I have a sandwich at school today.','I’ve got lettuce and egg in my sandwich.','It’s yummy.','Your friend,','Ana'],['1','2','3','4','5','6']]],
  exit:'Show your drawing and name the two fillings you chose.',can:'I can choose two fillings and read a sandwich note.'
 },
 64:{
  names:['Move','Listen','Dice','Trace','Act'],stepSkills:['LSA','LS','LSA','W','LS'],
  intro:['Animal actions','Tekan nombor satu hingga enam. Sebut nama haiwan dan tiru aksinya. Kamu boleh membuat aksi sambil duduk.'],
  gallery:mealMoves.map(([w,v,s,m,p],i)=>[s,m,p,v[0].toUpperCase()+v.slice(1),'Roll '+(i+1)]),
  practise:['Listen and move','Dengar arahan, pilih haiwan dan buat aksi. Kemudian padankan aksi dengan haiwan.'],
  sets:[...mealMoves.map(([w,v,s,m,p],i)=>mealListen(s,w,mealMoves[(i+1)%6][0],m,s,Object.fromEntries(mealMoves.map(r=>[r[0],r[4]])))),
    ...mealMoves.map(([w,v,s,m,p],i)=>mealQ(s,v,mealMoves[(i+2)%6][1],p,m,s,'___'+s.slice(v.length)))],
  play:['Animal Action Dice Game','Baling dadu secara bergilir. Sebut dan buat aksi. Rakan menyemak.'],
  trace:'fly swim roar hop slither run bird fish lion rabbit snake horse',
  talk:['Lead the action','A sebut arahan dan B ikut aksi sambil menyebut ayat I can. Tukar giliran.'],
  roles:mealMoves.map(([w,v,s,m,p])=>[w,p,[s,'I can '+v+'.']]),
  exit:'Choose one action without the dice. Give your partner the instruction.',can:'I can follow an animal action and lead a partner.'
 },
 65:{
  names:['Read','Choose','Dice','Trace','Talk'],stepSkills:['RL','LS','LS','W','LS'],
  intro:['Six food tasks','Tekan kad satu hingga enam. Ulang soalan dan ayat. Pilihan tiga dan empat ialah contoh. Beri jawapan sendiri.'],
  gallery:mealDice,
  practise:['Which words fit?','Dengar dan pilih gambar. Kemudian lengkapkan contoh ayat atau pilih bentuk jawapan yang sesuai.'],
  sets:[mealListen('An apple.','apple','banana','Cari epal.'),mealListen('A banana.','banana','apple','Cari pisang.'),mealListen('A sandwich.','sandwich','pizza','Cari sandwic.'),
   mealQ(mealDo('pizza'),mealYes,mealHave,mealArt.pizza,'Soalan Do dijawab dengan do.',mealYes,'Do you like pizza?  Yes, …'),
   mealQ(mealLikes('rice'),'rice','eggs',mealArt.rice,'Cari nasi.',mealLikes('rice'),'I like ___.'),
   mealQ(mealLikes('salad',true),'salad','pizza',mealArt.salad,'Cari salad.',mealLikes('salad',true),'I don’t like ___.'),
   mealQ(mealAny('eggs'),mealNone,mealNo,mealArt.basket,'Gunakan haven’t dengan Have.',mealNone,'Have we got any eggs?  No, …'),
   mealQ('A sandwich and an apple.','an','a',mealArt.pair,'Gunakan an sebelum apple.','A sandwich and an apple.','A sandwich and ___ apple.')],
  play:['Food Dice Game','Baling dadu secara bergilir. Baca dan jawab tugasan bersama rakan.'],
  trace:'apple banana pizza salad rice eggs sandwich like food dice',
  talk:['Your turn','A pilih soalan dan B jawab. Cuba jawapan Yes dan No. Kemudian beri jawapan sendiri.'],
  roles:[['Pizza',mealArt.pizza,[mealDo('pizza'),mealYes,mealDo('pizza'),mealNo]],['Eggs',mealArt.basket,[mealAny('eggs'),mealHave,mealAny('eggs'),mealNone]],['My choices',mealArt.pair,['An apple and a banana.','A sandwich and an apple.']]],
  exit:'Ask a friend one Do question and one Have question. Listen to the different replies.',can:'I can talk about food and ask two questions.'
 }
};
for(const [id,b] of Object.entries(mealLessons)){
 const guide=u1Guide[id];
 classBook[id]={title:guide.title,skills:guide.skills,...b,trace:b.trace.split(' ')};
 pages[id].class=['model','practice','game','trace','dialogue'].map(type=>({type}))
}
