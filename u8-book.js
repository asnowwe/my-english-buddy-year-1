'use strict';
// Unit 8. Coordinates are measured in the book's 1200-unit spreads.
const d8Q=(voice,answer,other,pic,hint,model=answer,display=voice)=>({voice,answer,other,pic,hint,model,display});
const d8Listen=(voice,answer,other,pics,hint,model=answer)=>({voice,answer,other,pics,hint,model,hidden:true});
const d8Read=(display,word,answer,other,pic,hint,model=answer)=>({...d8Q(word,answer,other,pic,hint,model,display),keyword:true});
const d8Yes=(statement,ok,pic,hint,model)=>d8Q(statement,ok?'Yes':'No',ok?'No':'Yes',pic,hint,model);
const d8Photos=rows=>Object.fromEntries(rows.map(r=>[r[0],r[2]]));
const d8Scene=[
 ['dress','gaun',[44,496,263,90,154],[418,358,77,38],[[481,394,103,20]]],
 ['cap','topi berlidah',[44,319,481,86,103],[402,497,61,38],[[365,530,61,56]]],
 ['shoes','kasut',[44,351,584,96,44],[370,623,70,36],[]],
 ['socks','stoking',[44,310,755,88,46],[309,719,69,39],[[405,772,189,50],[348,652,92,25]]],
 ['hat','topi bertepi lebar',[44,129,653,101,77],[63,666,72,39],[[89,700,146,32]]],
 ['jacket','jaket',[44,1,747,157,74],[155,730,97,39],[[153,765,102,33],[549,417,69,117]]],
 ['shirt','kemeja',[44,602,285,145,135],[688,250,68,36],[[652,255,39,36]]],
 ['T-shirt','kemeja-T',[44,697,379,126,187],[721,341,89,39],[[820,410,31,47]]],
 ['skirt','skirt',[44,657,620,143,63],[713,679,79,38],[[775,639,89,42]]],
 ['shorts','seluar pendek',[44,615,729,150,90],[762,752,81,39],[[757,782,45,22]]],
 ['blouse','blaus',[44,950,593,152,48],[925,639,96,35],[[1018,634,60,24]]],
 ['trousers','seluar panjang',[44,957,743,169,58],[945,710,98,38],[[921,682,144,30],[1052,658,113,84],[905,769,55,31]]]
];
const d8Article=w=>['socks','shoes','trousers','shorts'].includes(w)?'':'a ';
const d8See=(w,col='')=>'I can see '+d8Article(w)+(col?col+' ':'')+w+'.';
const d8ScenePics=d8Photos(d8Scene);
const d8SceneQuestions=[
 ['What is the boy holding?','cap','hat',[44,201,337,226,252],'Lihat tangan budak lelaki.'],
 ['What is on the wall?','dress','jacket',[44,412,251,178,173],'Cari pakaian merah pada penyangkut.'],
 ['What is under the bed?','shoes','socks',[44,314,552,177,82],'Lihat di bawah katil.'],
 ['What colour is the cap?','green','red',d8Scene[1][2],'Lihat topi di tangan budak lelaki.',d8See('cap','green')],
 ['What colour is the dress?','red','blue',d8Scene[0][2],'Lihat warna gaun.',d8See('dress','red')],
 ['What colour are the socks?','white','green',d8Scene[3][2],'Lihat warna stoking.',d8See('socks','white')],
 ['What is the girl holding?','T-shirt','skirt',[44,693,178,236,390],'Lihat kedua-dua tangannya.'],
 ['What is on the wall?','shirt','blouse',[44,602,211,150,210],'Cari kemeja berbutang.'],
 ['What colour is the shirt?','white','blue',d8Scene[6][2],'Lihat kemeja pada penyangkut.',d8See('shirt','white')],
 ['What colour is the T-shirt?','blue','red',d8Scene[7][2],'Lihat kemeja-T di tangannya.',d8See('T-shirt','blue')],
 ['What colour is the skirt?','purple','pink',d8Scene[8][2],'Lihat skirt di lantai.',d8See('skirt','purple')],
 ['What colour are the trousers?','black','white',[44,900,655,282,153],'Lihat seluar panjang.',d8See('trousers','black')]
];
function d8Room(left){
 const start=left?0:6,rows=d8Scene.slice(start,start+6);
 const order=left?[1,4,3,2,5,0]:[1,0,3,5,4,2];
 const near=left?[5,4,3,2,1,0]:[1,0,4,5,2,3];
 const colours=left?['red','green','red','white','green','blue']:['white','blue','purple','','','black'];
 return {
  names:['Point','Listen','Find','Trace','Talk'],stepSkills:['LS','LS','RL','W','LS'],
  clip:left?[44,0,177,599,645]:[44,600,168,600,654],
  lines:rows.map(([w,m,p,[x,y,a,b]])=>[w,m,x+a/2,y+b/2]),
  targets8:rows.map(([, ,p,l,extra])=>[l,p.slice(1),...extra]),
  intro:left?['What can you see?','Tekan pakaian atau nombor pada gambar. Ikut sebut. Bezakan cap di tangan dengan hat di lantai.']:['Look at the clothes','Cari kemeja berbutang dan kemeja-T. Tekan keenam-enam pakaian. Padankan dengan gambar pada lembaran.'],
  practise:['Find the clothes','Dengar arahan. Pilih satu gambar. Sebut ayat contoh apabila jawapan betul.'],
  sets:order.map(i=>{const [w,m]=rows[i];return d8Listen('Find the '+w+'.',w,rows[near[i]][0],d8ScenePics,'Pilih '+m+'.',d8See(w,colours[i]))}),
  play:['Look again','Cari jawapan dalam bilik. Pilih perkataan atau warna. Dengar dan lengkapkan ayat bersama rakan.'],
  hunt:d8SceneQuestions.slice(start,start+6).map(([q,a,b,p,h,m])=>d8Q(q,a,b,p,h,m||d8See(a))),
  trace:left?'cap hat dress shoes socks jacket red green blue white':'shirt T-shirt skirt shorts blouse trousers blue black purple white',
  talk:['What can you see?','A tanya dan tunjuk satu gambar. B namakan pakaian. Cuba tambah warna jika boleh. Tukar peranan.'],
  roles:rows.map(([w,,p],i)=>[w,p,['What can you see?',...new Set([d8See(w),d8See(w,colours[i])])],['A','B','B']]),
  exit:left?'Show a cap and a hat. What is different? Name two more things you can see.':'Describe two items using a colour. Try “a white shirt” and “black trousers”.',
  can:'I can point to six items of clothing and describe two of them.'
 }
}
const d8Outfit=[45,449,62,90,180];
const d8Wear=[
 ['I’m wearing a T-shirt.','Saya memakai kemeja-T.',[45,449,61,88,84],'T-shirt','1 · Clothes'],
 ['I’m wearing a red T-shirt.','Saya memakai kemeja-T merah.',[45,449,61,88,84],'red','2 · Add a colour'],
 ['I’m wearing a red T-shirt and black trousers.','Saya memakai kemeja-T merah dan seluar panjang hitam.',d8Outfit,'and black trousers','3 · Add one more item']
];
const d8Squares=[
 ['shoes','blue shoes','kasut biru',[45,119,413,54,54]],['a T-shirt','a green T-shirt','kemeja-T hijau',[45,181,412,64,64]],
 ['a cap','a red and blue cap','topi merah dan biru',[45,248,383,64,60]],['a jacket','a yellow jacket','jaket kuning',[45,376,373,73,65]],
 ['socks','white socks','stoking putih',[45,364,447,89,52]],['shorts','blue shorts','seluar pendek biru',[45,162,542,73,79]],
 ['a skirt','a purple skirt','skirt ungu',[45,193,622,90,61]],['a dress','an orange dress','gaun jingga',[45,376,606,67,88]]
];
const d8BoardLine=s=>'I’m wearing '+s+'.';
// Pupils read the printed dialogue with a partner. Audio here models each illustrated key word.
const d8Story=[
 [[45,665,127,242,183],'crying','menangis',['Policeman','What’s wrong?'],['Rani','I can’t find my mother.']],
 [[45,918,108,231,230],'a pink T-shirt','kemeja-T merah jambu',['Policeman','What’s she wearing?'],['Rani','She’s wearing a pink T-shirt and black trousers.']],
 [[45,663,316,257,216],'writing','menulis',['Policeman','What’s her phone number?'],['Rani','022-3456789']],
 [[45,917,342,232,185],'Mum','ibu',['Mum','Rani! Rani!']],
 [[45,649,537,266,224],'a red dress','gaun merah',['Mum','Help! I can’t find my daughter.'],['Man','What’s she wearing?'],['Mum','She’s wearing a red dress.']],
 [[45,917,552,232,197],'a hug','pelukan',['Rani','Mum!'],['Mum','Rani!']]
];
const d8Policeman=[45,694,168,74,119],d8Rani=[45,1041,150,60,99],d8Mum=[45,986,383,77,137];
const d8Cast={'Rani':d8Rani,'Mum':d8Mum,'Policeman':d8Policeman,'Man':[45,730,603,51,87]};
const d8Sequence=[
 [[46,50,99,107,135],'writing','menulis',3],[[46,177,99,106,135],'hugging','berpelukan',6],
 [[46,303,99,106,135],'crying','menangis',1],[[46,429,99,107,135],'talking','bercakap',2]
];
const d8Pair=[46,57,572,175,149];
const d8Fill=[
 ['I’m wearing a red dress.','dress','shirt','I’m wearing a red ___.','Lihat pakaian Rani.'],
 ['She’s wearing a pink T-shirt.','pink','blue','She’s wearing a ___ T-shirt …','Perhatikan warna baju ibu.'],
 ['Black trousers.','trousers','shorts','… and black ___.','Pilih nama seluar panjang.']
];
const d8BeatPics=[[46,691,89,108,271],[46,1039,130,119,268],[46,665,373,133,257],[46,985,413,121,251]];
const d8Beats=[['Clap your hands.','Tepuk tangan.','Check my T-shirt.'],['Stomp your feet.','Hentak kaki perlahan.','Check my shoes.'],['Touch your head.','Sentuh kepala.','This is my cap.'],['Tap your knees.','Tepuk lutut.','Long, long socks.']];
const d8Sounds=[['check','ch','sh',0,'periksa'],['shirt','sh','ch',0,'kemeja'],['shoes','sh','th',1,'kasut'],['shiny','sh','ch',1,'berkilat'],['this','th','sh',2,'ini'],['that','th','ng',2,'itu'],['three','th','ch',3,'tiga'],['long','ng','th',3,'panjang']];
const d8Person=[
 ['Ming','a red samfu',[47,40,241,106,253],'samfu merah','red'],
 ['Ana','a blue baju kurung',[47,155,245,89,246],'baju kurung biru','blue'],
 ['Rani','a green sari',[47,267,251,175,242],'sari hijau','green'],
 ['Jon','black Bidayuh clothes',[47,439,231,107,262],'pakaian Bidayuh berwarna hitam','black']
];
const d8Culture=[47,40,237,503,258];
const d8Jon=[47,680,120,115,251],d8Sari=[47,998,418,184,240];
const d8Profiles=[
 ['I’m Jon.','Saya Jon.',d8Jon,'Jon'],['I wear Bidayuh clothes.','Saya memakai pakaian Bidayuh.',d8Jon,'Bidayuh clothes'],
 ['The clothes include a vest.','Pakaian itu termasuk sehelai ves.',d8Jon,'vest'],['I wear the clothes during the Gawai Festival.','Saya memakainya semasa Pesta Gawai.',d8Jon,'Gawai Festival'],
 ['I’m Rani.','Saya Rani.',d8Sari,'Rani'],['I wear a sari.','Saya memakai sari.',d8Sari,'sari'],
 ['I also wear a blouse.','Saya juga memakai blaus.',d8Sari,'blouse'],['I wear the clothes during Deepavali.','Saya memakainya semasa Deepavali.',d8Sari,'Deepavali']
];
const d8Wash=[
 [[48,46,126,192,184],'Mum, can I help?','Ibu, boleh saya bantu?','Sure, Ana.','Boleh, Ana.'],
 [[48,226,125,201,234],'Remember, do not mix white T-shirts with coloured T-shirts.','Ingat, jangan campurkan kemeja-T putih dengan yang berwarna.'],
 [[48,397,72,145,209],'La! La! La!','Ana menyanyi.'],
 [[48,50,345,247,234],'Why is it pink?','Mengapa baju ini merah jambu?','Oh no!','Alamak!'],
 [[48,322,362,192,195],'Sorry, Mum!','Maaf, ibu!']
];
const d8WashPics=[[48,75,155,150,111],[48,252,133,129,128],[48,400,141,135,134],[48,123,405,166,133],[48,330,414,177,136]];
const d8White=[48,80,623,106,99],d8Red=[48,263,623,104,99];
const d8Water=[
 ['Three clear plastic cups.','Tiga cawan plastik lutsinar.',[48,655,243,106,56],'cups'],
 ['Food colouring.','Pewarna makanan.',[48,784,237,105,60],'colouring'],
 ['Two paper towels.','Dua helai tisu dapur.',[48,936,236,106,62],'towels'],
 ['Water.','Air.',[48,1070,212,86,83],'Water'],
 ['Line up three cups.','Susun tiga cawan sebaris.',[48,682,422,128,81],'three'],
 ['Add water.','Masukkan air ke dalam dua cawan di hujung.',[48,850,412,129,76],'water'],
 ['Leave the middle cup empty.','Biarkan cawan tengah kosong.',[48,850,412,129,76],'empty'],
 ['Add red and yellow food colouring.','Tambahkan pewarna merah dan kuning.',[48,1011,405,132,90],'red and yellow'],
 ['Place paper towels.','Sambungkan cawan dengan jalur tisu.',[48,681,594,128,80],'paper towels'],
 ['Wait for one hour.','Tunggu satu jam untuk eksperimen sebenar.',[48,681,594,128,80],'one hour'],
 ['What do blue and yellow make?','Ulang dengan biru dan kuning.',[48,924,575,146,79],'blue and yellow'],
 ['What do red and blue make?','Ulang dengan merah dan biru.',[48,924,575,146,79],'red and blue']
];
const d8Mix=[['red','yellow','orange','purple'],['blue','yellow','green','orange'],['red','blue','purple','green'],['red','white','pink','purple']];
function d8Mixture(i){
 const [a,b,r,t]=d8Mix[i];
 return {...d8Q('What do '+a+' and '+b+' make?',r,t,null,'Gabungkan dua warna. Jawapan bermula dengan '+r[0]+'.','They make '+r+'.'),mix:[a,b]}
}
const d8Parts=[
 ['head','kepala',[49,411,92,37,28],362,112,[412,90,36,21]],['eye','mata',[49,414,108,29,17],500,124,[414,112,31,12]],
 ['shoulder','bahu',[49,402,133,26,24],357,140,[403,133,22,17]],['fingers','jari tangan',[49,466,123,23,25],511,153,[465,123,21,14]],
 ['arm','lengan',[49,394,144,28,57],356,178,[400,151,20,44]],['hand','tangan',[49,461,124,26,31],506,192,[464,138,22,19]],
 ['leg','kaki',[49,405,173,25,83],369,228,[410,177,20,78]],['knee','lutut',[49,428,201,25,31],494,219,[431,204,21,26]]
];
const d8Acts=[
 ['jump','melompat',[49,221,275,42,55]],['run','berlari',[49,326,267,36,65]],['skip','melompat tali',[49,443,267,45,63]],
 ['clap','bertepuk tangan',[49,225,357,35,56]],['swim','berenang',[49,311,356,68,43]],['touch your toes','sentuh jari kaki',[49,435,356,57,57]]
];
const d8Cards=[
 ['shirt','kemeja',[49,693,142,56,56],'a blue shirt'],['T-shirt','kemeja-T',[49,816,141,57,57],'a green T-shirt'],
 ['skirt','skirt',[49,934,144,60,54],'a blue skirt'],['trousers','seluar panjang',[49,1067,139,42,63],'blue trousers'],
 ['shorts','seluar pendek',[49,694,233,60,54],'blue shorts'],['dress','gaun',[49,824,230,43,58],'a red dress'],
 ['blouse','blaus',[49,932,229,67,57],'a yellow blouse'],['shoes','kasut',[49,1054,232,64,55],'red shoes'],
 ['socks','stoking',[49,693,320,56,51],'blue and white socks'],['hat','topi bertepi lebar',[49,811,321,72,49],'a green hat'],
 ['cap','topi berlidah',[49,932,319,62,51],'a blue cap'],['jacket','jaket',[49,1054,320,66,52],'a red jacket']
];
const d8Clue=s=>'I’m looking for '+s+'.';
const d8Reply=s=>s.startsWith('a ')?'Here it is.':'Here they are.';
const d8Lessons={
 76:d8Room(true),77:d8Room(false),
 78:{
  names:['Read','Choose','Play','Trace','Talk'],stepSkills:['RS','RL','LS','W','LS'],
  intro:['Grow a sentence','Baca tiga ayat. Tambah warna dahulu, kemudian tambah satu lagi pakaian. Cuba contoh pada papan permainan.'],
  gallery:[...d8Wear,...[0,6,7].map(i=>{const [s,c,m,p]=d8Squares[i];return [d8BoardLine(c),'Saya memakai '+m+'.',p,c,'Game · '+(i===0?'Start':i===6?'Skirt':'Dress')]})],
  groups8:[['Read',0,3],['Try the game',3,6]],
  practise:['Read and choose','Lihat gambar. Lengkapkan tiga ayat. Kemudian dengar dan pilih gambar pada papan permainan.'],
  sets:[...d8Wear.map(([s,m,p],i)=>d8Q(s,['T-shirt','red','trousers'][i],['jacket','green','shorts'][i],p,m,s,['I’m wearing a ___.','I’m wearing a ___ T-shirt.','I’m wearing a red T-shirt and black ___.'][i])),
   ...[0,2,3,4,6,7].map(i=>{const [w,t,m]=d8Squares[i];return d8Listen(d8BoardLine(t),w,d8Squares[(i+1)%8][0],Object.fromEntries(d8Squares.map(x=>[x[0],x[3]])),m+'.',d8BoardLine(w))})],
  play:['Say and move','Pilih pakaian. Sebut ayat sebelum bergerak. Tukar giliran dengan rakan.'],
  trace:'red black T-shirt trousers shoes cap jacket shorts skirt dress',
  talk:['Add a colour','A tanya. B berpura-pura memakai pakaian dalam gambar. Baca ayat pendek dahulu. Kemudian tambah warna.'],
  roles:[['Outfit',d8Outfit,['What are you wearing?',...d8Wear.map(r=>r[0])],['A','B','B','B']],...d8Squares.map(([w,t,,p])=>[w,p,['What are you wearing?',d8BoardLine(w),d8BoardLine(t)],['A','B','B']])],
  exit:'Choose another picture on the board and say a sentence without looking at the words.',can:'I can say what I am wearing and add a colour.'
 },
 79:{
  names:['Read','Find','Who?','Trace','Act'],stepSkills:['RL','R','RS','W','LS'],
  intro:['Where’s Mum?','Tekan setiap gambar kecil untuk dengar kata kunci. Baca dialog dalam gambar bersama guru. Tunjuk nombor dalam buku sahaja.'],
  gallery:d8Story.map(([p,s,m],i)=>[s,m,p,null,'Picture '+(i+1)]),
  practise:['Read with a friend','Baca soalan bersama guru. Dengar kata kunci dan pilih jawapan berdasarkan gambar.'],
  sets:[
   d8Read('Who is crying?','crying','Rani','Mum',d8Sequence[2][0],'Lihat budak perempuan.'),
   d8Read('Who helps Rani?','help','a policeman','a teacher',d8Story[0][0],'Lihat pakaian seragam.'),
   d8Read('Who is Rani looking for?','Where’s Mum?','Mum','Jon',d8Story[0][0],'Cari perkataan mother.'),
   d8Read('What is Mum wearing?','Mum','a pink T-shirt','a blue shirt',d8Mum,'Lihat warna baju ibu.'),
   d8Read('What else is Mum wearing?','trousers','black trousers','blue shorts',d8Mum,'Lihat seluar ibu.'),
   d8Read('What is Rani wearing?','Rani','a red dress','a pink T-shirt',d8Rani,'Lihat pakaian Rani.'),
   d8Read('How does Rani feel now?','a hug','happy','sad',d8Sequence[1][0],'Rani sudah berjumpa dengan ibunya.')
  ],
  play:['Who says it?','Baca dialog. Pilih penuturnya. Apabila gambar muncul, tunjuk orang yang dimaksudkan.'],
  hunt:[[0,1,'Policeman','Mum','help'],[0,2,'Rani','Mum','mother'],[1,2,'Rani','Policeman','a pink T-shirt'],[4,1,'Mum','Rani','daughter'],[4,3,'Mum','Man','a red dress'],[5,1,'Rani','Mum','a hug']].map(([i,j,a,b,key])=>({...d8Read('“'+d8Story[i][j+2][1]+'”',key,a,b,null,'Lihat semula gambar '+(i+1)+'.',a==='Policeman'?'A policeman.':a),faces:true,frame:i})),
  trace:'Mum help red dress pink black hug find mother girl',
  talk:['Act the story','Baca dialog mengikut watak. Tekan kata kunci jika perlu. Tukar peranan. Gunakan cerita buku sahaja.'],
  roles:[0,1,3,4,5].map(i=>['Picture '+(i+1),d8Story[i][0],d8Story[i].slice(3).map(r=>r[1]),d8Story[i].slice(3).map(r=>r[0]),d8Story[i][1]]),
  exit:'In pictures 2 and 5, who is “she”? Point to Mum first, then to Rani.',can:'I can say who helps Rani and describe Mum’s clothes.'
 },
 80:{
  names:['Order','Check','Write','Trace','Tell'],stepSkills:['RS','R','RW','W','LS'],
  intro:['Read again and number','Susun empat gambar dari 1 hingga 4. Tekan gambar yang berlaku dahulu. Dengarkan kata kuncinya.'],
  gallery:d8Sequence.map(([p,w,m],i)=>[w,m,p,null,'Picture '+'abcd'[i]]),
  practise:['Yes or No?','Baca empat ayat dengan rakan. Pilih Yes atau No mengikut cerita. Dengar kata kunci untuk membantu.'],
  sets:[
   ['The policeman is wearing black shoes.','shoes',true,[45,1060,592,88,143],'Lihat kasut anggota polis.','Black'],
   ['Rani is wearing a blue cap.','cap',false,d8Rani,'Lihat kepala Rani.','A red dress.'],
   ['Rani’s mother is wearing a pink T-shirt.','mother',true,d8Mum,'Perhatikan warna bajunya.','A pink T-shirt.'],
   ['Rani is wearing a red shirt.','shirt',false,d8Pair,'Gaun atau kemeja?','A red dress.']
  ].map(([s,w,ok,p,h,m])=>d8Read(s,w,ok?'Yes':'No',ok?'No':'Yes',p,h,m)),
  play:['Write as Rani','Pilih perkataan untuk setiap tempat kosong. Salin tiga jawapan pada lembaran. Baca semula perenggan sebagai Rani.'],
  trace:'dress pink trousers black shirt red name Mum mother girl',
  talk:['Tell me about Mum','A tunjuk gambar. B jadi Rani dan baca ayat di bawah. Tukar giliran.'],
  roles:[['Rani',d8Pair,['My name is Rani.','I’m wearing a red dress.'],['B','B']],['Mum',d8Pair,['This is my mother.','She’s wearing a pink T-shirt.','Black trousers.'],['B','B','B']]],
  exit:'Now join the last two details with “and”. Say the whole sentence about Mum.',can:'I can order four pictures and complete a description of Rani and Mum.'
 },
 81:{
  names:['Chant','Sounds','Move','Trace','Lead'],stepSkills:['LA','PR','LSA','W','LS'],
  intro:['Check My Clothes','Ikut arahan setiap rangkap. Buka Karaoke untuk chant penuh. Tekan lapan perkataan dan dengar bunyinya.'],
  gallery:[...d8Beats.map(([s,m],i)=>[s,m,d8BeatPics[i],null,'Verse '+(i+1)]),...d8Sounds.map(([w,k,,i,m])=>[w,m,d8BeatPics[i],k,'Sound it out'])],
  groups8:[['Move',0,4],['Sound it out',4,12]],
  practise:['Listen for the letters','Dengar dan pilih dua huruf yang hilang. Perhatikan bunyi th dalam this dan three. Cari ng di hujung long.'],
  sets:d8Sounds.map(([w,k,o,i,m])=>d8Q(w,k,o,d8BeatPics[i],m+' · '+w+'.',w,w.replace(k,'__'))),
  play:['Chant and move','Dengar petikan. Pilih aksi. Sebut bersama rakan sambil mengetuk tiga kali.'],
  trace:'check shirt shoes shiny this that three long cap hat',
  talk:['Lead a verse','A beri arahan. B ikut aksi dan sebut baris pendek. Boleh ketuk jari di meja. Tukar giliran.'],
  roles:d8Beats.map(([s,,w],i)=>['Verse '+(i+1),d8BeatPics[i],[s,w,...[['A red T-shirt.'],['Shiny shoes.'],['This is my hat.'],['One, two, three.']][i]],['A','B','B']]),
  exit:'Say “this” and “three”. Listen to the two different sounds made by th.',can:'I can follow four actions and find ch, sh, th and ng.'
 },
 82:{
  names:['Read','Check','Match','Trace','Act'],stepSkills:['RS','R','LS','W','LS'],
  intro:['Malaysia Day','Lihat pakaian empat sahabat. Dengar ayat, tunjuk watak dan ikut sebut.'],
  gallery:[['It is Malaysia Day.','Hari ini Hari Malaysia.',d8Culture,'Malaysia Day','Malaysia Day'],['The pupils wear their traditional clothes.','Murid memakai pakaian tradisional masing-masing.',d8Culture,'traditional clothes','Malaysia Day'],...d8Person.map(([n,w,p,m,col])=>['I wear '+w+'.','Saya memakai '+m+'.',p,col,n])],
  practise:['Read and check','Bandingkan ayat dengan gambar. Pilih Yes atau No. Kemudian dengar dan baca ayat yang betul.'],
  sets:[...[0,2,1,3].map(i=>{const [n,w,p,m]=d8Person[i],line=n+' wears '+w+'.';return d8Yes(line.replace('green','yellow').replace('blue','black'),i===0||i===3,p,n+' memakai '+m+'.',line)}),
   ...d8Person.map(([n,w,p,m],i)=>d8Q('Who wears '+w+'?',n,d8Person[(i+1)%4][0],p,m+'.',n+' wears '+w+'.'))],
  play:['Who am I?','Dengar penerangan. Pilih watak yang sepadan. Berlakon sebagai watak itu dan baca ayat.'],
  trace:'samfu sari red blue green black baju kurung wear clothes',
  talk:['Our traditional clothes','A pilih watak. B jawab sebagai watak itu. Kemudian A perkenalkan watak itu.'],
  roles:d8Person.map(([n,w,p])=>[n,p,['What do you wear?','I wear '+w+'.',n+' wears '+w+'.']]),
  exit:'Point to a different child. Use “I wear” as the child and “wears” when talking about the child.',can:'I can name the four outfits and speak as a character.'
 },
 83:{
  names:['Read','Choose','Fill','Trace','Ask'],stepSkills:['RL','R','RW','W','LS'],
  intro:['Jon and Rani','Baca kad Jon dan Rani. Cari nama pakaian, satu lagi bahagian pakaian dan nama perayaan.'],
  gallery:d8Profiles.map((r,i)=>[...r,i<4?'Jon':'Rani']),groups8:[['Jon',0,4],['Rani',4,8]],
  practise:['Whose clothes?','Pilih jawapan mengikut kad Jon atau Rani. Dengar semula ayat penuh.'],
  sets:[['What does Jon wear?','Bidayuh clothes','a sari',1],['The clothes include a ___.','vest','cap',2],['I wear the clothes during the ___.','Gawai Festival','school holidays',3],['What does Rani wear?','a sari','a jacket',5],['I also wear a ___.','blouse','hat',6],['I wear the clothes during ___.','Deepavali','the school holidays',7]].map(([s,a,b,i])=>d8Q(s.includes('_')?d8Profiles[i][0]:s,a,b,d8Profiles[i][2],d8Profiles[i][1],d8Profiles[i][0],s)),
  play:['Complete both cards','Pilih perkataan untuk melengkapkan kad Jon dan Rani. Dengar dan salin setiap ayat.'],
  trace:'wear clothes vest sari blouse also red green black blue',
  talk:['Ask and answer','Baca soalan sebagai A. B jawab sebagai watak. Untuk Hari Raya, contoh sahaja diberi. Jawapan sendiri juga diterima.'],
  roles:[['Jon',d8Jon,['What do you wear during the Gawai Festival?',d8Profiles[1][0],d8Profiles[2][0]],['A','B','B']],['Rani',d8Sari,['What do you wear during Deepavali?',d8Profiles[5][0],d8Profiles[6][0]],['A','B','B']],['Hari Raya',d8Person[1][2],['What do you wear during Hari Raya?','I wear a blue baju kurung.']]],
  exit:'Ask the question again. Give your own answer or choose a costume from the book.',can:'I can complete two cards and ask a friend about clothes.'
 },
 84:{
  names:['Story','Guess','Order','Trace','Act'],stepSkills:['RL','R','RS','W','LS'],
  intro:['The pink T-shirt','Ikut lima gambar. Dengar pesan ibu. Mengapakah baju putih bertukar warna dalam cerita ini?'],
  gallery:d8Wash.flatMap(([p,s,m,t,u],i)=>[[s,m,p,null,'Picture '+(i+1)+(i===1||i===3?' · Mum':' · Ana')],...(t?[[t,u,p,null,'Picture '+(i+1)+(i?' · Ana':' · Mum')]]:[])]),
  practise:['Read and guess','Ingat pesanan ibu. Perhatikan warna sebelum dan selepas cucian dalam cerita.'],
  sets:[
   d8Q('Who helps Mum?','Ana','Rani',d8WashPics[0],'Lihat gambar pertama.','Ana helps Mum.'),
   d8Q('Do not mix the T-shirts.','mix','wear',d8WashPics[1],'Ibu meminta Ana mengasingkan baju.','Do not mix the T-shirts.','Do not ___ the T-shirts.'),
   d8Q('What colour was it first?','white','blue',d8White,'Lihat baju sebelum dicuci.'),
   d8Q('Red.','red','yellow',d8Red,'Lihat warna baju kedua.','Red.','What colour is the other T-shirt?'),
   {...d8Mixture(3),wash:true},d8Q('What colour is it now?','pink','red',d8WashPics[3],'Bandingkan dengan baju asal.','It is pink.'),
   d8Q('Sorry, Mum!','Sorry','Sure',d8WashPics[4],'Ana meminta maaf.','Sorry, Mum!','“___, Mum!”')
  ],
  play:['First, next, last','Susun lima gambar cerita. Tekan satu demi satu. Dengar, kemudian ceritakan semula kepada rakan.'],
  trace:'Mum help wash white red pink mix sorry shirt basket',
  talk:['Read and role-play','Pilih babak. A jadi Ana dan B jadi ibu. Baca dengan nada yang sesuai. Tukar peranan.'],
  roles:[['Help',d8WashPics[0],['Mum, can I help?','Sure, Ana.']],['Wash',d8WashPics[1],[d8Wash[1][1],d8Wash[2][1]],['B','A']],['Pink',d8WashPics[3],['Why is it pink?','Oh no!','Sorry, Mum!'],['B','A','A']]],
  exit:'Point to the warning, the wash and the result. Tell your partner how Ana feels at the end.',can:'I can retell the story and say what happened to the T-shirt.'
 },
 85:{
  names:['Look','Plan','Try','Trace','Tell'],stepSkills:['RL','R','LS','W','LS'],
  intro:['Water Flows','Kenal bahan dan ikut langkah. Eksperimen sebenar mengambil masa satu jam. Cuba simulasi dalam Try.'],
  gallery:d8Water.map((r,i)=>[...r,i<4?'Materials':'Step '+[1,2,2,3,4,4,5,5][i-4]]),groups8:[['You need',0,4],['Steps 1–4',4,10],['Repeat',10,12]],
  practise:['Get ready','Kira bahan, pilih cawan dan semak urutan langkah. Pilih satu jawapan.'],
  sets:[
   d8Q('How many cups?','three','two',d8Water[0][2],'Kira cawan.','Three clear plastic cups.'),
   d8Q('How many paper towels?','two','three',d8Water[2][2],'Kira jalur tisu.','Two paper towels.'),
   d8Q('Which cup is empty?','middle','left',d8Water[6][2],'Cawan antara dua cawan berisi air.','The middle cup.'),
   d8Q('What comes first?','Line up three cups.','Add water.',d8Water[4][2],'Susun cawan dahulu.'),
   d8Q('Add water.','water','milk',d8Water[5][2],'Gunakan air.','Add water.','2 · Add ___.'),
   d8Q('Add red and yellow food colouring.','yellow','green',d8Water[7][2],'Lihat warna dalam cawan kanan.','Red and yellow.','3 · Add red and ___.'),
   d8Q('Place paper towels.','paper towels','cups',d8Water[8][2],'Sambungkan cawan dengan tisu.','Place paper towels.','4 · Place ___.'),
   d8Q('How long do we wait?','one hour','one day',d8Water[8][2],'Rujuk langkah keempat.','Wait for one hour.')
  ],
  play:['Water Flows','Ikut langkah dalam buku. Teka warna di tengah, kemudian lihat hasilnya.'],
  trace:'cups paper water red blue yellow orange green purple hour',
  talk:['Tell a friend','Beri arahan mengikut turutan. Pilih dua warna. Tanya rakan dan sebut hasil campuran dalam buku.'],
  roles:[['Steps 1–2',d8Water[5][2],['Line up three cups.','Add water.','Leave the middle cup empty.']],['Steps 3–4',d8Water[8][2],[d8Water[7][0],'Place paper towels.','Wait for one hour.']],...[0,1,2].map(i=>[d8Mix[i][0]+' + '+d8Mix[i][1],[48,924+i*47,578,47,73],[d8Mixture(i).voice,d8Mixture(i).model]])],
  exit:'Report the colour you see in a real cup. Your shade may be different from the picture.',can:'I can follow the steps and describe three colour mixtures.'
 },
 86:{
  names:['Point','Listen','Play','Trace','Ask'],stepSkills:['LS','LR','LS','W','LS'],
  clip:[49,334,80,199,185],lines:d8Parts.map(([s,m,,x,y])=>[s,m,x,y]),
  targets8:d8Parts.map(([,,,x,y,area])=>[[x-12,y-12,24,24],area]),
  intro:['My Body · Review','Ikut garisan 1 hingga 8 pada gambar Ming. Tekan nombor dan sebut. Ulang kaji sebelum bermain dalam kumpulan.'],
  practise:['Listen and move','Dengar enam aksi. Pilih gambar. Kemudian padankan deria dengan anggota badan.'],
  sets:[...[2,0,3,5,4,1].map(i=>{const [s,m]=d8Acts[i];return d8Listen(s[0].toUpperCase()+s.slice(1)+'.',s,d8Acts[(i+1)%6][0],d8Photos(d8Acts),m+'.','I can '+s.replace('your','my')+'.')}),
   ...[['see','eyes','ears','melihat'],['hear','ears','nose','mendengar'],['smell','nose','eyes','menghidu']].map(([w,a,b,m])=>d8Q('What helps you '+w+'?',a,b,null,'Gunakan anggota ini untuk '+m+'.'))],
  play:['The “Can You?” Challenge','Empat orang satu kumpulan. Ketua pilih aksi. Tiga rakan jawab seorang demi seorang. Tukar ketua.'],
  trace:'head eye shoulder fingers arm hand leg knee jump clap',
  talk:['Can you …?','A bertanya dan B pilih satu jawapan yang benar. Tunjuk gambar atau buat aksi kecil sambil duduk. Tukar peranan.'],
  roles:d8Acts.map(([w,,p])=>[w,p,['Can you '+w+'?','Yes, I can.','No, I can’t.'],['A','B','B']]),
  exit:'Ask a partner a new question. Listen carefully and record just their answer on your worksheet.',can:'I can name body parts and ask what a friend can do.'
 },
 87:{
  names:['Look','Mix','Find','Trace','Lead'],stepSkills:['LS','RL','LS','W','LS'],
  intro:['Clothes detective','Tekan 12 gambar mengikut baris dalam buku. Bezakan shirt dengan T-shirt dan hat dengan cap.'],
  gallery:d8Cards.map(([w,m,p,s],i)=>[w,m,p,null,'Row '+(1+Math.floor(i/4))+' · '+s]),
  practise:['Clothes and colours','Dengar dan cari empat pakaian. Kemudian teka hasil empat campuran warna.'],
  sets:[...[2,9,7,1].map((i,j)=>d8Listen(d8Clue(d8Cards[i][3]),d8Cards[i][0],d8Cards[[3,10,8,0][j]][0],d8Photos(d8Cards),d8Cards[i][1]+'.',d8Cards[i][0])),...[0,2,1,3].map(d8Mixture)],
  play:['Clothes Detective','Dengar warna dan pakaian. Tunjuk kad yang betul. Pemegang kad membacakan petunjuk seterusnya.'],
  trace:'shirt T-shirt skirt trousers shorts dress blouse shoes socks hat cap jacket',
  talk:['Give a clue','A beri petunjuk. B cari kad, tunjuk dan jawab. Gunakan it untuk satu dan they untuk pakaian seperti shoes. Tukar peranan.'],
  roles:d8Cards.map(([w,,p,s])=>[w,p,[d8Clue(s),d8Reply(s)]]),
  exit:'Make a clue for a new card. Let a friend point and answer. Name two colours you mixed.',can:'I can give a clue, find a matching card and name new colours.'
 }
};
for(const [id,b] of Object.entries(d8Lessons)){
 const guide=u1Guide[id];
 classBook[id]={title:guide.title,skills:guide.skills,...b,trace:b.trace.split(' ')};
 pages[id].class=['model','practice','game','trace','dialogue'].map(type=>({type}))
}
