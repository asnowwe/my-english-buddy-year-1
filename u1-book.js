'use strict';
// The picture coordinates are measured in a 1200-wide rendering of the textbook spread.
// Sound tiles contain an English model, a short Malay gloss and an optional region to spotlight.
const oneABC=[...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'], oneSmall=oneABC.map(c=>c.toLowerCase());
const oneNames=['Ana','Ming','Jon','Rani'],oneColours=['red','white','blue','yellow'];
const oneNums='one two three four five six seven eight nine ten'.split(' ');
const u1SoundGroups=[['sit','see','sun','school'],['ant','apple','arm'],['talk','tall','two','teacher'],['pen','pink','purple','paper']];
const u1Counts=[
 ['pencils','pensel',[[930,574],[865,614],[795,653],[962,649],[911,670],[760,710],[835,734]]],
 ['books','buku',[[692,611],[729,638],[934,653],[686,695],[782,691],[858,704],[797,730]]],
 ['clocks','jam dinding',[[685,449]]],
 ['whiteboards','papan putih',[[869,445],[685,489],[839,527],[947,549],[746,601],[828,661],[729,673],[943,689],[943,725],[692,731]]],
 ['school bags','beg sekolah',[[772,453],[754,503],[682,535]]]
];
const u1People={Ana:[7,157,211,75,83],Ming:[7,253,197,85,89],Jon:[7,358,193,78,92],Rani:[7,451,193,88,92],'Mr Omar':[7,55,155,82,90]};
const u1Scenes={sun:[10,957,252,168,164],apple:[10,664,374,161,154],teachers:[10,982,480,162,166],'purple pen':[10,662,604,170,170]};
const u1ColourBM=['merah','putih','biru','kuning'];
const classBook={
 1:{
  title:'Hello, Friends!',skills:'LS',names:['Say hello','Reply','Chant','Trace','Talk'],
  intro:['Listen and wave!','Tekan watak atau ayat. Lambai dan ikut sebut empat sapaan.'],
  clip:[6,0,0,1200,820],lines:[
   ['Good morning, class!','Selamat pagi, semua!',282,339],
   ['Good morning, Mr Omar!','Selamat pagi, Cikgu Omar!',751,549],
   ['Hi, Mr Omar!','Hai, Cikgu Omar!',959,573],
   ['Hello, Mr Omar!','Helo, Cikgu Omar!',857,666]],
  practise:['What can you say?','Dengar dan pilih jawapan yang sesuai. Kemudian sebut.'],
  sets:[
   ['Good morning, class!','Good morning, Mr Omar!','Good night!','Lihat cahaya di luar tingkap. Kelas baru bermula.','Mr Omar'],
   ['How are you?','I am fine.','I’m seven.','Ceritakan keadaan diri, bukan umur.','Ana'],
   ['Nice to meet you.','Nice to meet you, too.','I’m six.','Ulang ungkapan itu dan tambah too di hujung.','Rani'],
   ['Hi!','Hello!','Goodbye!','Kamu baru berjumpa. Lambai untuk menyapa.','Ming']],
  play:['Clap and chant','Tekan setiap baris mengikut urutan di buku. Tepuk tangan dan sebut semula.'],
  chant:['Hi, hello! Hi, hello!','Good morning.','Hi, hello! Hi, hello!','Good morning.','Nice to meet you.','How are you?','I am fine.','Thank you.'],
  trace:['Hi','Hello','good','morning','fine','thank','you'],
  talk:['Greet a friend','Berpasangan. A menyapa dan bertanya khabar. B menjawab. Tukar giliran.',['Good morning!','Hello!','How are you?','I am fine.','Thank you.']],
  exit:'Greet your teacher. Ask a friend how they are.',can:'I can greet a friend.'
 },
 2:{
  title:'Let’s Be Friends',skills:'RS',names:['Meet','Who?','Names','Trace','Greet'],
  intro:['Meet the class','Tekan setiap watak. Ulang ayat mereka. Tunjuk huruf besar pada setiap nama.'],
  clip:[7,21,80,558,307],lines:[['I’m Mr Omar. What’s your name?','Saya Cikgu Omar. Siapa nama kamu?',93,267],...oneNames.map((n,i)=>['I’m '+n+'.','Nama saya '+n+'.',194+i*100,287])],
  practise:['Who is speaking?','Dengar nama dan pilih wajah. Tekan Show name jika perlu.'],
  sets:oneNames.map((s,i)=>['I’m '+s+'.',s,oneNames[(i+2)%4],['Cari murid bertudung putih.','Cari murid berkaca mata.','Cari budak lelaki yang melambai dengan satu tangan.','Cari murid yang mengangkat kedua-dua tangan di sebelah kanan.'][i]]),
  play:['Start with a capital','Pilih huruf besar untuk melengkapkan nama murid. Sebut namanya.'],
  trace:['Ana','Ming','Jon','Rani','Omar','name'],
  talk:['The greetings game','Pilih peranan Rani atau Ana. A memulakan perbualan dan B memperkenalkan diri. Tukar peranan dan cuba guna nama panggilan sendiri.',['Hello, I’m Rani. What’s your name?','Hi, Rani. I’m Ana. Nice to meet you.','Nice to meet you, too.']],
  exit:'Ask your friend’s name. Introduce yourself.',can:'I can say my name.'
 },
 3:{
  title:'Look and Count',skills:'LSW',names:['Count','Numbers','I spy','Trace','Ask'],
  intro:['Count the cats','Mulakan di kiri atas. Tekan setiap kucing dari 1 hingga 10 sambil mengira.'],
  clip:[7,650,83,520,288],lines:oneNums.map((w,i)=>[w,['satu','dua','tiga','empat','lima','enam','tujuh','lapan','sembilan','sepuluh'][i],716+i%5*97,i<5?149:291]),
  practise:['Listen and find the number','Dengar nombor dan pilih angka yang sepadan. Cuba kesemua sepuluh nombor.'],
  sets:[2,5,1,4,3,7,10,6,9,8].map(n=>[oneNums[n-1],''+n,''+(n===10?9:n+1),'Kira dari satu hingga '+oneNums[n-1]+'.']),
  play:['How many can you find?','Tekan setiap objek yang diminta sekali sahaja. Kira dengan kuat dan pilih jumlahnya.'],
  trace:['1','2','3','4','5','6','7','8','9','10',...oneNums],
  talk:['Ask and count','A bertanya tentang objek dalam gambar bawah. B mengira dan menjawab. Tukar peranan.',['How many school bags?','Three.','How many whiteboards?','Ten.']],
  exit:'Cover the answers. Count the books and school bags.',can:'I can count to ten.'
 },
 4:{
  title:'How Old Are You?',skills:'LSW',names:['Listen','Ages','My age','Write','Act'],
  intro:['On the swings','Tekan Ming dan Rani. Dengar perbualan dan angkat jari mengikut umur mereka.'],
  clip:[8,44,106,496,342],lines:[['I’m six. How old are you, Rani?','Saya enam tahun. Berapa umur kamu, Rani?',145,316],['I’m seven, Ming.','Saya tujuh tahun, Ming.',235,316]],
  practise:['Which age?','Dengar ayat. Pilih umur yang kamu dengar.'],
  sets:[6,7,5,8,9,10].map((n,i)=>['I’m '+oneNums[n-1]+'.',''+n,''+(n===10?8:n+1),'Dengar perkataan selepas I’m. Kira dengan jari.',i<2?['Ming','Rani'][i]:'']),
  play:['My birthday cake','Pilih umur sendiri atau umur watak. Letak lilin pada kek mengikut umur.'],
  trace:['6','7','six','seven','eight','old','age','nine','ten','five'],
  talk:['Ask a friend','A bertanya nama dan umur. B menjawab mengikut kad watak. Kemudian tukar peranan.',['What’s your name?','I’m Rani.','How old are you?','I’m seven.']],
  exit:'Ask a friend their age. Write your own age.',can:'I can ask and say my age.'
 },
 5:{
  title:'Fun Colours',skills:'RLS',names:['Colours','Friends','I Spy','Trace','Talk'],
  intro:['Read and point','Tekan setiap watak. Sebut warna yang disukai. Kemudian tunjuk warna itu dalam kelas.'],
  clip:[8,655,105,503,344],lines:oneColours.map((w,i)=>['I like '+w+'.',['Rani','Ming','Ana','Jon'][i]+' suka warna '+u1ColourBM[i]+'.',[833,976,791,1027][i],[231,231,334,334][i]]),
  practise:['What colour do they like?','Rujuk halaman 5. Padankan setiap murid dengan warna kegemaran mereka.'],
  sets:['Rani','Ming','Ana','Jon'].map((s,i)=>[s,oneColours[i],oneColours[(i+2)%4],'Lihat warna di bawah kaki '+s+' pada permainan putar.',s]),
  play:['I spy something…','Dengar dan cari warna yang disebut. Kemudian tunjuk benda berwarna sama di dalam kelas.'],
  trace:oneColours,
  talk:['My favourite colour','Pilih warna dan sebut ayat kamu. Tanya rakan pula.',['What colour do you like?','I like blue.','What about you?','I like yellow.']],
  exit:'Point to something yellow. Say your favourite colour.',can:'I can name four colours.'
 },
 6:{
  title:'Colourful ABCs',skills:'LRW',names:['A–Z','Listen','Missing','Trace','Lead'],
  intro:['Read the capital letters','Tekan huruf untuk mendengar namanya. Sebut satu kumpulan huruf pada satu masa.'],
  clip:[9,36,451,516,247],groups:['ABCDEFG','HIJKLMN','OPQRSTU','VWXYZ'],
  practise:['Which letter did you hear?','Dengar dan pilih huruf besar. Tunjuk huruf yang sama dalam buku.'],
  sets:['M','A','Z','G','T','D','W','P'].map((x,i)=>[x,x,'NVSCIFUB'[i],'Sebut huruf pada carta satu demi satu hingga kamu dengar nama yang sama.']),
  play:['Find the missing capital','Baca setiap kumpulan huruf. Pilih huruf besar yang hilang.'],
  trace:oneABC,
  talk:['Lead the class','A menyebut satu huruf. B menunjuk dan menyebut huruf selepasnya. Pilih pasangan huruf lain untuk bertukar peranan.',['A','B','G','H']],
  exit:'Point to M, A, Z, G and T. Finish X, Y, …',can:'I can read capital letters.'
 },
 7:{
  title:'Before and After',skills:'RLS',names:['a–z','Next to','Pairs','Trace','Ask'],
  intro:['Say and point','Tekan huruf kecil dan sebut namanya. Ikut setiap baris seperti dalam buku.'],
  clip:[9,649,118,503,407],groups:['abcdef','ghijkl','mnopq','rstuvw','xyz'],
  practise:['Before or after?','Before bermaksud sebelum. After bermaksud selepas. Gunakan carta jika perlu.'],
  sets:[['after','b'],['before','s'],['before','p'],['after','u'],['after','f'],['before','r'],['after','y'],['before','b']].map(([dir,v])=>{
   let k=oneSmall.indexOf(v),j=dir==='after'?1:-1;
   return ['What comes '+dir+' '+v+'?',oneSmall[k+j],oneSmall[k-j],dir==='after'?'Gerak satu huruf ke hadapan mengikut susunan abjad.':'Undur satu huruf mengikut susunan abjad.',v]
  }),
  play:['Big and small','Padankan huruf besar dengan huruf kecil. Perhatikan arah bulatan dan garis tegak.'],
  trace:oneSmall,
  talk:['Take turns','Tanya rakan huruf selepas b dan sebelum s. Cuba soalan lain menggunakan carta.',['What comes after b?','c','What comes before s?','r']],
  exit:'Say the letters just before and after p.',can:'I can find the next letter.'
 },
 8:{
  title:'My Name Card',skills:'RSW',names:['Read','About Jon','My card','Trace','Say it'],
  intro:['Read with Jon','Tekan dan baca keempat-empat ayat. Tunjuk nama, umur dan warna kegemaran Jon.'],
  clip:[10,24,49,497,408],lines:[['Hello, friends!','Hai, kawan-kawan!',412,165],['I’m Jon.','Nama saya Jon.',138,164],['I’m seven.','Saya tujuh tahun.',139,189],['I like yellow.','Saya suka warna kuning.',134,212]],
  practise:['Complete Jon’s card','Lihat gambar Jon dan lengkapkan kad dengan tiga maklumat.'],
  sets:[['My name is …','Jon','Ming','Lihat tanda nama pada baju.','Jon'],['I’m … years old.','seven','six','Dengar ayat selepas nama Jon.','Jon'],['I like …','yellow','blue','Cari perkataan warna di baris terakhir.','Jon']],
  play:['Make your name card','Guna nama panggilan atau pilih satu watak. Lengkapkan kad dan baca kepada rakan.'],
  trace:['Jon','name','age','colour','seven','yellow'],
  talk:['Show and tell','Tunjukkan kad. Baca tiga maklumat kepada rakan. Jika belum buat kad, cuba contoh Jon.',['Hello, friends!','I’m Jon.','I’m seven.','I like yellow.']],
  exit:'Say your name, your age and a colour you like.',can:'I can introduce myself.'
 },
 9:{
  title:'First Sounds · s, a, t, p',skills:'PLR',names:['Listen','Sort','Read','Trace','Say it'],
  intro:['Read the word groups','Tekan satu perkataan daripada setiap kumpulan. Dengar bunyi di awal perkataan.'],
  clip:[10,635,87,531,167],groups:u1SoundGroups,
  practise:['Which letter comes first?','Dengar perkataan dan pilih huruf pertamanya. Tekan Show word untuk melihat ejaan.'],
  sets:['paper','see','two','apple','sit','ant','tall','pink','sun','talk','pen','teacher','school','purple','arm'].map((w,i)=>[w,w[0],{s:'p',a:'t',t:'s',p:'a'}[w[0]],w==='arm'?'Lihat huruf pertama. Bunyi awal arm berbeza daripada apple.':'Dengar sekali lagi. Bandingkan dengan '+['sun','apple','teacher','pen']['satp'.indexOf(w[0])]+'.']),
  play:['Read the picture sentences','Tekan pembesar suara. Pilih perkataan yang melengkapkan ayat. Baca ayat penuh.'],
  trace:['s','a','t','p','sun','ant','talk','pen','apple','sit','see','tall','pink','arm'],
  talk:['Read with a partner','Pilih gambar. A membaca ayat. B menyebut perkataan sasaran. Tukar peranan dan pilih gambar lain.',['Jon sees the sun.','sun','Ana has an apple.','apple']],
  exit:'Say a word that starts with each letter. Read a sentence.',can:'I can find the first letter.'
 }
};
const u1Read=[['Jon sees the sun.','sun','pen'],['Ana has an apple.','apple','arm'],['Rani talks to the teachers.','teachers','cats'],['Ming has a purple pen.','purple pen','red pen']];
for(const [id,b] of Object.entries(classBook)){
 pages[id].class=['model','practice','game','trace','dialogue'].map(type=>({type}));
}
