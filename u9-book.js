'use strict';
// Textbook coordinates are measured at 1200 units across each spread.
// Each spot has a separate label, listening crop and optional extra touch areas.
const j9Room=[
 ['traffic light','lampu isyarat',[50,0,145,96,165],[59,182,125,33],[[9,293,42,139]]],
 ['line up','beratur',[50,261,240,228,150],[379,205,87,32],[[489,238,15,123]]],
 ['cross the road','melintas jalan',[50,192,430,207,182],[277,397,140,33],[[66,309,123,302]]],
 ['bike','basikal',[50,388,515,175,99],[405,549,70,33],[[409,433,108,83]]],
 ['bus','bas',[50,602,101,465,188],[1065,205,87,32],[[774,289,219,34]]],
 ['car','kereta',[50,679,324,354,258],[878,325,86,33],[]],
 ['helmet','topi keledar',[50,1010,361,160,111],[1085,364,89,33],[[1078,472,80,48]]],
 ['seatbelt','tali pinggang keledar',[50,920,368,81,94],[844,436,89,34],[[813,372,52,67]]],
 ['stop','berhenti',[50,699,296,87,95],[635,566,70,33],[[601,324,75,239],[669,390,69,59]]],
 ['motorbike','motosikal',[50,961,469,200,142],[1013,573,118,34],[]]
];
const j9Pics=rows=>Object.fromEntries(rows.map(r=>[r[0],r[2]]));
const j9Q=(voice,answer,other,pic,hint,model=answer,display=voice)=>({voice,answer,other,pic,hint,model,display});
const j9Hear=(voice,answer,other,pics,hint,model=answer)=>({voice,answer,other,pics,hint,model,hidden:true});
const j9Yes=(line,ok,pic,hint,model)=>j9Q(line,ok?'Yes':'No',ok?'No':'Yes',pic,hint,model);
const j9Red=[51,187,375,91,110],j9Walk=[51,305,353,231,151],j9Ball=[51,202,574,75,97];
const j9Road=[
 ['Look! Let’s use the zebra crossing.','Lihat! Mari gunakan lintasan belang.',[51,40,95,248,199],'zebra crossing'],
 ['Wait for the green light.','Tunggu lampu hijau.',[51,299,86,243,209],'green light'],
 ['Stop! Look both ways, Ming!','Berhenti! Pandang kedua-dua arah, Ming!',[51,43,290,241,218],'both ways'],
 ['Let’s cross the road.','Mari melintas jalan.',[51,300,298,240,212],'cross'],
 ['Hey, don’t play on the road!','Hei, jangan bermain di jalan raya!',[51,43,508,241,215],'don’t play']
];
const j9Verses=[[51,663,118,220,191],[51,661,316,223,198],[51,660,519,226,156]];
const j9Weather=[[51,965,140,187,149],[51,965,320,187,151],[51,965,504,187,150]];
const j9Sounds=[
 ['rain','hujan','ai','ee',2],['again','lagi','ai','oo',2],['wait','tunggu','ai','oa',0],
 ['see','lihat','ee','ai',0],['green','hijau','ee','oa',0],['light','lampu','igh','ai',0],
 ['right','kanan','igh','ee',0],['road','jalan','oa','oo',1],['look','pandang','oo','oa',0],
 ['zoom','bunyi kenderaan meluncur','oo','ee',1],['room','ruang','oo','oa',1]
];
const j9Station=[
 ['car','kereta',[52,156,185,74,47]],['bus','bas',[52,337,125,104,56]],['boat','bot',[52,361,238,77,44]],
 ['bike','basikal',[52,173,119,71,63]],['motorbike','motosikal',[52,378,179,64,56]],['train','kereta api',[52,162,232,82,53]]
];
const j9Kids=[['Ana','car',[52,165,318,130,135]],['Jon','train',[52,303,307,121,146]],['Ming','bike',[52,152,458,156,157]],['Rani','bus',[52,312,462,91,152]]];
const j9Ride=w=>'I go to school by '+w+'.';
const j9Ask='How do you go to school?';
const j9Share=[
 ['Don’t fight!','Jangan bergaduh!',[52,716,246,111,217],'fight','Teacher'],
 ['It’s my toy.','Itu mainan saya.',[52,799,343,162,123],'toy','Boy'],
 ['I’m sad.','Saya sedih.',[52,958,377,79,92],'sad','Rani'],
 ['Thank you.','Terima kasih.',[52,804,595,98,124],'Thank','Rani'],
 ['I can help you.','Saya boleh bantu awak.',[52,891,588,96,130],'help','Ana'],
 ['We’re sorry. Let’s share.','Kami minta maaf. Mari berkongsi.',[52,974,590,121,131],'share','Boys']
];
const j9Conflict=[[52,698,233,400,245],[52,696,480,402,248]];
const j9Event=[[53,49,86,248,182],[53,296,62,252,207],[53,45,255,252,229],[53,296,265,242,201]];
const j9Story=[
 ['Goodbye!','Selamat tinggal!',0,'Mr Omar'],['Let’s run!','Mari berlari!',0,'Rani'],
 ['Look out!','Awas!',1,'Rider'],['Oh, no!','Oh, tidak!',1,'Rani'],
 ['Please look both ways before crossing.','Sila pandang kedua-dua arah sebelum melintas.',2,'Mr Omar'],['I’m sorry.','Saya minta maaf.',2,'Rani'],
 ['Let’s use the zebra crossing.','Mari gunakan lintasan belang.',3,'Mr Omar']
];
const j9Feel=[
 ['angry','marah',[53,663,94,92,96]],['sad','sedih',[53,761,94,95,96]],['happy','gembira',[53,860,94,94,96]],
 ['scared','takut',[53,954,94,96,96]],['tired','letih',[53,1056,94,94,96]]
];
const j9Field=[
 ['he','tired','happy',[53,703,454,118,270]],['he','scared','angry',[53,806,492,145,181]],
 ['she','happy','sad',[53,979,511,91,148]],['he','sad','tired',[53,916,578,123,151]],['she','angry','happy',[53,1046,512,101,208]]
];
const j9Is=(p,w)=>'Is '+p+' '+w+'?';
const j9Reply=(p,ok)=>ok?'Yes, '+p+' is.':'No, '+p+' isn’t.';
const j9State=(p,w)=>(p==='he'?'He':'She')+' is '+w+'.';
const j9Plate=[
 ['a paper plate','pinggan kertas',[54,118,190,94,90],'plate'],['magic pens','pen warna',[54,229,185,133,96],'pens'],['a ruler','pembaris',[54,381,195,140,83],'ruler'],
 ['Draw lines.','Lukis garisan.',[54,55,387,147,122],'lines'],['Colour.','Warnakan.',[54,217,388,157,120],'Colour'],
 ['Write the days.','Tulis nama hari.',[54,396,385,154,123],'days'],['Draw faces.','Lukis wajah.',[54,115,589,151,110],'faces'],
 ['Present.','Tunjukkan dan ceritakan.',[54,324,586,120,116],'Present']
];
const j9Days=['Monday','Tuesday','Wednesday','Thursday'];
const j9Calm=[
 ['Stop and think.','Berhenti dan fikir.',[54,703,133,186,134],'think'],
 ['Talk to someone.','Bercakap dengan seseorang.',[54,923,135,186,133],'Talk'],
 ['Count from one to ten.','Kira dari satu hingga sepuluh.',[54,702,316,188,141],'ten'],
 ['Go to a safe place.','Pergi ke tempat yang selamat.',[54,921,315,191,143],'safe']
];
const j9Cases=[
 ['angry',2,'sleep',[54,655,538,64,94],'Kira dengan jari.'],
 ['sad',1,'run',[54,916,532,61,102],'Cari seseorang untuk berbual.'],
 ['scared',3,'jump',[54,659,650,60,97],'Cari tempat yang selamat.'],
 ['angry',0,'eat',[54,915,641,70,104],'Berhenti sebentar dan fikir.']
];
const j9Sentence=(w,i)=>'When I’m '+w+', I '+j9Calm[i][0][0].toLowerCase()+j9Calm[i][0].slice(1);
function j9Gate(left){
 const rows=left?j9Room.slice(0,4):j9Room.slice(4),photos=j9Pics(rows);
 const order=left?[3,0,2,1]:[2,5,4,0,3,1],other=left?[3,2,0,1]:[1,0,3,2,5,1];
 return {
  names:['Point','Listen','Act','Trace','Talk'],stepSkills:['LS','LS','LA','W','LS'],
  clip:left?[50,0,95,599,521]:[50,601,103,599,511],
  lines:rows.map(([w,m,p,[x,y,a,b]])=>[w,m,x+a/2,y+b/2]),
  targets9:rows.map(([, ,p,l,more],i)=>{
   // Listening crops include context. Keep the touch areas separate on the busy right page.
   if(!left&&i===1)return [l,[760,381,50,64],[736,443,107,50],[690,495,270,71],[820,470,140,25],[866,359,49,76],[708,563,223,30]];
   if(!left&&i===2)return [l,[1026,364,71,98],[1094,397,71,73]];
   return [l,p.slice(1),...more]
  }),
  intro:left?['At the school gate','Tekan empat nombor atau objek dalam gambar. Sebut bersama. Ikut dua rangkap pertama sambil duduk.']:['Look at the bus','Tekan enam nombor atau objek. Cari dua topi keledar dan satu tali pinggang keledar. Ikut dua rangkap terakhir.'],
  practise:['Listen and point','Dengar satu perkataan atau frasa. Tekan gambar yang sepadan dan sebut semula.'],
  sets:order.map(i=>j9Hear(rows[i][0],rows[i][0],rows[other[i]][0],photos,'Cari '+rows[i][1]+'.')).concat(left?[
   j9Q('What colour is the light for people crossing?','green','red',[50,38,216,54,74],'Lihat orang pada lampu isyarat.','Green.'),
   j9Q('Who is pushing the bike?','a boy','a teacher',[50,391,422,159,191],'Cari budak berkaca mata.','A boy.')
  ]:[
   j9Q('How many helmets can you see?','two','one',[50,1008,357,161,123],'Kira topi keledar biru dan hijau.','Two helmets.'),
   j9Q('Who holds the stop sign?','a guard','a teacher',[50,601,289,193,256],'Lihat lelaki yang memegang papan tanda.','A guard.')
  ]),
  play:left?['Stop, look and show','Dengar arahan. Pilih aksi yang sesuai. Tunjukkan dengan tangan sambil duduk.']:['Buckle up','Lengkapkan setiap frasa. Tunjuk aksi dengan tangan dan ikut sebut.'],
  hunt:left?[
   ['Stop and wait.','Stop and ___.','wait','run',j9Room[0][2],'Tunggu di tepi jalan.'],
   ['Look both ways.','Look ___ ways.','both','one',j9Red,'Pandang ke kedua-dua arah.'],
   ['Look for cars.','Look for ___.','cars','toys',j9Red,'Cari kenderaan.'],
   ['Do not run.','Do not ___.','run','wait',j9Walk,'Kita berjalan perlahan.'],
   ['Walk slowly.','Walk ___.','slowly','quickly',j9Walk,'Gerakkan jari perlahan.'],
   ['Cross with an adult when it is clear.','Cross with an ___ when it is clear.','adult','animal',j9Event[3],'Tunjuk orang dewasa.']
  ]:[
   ['Click your seatbelt.','Click your ___.','seatbelt','helmet',rows[3][2],'Pakai tali pinggang keledar.'],
   ['Wear your helmet.','Wear your ___.','helmet','cap',rows[2][2],'Tunjuk kepala.'],
   ['Stand in line.','Stand in ___.','line','water',j9Room[1][2],'Susun jari seperti barisan.'],
   ['Wait for the bus.','Wait for the ___.','bus','boat',rows[0][2],'Bas sekolah berwarna jingga.'],
   ['Wait for your turn.','Wait for your ___.','turn','car',j9Room[1][2],'Tunggu giliran.'],
   ['Be polite.','Be ___.','polite','rude',j9Room[1][2],'Beri laluan kepada rakan.']
  ],
  trace:left?'stop wait look road bike light cross walk ways line':'bus car helmet stop ride wear turn click safe seatbelt',
  talk:left?['Show me how','A tunjuk gambar dan baca soalan. B jawab dan tunjuk aksi sambil duduk. Kemudian tukar peranan.']:['Ride safely','A beri petunjuk tempat. B pilih dan sebut tindakan. Kemudian tukar giliran.'],
  roles:left?[
   ['Light',rows[0][2],['What do you do first?','Stop and wait.']],['Road',j9Red,['What do you do next?','Look both ways.']],
   ['Crossing',j9Event[3],['Who goes with you?','An adult.']],['Walk',j9Walk,['Walk or run?','Walk slowly.']]
  ]:[['Car',rows[1][2],['In the car?','Click your seatbelt.']],['Motorbike',rows[5][2],['On the motorbike?','Wear your helmet.']],['Bus',rows[0][2],['At the bus stop?','Stand in line.','Wait for your turn.'],['A','B','B']]],
  exit:left?'Point to the crossing. Use two fingers to show how to walk with an adult.':'Point to both riders. What do they wear? Show a friend how you fasten a seatbelt.',
  can:left?'I can name two actions at the school gate.':'I can name two things that help me stay safe.'
 }
}
const j9Pages={
 88:j9Gate(true),89:j9Gate(false),
 90:{
  names:['Read','Check','Play','Trace','Act'],stepSkills:['RL','RL','LS','W','LS'],
  intro:['At the zebra crossing','Tekan gambar 1 hingga 5. Dengar dan baca dialog. Perhatikan kereta merah walaupun lampu pejalan kaki sudah hijau.'],
  gallery:j9Road.map((r,i)=>[...r,'Picture '+(i+1)]),
  practise:['Read and find','Cari petunjuk dalam cerita. Pilih jawapan, kemudian baca bersama rakan.'],
  sets:[
   j9Q('Where do they cross?','a zebra crossing','a playground',[51,127,167,139,64],'Cari jalur putih di jalan.','A zebra crossing.'),
   j9Q('What colour is the light in picture two?','red','green',[51,318,129,33,52],'Lampu di sebelah kiri.','Red.'),
   j9Q('Which light do they wait for?','green','red',j9Road[1][2],'Baca ayat dalam gambar kedua.','Wait for the green light.'),
   j9Q('What is coming?','a red car','a bus',j9Red,'Cari kenderaan merah.','A red car.'),
   j9Q('Who needs to stop?','Ming','Ana',j9Road[2][2],'Dengar nama dalam dialog.','Ming.'),
   j9Q('What must Ming do?','look both ways','run',[51,154,354,123,140],'Perhatikan kedudukan kereta.','Look both ways.'),
   j9Q('What is the boy playing with?','a ball','a toy car',j9Ball,'Lihat objek di kaki budak lelaki.','A ball.'),
   j9Q('Where can we play?','a playground','the road',j9Road[4][2],'Pilih taman permainan.','A playground.')
  ],
  play:['Crossing game','Bermain di meja sahaja. Pilih tindakan untuk setiap gambar. Tunggu kenderaan berhenti dan ikut orang dewasa.'],
  trace:'wait green ways play look road stop walk light cross',
  talk:['What happens next?','Pilih gambar. A baca arahan. B jawab sambil menunjukkan tindakan di atas meja. Tukar peranan.'],
  roles:[['Crossing',j9Road[0][2],['Where do they cross?','A zebra crossing.']],['Light',j9Road[1][2],['Which light do they wait for?','Wait for the green light.']],['Ming',j9Road[2][2],['What is coming?','A red car.','Stop! Look both ways, Ming!']],['Walk',j9Road[3][2],['Who goes with you?','An adult.','Cross with an adult when it is clear.']],['Ball',j9Road[4][2],['Don’t play on the road.','Where can we play?','A playground.']]],
  exit:'Find the car in picture 3. What must Ming do before he moves?',can:'I can point to the crossing and remind Ming to look both ways.'
 },
 91:{
  names:['Read','Letters','Match','Trace','Say'],stepSkills:['PL','PR','LR','W','LS'],
  intro:['On the Road Rap','Tekan setiap perkataan. Cari huruf berwarna dalam rangkap. Bandingkan bunyi oo dalam look dan room.'],
  gallery:j9Sounds.map(([s,m,p,,i])=>[s,m,j9Verses[i],p,'Verse '+(i+1)]),
  practise:['Which letters are missing?','Dengar. Pilih huruf untuk melengkapkan perkataan. Cari perkataan itu dalam rangkap.'],
  sets:j9Sounds.map(([s,m,p,o,i])=>j9Q(s,p,o,j9Verses[i],'Cari '+s+' dalam rangkap '+(i+1)+'.',s,s.replace(p,'___'))),
  play:['Match the pictures','Dengar petunjuk dan padankan setiap rangkap dengan gambar A, B atau C. Kemudian cari dua pasangan perkataan berima.'],
  trace:'rain wait light room again see green right road look zoom',
  talk:['Say it together','A sebut perkataan pertama. B jawab dengan perkataan kedua. Dengar dan bandingkan bunyi.'],
  roles:[['ai',j9Weather[0],['rain','again','wait']],['ee',j9Weather[1],['see','green']],['igh',j9Weather[1],['light','right']],['oa',j9Weather[2],['road','boat']],['oo',j9Weather[2],['look','zoom','room']]],
  exit:'Ask for a word that rhymes with room. Compare look with zoom.',can:'I can spot five letter groups and find a rhyme.'
 },
 92:{
  names:['Listen','Find','Ask','Trace','Talk'],stepSkills:['LS','LR','LS','W','LS'],
  intro:['How do you go to school?','Sentuh enam gambar. Dengar empat murid bercerita. Lihat kenderaan yang dipegang oleh setiap murid.'],
  gallery:[...j9Station.map(([w,m,p])=>[w,m,p,null,'Transport']),...j9Kids.map(([name,w,p])=>[j9Ride(w),'Saya ke sekolah dengan menaiki '+j9Station.find(r=>r[0]===w)[1]+'.',p,w,name])],
  practise:['Listen and find','Dengar nama kenderaan. Pilih gambar. Kemudian lihat empat watak dan jawab soalan.'],
  sets:[...[3,0,5,1,4,2].map(i=>j9Hear(j9Station[i][0],j9Station[i][0],j9Station[(i+2)%6][0],j9Pics(j9Station),'Cari '+j9Station[i][1]+'.')),
   ...j9Kids.map(([n,w,p],i)=>j9Q('How does '+n+' go to school?',w,j9Kids[(i+1)%4][1],p,'Lihat apa yang dipegang oleh '+n+'.',j9Ride(w)))],
  play:['My journey','Pilih kenderaan empat watak. Kemudian A dan B pilih satu kenderaan masing-masing. Tanya dan jawab.'],
  trace:'bike train bus boat car school go ride road motorbike',
  talk:['Ask a friend','A tanya cara ke sekolah. B jawab mengikut pilihan sendiri atau watak dalam buku. Tukar giliran.'],
  roles:j9Station.map(([w,m,p])=>[w,p,[j9Ask,j9Ride(w)]]),
  exit:'Ask a friend about a journey. Can you use by and a vehicle or say I walk to school?',can:'I can ask and answer a question about a journey.'
 },
 93:{
  names:['Read','Choose','Number','Trace','Act'],stepSkills:['LR','LR','LW','W','LS'],
  intro:['Let’s share','Dengar enam baris contoh dialog kelas. Cari watak yang bercakap dalam gambar a dan b.'],
  gallery:j9Share.map(([s,m,p,w,who],i)=>[s,m,p,w,(i+1)+' · '+who]),
  practise:['Complete each line','Dengar ayat dan pilih perkataan yang hilang. Sebut semula ayat penuh.'],
  sets:[['fight','run'],['toy','bus'],['sad','happy'],['Thank','Look'],['help','see'],['share','run']].map(([a,b],i)=>{const [s,m,p]=j9Share[i];return j9Q(s,a,b,p,m,s,s.replace(a,'___'))}),
  play:['Listen and number','Dengar contoh dialog kelas. Pilih ayat untuk setiap belon 1 hingga 6. Salin nombor pada lembaran dan lakonkan.'],
  trace:'toy sad help share sorry my can you thank car',
  talk:['Act out the two scenes','Pilih a atau b. Ambil satu watak dan baca dialog. Gunakan suara sahaja. Cuba tawarkan bantuan sebelum rakan mengucapkan terima kasih.'],
  roles:[['a',j9Conflict[0],j9Share.slice(0,3).map(r=>r[0]),['1','2','3']],['b',j9Conflict[1],j9Share.slice(3).map(r=>r[0]),['4','5','6']],['Help',j9Conflict[1],['I can help you.','Thank you.','We’re sorry. Let’s share.'],['A','B','C']]],
  exit:'Point to a child who can help. What can the child say? How can a friend reply?',
  can:'I can offer help, say thank you and invite a friend to share.'
 },
 94:{
  names:['Read','Check','Order','Trace','Act'],stepSkills:['RL','R','LR','W','LS'],
  intro:['Look out, Rani!','Dengar tujuh dialog dalam empat gambar. Cari Rani, penunggang motosikal dan cikgu.'],
  gallery:j9Story.map(([s,m,i,name])=>[s,m,j9Event[i],null,'Picture '+(i+1)+' · '+name]),
  practise:['Yes or No?','Baca lima ayat. Pilih Yes atau No. Lihat wajah Rani dan cikgu. Kemudian jawab dua soalan lagi.'],
  sets:[
   j9Yes('The pupils are at school.',true,j9Event[0],'Cari pintu pagar sekolah.','Yes, they are at school.'),
   j9Yes('Rani runs on the road.',true,j9Event[1],'Lihat kedudukan Rani di jalan.','Yes, Rani runs on the road.'),
   j9Yes('Rani is happy in picture three.',false,j9Event[2],'Lihat wajah Rani ketika dia meminta maaf.','No. Rani says sorry.'),
   j9Yes('Mr Omar is sad in picture three.',false,j9Event[2],'Lihat wajah cikgu. Beliau kelihatan serius.','No. He looks serious.'),
   j9Yes('The pupils use the zebra crossing.',true,j9Event[3],'Cari jalur putih di jalan.','Yes. They use the zebra crossing.'),
   j9Q('What comes near Rani?','a motorbike','a boat',j9Event[1],'Cari kenderaan di sebelah kiri.','A motorbike.'),
   j9Q('What does Rani say?','I’m sorry.','Thank you.',j9Event[2],'Cari kata maaf.','I’m sorry.')
  ],
  play:['Tell the story','Pilih empat gambar mengikut urutan cerita. Dengar dialog dan ceritakan semula.'],
  trace:'run look sorry safe ways road walk cross stop school',
  talk:['Read in pairs','Pilih satu babak. A dan B baca mengikut watak sambil duduk. Baca ayat akhir bersama-sama.'],
  roles:j9Event.map((p,i)=>['Picture '+(i+1),p,j9Story.filter(r=>r[2]===i).map(r=>r[0])]),
  exit:'Who warns Rani? Show the place where the group crosses at the end.',can:'I can retell the four parts of Rani’s story.'
 },
 95:{
  names:['Point','Find','Ask','Trace','Talk'],stepSkills:['LS','LR','LS','W','LS'],
  clip:[53,664,419,483,312],lines:j9Field.map(([p,w],i)=>[w,j9Feel.find(r=>r[0]===w)[1],...[ [708,486],[862,467],[1019,500],[905,681],[1056,685] ][i]]),
  targets9:[[[687,464,41,42],[706,450,98,275]],[[841,445,43,43],[812,491,111,184]],[[1001,475,38,44],[977,520,83,53],[997,568,62,82]],[[883,662,43,41],[926,576,71,142],[981,657,50,65]],[[1036,666,39,40],[1062,521,85,204]]],
  intro:['How do they feel?','Tekan lima nombor atau watak di padang. Lihat wajah mereka dan sebut perasaan setiap watak.'],
  practise:['Look and listen','Padankan perasaan dengan wajah. Kemudian dengar ayat dan pilih He atau She.'],
  sets:[...j9Feel.map(([w,m,p],i)=>j9Hear(w,w,j9Feel[(i+2)%5][0],j9Pics(j9Feel),'Cari wajah '+m+'.')),
   ...j9Field.map(([p,w,,pic])=>j9Q(j9State(p,w),p==='he'?'He':'She',p==='he'?'She':'He',pic,'Dengar perkataan pertama.',j9State(p,w),'___ is '+w+'.'))],
  play:['Is he tired? Is she happy?','Dengar soalan. Lihat wajah setiap watak dan pilih jawapan penuh. Dengar semula jawapan dan sebut.'],
  hunt:[true,false,true,true,false,false,true,false,false,true].map((ok,i)=>{const [p,w,o,pic]=j9Field[i%5];return {...j9Q(j9Is(p,ok?w:o),j9Reply(p,ok),j9Reply(p,!ok),pic,'Lihat wajah nombor '+(i%5+1)+'.',j9Reply(p,ok)),tag:'Picture '+(i%5+1),after:j9State(p,w)}}),
  trace:'happy sad angry tired scared feel he she is yes',
  talk:['Ask and answer','A pilih gambar dan tanya soalan. B jawab dengan ayat penuh. Tukar peranan.'],
  roles:j9Field.map(([p,w,o,pic],i)=>['Picture '+(i+1),pic,[j9Is(p,w),j9Reply(p,true),j9Is(p,o),j9Reply(p,false)]]),
  exit:'Point to a person. Ask a partner one question with he or she and check the answer together.',can:'I can ask and answer questions about feelings.'
 },
 96:{
  names:['Read','Choose','Make','Trace','Talk'],stepSkills:['RL','LR','WA','W','LS'],
  intro:['My emotion face','Tekan tiga bahan dan lima gambar arahan. Ulang sebut dan tunjukkan aksi dengan tangan.'],
  gallery:j9Plate.map((r,i)=>[...r,i<3?'Materials':'Step '+(i-2)]),
  practise:['What do we need? What do we do?','Dengar dan pilih tiga bahan. Kemudian padankan lima arahan dengan gambar.'],
  sets:j9Plate.map(([s,m,p],i)=>j9Hear(s,s,j9Plate[i<3?(i+1)%3:3+(i-1)%5][0],j9Pics(j9Plate),m)),
  play:['Make a face plate','Lukis dua garisan, warna dan tulis hari. Pilih empat wajah dan ceritakan perasaan watak rekaan.'],
  trace:'draw days face show red blue pens plate ruler green',
  talk:['Show your plate','Tunjuk hari. Rakan baca ayat mengikut wajah. Gunakan contoh atau hasil sendiri.'],
  roles:['happy','angry','happy','sad'].map((w,i)=>[j9Days[i],j9Pics(j9Feel)[w],[j9Days[i],'On '+j9Days[i]+' I feel '+w+'.']]),
  exit:'Point to one day and read your character’s sentence. A partner can point to the matching face.',can:'I can follow five steps and describe a face on my plate.'
 },
 97:{
  names:['Read','Choose','Help','Trace','Talk'],stepSkills:['RL','LR','LS','W','LS'],
  intro:['Calm Down Corner','Tekan empat gambar. Dengar dan sebut tindakan yang boleh membantu watak bertenang.'],
  gallery:j9Calm.map((r,i)=>[...r,'Action '+(i+1)]),
  practise:['Read and choose','Lengkapkan empat ayat mengikut gambar dan pilihan dalam buku. Kemudian dengar dan cari empat tindakan.'],
  sets:[...j9Cases.map(([w,i,o,p,h],k)=>{let m=j9Sentence(w,i);return {...j9Q('When I’m '+w+', I …',m.split(', I ')[1].slice(0,-1),o,p,h,m),tag:'Picture '+(k+1)}}),
   ...[1,3,2,0].map(i=>{let w=j9Calm[i][0];return j9Hear(w,w,j9Calm[(i+2)%4][0],j9Pics(j9Calm),j9Calm[i][1])})],
  play:['Help a character','Padankan petunjuk dengan empat aksi dalam buku. Kemudian tunjuk dan sebut nombor satu hingga sepuluh secara perlahan.'],
  trace:'stop talk ten safe count one two think place sad',
  talk:['Choose a calm action','A sebut perasaan watak. B beri contoh tindakan dalam buku. Tukar giliran. Ada dua contoh untuk angry.'],
  roles:j9Cases.map(([w,i,,p],k)=>['Picture '+(k+1),p,['I’m '+w+'.',j9Calm[i][0],j9Sentence(w,i)],['A','B','A']]),
  exit:'Give a character two choices for feeling angry. Point to a trusted adult in your school who can help.',
  can:'I can name four things a character can do to feel calmer.'
 }
};
for(const [id,b] of Object.entries(j9Pages)){
 const guide=u1Guide[id];
 classBook[id]={title:guide.title,skills:guide.skills,...b,trace:b.trace.split(' ')};
 // Preserve activity numbers in existing links and the lower five bits of saved progress.
 classBook[id].names.push('Textbook');
 classBook[id].stepSkills.push(['LS','LS','RL','PRL','SW','LWS','RS','LS','RW','RS'][+id-88]);
 pages[id].class=['model','practice','game','trace','dialogue','textbook'].map(type=>({type}))
}
