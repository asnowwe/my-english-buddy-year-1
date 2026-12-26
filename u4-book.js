'use strict';
// Crops share the 1200-unit coordinate system of the printed two-page views.
// Keep the holiday plan, the two pupil timetables and the review chain separate.
const funDays=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
const funBM=['Isnin','Selasa','Rabu','Khamis','Jumaat','Sabtu','Ahad'];
const funAsk=i=>'What do you do on '+funDays[i]+'?';
const funLine=(v,i)=>'I '+v+' on '+funDays[i]+'.';
const funYes='Yes, I do.',funNo='No, I don’t.';
const funSet=(voice,answer,other,hint,pic,model=answer,display=voice)=>({voice,answer,other,hint,pic,model,display});
const funPair=(voice,answer,other,pics,hint,model=answer)=>({voice,answer,other,pics,hint,hidden:true,model});
const funPics=a=>Object.fromEntries(a.map(([w,,pic])=>[w,pic]));
const funRows=(sheet,list)=>list.map(([w,m,frame,...extra])=>[w,m,frame.length===5?frame:[sheet,...frame],...extra]);
const funPark=funRows(22,[
 ['fly a kite','bermain layang-layang',[412,154,128,142],453,210,3,'Ikut tali hingga ke layang-layang.'],
 ['listen to music','mendengar muzik',[14,279,151,215],85,418,1,'Tunjuk fon kepala Cikgu Omar.'],
 ['ride a bike','menunggang basikal',[349,301,191,328],437,479,2,'Cari penunggang bertopi keledar merah.'],
 ['play football','bermain bola sepak',[609,380,231,217],690,552,5,'Lihat bola hitam putih.'],
 ['play with friends','bermain dengan kawan-kawan',[1077,400,123,83],1138,445,7,'Lihat dua orang kawan di belakang, dekat cakera biru.'],
 ['play hide-and-seek','bermain sorok-sorok',[838,355,238,232],921,470,6,'Cari dua orang murid di sebelah pokok.'],
 ['read a book','membaca buku',[1044,485,154,235],1116,639,4,'Cari budak yang memegang buku biru.']
]);
const funOrder=[1,2,0,6,3,5,4];
const funNumber=idx=>oneNums[funPark[idx][5]-1]+'. '+funPark[idx][0]+'.';
function funParkPage(second){
 const icons=second?funPark.slice(3):funPark.slice(0,3),names=funPics(icons);
 const more=second?[
  funSet('Where is Rani?','Behind the tree.','On the mat.','Cari murid berbaju merah jambu.',icons[2][2]),
  funSet('What can you see?','book','ball','Lihat benda di tangan murid yang duduk di atas tikar.',icons[3][2]),
  funSet('What do you do?','play','read','Gunakan kata kerja yang sama untuk bola sepak dan sorok-sorok.',icons[0][2],'I play football.','I ___ football.')
 ]:[
  funSet('Who is listening to music?','Mr Omar','Ming','Tunjuk guru yang memakai fon kepala.',icons[1][2]),
  funSet('Who is riding a bike?','Ming','Mr Omar','Lihat murid bertopi keledar.',icons[2][2]),
  funSet('What do you do?','fly','ride','Tarik tali layang-layang.',icons[0][2],'I fly a kite.','I ___ a kite.')
 ];
 return {
  names:['Point','Find','Number','Trace','Act'],stepSkills:['LS','LR','LW','W','LSA'],
  clip:second?[22,603,310,596,454]:[22,0,149,574,615],radius:119,
  lines:icons.map(([w,m,,x,y])=>[w,m,x,y]),
  intro:second?['Who is playing?','Tekan empat tempat di dalam gambar. Cari dua orang kawan di belakang dan dua orang murid di pokok.']:['At the park','Tekan layang-layang, fon kepala dan penunggang basikal. Dengar, ikut sebut dan buat aksi.'],
  practise:['Listen, point and read','Dengar dan pilih gambar. Seterusnya, baca tiga soalan pendek. Pilih Slow untuk dengar perlahan.'],
  sets:[...icons.map(([w,,,,,,hint],i)=>funPair(w,w,icons[(i+1)%icons.length][0],names,hint,'I '+w+'.')),...more],
  play:['Listen and number',second?'Sambung dari 4 hingga 7. Tekan gambar yang disebut dan tulis nombor pada halaman 33.':'Dengar nombor dan aksi. Tekan gambar yang betul. Salin nombor untuk a, b dan c pada halaman 32.'],
  park:second?funOrder.slice(3):funOrder.slice(0,3),
  trace:second?'play hide read book ball tree seek friends football mat':'fly kite music bike listen ride park helmet',
  talk:['Act and guess','A tanya. B pilih gambar dan buat aksi. A teka dahulu. B sebut ayat lengkap, kemudian tukar giliran.'],
  roles:icons.map(([w,,p])=>[w,p,['What do you do at the park?','I '+w+'.']]),
  exit:'Hide the picture. Show a new action and let your partner guess.',can:second?'I can name four more things to do at the park.':'I can listen and number three park activities.'
 }
}
const funBusy=funRows(23,[
 ['fly a kite','bermain layang-layang',[407,151,139,96]],
 ['ride my bike','menunggang basikal',[345,247,142,97]],
 ['listen to music','mendengar muzik',[401,347,137,97]],
 ['read at night','membaca pada waktu malam',[348,440,135,95]],
 ['play with friends','bermain dengan kawan-kawan',[399,534,140,98]],
 ['play hide-and-seek','bermain sorok-sorok',[240,584,133,95]],
 ['do some sports','bersukan',[358,638,138,96]]
]);
const funPlan=funRows(23,[
 ['watch TV','menonton televisyen',[658,140,111,77]],
 ['do my homework','membuat kerja sekolah',[786,140,109,77]],
 ['play the piano','bermain piano',[914,140,110,77]],
 ['listen to music','mendengar muzik',[1041,140,110,77]],
 ['ride my bike','menunggang basikal',[724,320,110,77]],
 ['play football','bermain bola sepak',[852,320,109,77]],
 ['play chess','bermain catur',[979,320,110,77]]
]);
const funMaterials=funRows(24,[
 ['A4 paper','kertas A4',[108,155,111,91]],['pencils','pensel',[219,162,134,84]],['coloured pencils','pensel warna',[357,156,151,90]],
 ['Fold.','Lipat kertas.',[76,358,156,117]],['Draw and write.','Lukis dan tulis.',[334,353,156,117]],
 ['Colour.','Warnakan gambar.',[79,568,164,123]],['Talk about it.','Ceritakan kepada rakan.',[314,557,164,123]]
]);
const funTable=[
 ['play football','read a book','listen to music','play the piano','play hide-and-seek','ride a bike','watch TV'],
 ['play the piano','play hide-and-seek','read a book','ride a bike','play football','watch TV','listen to music']
];
const funPupils=['Jon','Ming'];
const funIcon=(p,i)=>[24,p?1058:803,148+32.6*i,50,31];
const funSchedule=funTable.flatMap((list,p)=>list.map((w,i)=>[w,funPupils[p]+' · '+funBM[i],funIcon(p,i),null,funPupils[p]+' · '+funDays[i]]));
const funFace=[[25,313,172,109,106],[25,424,169,108,115],[25,422,392,107,105],[25,311,392,108,104]],funClass=[25,57,168,223,135];
const funGames=['chess','football'],funNames=['Ana','Rani','Ming','Jon'],funMatch=[0,3,1,2];
const funWhen=funRows(22,[
 ['read books','membaca buku',[1044,485,154,235]],['ride a bike','menunggang basikal',[349,303,191,294]],
 ['play with friends','bermain dengan kawan-kawan',[1077,400,123,83]],['listen to music','mendengar muzik',[14,279,151,215]],
 ['play hide-and-seek','bermain sorok-sorok',[838,355,238,232]]
]);
const funWhenQ=v=>'When do you '+v+'?',funWhenA=i=>'On '+funDays[i]+'s.';
const funSpeak=['Do you play chess on Mondays?','Do you play football on Tuesdays?'];
const funRead38=funNames.map((who,i)=>{
 const v=funGames[i>>1],d=funMatch[i],yes=i%2===0;
 return {name:who,ask:funSpeak[i>>1],reply:yes?funYes:funNo,day:funDays[d]+'s',s:'I play '+v+' on '+funDays[d]+'s.',q:'Who plays '+v+' on '+funDays[d]+'s?',pic:funFace[i]}
});
const funActions=funRows(26,[
 ['get','bangun (get up)',[58,128,99,95],'e'],['bed','katil',[455,335,93,93],'e'],
 ['up','bangun (get up)',[58,128,99,95],'u'],['run','berlari',[916,565,95,72],'u'],
 ['read','membaca',[455,335,93,93],'r'],['rest','berehat',[682,267,106,57],'r'],
 ['pack','mengemas beg',[11,808,590,143,228],'ck'],['lock','mengunci',[1048,480,62,66],'ck']
]);
const funBoardWords=[
 ['get','g-e-t','e',1,'mendapatkan'],['run','r-u-n','u',2,'berlari'],['lock','l-o-ck','ck',4,'mangga kunci'],
 ['door','d-oo-r','oo',6,'pintu'],['pen','p-e-n','p',7,'pen'],['blocks','b-l-o-ck-s','ck',8,'blok mainan'],
 ['bed','b-e-d','e',10,'katil'],['up','u-p','u',11,'atas'],['read','r-ea-d','ea',13,'membaca'],['rest','r-e-s-t','r',15,'berehat'],
 ['rock','r-o-ck','ck',16,'batu'],['back','b-a-ck','a',17,'belakang']
].map(([w,parts,red,n,m])=>{
 const r=Math.floor(n/4),x=r%2===0?n%4:3-n%4;
 const pic=[26,678+114*x,558-108*r,111,105];return {w,parts:parts.split('-'),red,n,m,pic}
});
const funToys=funRows(27,[
 ['kite','layang-layang',[105,148,90,110]],['train','kereta api',[203,177,109,56]],['robot','robot',[323,146,73,111]],['doll','anak patung',[408,146,66,111]],
 ['congkak','congkak',[46,361,215,103]]
]);
const funPairs=funRows(27,[
 ['big','besar',[58,582,51,103],'bear'],['small','kecil',[110,582,48,103],'bear'],
 ['new','baharu',[135,620,65,60],'car'],['old','lama',[194,620,59,60],'car'],
 ['long','panjang',[249,580,33,104],'snake'],['short','pendek',[282,580,36,104],'snake']
]);
const funCompared=[[27,58,581,79,101],[27,136,626,117,57],[27,250,582,67,100]];
const funColours=['red','blue','green','yellow','pink','orange','purple','black'];
const funChain=funRows(27,[
 ['play football','bermain bola sepak',[863,271,45,42]],['draw','melukis',[944,269,45,45]],['sing','menyanyi',[1026,267,45,46]],
 ['read a book','membaca buku',[1091,348,46,45]],['ride a bike','menunggang basikal',[1026,395,45,45]],['fly a kite','bermain layang-layang',[942,394,47,46]],
 ['listen to music','mendengar muzik',[861,395,46,45]]
]);
const funChainRoles=funChain.map(([w,,p],i)=>[funDays[i],p,[funAsk(i),funLine(w,i)]]);
const funRoutine=funWhen.map(([w],i)=>'I '+w+' on '+funDays[i]+'s.');
const funLessons={
 32:funParkPage(false),33:funParkPage(true),
 34:{
  names:['Sing','Days','Write','Trace','Ask'],stepSkills:['LA','LR','RW','W','LS'],
  intro:['My Busy Week','Tekan hari dan ikut sebut. Nyanyi bersama dalam Karaoke. Tunjuk gambar setiap kali kamu dengar nama hari.'],
  gallery:funBusy.map(([w,m,p],i)=>['On '+funDays[i]+', I '+w+'.',funBM[i]+' · '+m,p,funDays[i],funDays[i]]),
  practise:['Which day?','Dengar ayat dan pilih nama hari. Baca nama hari dengan huruf besar pada awal perkataan.'],
  sets:funBusy.map(([w,m,p],i)=>({...funSet('On '+funDays[i]+', I '+w+'.',funDays[i],funDays[(i+3)%7],'Cari gambar untuk '+m+'. Hari '+funBM[i]+'.',p),hidden:true})),
  play:['Write the missing days','Monday sudah diberi. Lihat gambar dan lengkapkan ejaan hari dengan kad huruf. Salin nama hari dalam buku.'],
  build:funBusy.slice(1).map(([w,m,p],z)=>({voice:funDays[z+1],pic:p,parts:[['T','ues','day'],['W','ednes','day'],['Th','urs','day'],['F','ri','day'],['S','atur','day'],['S','un','day']][z],join:'',red:0,hint:'Hari '+funBM[z+1]+'. Mula dengan '+funDays[z+1][0]+'.'})),
  trace:funDays.join(' ')+' day week busy night sports',
  talk:['Ask about the song','A pilih hari dan tanya. B tunjuk gambar dan jawab. Tukar peranan.'],
  roles:funBusy.map(([w,,p],i)=>[funDays[i],p,[funAsk(i),'I '+w+'.']]),
  exit:'Choose a day. Mime the action from the song and let your partner name the day.',can:'I can use the pictures to name the days in the song.'
 },
 35:{
  names:['Plan','Yes / No','Fix it','Trace','Talk'],stepSkills:['RL','RL','RW','W','LS'],
  intro:['Read as Jon','Baca jadual cuti Jon dari Isnin hingga Ahad. Tunjuk hari dan aktiviti yang betul.'],
  gallery:funPlan.map(([w,m,p],i)=>[funLine(w,i),funBM[i]+' · '+m,p,funDays[i],funDays[i]]),
  practise:['Read and choose','Baca enam ayat sebagai Jon. Lihat gambar aktiviti sebenar bagi hari itu. Pilih Yes atau No.'],
  sets:[[0,0],[6,3],[2,2],[1,5],[3,1],[4,4]].map(([k,d])=>({...funSet(funLine(funPlan[k][0],d),k===d?'Yes':'No',k===d?'No':'Yes','Pada hari '+funBM[d]+', Jon '+funPlan[d][1]+'.',funPlan[d][2],funLine(funPlan[k][0],k)),tag:funDays[d]})),
  play:['Fix three days','Cari hari sebenar bagi tiga ayat yang salah. Bina ayat yang betul dan baca semula.'],
  build:[6,1,3].map(i=>({parts:['I',funPlan[i][0],'on',funDays[i]+'.'],extra:[funDays[({6:3,1:5,3:1})[i]]+'.'],pic:funPlan[i][2],voice:funLine(funPlan[i][0],i),hint:'Lihat jadual cuti. Hari '+funBM[i]+'.'})),
  trace:'watch piano ride chess homework football music Tuesday Friday Sunday',
  talk:['Jon’s holiday interview','A tanya mengikut hari. B jawab sebagai Jon. Lihat gambar jika perlu.'],
  roles:funPlan.map(([w,,pic],i)=>[funDays[i],pic,[funAsk(i),funLine(w,i)]]),
  exit:'Find the chess picture. Say which day Jon plays chess on holiday.',can:'I can check a statement and correct the day.'
 },
 36:{
  names:['Make','Choose','Diary','Trace','Share'],stepSkills:['LS','LR','WA','W','LS'],
  intro:['Make a paper diary','Sediakan tiga bahan. Kemudian ikut empat langkah untuk membuat diari sendiri.'],
  gallery:funMaterials.map(([w,m,p],i)=>[w,m,p,null,i<3?'You need · '+(i+1):'Step '+(i-2)]),
  practise:['What do we need?','Pilih bahan selepas mendengar namanya. Kemudian baca dan pilih arahan bagi setiap gambar.'],
  sets:funMaterials.map(([w,m,p],i,a)=>i<3?funPair(w,w,a[(i+1)%3][0],funPics(a),m+'.',['I need paper.','I need pencils.','I need coloured pencils.'][i]):funSet('What do we do first?',w,a[i===6?3:i+1][0],m,p,w,'Step '+(i-2)+' · ___')).map((q,i)=>i>3?{...q,voice:funMaterials[i][0],display:'Step '+(i-2)+' · ___'}:q),
  trace:'fold draw write colour talk paper pencil pencils diary Monday',
  talk:['Show your diary','Tunjuk gambar diari kamu. A tanya tentang hari yang dipilih. B baca ayat, kemudian tukar giliran.'],
  roles:funChainRoles,
  exit:'Show your own drawing. Read your sentence and point to the capital letters.',can:'I can make a diary entry and read it aloud.'
 },
 37:{
  names:['Look','Compare','Ask','Trace','Talk'],stepSkills:['RL','R','LS','W','LS'],
  intro:['Two timetables','Tekan hari untuk Jon atau Ming. Bandingkan ikon. Jadual di sini berbeza daripada jadual cuti di halaman 35.'],
  gallery:funSchedule,
  practise:['Find the right activity','Lihat nama, hari dan ikon. Pilih aktiviti murid itu. Seorang lagi membuat aktiviti yang berbeza.'],
  sets:funSchedule.map(([w,m,p,,tag],i)=>({...funSet(funDays[i%7],w,funSchedule[(i+7)%14][0],m+'. Lihat ikon di sebelah nama.',p,w,'What do you do?'),tag})),
  trace:'Jon Ming Monday Tuesday Friday book piano football yes no',
  talk:['Be Jon or Ming','A tanya sebagai rakan. B lihat jadual dan jawab sebagai Jon atau Ming.'],
  roles:[['Ming · Sat',1,5,'watch TV',true],['Jon · Sat',0,5,'watch TV',false],['Jon · Fri',0,4,'play hide-and-seek',true],['Ming · Fri',1,4,'play hide-and-seek',false],['Jon · Mon',0,0,'play football',true],['Ming · Tue',1,1,'read a book',false]].map(([label,k,i,v,ok])=>[label,funIcon(k,i),[funPupils[k]+', do you '+v+' on '+funDays[i]+'?',ok?funYes:funNo]]),
  exit:'Ask about the same day twice. Swap roles after the first answer.',can:'I can use a timetable to answer “Do you …?”'
 },
 38:{
  names:['Read','Who?','Chart','Trace','Act'],stepSkills:['RL','RS','RW','W','LS'],
  intro:['Read the speech bubbles','Baca soalan Cikgu Omar. Dengar jawapan empat orang murid dan kenal pasti hari sebenar mereka bermain.'],
  gallery:funSpeak.flatMap((q,i)=>[[q,i?'Adakah kamu bermain bola sepak setiap Selasa?':'Adakah kamu bermain catur setiap Isnin?',funClass,null,'Mr Omar'],...funRead38.slice(i*2,i*2+2).flatMap((r,j)=>[[r.reply,j?'Tidak.':'Ya.',r.pic,null,r.name],...(j?[[r.s,i?'Saya bermain bola sepak setiap Rabu.':'Saya bermain catur setiap Khamis.',r.pic,r.day,r.name]]:[])])]),
  practise:['Who says it?','Dengar atau baca jawapan. Pilih murid yang bercakap. Kemudian semak hari mereka bermain.'],
  sets:[...funRead38.map(({name,reply,pic},i)=>funSet(reply,name,funNames[i^1],'Lihat muka murid yang menjawab soalan.',pic,name,funGames[i>>1]+' · “'+reply+'”')),...funRead38.map(({q,name},i)=>funSet(q,name,funNames[i^1],'Cari hari '+funBM[funMatch[i]]+' dalam dialog.'))],
  trace:'Ana Rani Ming Jon chess football yes no Monday Thursday',
  talk:['Ask like Mr Omar','A jadi guru. B pilih watak dan beri jawapan. Selepas No, sebut hari yang betul.'],
  roles:funRead38.map(r=>[r.name,r.pic,[r.ask,r.reply,...(r.reply===funNo?[r.s]:[])],['A','B','B']]),
  exit:'Change the day in a question. Your partner must check the chart before answering.',can:'I can use a reply to fill in the names on a chart.'
 },
 39:{
  names:['Listen','When?','Point','Trace','Ask'],stepSkills:['LS','LR','LS','W','LS'],
  intro:['When do you play?','Dengar contoh soalan dan jawapan Ming. Kemudian cuba lima ayat latihan aplikasi. Sebut hari dengan bunyi s di hujung.'],
  gallery:[[funWhenQ('ride a bike'),'Bilakah kamu menunggang basikal?',[25,815,239,107,171],null,'Jon'],['On Tuesdays.','Setiap Selasa.',[25,922,239,80,171],'Tuesdays','Ming'],...funWhen.map(([v,m,p],i)=>[funRoutine[i],m+' setiap '+funBM[i],p,funDays[i]+'s','Practice · '+(i+1)])],
  practise:['Listen for the day','Dengar hari dalam setiap ayat latihan. Pilih jawapan. Kemudian cari nama hari bagi setiap singkatan.'],
  sets:[...funWhen.map(([v,m,p],i)=>({...funSet(funRoutine[i],funWhenA(i),funWhenA((i+2)%5),'Saya '+m+' setiap '+funBM[i]+'.',p),hidden:true})),...funDays.slice(0,5).map((s,i)=>funSet(s,s,funDays[(i+2)%5],'Hari '+funBM[i]+'.',null,s,s.slice(0,3)+' → ___'))],
  trace:'when books ride friends Monday Tuesday Wednesday Thursday Friday',
  talk:['Ask a friend','Mula dengan contoh. Kemudian tanya rakan tentang rutin sebenar. Hari lain juga boleh.'],
  roles:funWhen.map(([w,,p],i)=>[w,p,[funWhenQ(w),funWhenA(i)]]),
  exit:'Ask a friend a “When” question. Listen for the day and point to it.',can:'I can listen for an activity and a day.'
 },
 40:{
  names:['Chant','Letters','Swat','Trace','Mime'],stepSkills:['PLA','PR','LP','W','LS'],
  intro:['My Day · Sound it out','Buka Karaoke dan ikut rentak. Kemudian tekan setiap perkataan. Cari huruf merah dalam pasangan perkataan.'],
  gallery:funActions.map(([w,bm,p,r])=>[w,bm,p,r,'Find · '+r]),
  practise:['Which letters are missing?','Dengar perkataan dan pilih huruf yang hilang. Perhatikan ck pada hujung dua perkataan.'],
  sets:funActions.map(([w,bm,p,r],i)=>funSet(w,r,['u','a','a','e','p','b','k','c'][i],bm+'. Cari '+r+'.',p,w,w.replace(r,'___'))),
  play:['Word Swatter','Dengar dan tekan perkataan yang disebut. Cuba dua kad dahulu, kemudian empat dan lapan kad. Tukar giliran dengan rakan.'],
  trace:'get bed up run read rest pack lock wash bag door',
  talk:['Mime your day','A tanya. B buat aksi dan sebut ayat. Lakukan dua aksi pagi dan satu aksi malam.'],
  roles:['get up','wash','run','pack my bag','lock the door','read a book','rest'].map((v,i)=>[v,[[26,58,128,99,95],[26,457,215,71,76],funActions[3][2],funActions[6][2],funActions[7][2],funActions[4][2],funActions[5][2]][i],[i<5?'What do you do in the morning?':'What do you do at night?','I '+v+'.']]),
  exit:'Say two words that end in ck. Touch the letters that make the last sound.',can:'I can hear a word and find it on a card.'
 },
 41:{
  names:['Blend','Fill','Play','Trace','Read'],stepSkills:['PR','PW','PS','W','PS'],
  intro:['Blend the sounds','Cari nombor petak. Tunjuk setiap bahagian dan sebut bunyinya. Tekan kad untuk dengar perkataan penuh.'],
  gallery:funBoardWords.map(q=>[q.w,q.m,q.pic,q.red,'Square '+q.n]),
  practise:['Complete the board words','Dengar perkataan penuh. Lengkapkan satu bahagian. Jangan pisahkan oo, ea atau ck.'],
  sets:funBoardWords.map(({w,m,red,parts,n},i)=>({...funSet(w,red,['u','a','sh','ea','b','sh','a','i','oo','b','oo','e'][i],'Petak '+n+' · '+m+'. Cari '+red+'.',null,w,parts.map(k=>k===red?'___':k).join(' – ')),tag:'Square '+n})),
  trace:funBoardWords.map(q=>q.w).join(' '),
  talk:['My turn, your turn','A tunjuk kumpulan huruf dan bunyikan satu demi satu. B cantumkan bunyi dan sebut perkataan. Tukar giliran.'],
  roles:funBoardWords.map(({n,pic,w})=>['#'+n,pic,['Which word?',w]]),
  exit:'Find door, read and back. Point to oo, ea and ck before saying each word.',can:'I can blend the sounds in a board word.'
 },
 42:{
  names:['Read','Toys','Sort','Trace','Talk'],stepSkills:['RL','LR','RS','W','LS'],
  intro:['Playtime · Let’s look back','Baca tentang mainan dan congkak. Dengar enam kata sifat, kemudian cari contoh dalam gambar.'],
  gallery:[['We play with kites, trains, robots and dolls.','Kami bermain dengan layang-layang, kereta api, robot dan anak patung.',[27,104,144,372,113],null,'Our favourite toys'],
   ...['We also play congkak.','Congkak is a traditional Malaysian game.','We drop seeds or marbles into the holes.'].map((s,i)=>[s,['Kami juga bermain congkak.','Congkak ialah permainan tradisional Malaysia.','Kami memasukkan biji atau guli ke dalam lubang.'][i],funToys[4][2],null,'Congkak']),
   ...funPairs.map(([v,m,p,n],i)=>[(i===3?'an ':'a ')+v+' '+n,m,funCompared[i>>1],v,'Pair '+(1+(i>>1))])],
  practise:['Listen and choose','Pilih gambar mainan. Kemudian jawab soalan tentang congkak dan bandingkan gambar yang bersebelahan.'],
  sets:[...funToys.map(([w,m],i)=>funPair(w,w,funToys[(i+1)%5][0],funPics(funToys),m+'.',toyAnswer(w))),
   funSet('What do we put in the holes?','Seeds or marbles.','Toys.','Masukkan biji atau guli ke dalam lubang.',funToys[4][2]),
   ...[1,2,5,0,3,4].map(i=>{const [w,m]=funPairs[i];return {...funSet('Which one is '+w+'?',i%2?'B':'A',i%2?'A':'B','Cari yang '+m+'.',funCompared[i>>1],(i===3?'an ':'a ')+w+' '+funPairs[i][3]),ab:true}})],
  play:['Colour detectives','Dengar nama warna. Tekan tompokan yang betul, sebut warnanya dan cari objek yang sewarna di kelas.'],
  trace:'kite train robot doll congkak big small long short new old red blue',
  talk:['Tell me about your toy','A tanya. B pilih mainan dan jawab. Untuk congkak, terangkan apa yang dimasukkan ke dalam lubang.'],
  roles:funToys.map(([w,,p],i)=>[w,p,i===4?['What do we put in the holes?','Seeds or marbles.']:['What’s your favourite toy?',toyFav(w)]]),
  exit:'Use a colour and a size to describe a toy. Let a friend guess which one.',can:'I can describe toys and talk about congkak.'
 },
 43:{
  names:['Week','Next','Chain','Trace','Talk'],stepSkills:['LS','R','LS','W','LS'],
  intro:['Seven days in a week','Ikut arah garisan dalam buku. Sebut aktiviti bagi setiap hari. Bandingkan hari ini dan esok menggunakan kalendar kelas.'],
  gallery:funChain.map(([w,m,p],i)=>[funLine(w,i),funBM[i]+' · '+m,p,funDays[i],funDays[i]]),
  practise:['Today and tomorrow','Gunakan hari contoh. Pilih hari selepasnya. Kemudian lihat gambar dan cari aktiviti yang sesuai.'],
  sets:[funSet('How many days are there in a week?','seven','five','Kira dari Isnin hingga Ahad.',null,'Seven days.'),
   ...funDays.map((d,i)=>funSet('What day is tomorrow?',funDays[(i+1)%7],funDays[(i+6)%7],'Selepas '+funBM[i]+' ialah '+funBM[(i+1)%7]+'.',null,funDays[(i+1)%7],'Today is '+d+'. Tomorrow is ___.')),
   ...[1,2,3,5].map(i=>funSet(funAsk(i),funChain[i][0],funChain[(i+2)%7][0],funBM[i]+' · '+funChain[i][1],funChain[i][2],funLine(funChain[i][0],i)))],
  play:['Weekly Activity Chain','Ikut giliran dari Isnin hingga Ahad. Pilih aktiviti yang betul, sebut ayat penuh dan serahkan giliran kepada rakan.'],
  trace:'draw sing read week today tomorrow Monday Tuesday Wednesday Thursday Friday Saturday Sunday',
  talk:['Pass the day','A tanya tentang satu hari. B jawab, kemudian tanya murid seterusnya tentang hari berikutnya.'],
  roles:funChainRoles,
  exit:'Look at the class calendar. Say what day it is today, then name tomorrow.',can:'I can follow a weekly activity chain and name the next day.'
 }
};
for(const [id,b] of Object.entries(funLessons)){
 const guide=u1Guide[id];
 classBook[id]={title:guide.title,skills:guide.skills,...b,trace:b.trace.split(' ')};
 pages[id].class=['model','practice','game','trace','dialogue'].map(type=>({type}))
}
