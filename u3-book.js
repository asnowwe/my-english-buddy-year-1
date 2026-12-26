'use strict';
// Textbook pictures use the same 1200-wide spread coordinates as the Class reader.
const toyShop=[
 ['kite','layang-layang',56,220,[18,293,624,101,118],'Cari mainan yang terbang dengan tali.'],
 ['train','kereta api',280,503,[18,421,640,112,80],'Cari mainan di atas landasan.'],
 ['boat','bot',130,566,[17,109,527,105,92],'Cari mainan yang terapung di atas air.'],
 ['bike','basikal',192,739,[17,79,622,233,191],'Cari dua roda dan hendal.'],
 ['top','gasing',310,714,[17,267,685,73,75],'Cari gasing di sebelah roda basikal.'],
 ['plane','kapal terbang',795,67,[17,700,1,217,126],'Cari sayap di atas rak robot.'],
 ['robot','robot',1075,222,[17,1024,125,99,173],'Cari mainan biru di atas rak.'],
 ['doll','anak patung',1048,555,[17,1026,456,69,145],'Cari anak patung kecil di depan beruang.'],
 ['teddy bear','beruang mainan',1095,408,[17,1009,334,132,136],'Cari mainan lembut bertelinga bulat.'],
 ['congkak','congkak',922,683,[18,138,626,143,76],'Cari papan berlubang di sebelah kanan.']
];
const toyByName=Object.fromEntries(toyShop.map(r=>[r[0],r[4]]));
const toyPage24={...toyByName,robot:[18,48,620,85,104]};
const toyAnswer=w=>'It’s a '+w+'.',toyAsk='What’s this?',toyFav=w=>'My favourite toy is a '+w+'.';
const toyPicSet=(items,index,other,voice,model)=>({voice:voice||items[index][0],hidden:true,answer:items[index][0],other:items[other][0],pics:Object.fromEntries(items.map(r=>[r[0],r[4]])),hint:items[index][5],model:model||items[index][0]});
function toyPointPage(n){
 const left=n===22,items=left?toyShop.slice(0,5):toyShop.slice(5);
 return {
  names:['Point','Find',left?'Act':'Count','Trace','Ask'],stepSkills:['LS','L','LA','W','LS'],
  intro:[left?'Point to five toys':'Look on the shelves',left?'Tekan setiap mainan dan ikut sebut. Tunjuk layang-layang dan kereta api sambil beraksi.':'Tekan lima mainan. Sebut nama dan tunjuk mana yang boleh dipeluk.'],
  clip:left?[17,0,128,492,684]:[17,647,0,551,810],lines:items.map(r=>r.slice(0,4)),items,
  practise:['Listen and find','Dengar nama mainan. Pilih gambar yang sepadan. Tekan Show words jika perlu.'],
  sets:items.map((r,i)=>toyPicSet(items,i,(i+2)%5,r[0],toyAnswer(r[0]))),
  play:left?['Which toy?','Dengar nama mainan dan tekan nombor pada gambar. Kemudian buat aksi layang-layang dan kereta api.']:['Chant and count','Pilih dua mainan mengikut aksi. Kemudian letak satu biji dalam setiap lubang sambil mengira.'],
  trace:left?'kite train boat bike top toy toys':'plane robot doll teddy bear congkak toy one two three',
  talk:['What’s this?','A tunjuk gambar dan tanya. B jawab dan buat aksi. Tukar giliran. Tekan Karaoke untuk mengikut rentak Fun Toys.'],
  roles:items.map(([w,bm,x,y,p])=>[w,p,[toyAsk,toyAnswer(w)]]),
  exit:left?'Name three toys. Mime flying a kite or riding a train.':'Name three toys. Hug a pretend doll, then count three seeds.',
  can:left?'I can point to and name toys.':'I can name toys and count to three.'
 }
}
const toyChildren=[
 ['Rani','congkak',[18,49,386,89,170]],['Ming','robot',[18,171,385,97,80]],['Ana','train',[18,309,385,86,169]],['Jon','kite',[18,442,382,97,85]]
];
const toyWords=[
 ['girl','budak perempuan',[18,647,340,82,116],['g','ir','l'],0,'k'],
 ['box','kotak',[18,893,344,116,112],['b','o','x'],1,'a'],
 ['car','kereta',[18,693,473,136,91],['c','a','r'],0,'g'],
 ['key','kunci',[18,971,476,106,137],['k','ey'],0,'c'],
 ['blocks','blok mainan',[18,813,610,138,98],['b','l','o','ck','s'],3,'k']
];
const toyBoxPic=[18,686,131,177,176];
const toyPairs=[
 ['a new robot','robot baharu',[19,65,90,85,102],'new'],
 ['an old robot','robot lama',[19,188,84,84,108],'old'],
 ['a big ball','bola besar',[19,305,93,106,99],'big'],
 ['a small ball','bola kecil',[19,435,94,104,98],'small'],
 ['a beautiful doll','anak patung yang cantik',[19,71,246,70,111],'beautiful'],
 ['an ugly doll','anak patung yang hodoh',[19,186,253,79,105],'ugly'],
 ['a long congkak','papan congkak panjang',[19,282,286,152,66],'long'],
 ['a short congkak','papan congkak pendek',[19,437,282,151,66],'short']
];
const toyPast=[19,46,523,229,145];
const toyRead26=['I’ve got many toys.','I’ve got a long congkak.','I’ve got a short congkak too.','I’ve got a beautiful doll.','I’ve got an ugly doll too.'];
const toyPaint=[
 ['pink','merah jambu',[19,654,96,94,51]],['green','hijau',[19,752,96,94,51]],['orange','jingga',[19,853,96,101,51]],['black','hitam',[19,960,97,101,50]],['purple','ungu',[19,1063,96,109,51]]
];
const toyColourRows=[
 ['blue','car','kereta biru',[19,674,228,98,56]],['yellow','car','kereta kuning',[19,806,227,89,57]],
 ['white','robot','robot putih',[19,945,193,66,92]],['green','robot','robot hijau',[19,1072,193,63,92]],
 ['purple','train','kereta api ungu',[19,654,397,143,55]],['red','train','kereta api merah',[19,810,396,91,54]],
 ['orange','doll','anak patung jingga',[19,946,359,83,98]],['pink','doll','anak patung merah jambu',[19,1075,361,64,95]]
].map(([colour,w,bm,pic])=>{
 const article=colour==='orange'?'an':'a',label=article+' '+colour+' '+w;
 return {colour,w,bm,pic,article,label,voice:'It’s '+label+'.'}
});
const toyScenes=[[83,166,203,131],[320,206,232,159],[82,381,218,154],[303,550,208,153],[693,58,214,169],[923,142,232,136]].map(p=>[20,...p]);
const toyStory=[
 ['Hey, there’s a new toy shop.','Ada kedai mainan baharu.',0],['Let’s go.','Mari kita pergi.',0],
 ['Look! A blue plane.','Lihat! Kapal terbang biru.',1],['It’s a big boat.','Bot itu besar.',2],
 ['We don’t have much money.','Duit kita tidak banyak.',3],['Let’s save our money.','Mari kita simpan duit.',3],
 ['Three weeks later …','Tiga minggu kemudian …',4],['Yay!','Hore!',5],['New toys for us.','Mainan baharu untuk kita.',5]
].map(([s,m,k])=>[s,m,toyScenes[k],null,'Picture '+(k+1)]);
const toyProof=[
 ['they are at the toy shop.',true,'They are at the toy shop.','Cari mainan di tingkap kedai.'],
 ['the plane is blue.',true,'The plane is blue.','Lihat warna kapal terbang yang ditunjukkan.'],
 ['the boat is small.',false,'The boat is big.','Bandingkan saiz bot dengan tangan Ming.'],
 ['Ming is happy.',false,'Ming is sad.','Perhatikan wajah Ming semasa membuka dompet.'],
 ['they have money.',true,'They have money.','Lihat wang di tangan mereka.'],
 ['they buy new toys.',true,'They buy new toys.','Lihat mainan yang dibawa keluar dari kedai.']
];
const toyWishes=[
 ['doll',[20,676,651,66,114],'I can hug it.'],['car',[20,761,669,135,80],'I can push it.'],
 ['robot',[20,913,653,81,112],'I can make it walk.'],['ball',[20,1008,664,93,97],'I can roll it.']
].map(([w,pic,why])=>({w,pic,why,want:'I want a '+w+'.'}));
const toyClass=[
 ['Ana','boat','bot',[21,99,306,76,78],[21,293,312,80,63]],
 ['Rani','robot','robot',[21,98,392,79,78],[21,303,393,52,68]],
 ['Ming','ball','bola',[21,97,482,80,80],[21,304,490,60,60]],
 ['Jon','congkak','congkak',[21,97,563,80,82],[21,281,583,116,46]]
];
const toyTeacher=[21,434,200,75,75];
const toyClues=[
 ['toy','plane','a plane','kapal terbang','Ana',[21,960,227,79,51],'robot'],
 ['colour','red','red','merah','Rani',[21,962,383,78,40],'blue'],
 ['number','seven','seven','tujuh','Jon',[21,986,517,37,48],'six']
].map(([key,answer,full,bm,speaker,pic,other])=>({key,answer,bm,speaker,pic,other,ask:'What’s his favourite '+key+'?',tell:'His favourite '+key+' is '+full+'.'}));
const toyChoice=[21,792,690,280,53],toyWinner=[21,984,691,76,52];
const unitThreeLessons={
 22:toyPointPage(22),23:toyPointPage(23),
 24:{
  names:['Listen','Who?','Match','Trace','Talk'],stepSkills:['LS','LR','LS','W','LS'],
  intro:['My favourite toy','Dengar dua contoh di atas halaman. Kemudian ikut sebut ayat empat orang murid di bawah.'],
  gallery:[[toyFav('train'),'Saya paling suka kereta api.',[18,39,101,107,158],null,'Boy'],['What about you?','Kamu pula?',[18,39,101,107,158],null,'Boy'],[toyFav('teddy bear'),'Saya paling suka beruang mainan.',[18,445,105,98,153],null,'Girl'],
   ...toyChildren.map(([name,w,pic])=>[toyFav(w),'Pilihan '+name+' ialah '+toyShop.find(r=>r[0]===w)[1]+'.',pic,null,name])],
  practise:['Listen for the favourite','Lihat siapa yang bercakap dan dengar ayatnya. Pilih gambar mainan kegemarannya.'],
  sets:[['Boy','train',[18,48,103,85,72]],['Girl','teddy bear',[18,453,104,80,61]],...toyChildren].map(([name,w,pic],i)=>({voice:toyFav(w),answer:w,other:['boat','robot','kite','doll','top','bike'][i],pic,tag:name,hidden:true,pics:toyPage24,hint:toyShop.find(r=>r[0]===w)[5]})),
  play:['Match each child to a toy','Tekan seorang murid dan dengar ayatnya. Pilih gambar di bawah. Padankan keempat-empat murid.'],
  trace:'toy train teddy bear robot kite congkak my favourite',
  talk:['What about you?','A sebut mainan kegemaran dan tanya B. B jawab. Tukar giliran dan berikan jawapan sendiri.'],
  roles:['train','teddy bear','congkak','robot','kite'].map((w,i,list)=>[w,toyPage24[w],[toyFav(w),'What about you?',toyFav(list[(i+1)%list.length])],['A','A','B']]),
  exit:'Share your favourite toy. Invite a friend to answer.',can:'I can ask a friend about a favourite toy.'
 },
 25:{
  names:['Read','Sounds','Build','Trace','Share'],stepSkills:['LR','PR','PW','W','RS'],
  intro:['Inside the toy box','Baca bersama-sama. Tekan setiap ayat. Tunjuk kereta, layang-layang, blok dan kunci dalam gambar.'],
  gallery:[['I’m a girl.','Saya seorang budak perempuan.',toyWords[0][2]],['I’ve got a toy car and a kite.','Saya ada kereta mainan dan layang-layang.',toyBoxPic],['I’ve got a box of blocks.','Saya ada sekotak blok.',toyWords[4][2]],['I’ve got a key for my box.','Saya ada kunci untuk kotak saya.',toyWords[3][2]],['I put my toys in a big box.','Saya simpan mainan di dalam kotak besar.',toyBoxPic],['I love my toys.','Saya sayang mainan saya.',toyBoxPic]],
  practise:['Find the missing part','Dengar dan lengkapkan perkataan. Bandingkan bunyi c dalam car, k dalam key dan ck dalam blocks. Kemudian jawab dua soalan bacaan.'],
  sets:[...toyWords.map(([w,bm,pic,parts,k,other])=>({voice:w,answer:parts[k],other,display:parts.map((v,j)=>j===k?'___':v).join(' '),pic,model:w,hint:'Lihat bahagian merah pada halaman 25. '+w+' bermaksud '+bm+'.'})),
   {voice:'What’s in the box?',answer:'blocks',other:'train',pic:toyBoxPic,hint:'Cari blok berwarna-warni.'},
   {voice:'What is the key for?',answer:'box',other:'car',pic:toyBoxPic,model:'I’ve got a key for my box.',hint:'Lihat lubang kunci di depan kotak.'}],
  play:['Build the picture words','Tekan bahagian perkataan dari kiri ke kanan. Kekalkan ck sebagai satu kad. Baca semula perkataan lengkap.'],
  build:toyWords.map(([w,bm,pic,parts,k])=>({voice:w,parts,pic,join:'',red:k,hint:'Bina perkataan untuk '+bm+'.'})),
  trace:'girl box car key blocks toy kite big toys',
  talk:['What’s in the box?','A tanya dan B jawab. Tunjuk benda yang disebut. Seterusnya tutup gambar dan cuba jawab.'],
  roles:[['Toys',toyBoxPic,['What’s in the box?','I’ve got a toy car and a kite.']],['Blocks',toyWords[4][2],['What’s in the box?','I’ve got a box of blocks.']],['Key',toyWords[3][2],['What is the key for?','I’ve got a key for my box.']]],
  exit:'Read car, key and blocks. Point to the letters that make the /k/ sound.',can:'I can read words with c, k and ck.'
 },
 26:{
  names:['Look','Read','Pairs','Trace','Say'],stepSkills:['LR','LR','RS','W','RS'],
  intro:['Look for opposites','Dengar dua perkataan yang berlawanan bagi setiap pasangan. Gunakan beautiful dan ugly untuk patung dalam buku sahaja.'],
  gallery:toyPairs.map(([label,bm,pic,adj],i)=>[label,bm,pic,adj,'Pair '+(1+Math.floor(i/2))]),
  practise:['Read and choose','Bandingkan dua gambar, kemudian lengkapkan ayat bacaan. Pilih a atau an mengikut bunyi awal perkataan seterusnya.'],
  sets:[...toyPairs.map(([label,bm,pic,adj],i)=>({voice:label,hidden:true,answer:label,other:toyPairs[i^1][0],pics:Object.fromEntries(toyPairs.map(r=>[r[0],r[2]])),hint:'Cari '+bm+'.',sizes:true})),
   ...[6,7,4,5].map((k,i)=>({voice:toyRead26[i+1],display:toyRead26[i+1].replace(/ (an?) /,' ___ '),answer:toyPairs[k][0].split(' ')[0],other:k===5?'a':'an',pic:toyPairs[k][2],model:toyRead26[i+1],hint:k===5?'Ugly bermula dengan bunyi vokal. Gunakan an.':'Perkataan berikut bermula dengan bunyi konsonan. Gunakan a.'}))],
  play:['Find the opposite','Lihat gambar dan pilih mainan yang sama jenis tetapi berlawanan sifat. Sebut kedua-dua frasa.'],
  game:toyPairs.map(([voice,bm,pic],i)=>({voice,pic,display:voice+'  →  ?',answer:toyPairs[i^1][0],other:voice,hint:'Cari '+toyPairs[i^1][1]+'.'})),
  trace:'new old big small long short doll ball robot beautiful ugly',
  talk:['Read the whole passage','Pilih baris mengikut urutan. A baca ayat. B tunjuk mainan dan sebut frasa yang sepadan. Tukar giliran.'],
  roles:toyRead26.map((s,i)=>['Line '+(i+1),i?toyPairs[[6,7,4,5][i-1]][2]:toyPast,i?[s,toyPairs[[6,7,4,5][i-1]][0]]:[s,'What can you see?']]),
  exit:'Point to a new toy and an old toy. Say both phrases.',can:'I can use a describing word before a toy.'
 },
 27:{
  names:['Paint','Read','Build','Trace','Ask'],stepSkills:['LR','LR','RW','W','LS'],
  intro:['Five new colours','Dengar nama warna dan tunjuk objek di sekeliling yang sewarna. Cari warna yang tidak digunakan pada lapan label mainan.'],
  gallery:toyPaint.map(([w,m,p])=>[w,m,p,null,'Colour']),
  practise:['Colour and toy','Lihat lapan mainan. Pilih label mengikut warna. Ingat warna kelima-lima tompokan cat untuk soalan terakhir.'],
  sets:[...toyColourRows.map((r,i)=>({voice:toyAsk,tag:'Toy '+(i+1),pic:r.pic,answer:r.label,other:toyColourRows[i^1].label,model:r.voice,hint:'Cari frasa untuk '+r.bm+'.'})),
   {voice:'What colour is it?',display:'Which paint colour is missing from the eight toy labels?',pic:[19,656,91,514,58],answer:'black',other:'pink',hint:'Anak patung kedua berwarna merah jambu. Cari warna yang tinggal.'}],
  play:['Build a toy label','Pilih a atau an, kemudian warna dan nama mainan. Akhir sekali, baca ayat penuh.'],
  build:toyColourRows.map(r=>({parts:[r.article,r.colour,r.w],pic:r.pic,voice:r.voice,hint:'Cari '+r.bm+'.',extra:[r.article==='a'?'an':'a',toyColourRows.find(z=>z.w===r.w&&z!==r).colour]})),
  trace:'pink green orange black purple blue red white yellow car train robot doll',
  talk:['What’s this?','Pilih nombor gambar. A tanya dan B jawab dengan warna serta nama mainan. Tukar peranan.'],
  roles:toyColourRows.map((r,i)=>['Toy '+(i+1),i===0?[19,812,615,170,98]:r.pic,[toyAsk,r.voice]]),
  exit:'Point to the two trains. Describe each one without reading the labels.',can:'I can name the colour and the toy in a sentence.'
 },
 28:{
  names:['Story','Clues','Order','Trace','Act'],stepSkills:['LR','LR','RS','W','LS'],
  intro:['My Dream Toys','Baca dialog gambar 1–4. Perhatikan mainan di rak, wajah Ming dan dompetnya.'],
  gallery:toyStory.slice(0,6),
  practise:['Be a picture detective','Jawab dengan merujuk gambar. Tekan Listen untuk mendengar soalan.'],
  sets:[
   ['Where are the boys?','toy shop','school',0,'Lihat barang yang dijual di kedai.','They are at the toy shop.'],
   ['What colour is the plane?','blue','red',1,'Lihat kapal terbang di rak di hadapan Ming.','The plane is blue.'],
   ['Is the boat big or small?','big','small',2,'Bandingkan bot dengan tangan Ming.','The boat is big.'],
   ['What can you see?','wallet','box',3,'Lihat benda yang dibuka oleh Ming.','wallet'],
   ['How does Ming feel?','sad','happy',3,'Lihat kening dan mulut Ming.','Ming is sad.'],
   ['What can they do?','save money','buy new toys',3,'Wang belum cukup. Apakah cadangan Jon?','Let’s save our money.']
  ].map(([voice,answer,other,i,hint,model])=>({voice,answer,other,pic:toyScenes[i],hint,model})),
  play:['Put the story in order','Pilih gambar pertama hingga keempat. Ceritakan semula apa yang berlaku dengan rakan.'],
  order:[0,2,3,5].map(i=>toyStory[i][0]),
  trace:'toy shop new blue plane big boat wallet money save',
  talk:['Act out the story','A jadi Jon dan B jadi Ming. Baca dialog untuk setiap gambar. Lakonkan adegan membuka dompet dan berikan cadangan.'],
  roles:[['1 · Shop',toyScenes[0],[toyStory[0][0],toyStory[1][0]]],['2 · Plane',toyScenes[1],['What colour is the plane?',toyStory[2][0]]],['3 · Boat',toyScenes[2],['Is the boat big or small?',toyStory[3][0]]],['4 · Wallet',toyScenes[3],[toyStory[4][0],toyStory[5][0]],['B','A']]],
  exit:'Show why the boys must wait. Tell your partner what they can do.',can:'I can retell the story and explain why the boys save money.'
 },
 29:{
  names:['Read','Yes / No','Choose','Trace','Talk'],stepSkills:['LR','LR','LS','W','LS'],
  intro:['Three weeks later','Lihat gambar 5 dan 6. Dengar tempoh mereka menyimpan wang. Cari apa yang dibeli oleh setiap budak.'],
  gallery:[...toyStory.slice(6),['How many weeks?','Berapa minggu?',toyScenes[4],null,'Picture 5'],['Three weeks.','Tiga minggu.',toyScenes[4],null,'Picture 5'],['blue plane','Kapal terbang biru untuk Jon.',[20,961,182,60,50],null,'Jon'],['big boat','Bot besar untuk Ming.',[20,1036,184,76,54],null,'Ming']],
  practise:['Read and answer','Dengar atau baca enam ayat dalam buku. Lihat gambar sepadan. Pilih Yes jika betul atau No jika salah. Betulkan ayat yang salah.'],
  sets:toyProof.map(([line,yes,model,hint],i)=>({display:'In Picture '+(i+1)+', '+line,voice:'In picture '+oneNums[i]+', '+line,pic:toyScenes[i],answer:yes?'Yes':'No',other:yes?'No':'Yes',hint,model})),
  play:['What do you want to buy?','Pilih satu daripada empat mainan. Pilih sebab yang sesuai. Baca pilihan kamu kepada rakan, kemudian tukar giliran.'],
  trace:'new toys three weeks money buy car ball doll robot plane boat',
  talk:['Ask for a reason','A tanya mainan pilihan B dan sebabnya. B jawab. Tukar giliran dan cuba sebab sendiri.'],
  roles:toyWishes.map(r=>[r.w,r.pic,['What do you want to buy?',r.want,'Why?',r.why]]),
  exit:'Choose a toy and give your own reason for wanting it.',can:'I can check a story detail and give a reason.'
 },
 30:{
  names:['Read','Whose?','Chat','Trace','Share'],stepSkills:['LR','LR','RW','W','LS'],
  intro:['Bring Your Toy Day','Baca pesanan Cikgu Omar. Dengar jawapan setiap murid. Padankan nama dengan gambar mainan.'],
  gallery:[['It’s Bring Your Toy Day tomorrow.','Esok hari membawa mainan.',toyTeacher,null,'Mr Omar'],['You can bring your favourite toy.','Kamu boleh membawa mainan kegemaran.',toyTeacher,null,'Mr Omar'],['What is it?','Apakah mainan itu?',toyTeacher,null,'Mr Omar'],...toyClass.map(([name,w,bm,face,pic])=>[toyAnswer(w),name+' akan membawa '+bm+'.',pic,null,name])],
  practise:['Who brings what?','Pilih mainan yang sepadan dengan setiap nama. Selepas itu dengar jawapan dan pilih nama murid yang bercakap.'],
  sets:[...toyClass.map(([name,w,bm,face,pic],i)=>({voice:'What is '+name+' bringing?',pic:face,answer:w,other:toyClass[(i+1)%4][1],pics:Object.fromEntries(toyClass.map(r=>[r[1],r[4]])),model:toyAnswer(w),hint:'Baca mesej '+name+'. Cari gambar '+bm+'.'})),
   ...[2,0,3,1].map(i=>{const [name,w,bm,face,pic]=toyClass[i];return {voice:toyAnswer(w),display:'Who is speaking?',pic,answer:name,other:toyClass[(i+2)%4][0],hint:'Lihat nama di sebelah '+bm+' pada halaman 30.'}})],
  trace:'boat robot ball congkak toy day Ana Rani Ming Jon',
  talk:['Bring a toy','A jadi cikgu. B pilih peranan dan jawab mengikut gambar. Kemudian B pilih mainan sendiri.'],
  roles:toyClass.map(([name,w,bm,face,pic])=>[name,pic,['You can bring your favourite toy.','What is it?',toyAnswer(w)],['A','A','B']]),
  exit:'Draw your own toy. Write “It’s a …” and read your reply.',can:'I can complete a toy message.'
 },
 31:{
  names:['Listen','Clues','Gift','Trace','Ask'],stepSkills:['LR','RW','RW','W','LS'],
  intro:['A birthday surprise','Dengar soalan Cikgu Omar dan jawapan rakan-rakan Ming. Cari tiga petunjuk sebelum memilih hadiah.'],
  gallery:[['Let’s buy Ming a toy.','Mari kita beli mainan untuk Ming.',[21,690,52,72,76],null,'Mr Omar'],...toyClues.flatMap(r=>[[r.ask,'Dengar soalan tentang Ming.',toyTeacher,null,'Mr Omar'],[r.tell,'Petunjuk daripada '+r.speaker+' ialah '+r.bm+'.',r.pic,null,r.speaker]])],
  practise:['Read the three clues','Lengkapkan jawapan tentang Ming. Kemudian pilih nama rakan yang memberi setiap petunjuk.'],
  sets:[...toyClues.map(r=>({voice:r.ask,display:r.tell.replace(r.answer,'___'),pic:r.pic,answer:r.answer,other:r.other,model:r.tell,hint:'Lihat gambar '+r.bm+' dalam mesej.'})),
   ...[1,2,0].map(i=>{let r=toyClues[i];return {voice:r.tell,display:'Who says “'+r.tell+'”?',pic:r.pic,answer:r.speaker,other:toyClues[(i+1)%3].speaker,hint:'Cari gambar profil di sebelah jawapan '+r.bm+'.'}})],
  trace:'plane red seven toy colour number Ming blue',
  talk:['Which plane should we buy?','Tanya tiga soalan tentang Ming. Pilih Gift dan jelaskan pilihan kamu dengan menyebut warna dan nombor.'],
  roles:[...toyClues.map(r=>[r.key[0].toUpperCase()+r.key.slice(1),r.pic,[r.ask,r.tell]]),['Gift',toyChoice,['Which plane should we buy?','A red plane with the number seven.']]],
  exit:'Explain why only one plane matches all three clues.',can:'I can choose a present using three clues.'
 }
};
for(const [id,b] of Object.entries(unitThreeLessons)){
 const guide=u1Guide[id];
 classBook[id]={title:guide.title,skills:guide.skills,...b,trace:b.trace.split(' ')};
 pages[id].class=['model','practice','game','trace','dialogue'].map(type=>({type}))
}
