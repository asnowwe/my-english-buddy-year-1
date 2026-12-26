'use strict';
// All image windows use the same 1200px spread coordinates as the Class reader.
const twoRoom=[
 ['clock','jam dinding',460,77,[11,413,36,99,120]],
 ['window','tingkap',138,208,[11,5,100,264,202]],
 ['chair','kerusi',271,529,[11,559,531,133,223]],
 ['pencil case','bekas pensel',356,553,[11,307,548,110,44]],
 ['coloured pencils','pensel warna',437,632,[11,335,593,151,46]],
 ['whiteboard','papan putih',632,154,[11,550,53,647,385]],
 ['ruler','pembaris',720,199,[11,685,153,82,62]],
 ['rubber','pemadam',818,198,[11,775,149,85,64]],
 ['book','buku',915,195,[11,873,148,85,64]],
 ['marker','pen penanda',955,431,[11,886,418,93,17]],
 ['desk','meja',811,553,[11,717,501,218,144]],
 ['bag','beg',869,712,[11,808,590,143,228]]
];
const twoReply=w=>w==='coloured pencils'?'They’re coloured pencils.':'It’s a '+w+'.';
const twoAsk='What’s this?',twoYes='Yes, it is.',twoNo='No, it isn’t.';
const twoGuess=[
 ['Is it a ruler?','ruler',[12,56,264,224,131],true],
 ['Is it a rubber?','pen',[12,311,265,219,126],false],
 ['Is it a book?','book',[12,69,468,83,135],true],
 ['Is it a ruler?','pencil case',[12,67,609,85,140],false]
];
const twoPhonics=[
 ['bin','tong sampah',1,[12,698,125,64,67]],['zip','zip',1,[12,775,129,87,64]],
 ['ten','sepuluh',2,[12,938,134,81,61]],['pen','pen',2,[12,1024,132,92,60]],
 ['map','peta',0,[12,694,284,83,65]],['mother','ibu',0,[12,787,275,67,71]],
 ['red','merah',2,[12,939,289,82,58]],['desk','meja',0,[12,1045,281,62,67]]
];
const twoScenes=[[75,165,227,143],[310,282,228,150],[68,413,227,139],[307,561,226,155],[686,95,207,100],[936,115,208,138],[679,244,220,220],[943,363,197,151]].map(r=>[13,...r]);
const twoZoom=['zip','ruler','book','pencil'].map((w,i)=>[w,[13,[686,798,910,1024][i],639,88,89]]);
const twoActions=[
 ['Line up.','Beratur.','Stand in a line.'],['Clean your desk.','Bersihkan meja.','Wipe the desk.'],
 ['Open your book.','Buka buku.','Open a book.'],['Sit down.','Duduk.','Sit on your chair.']
];
const twoSounds=[['sit',1],['in',0],['on',1],['clean',4],['my',0],['me',0],['dust',0],['down',0],['desk',0]];
const twoRequests=[
 ['Open your book, please.','Tolong buka buku kamu.','book',[14,666,335,240,136]],
 ['Pass me a ruler, please.','Tolong hulurkan pembaris kepada saya.','ruler',[14,924,338,232,133]],
 ['Close your bag, please.','Tolong tutup beg kamu.','bag',[14,668,544,236,136]],
 ['Sit at your desk, please.','Sila duduk di tempat kamu.','desk',[14,920,545,238,134]]
];
const twoPlaces=[
 ['cat','on','desk','Kucing di atas meja.',[15,53,202,134,142]],
 ['cat','in','bag','Kucing di dalam beg.',[15,217,202,136,142]],
 ['cat','under','chair','Kucing di bawah kerusi.',[15,393,202,144,142]],
 ['rubber','on','desk','Pemadam di atas meja.',[15,106,410,142,116]],
 ['ruler','in','pencil case','Pembaris di dalam bekas pensel.',[15,104,543,139,85]],
 ['pen','under','chair','Pen di bawah kerusi.',[15,116,637,105,120]]
];
const twoDesk=[15,661,88,480,309];
const twoWrite=[
 ['pencil','on','desk','Pensel di atas meja.',[15,801,202,162,76],874,210],
 ['bag','on','chair','Beg di atas kerusi.',[15,670,211,161,180],768,328],
 ['cat','under','desk','Kucing di bawah meja.',[15,797,215,179,179],888,347],
 ['book','in','bag','Buku di dalam beg.',[15,673,222,132,119],696,225]
];
const twoWhere=([item,pos,place])=>'The '+item+' is '+pos+' the '+place+'.';
const twoPrep=['on','in','under'];
const twoBoardPic={1:[16,278,207,318,140],2:[16,612,207,224,137],3:[16,846,207,279,137],4:[16,1007,351,141,160],5:[16,778,403,217,135],6:[16,637,402,135,135],7:[16,384,402,244,135],8:[16,88,401,286,136],9:[16,65,542,146,186],10:[16,237,595,114,139],11:[16,361,595,266,139],12:[16,640,595,266,139]};
const twoFlag=[16,1017,269,99,55],twoCat=[16,490,436,81,100],twoRubber=[16,785,634,86,53];
const twoHint={clock:'Lihat benda bulat yang menunjukkan masa.',window:'Lihat di sebelah kiri kelas.',chair:'Kita duduk di atasnya.', 'pencil case':'Cari bekas biru yang berzip.', 'coloured pencils':'Cari banyak pensel berlainan warna.',whiteboard:'Cari papan besar di belakang cikgu.', ruler:'Cari benda panjang untuk mengukur.',rubber:'Cari benda kecil untuk memadam tulisan.',book:'Cari benda yang ada banyak halaman.',marker:'Lihat di bawah papan putih.',desk:'Cari meja murid bertudung.',bag:'Lihat di lantai di sebelah meja.'};
function twoRoomLesson(n){
 const room=n===10?twoRoom.slice(0,5):twoRoom.slice(5);
 return {
  names:[n===10?'Point':'Listen','Find',n===10?'Match':'Guess','Trace','Ask'],
  intro:[n===10?'Point and repeat':'What can you see?',n===10?'Tekan lima benda dalam gambar. Sebut namanya dan tunjuk benda yang sama di kelas.':'Tekan tujuh benda. Ikut sebut. Lihat jari Cikgu Omar. Apakah benda yang ditunjukkannya?'],
  clip:n===10?[11,0,1,592,737]:[11,548,1,650,819],lines:room.map(r=>r.slice(0,4)),room,
  practise:['Listen and find','Dengar dahulu. Pilih satu daripada dua gambar. Tekan Show words jika perlu.'],
  sets:room.map(([w],i)=>({voice:w,answer:w,other:w==='whiteboard'?'bag':w==='marker'?'desk':room[(i+2)%room.length][0],hint:twoHint[w],pictures:room,hidden:true})),
  play:n===10?['Find it in the classroom','Pilih tempat yang betul untuk setiap perkataan. Tekan nombor dalam gambar.']:['Guess the object','Lihat gambar kecil. Jawab soalan Cikgu Omar. Pilih ayat yang sepadan.'],
  trace:n===10?'clock window chair pencil case coloured pencils':'ruler rubber book marker bag desk whiteboard',
  talk:['Point, ask and answer',n===10?'A tunjuk satu benda dan tanya. B jawab. Gunakan They’re jika ada banyak pensel. Tukar giliran.':'A jadi cikgu. B jawab dengan ayat penuh. Mula dengan pemadam, kemudian tukar benda dan giliran.'],
  roles:(n===11?[room[2],...room.filter((_,i)=>i!==2)]:room).map(([w,,,,pic])=>[w,pic,[twoAsk,twoReply(w)]]),
  exit:n===10?'Cover the labels. Name three things you can see.':'Point to three real objects. Ask and answer with a friend.',
  can:n===10?'I can point to things in my classroom.':'I can ask and say what an object is.'
 }
}
const unitTwoLessons={
 10:twoRoomLesson(10),11:twoRoomLesson(11),
 12:{
  names:['Listen','Guess','Pairs','Trace','Act'],stepSkills:['LS','LS','R','W','LS'],
  intro:['Ask and listen','Tekan soalan dan jawapan. Lihat benda di tangan murid. Ulang dialog.'],
  gallery:twoGuess.slice(0,2).flatMap(([q,w,pic,yes])=>[[q,yes?'Adakah ini pembaris?':'Adakah ini pemadam?',pic],[yes?twoYes:twoNo,yes?'Ya, betul.':'Tidak, bukan.',pic],...(!yes?[[twoReply(w),'Ini pen.',pic]]:[])]),
  practise:['Is it?','Lihat benda di tangan murid. Jawab Yes atau No. Sebut nama sebenar benda itu.'],
  sets:twoGuess.map(([q,w,pic,yes])=>({voice:q,pic,answer:yes?twoYes:twoNo,other:yes?twoNo:twoYes,hint:'Lihat sekali lagi. '+({pen:'Murid memegang pen.','pencil case':'Ada zip pada bekas pensel.',book:'Buku ini berwarna merah.',ruler:'Pembaris panjang dan lurus.'})[w],after:twoReply(w)})),
  play:['Short or long?','Cari ayat yang sama maksud. Tanda ’ menggantikan huruf yang digugurkan.'],
  game:[ [twoAsk,'What is this?','Is it a book?'],['What is this?',twoAsk,'Is it a ruler?'],[twoNo,'No, it is not.',twoYes],['No, it is not.',twoNo,'It’s a book.'] ].map(([voice,answer,other])=>({voice,answer,other,hint:voice.startsWith('No')?'Cari jawapan yang bermula dengan No.':'Cari soalan yang bermula dengan What.'})),
  trace:'pen ruler book rubber pencil case yes no',talk:['Guess the objects','A sembunyikan benda di bawah kain. B teka. A jawab dan tunjuk benda itu. Tukar giliran.'],
  roles:twoGuess.map(([q,w,pic,yes],i)=>['Scene '+(i+1),pic,[q,yes?twoYes:twoNo,...(!yes?[twoReply(w)]:[])],['B','A','A']]),
  exit:'Ask once. Give a yes answer and a no answer.',can:'I can guess and give a short answer.'
 },
 13:{
  names:['Read','Letter','Grab','Trace','Clap'],stepSkills:['PLR','PR','PLS','W','PS'],
  intro:['Read the red letters','Dengar perkataan. Perhatikan huruf merah di awal, tengah atau akhir perkataan. Sebut bunyinya bersama guru.'],
  gallery:twoPhonics.map(([w,bm,k,pic])=>[w,bm,pic,k]),
  practise:['Fill the gap','Dengar dan pilih huruf yang hilang. Sebut perkataan itu.'],
  sets:twoPhonics.map(([w,bm,k,pic])=>({voice:w,display:w.slice(0,k)+'＿'+w.slice(k+1),answer:w[k],other:({i:'n',n:'m',m:'d',d:'i'})[w[k]],model:w,pic,hint:'Perkataan ini bermaksud '+bm+'. Cari huruf '+w[k]+'.'})),
  play:['Boom, clap, grab!','Tepuk sekali. Dengar perkataan dan pilih kad huruf yang sepadan dengan bunyi sasaran. Guru boleh sebut bunyi dahulu.'],
  game:twoPhonics.map(([w,bm,k,pic])=>({voice:w,answer:w[k],opts:[...'inmd'],hidden:true,pic,model:w,hint:'Ingat huruf merah dalam '+w+'. Bunyi itu di '+(k===0?'awal':k===w.length-1?'akhir':'tengah')+' perkataan.'})),
  trace:'i n m d bin zip ten pen map mother red desk',
  talk:['Take turns to clap','A tepuk dan sebut bunyi huruf sasaran. B angkat kad huruf dan baca dua perkataan. Tukar giliran.'],
  roles:[...'inmd'].map((k,i)=>[k,[12,658,481,495,123],['Boom! Clap!',...twoPhonics.slice(i*2,i*2+2).map(r=>r[0])],['A','B','B']]),
  exit:'Say one word for each of the four sounds.',can:'I can hear sounds in different parts of a word.'
 },
 14:{
  names:['Story','Clues','Order','Trace','Act'],stepSkills:['LR','LR','R','W','LS'],
  intro:['Read with Ming','Dengar cerita mengikut urutan gambar 1–4. Cari pensel, beg dan buku Ming.'],
  gallery:[['Ming, hurry up! It’s late!','Ming, cepat! Dah lewat!',twoScenes[0]],['Wait! I lost my pencil.','Tunggu! Pensel saya hilang.',twoScenes[0]],['What’s that?','Apa itu?',twoScenes[1]],['Oh, it’s here!','Oh, ada di sini!',twoScenes[1]],['Bye, Mum.','Selamat tinggal, ibu.',twoScenes[2]],['Wait! Your bag!','Tunggu! Beg kamu!',twoScenes[2]],['Oh, no!','Aduh!',twoScenes[3]]],
  practise:['Look for clues','Cari petunjuk dalam gambar. Jawab soalan tentang Ming.'],
  sets:[
   ['What did Ming lose?','pencil','bag',0,'Dengar apa yang Ming cari di rumah.'],
   ['Where’s the pencil?','It’s behind his ear.','It’s in the bag.',1,'Lihat di tepi kepala Ming.'],
   ['Who is at the door?','Mum','Mr Omar',2,'Siapakah yang mengingatkan Ming tentang begnya?'],
   ['Which animal can you see?','cat','dog',3,'Lihat haiwan di depan skuter.'],
   ['What fell out of the bag?','book','ruler',3,'Lihat benda yang terjatuh daripada beg di belakang Ming.']
  ].map(([voice,answer,other,i,hint])=>({voice,answer,other,pic:twoScenes[i],hint})),
  play:['What happens first?','Tekan empat gambar mengikut jalan cerita. Sebut semula dialog apabila setiap gambar dibuka.'],
  order:['Wait! I lost my pencil.','Oh, it’s here!','Bye, Mum.','Oh, no!'],trace:'Ming Mum late lost pencil here bag cat book bye',
  talk:['Ming and Mum','A jadi ibu dan B jadi Ming. Pilih babak dan lakonkan dialog. Tunjuk di mana pensel itu terselit.'],
  roles:[['1 · Late',twoScenes[0],['Ming, hurry up! It’s late!','Wait! I lost my pencil.']],['2 · Found',twoScenes[1],['What’s that?','Oh, it’s here!']],['3 · Bye',twoScenes[2],['Bye, Mum.','Wait! Your bag!'],['B','A']],['4 · Stop',twoScenes[3],['Oh, no!','What fell out of the bag?','book'],['B','A','B']]],
  exit:'Point to the pencil. Tell a friend what falls out.',can:'I can put the first four pictures in order.'
 },
 15:{
  names:['Story','Zoom','Order','Trace','Ask'],stepSkills:['LR','LS','R','W','LS'],
  intro:['What did Ming forget?','Dengar sambungan cerita. Dalam gambar 7, Ming teringat sesuatu. Cari petunjuk dalam gelembung fikiran.'],
  gallery:[['Hello!','Ming menyapa kawan-kawan.',twoScenes[4]],['Hello, Ming.','Kawan-kawan menjawab.',twoScenes[4]],['Where’s my book?','Di mana buku saya?',twoScenes[5]],['What fell out of the bag?','Gambar 7 senyap. Fikirkan soalan ini.',twoScenes[6]],['My book!','Buku saya!',twoScenes[7]]],
  practise:['What’s this?','Lihat empat gambar dekat di bawah halaman 15. Sebut nama benda itu. Kemudian jawab soalan cerita.'],
  sets:[...twoZoom.map(([w,pic],i)=>({voice:twoAsk,pic,answer:w,other:twoZoom[(i+1)%4][0],model:twoReply(w),hint:['Lihat bahagian beg yang dibuka dan ditutup.','Ada nombor pada alat pengukur ini.','Perhatikan benda yang terjatuh dari beg.','Lihat di belakang telinga Ming.'][i]})),
   {voice:'Where is Ming?',answer:'He’s at school.',other:'He’s at home.',pic:twoScenes[4],hint:'Ada kawan-kawan dan meja kelas.'},
   {voice:'Who is looking for a book?',answer:'Ming',other:'Ana',pic:twoScenes[5],hint:'Cari murid berkaca mata yang membuka beg.'},
   {voice:'What fell out of the bag?',answer:'book',other:'pencil',pic:twoScenes[6],hint:'Lihat buku yang terjatuh dalam gelembung fikiran.'}],
  play:['Finish the story','Susun gambar 5–8. Beri perhatian pada wajah Ming dan gambar dalam fikirannya.'],
  order:['Hello, Ming.','Where’s my book?','What fell out of the bag?','My book!'],trace:'zip bag ruler book pencil Ming school hello',
  talk:['Picture detectives','A tunjuk satu gambar dekat dan tanya. B namakan benda itu. Pilih Story untuk bercerita mengapa buku itu hilang.'],
  roles:[...twoZoom.map(([w,pic],i)=>['Picture '+(i+1),pic,[twoAsk,twoReply(w)]]),['Story',twoScenes[6],['Where’s my book?','What fell out of the bag?','My book!']]],
  exit:'Name three objects. Show how Ming lost his book.',can:'I can use a picture clue to explain what happened.'
 },
 16:{
  names:['Act','Do it','Sounds','Trace','Lead'],stepSkills:['LA','LS','PR','W','LS'],
  intro:['Listen and act','Tekan Ready to Learn untuk menyanyi. Tekan empat arahan, ikut sebut dan lakukan pergerakan.'],
  gallery:twoActions.map(([action,bm],i)=>[action,bm,[[14,71,315,501,297],[14,193,505,110,105],[14,176,715,149,98],[14,407,305,164,320]][i]]),
  practise:['Which action?','Dengar arahan, pilih aksi yang betul dan lakonkan.'],
  sets:twoActions.map(([voice,bm],i)=>({voice,hidden:true,answer:twoActions[i][2].slice(0,-1),other:twoActions[[3,2,0,1][i]][2].slice(0,-1),model:voice,hint:bm,action:true})),
  play:['Sound it out','Pilih huruf merah yang hilang. Baca perkataan dan cari perkataan yang sama dalam lagu.'],
  game:twoSounds.map(([w,k])=>({voice:w,answer:w[k],display:w.slice(0,k)+'＿'+w.slice(k+1),other:({i:'d',d:'n',n:'m',m:'i'})[w[k]],model:w,hint:'Lihat jalur Sound it out. Huruf merah ialah '+w[k]+'.'})),
  trace:'sit in on clean my me dust down desk',
  talk:['Lead the class','A beri arahan. B ikut sebut sambil beraksi. Tukar giliran. Tekan Karaoke di atas untuk mengulang dengan muzik.'],
  roles:twoActions.map(([a],i)=>['Action '+(i+1),[14,68,310,510,305],[a,a]]),
  exit:'Give two instructions. Watch your partner act them out.',can:'I can listen and act out instructions.'
 },
 17:{
  names:['Listen','Match','Build','Trace','Ask'],stepSkills:['LS','LR','RW','W','LS'],
  intro:['Say please','Dengar empat permintaan. Tunjuk orang yang bercakap dan sebut please di hujung ayat.'],
  gallery:twoRequests.map(([s,m,w,p])=>[s,m,p]),
  practise:['What do they say?','Lihat perbuatan dalam gambar. Pilih ayat yang betul. Kemudian ikut sebut dengan sopan.'],
  sets:twoRequests.map(([s,m,w,pic],i)=>({voice:w,display:'Picture '+(i+1),answer:s,other:twoRequests[(i+2)%4][0],pic,hint:m})),
  play:['Build a polite request','Pilih potongan ayat mengikut urutan. Akhiri permintaan dengan please.'],
  build:twoRequests.map(([s,m,w,pic],i)=>({pic,parts:[['Open','your book,','please.'],['Pass me','a ruler,','please.'],['Close','your bag,','please.'],['Sit','at your desk,','please.']][i],hint:m,voice:s,target:w})),
  trace:'please open book pass ruler close bag sit desk',talk:['Ask and act','A minta sesuatu dengan sopan. B lakukan arahan itu. Kemudian tukar giliran.'],
  roles:twoRequests.map(([s,m,w,pic],i)=>['Scene '+(i+1),pic,[s,'Thank you!'],['A','A']]),
  exit:'Ask politely twice. Say “Thank you!” after your friend acts.',can:'I can end a request with “please”.'
 },
 18:{
  names:['Read','Where?','Find','Trace','Ask'],stepSkills:['RS','LR','RS','W','LS'],
  intro:['Where is the cat?','Tekan setiap ayat. Cari kucing dalam tiga gambar pertama. Kemudian cari pemadam, pembaris dan pen.'],
  gallery:twoPlaces.map(r=>[twoWhere(r),r[3],r[4]]),
  practise:['On, in or under?','Lihat gambar. Pilih perkataan yang menerangkan kedudukan. Baca semula ayat lengkap.'],
  sets:twoPlaces.map(r=>({voice:r[0],display:twoWhere(r).replace(' is '+r[1]+' ',' is ___ '),answer:r[1],opts:twoPrep,pic:r[4],model:twoWhere(r),hint:r[3]})),
  play:['Find the right picture','Dengar ayat. Pilih gambar yang betul. Sebut di mana benda atau kucing itu berada.'],
  game:twoPlaces.map((r,i)=>({voice:twoWhere(r),hidden:true,answer:i,other:i<3?(i+1)%3:3+(i-2)%3,model:twoWhere(r),pairPics:twoPlaces.map(x=>x[4]),hint:r[3]})),
  trace:'on in under cat desk chair bag pen ruler rubber pencil case',talk:['Ask where','A susun benda seperti gambar dan tanya. B jawab dengan ayat penuh. Alihkan benda dan tukar peranan.'],
  roles:[...twoPlaces.slice(3),...twoPlaces.slice(0,3)].map(([w,p,x,m,pic],i)=>[i<3?w:'Cat '+(i-2),pic,['Where’s the '+w+'?','It’s '+p+' the '+x+'.']]),
  exit:'Hide a pen. Ask a friend where it is.',can:'I can say where something is.'
 },
 19:{
  names:['Look','Fill in','Build','Trace','Read'],stepSkills:['LR','RW','RW','W','RS'],
  intro:['Look closely','Tekan pensel, beg, kucing dan buku. Dengar dan baca ayat. Tunjuk kedudukan setiap benda.'],
  clip:twoDesk,points:[[903,240],[764,314],[888,341],[708,254]],lines:twoWrite.map(r=>[twoWhere(r),r[3],r[5],r[6]]),
  practise:['Fill in the gaps','Lihat gambar penuh. Lengkapkan kedudukan dan tempat seperti dalam buku.'],
  sets:twoWrite.flatMap((r,i)=>{
   const [item,pos,place,hint]=r,model=twoWhere(r);
   const q={voice:item,display:'The '+item+' is ___ the '+place+'.',pic:twoDesk,answer:pos,opts:twoPrep,model,hint};
   return i<2?[q]:[q,{voice:item,display:'The '+item+' is '+pos+' the ___.',pic:twoDesk,answer:place,other:i===2?'chair':'desk',model,hint}]
  }),
  play:['Build and write','Susun kad menjadi ayat. Baca dan salin ayat lengkap pada kertas. Gunakan huruf besar dan noktah.'],
  build:twoWrite.map(r=>({pic:twoDesk,parts:['The '+r[0],'is',r[1],'the '+r[2]+'.'],hint:r[3],voice:twoWhere(r),target:r[0]})),
  trace:'on in under pencil desk bag chair cat book',
  talk:['Read your sentences','A tanya kedudukan benda. B baca ayat yang telah ditulis. Semak huruf besar dan noktah bersama-sama.'],
  roles:twoWrite.map(r=>[r[0],twoDesk,['Where’s the '+r[0]+'?',twoWhere(r)]]),
  exit:'Cover the words. Write one sentence about the picture.',can:'I can write a sentence about a picture.'
 },
 20:{
  names:['Board','Review','Rules','Trace','Talk'],stepSkills:['LR','LS','RS','W','LS'],
  intro:['Meet the board','Tekan enam petak halaman 20. Ulang perkataan atau ayat dan lakukan arahan pada setiap petak.'],
  gallery:[['Hello!','Petak 1 · Sapa rakan.',1],['under the chair','Petak 7 · Cari kucing.',7],['Move forward','Petak 8 · Maju satu petak.',8],['Count to ten.','Petak 9 · Kira satu hingga sepuluh.',9],['Lose a turn.','Petak 10 · Lepaskan satu giliran.',10],['How old are you?','Petak 11 · Tanya umur rakan.',11]].map(([w,bm,k])=>[w,bm,twoBoardPic[k]]),
  practise:['Try the challenges','Jawab soalan petak 1, 7, 9 dan 11. Kira kuat-kuat apabila melihat nombor.'],
  sets:[
   {voice:'Hello!',display:'1 · We say hello to greet others. Is this correct?',answer:'Yes',other:'No',model:'Hello!',hint:'Hello ialah sapaan apabila kita bertemu.'},
   {voice:'cat',display:'7 · Where is the cat?',answer:'under the chair',other:'on the desk',pic:twoCat,hint:'Lihat di bawah kerusi.'},
   {voice:'Count to ten.',display:'9 · 1  2  3  4  ___  6  7  8  9  10',answer:'five',other:'nine',hint:'Sebut nombor selepas four.'},
   {voice:'Count to ten.',display:'9 · 1  2  3  4  5  6  7  ___  9  10',answer:'eight',other:'six',hint:'Sebut nombor sebelum nine.'},
   {voice:'How old are you?',display:'11 · How old are you?',answer:'I’m seven.',other:'I like blue.',hint:'Pilih ayat yang memberitahu umur.'}
  ],
  play:['What happens next?','Lihat petak permainan. Pilih tindakan yang betul. Kemudian cuba permainan sebenar pada halaman 21.'],
  game:[
   {voice:'dice',display:'It’s your turn. What do you roll?',pic:[16,683,120,68,68],answer:'dice',other:'book',hint:'Dadu ada titik-titik.'},
   {voice:'Move forward',display:'8 · Move forward one space.',pic:twoBoardPic[8],answer:'9',other:'7',model:'nine',hint:'Maju satu petak selepas 8.'},
   {voice:'Lose a turn.',display:'10 · Lose a turn.',pic:twoBoardPic[10],answer:'Wait',other:'Roll again',model:'Wait!',hint:'Tunggu satu giliran.'},
   {voice:'Move forward',display:'From 9, move one space forward.',answer:'10',other:'8',model:'ten',hint:'Kira satu langkah selepas 9.'}],
  trace:'hello cat chair one two three four five six seven eight nine ten age',
  talk:['Rehearse in pairs','Pilih petak. A beri soalan atau arahan. B jawab. Untuk petak 11, sebut umur sendiri.'],
  roles:[['1',twoBoardPic[1],['Hello!','Hi!']],['7',twoCat,['Where’s the cat?','It’s under the chair.']],['9',twoBoardPic[9],oneNums,oneNums.map((_,i)=>i%2?'B':'A')],['11',twoBoardPic[11],['How old are you?','I’m seven.']]],
  exit:'Greet a friend, count to ten and give your age.',can:'I can answer the questions on the board.'
 },
 21:{
  names:['Review','Check','Play','Trace','Talk'],stepSkills:['LR','LR','LSR','W','LS'],
  intro:['Get ready to play','Tekan enam petak halaman 21. Lihat anak panah, warna bendera dan gambar objek. Sebut jawapan bersama rakan.'],
  gallery:[['Move forward','Petak 2 · Maju ke 3.',2],['flag','Petak 3 · Namakan empat warna.',3],['Lose a turn.','Petak 4 · Lepaskan satu giliran.',4],['pencils','Petak 5 · Namakan tiga benda di kelas.',5],['Move back one space.','Petak 6 · Undur ke 5.',6],['Is it a ruler?','Petak 12 · Betulkah ini pembaris?',12]].map(([w,bm,k])=>[w,bm,twoBoardPic[k]]),
  practise:['Ready for the game?','Pilih jawapan untuk setiap petak. Sebut empat warna bendera dan tunjuk tiga benda di kelas.'],
  sets:[
   {voice:'Move forward',display:'2 · Move forward one space.',answer:'3',other:'1',model:'three',hint:'Maju satu langkah dari petak 2.'},
   {voice:'flag',display:'3 · Red, white, blue and …',pic:twoFlag,answer:'yellow',other:'green',hint:'Lihat warna bulan dan bintang.'},
   {voice:'Lose a turn.',display:'4 · Lose a turn.',answer:'Wait',other:'Roll again',model:'Wait!',hint:'Lepaskan satu giliran.'},
   {voice:twoAsk,display:'5 · What’s this?',pic:twoRoom[8][4],answer:'book',other:'chair',model:'It’s a book.',hint:'Kita baca benda ini.'},
   {voice:'Move back one space.',display:'6 · Move back one space.',answer:'5',other:'7',model:'five',hint:'Undur satu langkah dari petak 6.'},
   {voice:'Is it a ruler?',display:'12 · Is it a ruler?',pic:twoRubber,answer:'No, it is not.',other:twoYes,model:'No, it is not.',after:'It’s a rubber.',hint:'Gunakan benda ini untuk memadam.'}
  ],
  trace:'red white blue yellow pencil book ruler rubber flag bag',talk:['After the game','Pilih petak dan jawab secara lisan. Pada petak 5, sebut tiga objek yang ada di kelas kamu.'],
  roles:[['3 · Flag',twoFlag,oneColours,['A','B','A','B']],['5 · Objects',[11,684,143,280,102],['ruler','rubber','book']],['12 · Guess',twoRubber,['Is it a ruler?','No, it is not.','It’s a rubber.'],['A','B','B']]],
  exit:'Name four flag colours, find three classroom objects and correct a guess.',can:'I can play and use English with my team.'
 }
};
for(const [id,b] of Object.entries(unitTwoLessons)){
 const g=u1Guide[id];
 classBook[id]={title:g.title,skills:g.skills,stepSkills:[g.skills,'LR','LS','W','LS'],...b,trace:b.trace.split(' ')};
 pages[id].class=['model','practice','game','trace','dialogue'].map(type=>({type}))
}
