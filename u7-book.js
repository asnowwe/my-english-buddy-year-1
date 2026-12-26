'use strict';
// The crops and pointer targets below use the textbook spread's 1200-unit grid.
const b7Yes='Yes, I can.',b7No='No, I can’t.';
const b7Ask=w=>'Can you '+w.replace('my','your')+'?';
const b7Can=(w,ok=true)=>'I '+(ok?'can':'can’t')+' '+w.replace('your','my')+'.';
const b7Here=w=>w==='fingers'?'Here are the fingers.':'Here is the '+w+'.';
const b7This=w=>w==='fingers'?'These are my fingers.':'This is my '+w+'.';
const b7Q=(voice,answer,other,pic,hint,model=answer,display=voice)=>({voice,answer,other,pic,hint,model,display});
const b7Listen=(voice,answer,other,pics,hint,model=answer)=>({voice,answer,other,pics,hint,model,hidden:true});
const b7Parts=[
 ['head','kepala',47,214,[39,88,292,153,163],[68,193,77,39]],
 ['shoulder','bahu',176,220,[39,311,210,117,129],[193,198,109,42]],
 ['fingers','jari tangan',216,521,[39,319,414,59,78],[238,502,92,37]],
 ['leg','kaki',551,544,[39,412,390,66,177],[468,526,65,42]],
 ['hand','tangan',641,114,[39,734,109,70,73],[657,87,78,39]],
 ['arm','lengan',1102,230,[39,924,115,86,119],[1007,210,74,42]],
 ['body','badan',1036,305,[39,818,213,111,120],[943,286,73,39]],
 ['eye','mata',1155,310,[39,1015,368,46,47],[1067,288,75,42]],
 ['knee','lutut',854,540,[39,874,359,74,86],[873,520,73,39]]
];
const b7BodyPics=Object.fromEntries(b7Parts.map(([w,,,,pic])=>[w,pic]));
const b7Point=w=>'Point to your '+w+'.';
const b7Last=['Turn around.','Touch the ground.','Jump up high.','Touch the sky.'];
function bodyField7(left){
 const group=left?b7Parts.slice(0,4):b7Parts.slice(4);
 const order=left?[2,0,3,1]:[1,4,0,3,2];
 const songs=left?[
  b7Q('Clap your hands.','hands','feet',null,'Tepuk tangan.','Clap your hands.','Clap your ___.'),
  b7Q('Tap your feet.','feet','hands',null,'Hentakkan kaki perlahan.','Tap your feet.','Tap your ___.')
 ]:[
  b7Q('Move your hands.','hands','eyes',null,'Gerakkan tangan.','Move your hands.','Move your ___.'),
  b7Q('Move your feet.','feet','ears',null,'Gerakkan kaki.','Move your feet.','Move your ___.'),
  b7Q('Touch the sky.','sky','knee',null,'Lihat baris akhir.','Touch the sky.','Touch the ___.')
 ];
 return {
  names:['Point','Listen',left?'Clap':'Order','Trace','Lead'],stepSkills:['LS','LR','LSA','W','LS'],
  clip:left?[39,12,96,573,474]:[39,606,76,580,494],
  lines:group.map(([s,m,x,y])=>[s,m,x,y]),
  areas7:group.map(([w,,,,p,t])=>[t,p.slice(1),...(w==='leg'?[[369,389,42,176]]:w==='hand'?[[946,108,75,61]]:w==='arm'?[[769,172,54,58]]:w==='eye'?[[988,372,28,44]]:w==='knee'?[[806,367,63,77]]:[])]),
  intro:left?['Sing and point','Tekan empat nombor atau bahagian badan dalam gambar. Ikut sebut, kemudian buka Karaoke dan ikut dua rangkap pertama.']:['Move with me','Cari lima anggota badan pada Jon dan Ana. Tekan, dengar dan tunjuk. Ikut dua rangkap terakhir dalam Karaoke.'],
  practise:['Listen, point and choose','Dengar arahan. Tunjuk pada diri sendiri atau gambar. Tekan gambar yang betul. Kemudian lengkapkan baris lagu.'],
  sets:[...order.map((i,k)=>{const [w,m]=group[i];return b7Listen(b7Point(w),w,group[(i+1+k%(group.length-1))%group.length][0],b7BodyPics,'Tunjuk '+m+'.',b7This(w))}),...songs],
  play:left?['Clap, clap, clap!','Dengar arahan. Tepuk tiga kali, kemudian ketuk perlahan tiga kali. Tekan sekali untuk setiap kiraan. Boleh ketuk meja sambil duduk.']:['What comes next?','Dengar rangkap terakhir. Susun empat arahan mengikut lagu. Tekan pembesar suara jika perlu. Tunjuk aksi dengan tangan.'],
  trace:left?'head shoulder fingers leg hands feet clap tap move play':'hand arm body eye knee turn move jump high sky',
  talk:['Be the leader','A beri arahan. B tunjuk pada gambar atau diri sendiri dan jawab. Tukar giliran.'],
  roles:group.map(([w,,, ,p])=>[w,p,[b7Point(w),b7This(w)]]),
  exit:left?'Give two instructions. Let your partner point and name the parts.':'Point to Jon’s knee and Ana’s eye. Then lead a seated movement.',
  can:left?'I can point to four body parts and follow the beat.':'I can name five body parts and put four actions in order.'
 }
}
const robotPic7=[40,198,466,195,295];
const b7BotParts=[
 ['head','kepala',[40,228,470,127,111]],['arm','lengan',[40,331,592,54,79]],['fingers','jari tangan',[40,202,659,45,54]],
 ['eye','mata',[40,296,530,33,33]],['body','badan',[40,244,580,98,86]],['leg','kaki',[40,296,663,47,96]]
];
const b7BotPics=Object.fromEntries(b7BotParts.map(r=>[r[0],r[2]]));
const b7Riddles=[
 ['mouth','mulut',[40,730,87,106,99],'I help you say yes.','I open and shut.','Mouth, mouth, open wide.','Buka mulut.','yes','shut'],
 ['ears','telinga',[40,971,89,119,98],'You hear a buzz with me.','You have two of me.','Ears, ears, hear the buzz.','Dengar bunyi dengungan.','buzz','two'],
 ['nose','hidung',[40,691,301,105,128],'You smell pizza with me.','You sneeze with me.','Nose, nose, smell the pizza.','Hidu bau piza.','pizza','sneeze'],
 ['legs','kaki',[40,1027,302,88,127],'I help you jump high.','I help you run quickly.','Legs, legs, jump up quickly.','Lompat dengan pantas.','jump','quickly']
];
const b7Sounds=[['you','y','z','kamu'],['yes','y','qu','ya'],['sneeze','z','zz','bersin'],['pizza','zz','z','piza'],['buzz','zz','z','dengung'],['quickly','qu','y','dengan cepat']];
const b7Ability=[
 ['jump','melompat',[41,106,163,93,109],'Jon',true],['swim','berenang',[41,360,169,133,97],'Jon',false],
 ['run','berlari',[41,104,327,88,107],'Rani',true],['skip','melompat tali',[41,397,329,83,104],'Rani',false]
];
const b7Judge=[['Jon can swim.',1,false],['Jon can jump.',0,true],['Rani can’t skip.',3,true],['Rani can’t run.',2,false]];
const b7Do=[
 ['skip','melompat tali',[41,807,540,82,145],'Rani',true],
 ['jump','melompat',[41,1053,540,93,146],'Jon',true],
 ['stand on one leg','berdiri dengan sebelah kaki',[41,924,542,111,144],'Ming',false],
 ['touch my toes','menyentuh jari kaki',[41,678,569,77,116],'Ana',false]
];
const b7Letters=[3,0,2,1];
const b7People=['Rani','Ming','Ana','Jon'];
const b7Heads=[[42,184,97,67,72],[42,272,96,72,73],[42,367,97,75,72],[42,460,96,69,73]];
const b7Grid=[1,0,3,2].map(k=>b7Do[k]);
const b7Call=([w,,,name,ok])=>'I’m '+name+'. '+b7Can(w,ok);
const b7Exchange=([w,m,p,name,ok])=>[name,p,[b7Ask(w),ok?b7Yes:b7No,b7Can(w,ok)],['A','B','B']];
const b7Shapes=[
 ['circle','bulatan','green',[42,670,111,77,76]],['square','segi empat sama','blue',[42,784,111,78,76]],
 ['triangle','segi tiga','yellow',[42,897,110,78,76]],['rectangle','segi empat tepat','red',[42,1009,111,138,76]]
];
const b7Story=[
 [[42,640,214,252,175],['I’m Robo and I’m sad.','Saya Robo dan saya sedih.','sad']],
 [[42,901,216,270,181],['Why are you sad?','Mengapa kamu sedih?','sad']],
 [[42,666,388,243,190],['I’m not like you.','Saya tidak seperti kamu.','not'],['Why?','Mengapa?','Why']],
 [[42,878,390,316,182],['Look at me.','Lihat saya.','Look'],['My head is a triangle.','Kepala saya berbentuk segi tiga.','triangle'],['My body is a square.','Badan saya berbentuk segi empat sama.','square']],
 [[42,649,574,293,204],['That’s okay.','Tidak mengapa.','okay'],['Your head is cool.','Kepala kamu hebat.','cool'],['Your body is strong.','Badan kamu kuat.','strong']],
 [[42,916,564,217,187],['I’m special.','Saya istimewa.','special'],['Yes. You’re special.','Ya. Kamu istimewa.','special']]
];
const b7Cat=[43,298,175,233,239];
const b7Missing=[
 ['ears','telinga','triangles','Two triangles.',[43,101,479,132,131],'The ears are triangles.'],
 ['legs','kaki','squares','Four squares.',[43,351,474,130,137],'The legs are squares.'],
 ['body','badan','rectangle','One rectangle.',[43,99,621,134,137],'The body is a rectangle.'],
 ['eyes','mata','circles','Two circles.',[43,353,621,131,137],'The eyes are circles.']
];
const b7Wheel=[
 ['skip','lompat tali',[43,928,203,83,152]],['stand on one leg','berdiri dengan sebelah kaki',[43,787,200,76,161]],
 ['jump','lompat',[43,686,358,85,131]],['touch your toes','sentuh jari kaki',[43,1029,364,96,110]],
 ['run','lari',[43,944,483,84,155]],['stretch','regangkan badan',[43,803,474,78,173]]
];
const b7Command=w=>w[0].toUpperCase()+w.slice(1)+'.';
const b7WheelPics=Object.fromEntries(b7Wheel.map(r=>[r[0],r[2]]));
const b7Lessons={
 66:bodyField7(true),67:bodyField7(false),
 68:{
  names:['Point','Listen','Build','Trace','Say'],stepSkills:['LS','LR','RW','W','LS'],
  intro:['Meet the robot','Tekan anggota robot. Dengar dan sebut. Cuba tutup nombor dan tunjuk sekali lagi.'],
  clip:[40,201,462,191,301],lines:b7BotParts.map(([w,m],i)=>[w,m,...[[283,515],[369,638],[222,684],[316,546],[290,624],[319,719]][i]]),
  areas7:b7BotParts.map(([w,m,p],i)=>[i===0?[231,464,122,66]:i===1?[339,592,41,67]:p.slice(1),...([[[239,564,108,14],[286,531,9,32]],[[205,590,41,68]],[[338,659,46,54]],[[255,530,31,33]],[],[[245,664,44,91]]][i])]),
  practise:['Show me the part','Dengar dan pilih bahagian robot. Dengar ayat contoh. Kemudian lengkapkan dua ayat tentang gambar.'],
  sets:[...[5,1,3,0,4,2].map(i=>{const [w,m]=b7BotParts[i];return b7Listen('Show me the '+w+'.',w,b7BotParts[(i+2)%6][0],b7BotPics,'Cari '+m+'.',b7Here(w))}),
    ...[['leg','arm',[40,177,231,120,128]],['arm','leg',[40,294,224,125,118]]].map(([w,t,p])=>b7Q(b7Here(w),w,t,p,'Perhatikan bahagian yang dipasang.',b7Here(w),'Here is the ___.'))],
  play:['Rearrange and match','Dengar dan susun huruf. Tekan bahagian robot yang betul.'],
  trace:'head arm fingers eye body leg robot hand here is',
  talk:['Build it together','A tunjuk bahagian robot. B jawab seperti Jon dan Ming. Gunakan are untuk fingers.'],
  roles:b7BotParts.map(([w,m,p])=>[w,p,[w==='fingers'?'What are these?':'What is this?',b7Here(w)]]),
  exit:'Use your fingers to show which part you would add next. Ask your partner to find it.',can:'I can spell and find six parts of a robot.'
 },
 69:{
  names:['Read','Letters','Guess','Trace','Chant'],stepSkills:['RL','PR','LS','W','LSA'],
  intro:['Read the clues','Lihat aksi dan baca dua petunjuk bagi setiap gambar. Kemudian dengar enam perkataan. Cari huruf merah.'],
  gallery:[...b7Riddles.flatMap((r,i)=>[0,1].map(j=>[r[3+j],['Saya membantu kamu berkata ya.','Saya buka dan tutup.','Kamu dengar dengungan dengan saya.','Kamu ada dua.','Kamu hidu bau piza dengan saya.','Kamu bersin dengan saya.','Saya bantu kamu melompat tinggi.','Saya bantu kamu berlari dengan cepat.'][2*i+j],r[2],r[7+j],'Riddle '+(i+1)])),
   ...b7Sounds.map(([s,k,,m],i)=>[s,m,b7Riddles[[0,0,2,2,1,3][i]][2],k,'Sound it out'])],
  practise:['Find the letters','Dengar, kemudian lengkapkan ejaan. Perhatikan satu z dalam sneeze dan dua z dalam buzz.'],
  sets:b7Sounds.map(([w,k,d])=>b7Q(w,k,d,null,'Cari huruf dalam kotak Sound it out.',w,w.replace(k,'___'))),
  play:['What am I?','Dengar atau baca kedua-dua petunjuk. Teka anggota badan. Tekan Show picture untuk melihat aksi.'],
  trace:'mouth ears nose legs you yes sneeze pizza buzz quickly',
  talk:['Read and chant','A baca dua petunjuk. B teka jawapan. Sebut baris terakhir bersama-sama sambil membuat aksi kecil.'],
  roles:b7Riddles.map(([w,m,p,x,y,s],i)=>['Clue '+(i+1),p,[x,y,'What am I?',w,s],['A','A','A','B','A+B']]),
  exit:'Try a clue without the picture. Let your partner guess, then chant together.',can:'I can solve four riddles and find y, z, zz and qu.'
 },
 70:{
  names:['Read','Check','Write','Trace','Talk'],stepSkills:['RL','R','RW','W','LS'],
  intro:['Read with Jon and Rani','Baca ayat mengikut watak. Dengar perbezaan antara can dan can’t. Gunakan gambar halaman 70.'],
  gallery:b7Ability.map(([w,m,p,name,ok])=>[b7Can(w,ok),'Saya '+(ok?'boleh ':'tidak boleh ')+m+'.',p,ok?'can':'can’t',name]),
  practise:['Tick or cross?','Bandingkan ayat dengan kata-kata watak di halaman 70. Pilih ✓ jika betul atau ✗ jika salah. Baca ayat sebenar.'],
  sets:b7Judge.map(([s,k,right])=>{const [w,m,p,name,ok]=b7Ability[k];const model=name+(ok?' can ':' can’t ')+w+'.';return {...b7Q(s,right?'✓':'✗',right?'✗':'✓',p,'Di halaman ini, '+name+(ok?' boleh ':' tidak boleh ')+m+'.',model),tag:name,caption:b7Can(w,ok)}}),
  play:['Write about yourself','Pilih satu aksi untuk I can dan aksi lain untuk I can’t. Salin kedua-dua ayat di atas kertas. Boleh gunakan watak rekaan.'],
  trace:'can jump swim run skip not actions yes no write',
  talk:['Ask about the children','Tanya tentang Jon dan Rani pada halaman 70. Kemudian baca ayat sendiri.'],
  roles:b7Ability.map(([w,m,p,name,ok])=>[name+' · '+w,p,['Can '+name+' '+w+'?',(ok?'Yes, ':'No, ')+(name==='Jon'?'he':'she')+(ok?' can.':' can’t.')]]),
  exit:'Name an action you can do. Write your own sentence and share it with a partner.',can:'I can check four statements and write my own sentences.'
 },
 71:{
  names:['Act','Reply','Match','Trace','Talk'],stepSkills:['LS','LR','RS','W','LS'],
  intro:['A new scene','Lihat gambar baharu halaman 71. Rani sudah boleh melompat tali. Cuba lakonkan dua dialog. Baca empat ayat bernombor.'],
  gallery:[
   ['Rani, can you skip?','Rani, bolehkah kamu melompat tali?',[41,689,137,212,213],'skip','Ming'],[b7Yes,'Ya, saya boleh.',b7Do[0][2],'can','Rani'],
   ['Ana, can you touch your toes?','Ana, bolehkah kamu menyentuh jari kaki?',[41,924,145,156,192],'touch','Jon'],[b7No,'Tidak, saya tidak boleh.',b7Do[3][2],'can’t','Ana'],
   ...b7Do.map(([w,m,p,name,ok],i)=>[b7Can(w,ok),'Saya '+(ok?'boleh ':'tidak boleh ')+m+'.',p,ok?'can':'can’t','Sentence '+(i+1)])],
  practise:['Can you do it?','Jawab mengikut gambar halaman 71. Perhatikan tali Rani, jari kaki Ana dan imbangan Ming. Kemudian lengkapkan jawapan.'],
  sets:[...[0,3,1,2].map(i=>{const [w,m,p,name,ok]=b7Do[i];return {...b7Q(i===0?'Rani, can you skip?':i===3?'Ana, can you touch your toes?':b7Ask(w),ok?b7Yes:b7No,ok?b7No:b7Yes,p,name+(ok?' boleh ':' tidak boleh ')+m+'.',b7Can(w,ok)),tag:name}}),
   b7Q(b7Can('touch my toes',false),'my','your',b7Do[3][2],'Gunakan my untuk diri sendiri.',b7Can('touch my toes',false),'I can’t touch ___ toes.'),
   b7Q(b7Ask('touch my toes'),'your','my',b7Do[3][2],'Gunakan your untuk bertanya kepada rakan.',b7Ask('touch my toes'),'Can you touch ___ toes?')],
  play:['Read and number','Lihat gambar a hingga d. Tekan nombor ayat yang sepadan. Tekan pembesar suara untuk mendengar ayat.'],
  trace:'skip jump stand one leg touch my your toes can',
  talk:['Can you …?','Tanya rakan sebagai watak dalam gambar. Ulang soalan dan beri jawapan sendiri.'],
  roles:b7Letters.map(i=>b7Exchange(b7Do[i])),
  exit:'Ask “Can you skip?” and listen to your partner’s own answer.',can:'I can match four pictures and ask a friend about an action.'
 },
 72:{
  names:['Look','Listen','Draw','Trace','Play'],stepSkills:['RL','L','WA','W','LS'],
  intro:['Who is speaking?','Kenal empat watak mengikut lajur jadual. Sebut empat aksi mengikut baris. Kemudian baca dua ayat contoh.'],
  gallery:[...b7People.map((name,i)=>[name,'',b7Heads[i],null,'Column '+(i+1)]),
   ...b7Grid.map(([w,m,p],i)=>[w,m,p,null,'Row '+'abcd'[i]]),
   ['Jon can jump.','Jon boleh melompat.',[42,72,403,95,140],'can','Example 1'],['Ana can’t touch her toes.','Ana tidak boleh menyentuh jari kakinya.',[42,240,420,89,122],'can’t','Example 2']],
  practise:['Tick the speaker','Dengar empat rakaman latihan aplikasi. Tandakan satu nama dalam baris berwarna. Tanda siapa yang bercakap walaupun kamu dengar can’t.'],
  sets:b7Grid.map(row=>({voice:b7Call(row),answer:row[3],model:row[3],hint:'Cari wajah '+row[3]+' di atas jadual.'})),
  play:['Draw and write','Pilih can atau can’t dan satu aksi. Lukis di skrin atau kertas. Salin ayat dan tunjuk kepada rakan.'],
  trace:'jump skip touch toes stand one leg draw write can',
  talk:['Play the action game','A tanya. B jawab dan tunjuk aksi pada gambar atau buat gerakan kecil. Tukar giliran.'],
  roles:b7Grid.map(r=>[r[0].replace('my','your'),r[2],[b7Ask(r[0]),b7Yes,b7Ask(r[0]),b7No]]),
  exit:'Show your own drawing. Ask a friend the matching question and accept either answer.',can:'I can find the speaker, draw an action and say my sentence.'
 },
 73:{
  names:['Story','Quiz','Order','Trace','Act'],stepSkills:['RA','LR','RS','W','LSA'],
  intro:['Read with Robo','Sebut empat bentuk. Baca dialog Robo mengikut gambar 1 hingga 6. Perhatikan perubahan wajahnya.'],
  gallery:[...b7Shapes.map(([w,m,c,p])=>[w,m,p,null,'Shape']),
   ...b7Story.flatMap(([p,...lines],i)=>lines.map(([s,m,k])=>[s,m,p,k,'Picture '+(i+1)]))],
  practise:['Shapes and feelings','Pilih bentuk yang disebut. Kemudian lihat gambar dan jawab soalan tentang Robo.'],
  sets:[...b7Shapes.map(([w,m],i)=>b7Listen(w,w,b7Shapes[(i+1)%4][0],Object.fromEntries(b7Shapes.map(([s,,,p])=>[s,p])),'Cari '+m+'.')),
   b7Q('How does Robo feel?','sad','happy',b7Story[0][0],'Lihat mulut Robo pada awal cerita.','I’m Robo and I’m sad.'),
   b7Q('What shape is Robo’s head?','triangle','circle',b7Story[2][0],'Kepala Robo ada tiga sisi.','My head is a triangle.'),
   b7Q('What shape is Robo’s body?','square','rectangle',b7Story[3][0],'Bentuk badan Robo ada empat sisi sama panjang.','My body is a square.'),
   b7Q('Your head is cool.','cool','sad',b7Story[4][0],'Pilih pujian rakan Robo.','Your head is cool.','Your head is ___.'),
   b7Q('Your body is strong.','strong','sad',b7Story[4][0],'Rakan Robo kata badannya kuat.','Your body is strong.','Your body is ___.'),
   b7Q('I’m special.','special','sad',b7Story[5][0],'Lihat senyuman Robo pada akhir cerita.','I’m special.','I’m ___.')],
  play:['Put the story in order','Pilih gambar pertama hingga terakhir. Baca kata-kata setiap watak. Gunakan Hint jika perlu.'],
  trace:'circle square triangle rectangle sad head body cool strong special',
  talk:['Robo and a friend','A menjadi Robo dan B menjadi rakannya. Pilih bahagian cerita. Gunakan nada yang baik.'],
  roles:[['1–2',b7Story[0][0],['I’m Robo and I’m sad.','Why are you sad?']],['3–4',b7Story[2][0],['I’m not like you.','Why?','Look at me.','My head is a triangle.','My body is a square.'],['A','B','A','A','A']],['5–6',b7Story[5][0],['That’s okay.','Your head is cool.','Your body is strong.','I’m special.','Yes. You’re special.'],['B','B','B','A','B']]],
  exit:'Point to the first picture and the last. Say something kind to Robo.',can:'I can name four shapes and say something kind to a friend.'
 },
 74:{
  names:['Look','Write','Find','Trace','Talk'],stepSkills:['LR','RW','RS','W','LS'],
  intro:['What animal is this?','Pilih setiap ayat. Tunjuk bentuk yang diserlahkan. Kira telinga, kaki dan mata kucing.'],
  gallery:[['It’s a cat.','Ini seekor kucing.',b7Cat,'cat','Animal'],...[
   ['The head is a circle.','Kepalanya berbentuk bulatan.','circle'],['The body is a rectangle.','Badannya berbentuk segi empat tepat.','rectangle'],['The ears are triangles.','Telinganya berbentuk segi tiga.','triangles'],['The legs are squares.','Kakinya berbentuk segi empat sama.','squares'],['The eyes are circles.','Matanya berbentuk bulatan.','circles']].map(([s,m,k],i)=>[s,m,b7Cat,k,['Head','Body','Ears','Legs','Eyes'][i]])],
  practise:['Read and write','Pilih bentuk untuk melengkapkan empat ayat. Salin jawapan dalam buku. Kemudian kira bahagian yang ditanya.'],
  sets:[['The head is a','circle','triangle','kepala'],['The body is a','rectangle','square','badan'],['The ears are','triangles','squares','telinga'],['The legs are','squares','triangles','kaki']].map(([s,a,b,m],i)=>({...b7Q(s+' '+a+'.',a,b,b7Cat,'Lihat bentuk '+m+' kucing.',s+' '+a+'.',s+' ___.'),focus:i+1})).concat(
   ['ears','legs','eyes'].map((w,i)=>({...b7Q('How many '+w+'?',i===1?'four':'two',i===1?'two':'four',b7Cat,'Kira bahagian yang ditunjukkan.',i===1?'Four.':'Two.'),focus:i+3}))),
  play:['What is missing?','Bandingkan dua gambar. Pilih bentuk dan bilangan yang hilang. Lihat gambar lengkap, kemudian lukis bahagian itu pada lembaran.'],
  trace:'cat head body ears legs eyes circle square triangle rectangle',
  talk:['Tell me what is missing','A tunjuk gambar yang tidak lengkap. B namakan bahagian dan bilang bentuk yang hilang.'],
  roles:b7Missing.map(([w,m,k,q,p],i)=>['Picture '+(i+1),p,['What is missing?','The '+w+(i===2?' is':' are')+' missing.',q],['A','B','B']]),
  exit:'Draw a shape cat. Ask your partner to name the shape of each part.',can:'I can describe a cat and spot four missing sets of shapes.'
 },
 75:{
  names:['Move','Listen','Spin','Trace','Talk'],stepSkills:['LS','LR','LSA','W','LS'],
  intro:['Six actions','Dengar dan tiru enam aksi. Boleh tunjuk gambar atau gunakan gerak tangan sambil duduk.'],
  gallery:b7Wheel.map(([w,m,p],i)=>[b7Command(w),m,p,null,'Action '+(i+1)]),
  practise:['Listen and choose','Tekan gambar yang sepadan dengan arahan. Kemudian lengkapkan arahan atau soalan.'],
  sets:[...[2,5,0,4,1,3].map(i=>{const [w,m]=b7Wheel[i];return b7Listen(b7Command(w),w,b7Wheel[(i+1)%6][0],b7WheelPics,m+'.',b7Can(w))}),
   b7Q('Touch your toes.','Touch','Run',b7Wheel[3][2],'Tunjuk jari kaki.','Touch your toes.','___ your toes.'),
   b7Q('Stand on one leg.','Stand','Skip',b7Wheel[1][2],'Berdiri dengan sebelah kaki.','Stand on one leg.','___ on one leg.'),
   b7Q('Can you skip?','skip','run',b7Wheel[0][2],'Lihat tali.','Can you skip?','Can you ___?')],
  play:['Action Spinner','Putar roda dan pilih aksi. Sebut dan buat aksi bersama rakan.'],
  trace:'skip jump stretch run stand touch toes one leg spin',
  talk:['Ask and answer','A pilih satu aksi. B jawab soalan dengan jujur. Kedua-dua jawapan dibenarkan. Tukar giliran.'],
  roles:b7Wheel.map(([w,m,p])=>[w,p,[b7Ask(w),b7Yes,b7Ask(w),b7No]]),
  exit:'Ask about a new action. Accept a spoken reply, pointing or a seated mime.',can:'I can follow six instructions and ask a partner about actions.'
 }
};
for(const [id,b] of Object.entries(b7Lessons)){
 const guide=u1Guide[id];
 classBook[id]={title:guide.title,skills:guide.skills,...b,trace:b.trace.split(' ')};
 pages[id].class=['model','practice','game','trace','dialogue'].map(type=>({type}))
}
