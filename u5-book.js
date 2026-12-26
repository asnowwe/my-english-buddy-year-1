'use strict';
// All positions refer to the 1200-unit two-page view of the book.
// Pins sit beside small details. A tap on the actual animal is also accepted.
const zooPins=[[53,191],[558,206],[108,659],[146,396],[411,317],[342,376],[486,517],[1050,164],[1141,333],[653,521],[821,475],[1137,539],[737,704]];
const zooAsk='What’s this?',zooSee='What can you see?';
const zooArticle=w=>(w==='elephant'?'an ':'a ')+w;
const zooIt=w=>'It’s '+zooArticle(w)+'.';
const zooI=w=>'I can see '+zooArticle(w)+'.';
const zooQ=(voice,answer,other,hint,pic,model=answer,display=voice)=>({voice,answer,other,hint,pic,model,display});
const zooHear=(voice,answer,other,pics,hint,model)=>({voice,answer,other,pics,hint,model,hidden:true});
const zooFields=[
 // Word, Malay support, photo, point, clue
 ['bird','burung',[28,2,102,105,72],53,149,'Cari burung di atas dahan.'],
 ['monkey','monyet',[28,505,118,74,66],535,158,'Cari monyet dekat tangga tali.'],
 ['tiger','harimau',[28,130,612,145,134],192,674,'Cari belang hitam dan jingga.'],
 ['snake','ular',[28,2,419,158,73],92,460,'Cari ular di bawah lampu.'],
 ['horse','kuda',[28,420,268,105,132],469,315,'Cari kuda di sebelah bangsal merah.'],
 ['cow','lembu',[28,348,354,105,82],393,394,'Cari lembu bertompok hitam.'],
 ['sheep','biri-biri',[28,451,405,69,67],487,448,'Cari biri-biri berbulu tebal.'],
 ['elephant','gajah',[28,959,93,148,152],1023,150,'Cari belalai panjang berhampiran air.'],
 ['giraffe','zirafah',[28,1066,223,134,240],1142,325,'Cari haiwan berleher panjang di sebelah kanan.'],
 ['chicken','ayam',[28,613,464,56,54],655,462,'Cari ayam di atas rumput di tepi kolam.'],
 ['duck','itik',[28,722,431,89,60],764,465,'Cari itik di dalam kolam.'],
 ['ticket','tiket',[28,958,493,230,78],1068,532,'Cari papan tanda di kaunter.'],
 ['pupils','murid-murid',[28,765,637,155,157],840,715,'Cari empat murid yang beratur.']
];
const zooPic=Object.fromEntries(zooFields.map(([w,,p])=>[w,p]));
Object.assign(zooPic,{
 rabbit:[32,80,136,103,116],hamster:[32,408,145,94,107],fish:[29,648,99,95,82],bear:[29,1052,34,82,99],
 lion:[29,633,192,113,121],snakeChant:[29,1042,262,119,77],cat:[32,239,138,110,115],frog:[29,943,585,42,86],
 catTiles:[29,837,583,43,73],sheepCard:[29,178,51,233,126],ears:[29,200,523,96,105],wings:[29,183,629,136,98],
 gate:[28,764,470,433,329],pond:[28,697,384,174,122]
});
function zooVisit(gate){
 const field=gate?zooFields.slice(7):zooFields.slice(0,7),animals=field.slice(0,gate?4:7);
 const questions=gate?[
  zooQ('Which animal has a long neck?','giraffe','elephant','Cari leher panjang.',zooPic.giraffe,zooIt('giraffe')),
  zooQ('Which animal has a trunk?','elephant','giraffe','Cari belalai.',zooPic.elephant,zooIt('elephant')),
  zooQ('How many ducks?','two','three','Kira itik kuning dan itik putih.',zooPic.pond,'I can see two ducks.'),
  zooQ('Where are the pupils?','At the zoo.','At school.','Lihat kaunter tiket dan haiwan.',zooPic.gate,'They are at the zoo.')
 ]:[
  zooQ('Which animal has wings?','bird','horse','Cari haiwan bersayap.',zooPic.bird,zooIt('bird')),
  zooQ('Which animal has stripes?','tiger','cow','Cari belang hitam dan jingga.',zooPic.tiger,zooIt('tiger'))
 ];
 const roles=animals.map(([w,,p])=>[w,p,[zooSee,zooI(w),zooAsk,zooIt(w)]]);
 if(gate)roles.push(['At the gate',zooPic.gate,['Where are the pupils?','They are at the zoo.',zooSee,'I can see a ticket.']],['At the pond',zooPic.pond,['How many ducks?','I can see two ducks.']]);
 return {
  names:['Point','Listen','Find','Trace','Say'],stepSkills:['LS','LR','LS','W','LS'],
  clip:gate?[28,601,89,599,709]:[28,0,91,598,663],radius:gate?92:75,
  lines:field.map(([w,m],i)=>[w,m,...zooPins[(gate?7:0)+i]]),points:field.map(row=>row.slice(3,5)),animals,
  intro:gate?['At the zoo gate','Cari gajah dan zirafah, kemudian tekan dua jenis unggas, papan tanda tiket dan murid. Sebut setiap perkataan.']:['A trip to the zoo','Tekan haiwan dalam gambar. Dengar dan sebut. Mulakan dengan a, b dan c. Cari empat haiwan lain pula.'],
  practise:['Listen and choose','Dengar dan pilih gambar yang betul. Kemudian jawab soalan pendek tentang gambar zoo.'],
  sets:[...animals.map(([w,,,,,hint],i)=>zooHear(w,w,animals[(i+1)%animals.length][0],zooPic,hint,zooIt(w))),...questions],
  play:['Zoo detective','Dengar ayat. Tekan haiwan yang disebut dalam gambar. Gunakan Hint jika perlu. Ulang ayat itu.'],
  trace:gate?'elephant giraffe duck chicken zoo ticket gate pond pupils neck trunk':'bird monkey tiger snake horse cow sheep zoo tail wings stripes',
  talk:['I can see …','Seorang tanya. Rakan tunjuk gambar dan jawab. Gunakan a atau an. Kemudian tukar giliran.'],roles,
  exit:gate?'Point to the pupils. Say where they are and count the ducks.':'Point to a new animal. Let your partner finish “I can see …”.',
  can:gate?'I can say where the pupils are and name four animals.':'I can find and name animals at the zoo.'
 }
}
const zooPieces=[
 ['elephant',[29,92,213,74,87],[29,415,399,75,87],'Lihat gajah dan pokok di belakangnya.'],
 ['tiger',[29,92,305,74,86],[29,415,209,75,86],'Ikut belang dan warna hijau daun.'],
 ['horse',[29,92,398,74,86],[29,415,307,75,86],'Padankan badan kuda dan bukit di belakang.']
];
const zooMatch=[
 ['sheep','biri-biri',zooPic.sheepCard],['elephant','gajah',zooPic.elephant],['tiger','harimau',zooPic.tiger],['horse','kuda',zooPic.horse],
 ['rabbit','arnab',zooPic.ears],['bird','burung',zooPic.wings]
];
const zooPhonics=[
 ['fish','ikan','f',zooPic.fish],['bear','beruang','b',zooPic.bear],['lion','singa','l',zooPic.lion],['snake','ular','s',zooPic.snakeChant],
 ['big','besar','b',zooPic.bear],['black','hitam','b',zooPic.bear],['bounce','melantun','b',zooPic.bear],
 ['puff','mengembung','ff',zooPic.fish],['hill','bukit','ll',zooPic.lion],['roll','berguling','ll',zooPic.lion],
 ['grass','rumput','ss',zooPic.snakeChant],['hiss','mendesis','ss',zooPic.snakeChant]
];
const zooSmiles=[
 ['Jon','dogs','chickens','anjing','ayam',[[30,51,93,116,163],[30,174,93,117,163]],[30,51,93,240,163]],
 ['Rani','elephants','tigers','gajah','harimau',[[30,295,93,114,163],[30,419,93,115,163]],[30,295,93,239,163]],
 ['Ming','cats','snakes','kucing','ular',[[30,60,279,113,156],[30,183,279,114,156]],[30,60,279,237,156]],
 ['Ana','giraffes','spiders','zirafah','labah-labah',[[30,312,279,107,156],[30,432,279,107,156]],[30,312,279,227,156]]
];
const zooLike=(w,neg)=>'I '+(neg?'don’t ':'')+'like '+w+'.';
const zooBut=([,a,b])=>'I like '+a+' but I don’t like '+b+'.';
const zooNumbers=[
 ['a giraffe','seekor zirafah','is',[30,671,92,232,124]],['an elephant','seekor gajah','is',[30,915,92,235,124]],
 ['one duck','seekor itik','is',[30,671,228,232,124]],['three ducks','tiga ekor itik','are',[30,915,228,235,124]],
 ['two monkeys','dua ekor monyet','are',[30,671,362,232,124]],['one monkey','seekor monyet','is',[30,915,362,235,124]]
];
const zooThere=([name,,verb])=>'There '+verb+' '+name+'.';
const zooListen=[1,3,4].map((idx,i)=>({...zooHear(zooThere(zooNumbers[idx]),idx%2?'B':'A',idx%2?'A':'B',{A:zooNumbers[2*i][3],B:zooNumbers[2*i+1][3]},'Cari '+zooNumbers[idx][1]+'.',zooThere(zooNumbers[idx])),ab:true}));
const zooRiddles=[
 ['rabbit','arnab','hop','I hop and eat carrots.',[31,34,88,94,128],'melompat dan makan lobak merah'],
 ['bird','burung','fly','I fly high in the sky.',[31,411,43,137,107],'terbang tinggi di langit'],
 ['fish','ikan','swim','I swim in water.',[31,22,216,136,102],'berenang dalam air'],
 ['hamster','hamster','run','I run round and round.',[31,443,236,118,79],'berlari berpusing-pusing']
];
const zooSigns=[
 ['Do not use flash.','Jangan gunakan denyar.',[31,82,439,101,101],'flash'],['Do not climb.','Jangan memanjat.',[31,246,439,101,101],'climb'],
 ['Do not eat or drink.','Jangan makan atau minum.',[31,411,439,101,101],'eat'],['Keep clean.','Jaga kebersihan.',[31,159,606,101,101],'clean'],['Keep quiet.','Jangan bising.',[31,331,606,101,101],'quiet']
];
const zooCages=[
 ['a hamster','seekor hamster','is',zooPic.hamster,'wheel','roda','Is there a hamster in Cage one?',true],
 ['a cat','seekor kucing','is',zooPic.cat,'bowl','mangkuk','Is there a dog in Cage two?',false],
 ['a rabbit','seekor arnab','is',zooPic.rabbit,'carrots','lobak merah','Is there a rabbit in Cage three?',true],
 ['two snakes','dua ekor ular','are',[32,394,478,123,85],'rocks','batu','Are there any spiders in Cage four?',false],
 ['two spiders','dua ekor labah-labah','are',[32,236,488,117,74],'web','sarang labah-labah','Are there any spiders in Cage five?',true],
 ['two dogs','dua ekor anjing','are',[32,70,479,132,83],'bones','tulang','Are there any cats in Cage six?',false]
];
const zooPrintOrder=[2,1,0,5,4,3].map(i=>zooCages[i]);
const zooCagePic=i=>[31,[667,831,993][i%3],i<3?120:431,155,137];
const zooReplies=['Yes, there is.','No, there isn’t.','Yes, there are.','No, there aren’t.'];
const zooPoster=[32,704,85,403,424];
const zooDetails=[
 ['Animal Show','pertunjukan haiwan','What is the event?','Sports Day',[32,733,89,360,64],'Event'],
 ['National Zoo','Zoo Negara','Where is the show?','School',[32,801,349,205,27],'Place'],
 ['Sunday','Ahad','What day is the show?','Monday',[32,839,375,141,24],'Day'],
 ['Eight o’clock','pukul lapan','What time is the show?','Nine o’clock',[32,829,397,169,24],'Time'],
 ['Five ringgit','lima ringgit','How much is a ticket?','Two ringgit',[32,865,421,102,22],'Fee']
];
const zooNote=['Hi, Jon.','Let’s go and watch the Animal Show.','It is held at the National Zoo.','It’s on Sunday.','Let’s meet at eight o’clock in the morning.','Please bring five ringgit too.','See you soon.','Ana'];
const zooLessons={
 44:zooVisit(false),45:zooVisit(true),
 46:{
  names:['Read','Guess','Match','Trace','Mime'],stepSkills:['RL','RS','RS','W','LSA'],
  intro:['What’s this?','Lihat kad gambar dan aksi Ming. Tekan setiap ayat, dengar dan ikut sebut.'],
  gallery:zooMatch.map(([w,m,p],i)=>[zooIt(w),m,p,w,i===0?'Picture card':i<4?'Zoo animal':'Mime']),
  practise:['Read and guess','Baca soalan. Perhatikan kad atau gaya tangan. Jawab Yes atau No dan sebut nama haiwan.'],
  sets:zooMatch.map(([w,m,p],i)=>{const name=['sheep','horse','tiger','elephant','rabbit','monkey'][i],ok=name===w;
   return {...zooQ('Is it '+zooArticle(name)+'?',ok?'Yes, it is.':'No, it isn’t.',ok?'No, it isn’t.':'Yes, it is.','Gambar ini menunjukkan '+m+'.',p,zooIt(w)),after:ok?'Yes, it is.':'No, it isn’t.'}}),
  play:['Match the halves','Tekan satu kepingan bernombor, kemudian cari pasangannya di sebelah kanan. Sebut nama haiwan yang lengkap.'],
  trace:'sheep elephant tiger horse rabbit bird monkey card animal',
  talk:['Act and guess','A buat aksi dahulu. B teka. Jika salah, A beri jawapan yang betul. Tukar giliran.'],
  roles:zooMatch.map(([w,m,p],i)=>[w,p,i===0?[zooAsk,zooIt(w)]:[zooAsk,i===5?'Is it a monkey?':'Is it '+zooArticle(w)+'?',i===5?'No, it isn’t.':'Yes, it is.',zooIt(w)],['A','B','A','A']]),
  exit:'Hide the screen. Mime an animal and let a partner guess.',can:'I can match three animals and act out a fourth.'
 },
 47:{
  names:['Chant','Letters','Spell','Trace','Say'],stepSkills:['PLA','PLR','PW','W','PS'],
  intro:['Animal sounds','Buka Karaoke dan ikut rentak. Sebut empat nama haiwan. Kemudian cari huruf merah pada awal atau hujung perkataan.'],
  gallery:zooPhonics.map(([w,m,r,p],i)=>[w,m,p,r,i<4?'Animal · '+r.toUpperCase():i<7?'First letter':'Last two letters']),
  practise:['Find the missing letters','Dengar, lihat ruang kosong dan pilih huruf. Sebut seluruh perkataan.'],
  sets:zooPhonics.map(([w,m,r,p],i)=>zooQ(w,r,['b','f','s','l','s','l','f','ll','ss','ff','ll','ff'][i],m+'. Cari '+r+'.',p,w,w.replace(r,'___'))),
  play:['Spell the animals','Dengar nama haiwan. Tekan huruf satu demi satu. Akhir sekali, bina dua perkataan pada meja dalam buku.'],
  build:['fish','bear','lion','snake','cat','frog'].map((w,i)=>({parts:[...w],join:'',red:0,pic:i===3?zooPic.snakeChant:w==='cat'?zooPic.catTiles:zooPic[w],voice:w,hint:'Mula dengan '+w[0]+'.'})),
  trace:'fish bear lion snake cat frog big black bounce puff hill roll grass hiss',
  talk:['Echo the words','A sebut nama haiwan. B sebut perkataan yang berkaitan. Tekankan bunyi huruf merah dalam buku.'],
  roles:[['fish',zooPic.fish,['fish','puff']],['bear',zooPic.bear,['bear','big','black','bounce']],['lion',zooPic.lion,['lion','hill','roll'],['A','B','B']],['snake',zooPic.snakeChant,['snake','grass','hiss'],['A','B','B']]],
  exit:'Say a word ending in ff, ll or ss. Ask a partner to spell it.',can:'I can read animal words and find double letters.'
 },
 48:{
  names:['Look','Choose','Build','Trace','Talk'],stepSkills:['LS','RS','WR','W','LS'],
  intro:['Read the faces','Lihat senyuman dan muka masam. Dengar apa yang setiap murid suka dan tidak suka.'],
  gallery:zooSmiles.flatMap(([name,a,b,x,y,p])=>[a,b].map((w,i)=>[zooLike(w,i),(i?'Saya tidak suka '+y:'Saya suka '+x)+'.',p[i],i?'don’t like':'like',name])),
  practise:['Like or don’t like?','Bercakap sebagai murid dalam gambar. Lihat wajahnya. Lengkapkan ayat dengan like atau don’t like.'],
  sets:[0,3,5,6,1,2,4,7].map(k=>{const [name,a,b,x,y,p]=zooSmiles[k>>1],neg=k%2;
   return {...zooQ(neg?'What don’t you like?':'What do you like?',neg?'don’t like':'like',neg?'like':'don’t like',neg?'Lihat muka masam.':'Lihat senyuman.',p[neg],zooLike(neg?b:a,neg),'I ___ '+(neg?b:a)+'.'),tag:name}}),
  play:['Two ideas, one sentence','Lihat kedua-dua wajah. Pilih haiwan yang disukai dahulu dan kemudian haiwan yang tidak disukai. Baca ayat penuh.'],
  trace:'like dogs chickens elephants tigers cats snakes giraffes spiders but',
  talk:['What do you like?','Jawab sebagai murid dalam gambar. Kemudian beri jawapan sendiri. Rakan boleh suka haiwan yang berbeza.'],
  roles:zooSmiles.map(([name,a,b,,,p,pair])=>[name,pair,['What do you like?',zooLike(a,false),'What don’t you like?',zooLike(b,true)]]),
  exit:'Choose two animals for yourself. Join your ideas with “but”.',can:'I can say what I like and what I don’t like.'
 },
 49:{
  names:['Count','Listen','Build','Trace','Ask'],stepSkills:['LR','L','RW','W','LS'],
  intro:['One or many?','Lihat enam gambar dalam buku. Kira haiwan. Dengar perbezaan antara There is dan There are.'],
  gallery:zooNumbers.map((row,i)=>[zooThere(row),row[1],row[3],'There '+row[2],['1a','1b','2a','2b','3a','3b'][i]]),
  practise:['Listen and choose','Latihan audio aplikasi. Dengar tiga ayat. Pilih gambar a atau b. Kemudian jawab soalan tentang bilangan haiwan.'],
  sets:[...zooListen,...[2,3,4,5].map(i=>{const r=zooNumbers[i],num=r[0].split(' ')[0];return zooQ(i<4?'How many ducks?':'How many monkeys?',num,num==='one'?'two':'one','Kira '+(i<4?'itik':'monyet')+' dalam gambar.',r[3],zooThere(r))})],
  play:['Build six sentences','Pilih There is untuk seekor atau There are untuk lebih daripada satu. Lengkapkan ayat mengikut gambar.'],
  build:zooNumbers.map((r,i)=>({pic:r[3],parts:['There '+r[2],r[0].split(' ')[0],r[0].split(' ')[1]+'.'],extra:[r[2]==='is'?'There are':'There is',['an','a','three','one','one','two'][i]],voice:zooThere(r),red:0,hint:'Gambar menunjukkan '+r[1]+'.'})),
  trace:'one two three duck ducks monkey monkeys giraffe elephant there is are',
  talk:['Ask at the zoo','A tanya tentang gambar. B jawab Yes dan sebut ayat penuh. Tukar peranan.'],
  roles:[1,3,4,0].map((k,i)=>[zooNumbers[k][0],zooNumbers[k][3],[['Is there an elephant?','Are there any ducks?','Are there any monkeys?','Is there a giraffe?'][i],zooReplies[k===0||k===1?0:2],zooThere(zooNumbers[k])],['A','B','B']]),
  exit:'Compare the two duck pictures. Say both sentences.',can:'I can use “There is” for one animal and “There are” for more.'
 },
 50:{
  names:['Read','Guess','Signs','Trace','Act'],stepSkills:['RL','RL','RS','W','LSA'],
  intro:['Animal clues and zoo signs','Tunjuk bayang haiwan dalam buku. Buat aksi sambil menyebut perkataan merah. Baca lima papan tanda di bawahnya.'],
  gallery:[...zooRiddles.map(([w,m,v,s,p,h])=>[s,'Saya '+h+'.',p,v,'Clue']),...zooSigns.map(([s,m,p,r])=>[s,m,p,r,'Zoo rule'])],
  practise:['What am I?','Baca petunjuk dan teka haiwan. Kemudian lihat bayang dan pilih pergerakan. Tekan Listen jika perlu.'],
  sets:[...zooRiddles.map(([w,m,v,s,p,h],i)=>zooQ(s,w,zooRiddles[(i+2)%4][0],'Haiwan ini '+h+'.',null,zooIt(w),s+' What am I?')),
   ...zooRiddles.map(([w,m,v,s,p,h],i)=>zooQ(s,v,zooRiddles[(i+1)%4][2],'Saya '+h+'.',p,'I can '+v+'.','I can ___.'))],
  play:['Be a zoo guide','Dengar peraturan dan pilih papan tanda. Kemudian baca arahan pada setiap tanda kepada rakan.'],
  rules:zooSigns.map(([s,m,p],i)=>{const other=zooSigns[(i+2)%5];return zooHear(s,s,other[0],{[s]:p,[other[0]]:other[2]},m,s)}),
  trace:'hop fly swim run quiet clean flash climb sign eat drink',
  talk:['Guess my animal','A buat aksi dan sebut petunjuk. B teka nama haiwan. Tukar peranan dan cuba petunjuk lain.'],
  roles:zooRiddles.map(([w,m,v,s,p])=>[w,p,[s,'What am I?',zooIt(w)],['A','A','B']]),
  exit:'Point to one sign in the book. Tell a visitor the rule.',can:'I can solve animal riddles and read five zoo rules.'
 },
 51:{
  names:['Look','Clues','Torch','Trace','Ask'],stepSkills:['LS','LR','LSR','W','LS'],
  intro:['What is in each cage?','Cari petunjuk dalam setiap sangkar. Sebut nama benda dahulu. Langkah Torch akan menunjukkan haiwan yang tersembunyi.'],
  gallery:zooCages.map((r,i)=>[r[4],r[5],zooCagePic(i),null,'Cage '+(i+1)]),
  practise:['Listen for a clue','Dengar nama benda. Pilih sangkar yang mengandungi benda itu. Lihat penjuru gambar dengan teliti.'],
  sets:zooCages.map((r,i)=>{const j=(i+2)%6;return zooHear(r[4],r[4],zooCages[j][4],{[r[4]]:zooCagePic(i),[zooCages[j][4]]:zooCagePic(j)},'Cari '+r[5]+'.','Cage '+oneNums[i]+'.')}),
  play:['Find the hidden animals','Suluh setiap sangkar dan jawab soalan tentang haiwan.'],
  trace:'cage wheel bowl carrots web cat rabbit snakes spiders dogs',
  talk:['Ask about the cages','Tunjuk gambar haiwan sebenar. A tanya soalan. B jawab Yes atau No dan sebut apa yang ada.'],
  roles:zooCages.map((r,i)=>['Cage '+(i+1),r[3],[r[6],zooReplies[(i<3?0:2)+(r[7]?0:1)],zooThere(r)],['A','B','B']]),
  exit:'Ask about a dog in Cage 2. Listen, then name the animal you can see.',can:'I can answer questions about one animal or a pair.'
 },
 52:{
  names:['Look','Count','Flip','Trace','Tell'],stepSkills:['LR','RS','RL','W','LS'],
  intro:['Read the back of the page','Ikut susunan gambar pada halaman 52 dari kiri ke kanan. Sebut a bagi seekor dan two bagi dua ekor.'],
  gallery:zooPrintOrder.map((r,i)=>[r[0],r[1],r[3],i<3?'a ':'two',i<3?'Top row':'Bottom row']),
  practise:['Count and read','Kira haiwan dalam setiap gambar. Pilih one atau two. Kemudian pilih is atau are.'],
  sets:[...[0,3,5,1,4,2].map(i=>{const r=zooPrintOrder[i];return zooQ('How many?',i<3?'one':'two',i<3?'two':'one','Ada '+r[1]+'.',r[3],zooThere(r))}),
   ...[3,1,2,5].map(i=>{const r=zooPrintOrder[i];return zooQ(r[0],r[2],i<3?'are':'is',i<3?'Seekor menggunakan is.':'Dua ekor menggunakan are.',r[3],zooThere(r),'There ___ '+r[0]+'.')})],
  play:['Flip and match','Lihat haiwan. Balikkan helaian dan pilih sangkar yang betul.'],
  trace:'rabbit cat hamster dogs spiders snakes one two cage',
  talk:['Name the animals','Tunjuk satu gambar. Kira haiwan dan jawab dengan ayat lengkap. Kemudian pilih gambar lain.'],
  roles:zooPrintOrder.map((r,i)=>[r[0],r[3],[i<3?zooAsk:['How many dogs?','How many spiders?','How many snakes?'][i-3],zooThere(r)]]),
  exit:'Turn back to page 51. Point to the cage with two dogs.',can:'I can count the animals and match them to their cages.'
 },
 53:{
  names:['Poster','Read','Write','Trace','Invite'],stepSkills:['RL','R','WR','W','LS'],
  intro:['Read the poster','Cari nama acara, tempat, hari, masa dan bayaran pada poster. Tekan setiap kad untuk mendengar jawapannya.'],
  gallery:zooDetails.map(([a,m,,,p,label])=>[a,m,p,null,label]),
  practise:['Find the details','Rujuk poster untuk lima soalan pertama. Kemudian lihat nota untuk mencari nama penerima dan penulis.'],
  sets:[...zooDetails.map(([a,m,q,b,p])=>zooQ(q,a,b,'Cari maklumat tentang '+m+'.',zooPoster,a)),
   zooQ('Who is the note for?','Jon','Ana','Lihat nama selepas Hi.',[32,714,525,138,43]),
   zooQ('Who wrote the note?','Ana','Jon','Lihat nama di bawah See you soon.',[32,720,691,186,64])],
  play:['Help Ana write to Jon','Gunakan poster untuk melengkapkan empat tempat kosong. Semak bayaran dan baca nota yang siap. Salin dalam buku.'],
  trace:'show zoo Sunday eight meet morning day fee time place',
  talk:['Invite a friend','A tanya tentang pertunjukan. B jawab sebagai Ana. Tukar peranan dan baca nota jemputan dengan kuat.'],
  roles:zooDetails.map(([a,m,q,b,p,label])=>[label,zooPoster,[q,a]]).concat([['Read the note',zooPoster,zooNote,['1','2','3','4','5','6','7','8']]]),
  exit:'Cover the poster. Tell Jon the day, meeting time and fee.',can:'I can find facts on a poster and complete an invitation.'
 }
};
for(const [id,b] of Object.entries(zooLessons)){
 const guide=u1Guide[id];
 classBook[id]={title:guide.title,skills:guide.skills,...b,trace:b.trace.split(' ')};
 pages[id].class=['model','practice','game','trace','dialogue'].map(type=>({type}))
}
