'use strict';
// Yummy Food Time! Frame dimensions refer to the 1200-unit textbook spreads.
function u6Sheet(id){
 const pg=Number(id);
 if(!Number.isInteger(pg)||pg<54||pg>65)return '';
 const title=['Canteen Day','What Should We Buy?','Do You Like Eggs?','Healthy and Yummy','Alex and the Jar of Jam','What a Mess!','In the Fridge','Have We Got Any Eggs?','Whose Lunch Box?','My Yummy Sandwich','Animal Action Dice Game','Food Dice Game'][pg-54];
 const can=['read a banner and find two stalls','name four foods and say what I like','ask a friend about food','find foods in a song','put five pictures in order','tell a friend how a story ends','find the food I hear','ask about food in a fridge','match a lunch box to a pupil','draw and write about my sandwich','do six animal actions','play a food game in English'][pg-54];
 const group=(n,en,bm,html)=>`<section><h3><b>${n}</b>${en}</h3><p lang="ms">${bm}</p>${html}</section>`;
 const blank=(mm=25)=>'<span class="handLine" style="width:'+mm+'mm"></span>';
 const box=()=>'<span class="numberBox"></span>';
 const row=(content,cls='')=>'<div class="paperRow '+cls+'">'+content+'</div>';
 const trace=(words,bm='Surih dua kali dan salin sendiri. Sebut setiap perkataan.')=>group('C','Trace and copy.',bm,words.split(' ').map(w=>row('<strong>'+w+'</strong>'+tracePrint(w)+tracePrint(w)+blank(42),'handTrace')).join(''));
 const dialogue=(a,b)=>'<div class="paperTalk"><div><b>A</b>'+a+'</div><div><b>B</b>'+b+'</div></div>';
 const picture=(n,[x,y,w,h],size,alt='Picture')=>`<span class="bookCrop" style="width:${size}mm;height:${size*h/w}mm"><img src="pages/${n}.jpg" alt="${alt}" style="width:${120000/w}%;left:${-100*x/w}%;top:${-100*y/h}%"></span>`;
 const cards=(items,cls='')=>row(items.map(s=>'<div>'+s+'</div>').join(''),'u6Cards '+cls);
 const list=(items,cls='')=>'<div class="u6List '+cls+'">'+items.map((s,i)=>'<div><b>'+(i+1)+'</b> '+s+'</div>').join('')+'</div>';
 const info=(words)=>row(words.split(' ').map(w=>'<span>'+w+'</span>').join(''),'paperBank');

 const photo=(n,a,t,wide=40,tall=24)=>picture(n,a,Math.min(wide,tall*a[2]/a[3]),t);
 const opt=(a,b)=>'<strong>'+a+'</strong> &nbsp;/&nbsp; <strong>'+b+'</strong>';
 const stalls=start=>group(start?'A':'B','Listen and number the stalls.','Dengar nama empat gerai dalam aplikasi. Tulis nombor giliran dua gerai ini (1 hingga 4).',
   cards([[24,192,166,86],[223,198,140,71],[796,184,136,73],[949,177,151,94]].slice(start,start+2).map((a,i)=>row('<b>'+('abcd'[i+start])+'</b>'+photo(33,a,'Stall',48,22)+box(),'u6Stall'))));
 const choices=(sets)=>list(sets.map(([q,x,y])=>row('<span>'+q+'</span><span>'+opt(x,y)+'</span>','u6Choose')));
 const rollNote=action=>row([1,2].map(i=>'<div><b>'+i+'</b>&nbsp; Roll '+box()+' &nbsp; '+action+' '+blank(36)+'</div>').join(''),'u6Roll');
 let work='';
 switch(pg){
 case 54:
  work=group('A','Read the banner. Circle the day and times.','Baca sepanduk. Bulatkan hari, waktu mula dan waktu tamat Hari Kantin.',
   row(photo(33,[7,13,580,118],'Canteen Day banner',79,22)+choices([['Day','Monday','Wednesday'],['Start','2:30 p.m.','4:30 p.m.'],['End','2:30 p.m.','4:30 p.m.']]),'u6Banner'))
  +stalls(0)
  +trace('salad juice cheese fish')
  +group('D','Circle each food name. Tell a friend what you see.','Bulatkan nama makanan. Pilih satu dan sebut kepada rakan menggunakan ayat di bawah.',
   cards([[[30,651,205,86],'rice / pineapple'],[[244,649,166,87],'cheese / eggs'],[[416,661,183,77],'corn / fish']].map(([a,s])=>photo(33,a,'Food',50,21)+s))+
   row('I can see '+blank(67)+'.','u6Centre'));
  break;
 case 55:
  work=stalls(2)
  +group('B','Name four foods on the table.','Lihat makanan di atas meja pada halaman 55. Tulis nama yang betul di bawah setiap gambar.',
   info('beans oranges eggs lettuce')+
   cards([[603,653,124,80],[728,667,164,68],[895,633,139,102],[1039,641,160,94]].map(a=>photo(33,a,'Food',41,25)+blank(40))))
  +trace('eggs beans lettuce oranges')
  +group('D','Look at B. Ask a friend and write the answers.','A tanya. B tunjuk satu makanan dan jawab. Catat jawapan rakan. Tukar peranan.',
   '<div class="paperTalk u6Talk">'+row('<span>What can you see?</span><span>I can see '+blank(55)+'.</span>')+row('<span>What food do you like?</span><span>I like '+blank(55)+'.</span>')+'</div>');
  break;
 case 56:
  work=group('A','Look at the smiles. Circle what each pupil likes.','Rujuk halaman 56. Bulatkan makanan yang disukai oleh setiap murid.',
   cards([[[65,111,125,165],'Ana','bananas / eggs'],[[198,112,97,165],'Rani','salad / eggs'],[[311,110,102,166],'Jon','oranges / pizza'],[[423,111,105,165],'Ming','salad / rice']].map(([a,n,s])=>photo(34,a,n,35,25)+'<b>'+n+'</b><br>'+s)))
  +group('B','Look at both rows on page 56. Answer as each pupil.','Rujuk kedua-dua baris gambar di halaman 56. Bulatkan Yes atau No sebagai murid tersebut.',
   choices(['Ana, do you like chocolate?','Rani, do you like eggs?','Jon, do you like soft drinks?','Ming, do you like pizza?'].map(q=>[q,'Yes','No'])))
  +trace('banana eggs salad pizza')
  +group('D','Ask a friend. Circle your friend’s answer.','A tanya soalan tentang aiskrim. B jawab mengikut cita rasa sendiri. Tukar peranan.',
   dialogue('Do you like ice cream?',opt('Yes, I do.','No, I don’t.')));
  break;
 case 57:
  work=group('A','Sing along. Tick the foods you hear.','Ikut lagu di halaman 57. Tandakan makanan yang disebut dalam lagu.',
   cards([[682,617,89,57],[800,621,102,54],[930,598,76,82],[1042,622,111,51]].map((a,i)=>photo(34,a,'Food '+('abcd'[i]),40,23)+'<b>'+('abcd'[i])+'</b> &nbsp; '+box())))
  +group('B','Read the song. Join the words.','Rujuk tiga rangkap pertama. Padankan makanan dengan sifatnya dalam lagu.',
   ['bananas and oranges','carrots and corn','eggs, rice and beans'].map((s,i)=>row('<span>'+s+'</span><span>'+['healthy and yummy','sweet and juicy','fresh and crunchy'][i]+'</span>','linkPair')).join(''))
  +trace('rice corn sweet fresh')
  +group('D','Choose rice or corn. Describe it to a friend.','Pilih nasi atau jagung. Pilih satu sifat dalam B yang sesuai. Tulis dan sebut ayat itu.',
   row(blank(50)+' is '+blank(65)+'.','u6Centre'));
  break;
 case 58:
  work=group('A','Read the story. Number the pictures from 1 to 5.','Baca halaman 58. Tulis nombor mengikut urutan cerita. Mula dengan Alex yang lapar.',
   cards([[55,373,228,136],[55,153,228,128],[308,600,228,126],[309,151,229,129],[309,375,228,134]].map(a=>photo(35,a,'Story picture',34,24)+box())))
  +group('B','Sound it out. Write x, j, v or w.','Sebut perkataan dalam kotak bunyi di halaman 58. Isi huruf yang hilang.',
   cards(['bo'+blank(14),blank(14)+'am',blank(14)+'ase',blank(14)+'et'],'u6Big'))
  +trace('box jar jam wet')
  +group('D','Ask a partner about Picture 2 on page 58.','Tulis box atau jam. A tanya dan B jawab. Kemudian tukar peranan.',
   '<div class="paperTalk u6Talk">'+row('<span>Where is the jar?</span><span>It is in a '+blank(42)+'.</span>')+row('<span>What is in the jar?</span><span>There is '+blank(42)+'.</span>')+'</div>');
  break;
 case 59:
  work=group('A','Look at pictures 6, 7 and 8. Circle the words.','Bulatkan haiwan yang Alex nampak, benda yang dilanggarnya dan perasaannya.',
   cards([[[666,76,229,128],'He sees a','rat / cat'],[[923,71,223,128],'He hits a','box / vase'],[[807,316,230,129],'He feels','happy / sad']].map(([a,q,s])=>photo(35,a,'Story picture',50,23)+q+'<br>'+s)))
  +group('B','Read and complete the story.','Lengkapkan cerita dengan perkataan yang sesuai. Baca ayat kepada rakan.',
   info('vase jar cat jam')+list(['Alex is a '+blank(44)+'.','Alex sees a jar of '+blank(44)+'.','The '+blank(44)+' falls on the floor.','Alex hits a '+blank(44)+'.']))
  +trace('cat rat vase sad')
  +group('D','Circle your answer. Point to a picture and say why.','Bulatkan jawapan sendiri. Tunjuk gambar dalam buku untuk menerangkan sebabnya.',
   row('Do you like the story? &nbsp; &nbsp; '+opt('Yes, I do.','No, I don’t.'),'u6Centre'));
  break;
 case 60:
  work=group('A','Listen and tick the foods in this fridge.','Dengar latihan aplikasi atau bacaan guru. Tandakan makanan yang disebut. Semak halaman 60.',
   cards([[56,134,96,70],[242,101,51,96],[389,123,81,76],[77,671,78,63],[237,661,95,73],[432,675,52,57]].map((a,i)=>photo(36,a,'Food '+('abcdef'[i]),27,21)+'<b>'+('abcdef'[i])+'</b> '+box())))
  +group('B','Look inside. Circle the food next to each number.','Lihat nombor pada rak. Bulatkan makanan di sebelahnya.',
   row('<div class="u6Shelves">'+photo(36,[211,320,165,186],'Fridge shelves',50,51)+'<b>1</b><b>2</b><b>3</b></div>'+list([opt('grapes','tomatoes'),opt('yogurt','oranges'),opt('pineapple','apples')]),'spreadOut'))
  +trace('grapes yogurt orange apple')
  +group('D','Ask about apples. Name another fruit in the fridge.','A tanya. B jawab dan tulis nama buah lain dalam peti sejuk.',
   dialogue('Have we got any apples?','No, we haven’t. We’ve got '+blank(57)+'.'));
  break;
 case 61:
  work=group('A','Use the fridge on page 61. Circle the answers.','Rujuk peti sejuk di halaman 61. Bulatkan jawapan mengikut perbualan anak dan ayah.',
   row(photo(36,[780,163,211,273],'A different fridge',43,37)+choices([['Have we got any eggs?','Yes','No'],['Have we got any yogurt?','Yes','No'],['We’ve got …','milk','juice']]),'spreadOut'))
  +group('B','Read the marks. Write Yes or No.','Rujuk tanda betul atau pangkah di bawah. Tulis jawapan bagi setiap makanan.',
   cards([[[655,663,154,81],'lettuce'],[[832,663,147,80],'rice'],[[989,661,153,81],'carrots']].map(([a,s])=>photo(36,a,'Food and mark',44,24)+s+' &nbsp;'+blank(24))))
  +trace('eggs milk rice carrots')
  +group('D','Ask about rice. Offer a food from B.','A tanya tentang nasi. B jawab dan sebut makanan lain yang ada. Tukar peranan.',
   dialogue('Have we got any '+blank(36)+'?','No, we haven’t. We’ve got '+blank(58)+'.'));
  break;
 case 62:
  work=group('A','Look at each lunch box. Who is speaking?','Pilih dan tulis nama murid berdasarkan bekal masing-masing.',
   cards([[[34,280,103,82],'Jon'],[[181,280,101,82],'Ming'],[[319,278,109,87],'Ana'],[[456,276,106,91],'Rani']].map(([a,n])=>photo(37,a,'Lunch box',38,19)+n))+
   list(['some rice','an apple','a sandwich','some noodles'].map(s=>row('<span>I’ve got '+s+'.</span>'+blank(29),'u6Choose')),'u6Lunch'))
  +group('B','Circle what each pupil has NOT got.','Bulatkan makanan atau minuman yang tiada dalam bekal setiap murid. Baca ayatnya.',
   list([['Ana','fish','chicken'],['Rani','grapes','milk'],['Jon','beans','milk'],['Ming','fish','chicken']].map(([n,x,y])=>'<span class="u6Who">'+n+'</span><span>I haven’t got any '+opt(x,y)+'.</span>')))
  +trace('rice apple sandwich noodles')
  +group('D','Choose a lunch box. Give a clue and guess.','A pilih bekal secara rahsia dan beri satu petunjuk. B teka nama murid. Tukar peranan.',
   row('I’ve got '+blank(54)+'. &nbsp; &nbsp; You’re '+blank(44)+'.','u6Centre'));
  break;
 case 63:
  work=group('A','Tick two fillings for your sandwich.','Pilih dan tandakan dua bahan untuk sandwic kamu.',
   '<div class="u6Fillings">'+['lettuce','tomatoes','pineapple','onion','corn','egg','chicken'].map(s=>'<span>'+box()+' '+s+'</span>').join('')+'</div>')
  +group('B','Draw your sandwich. Show both fillings.','Lukis sandwic kamu dengan kedua-dua bahan yang dipilih dalam A.',
   '<div class="u6Draw"></div>')
  +trace('egg onion corn chicken')
  +group('D','Complete your note. Read it to a friend.','Tulis nama rakan, kedua-dua bahan dan nama kamu. Baca nota kepada rakan.',
   '<div class="u6Note">Hi '+blank(55)+',<br>I have a sandwich at school today.<br>I’ve got '+blank(48)+' and '+blank(48)+' in my sandwich.<br>It’s yummy.<br>Your friend,<br>'+blank(60)+'</div>');
  break;
 case 64:
  work=group('A','Look at page 64. Write the dice number for each animal.','Rujuk permainan dadu di halaman 64. Tulis nombor dadu di bawah setiap gambar.',
   cards([[387,528,110,61],[353,324,155,65],[380,664,146,65],[406,390,108,65],[373,589,142,73],[389,458,116,65]].map(a=>photo(38,a,'Animal',27,18)+box())))
  +group('B','Choose an action. Read and move.','Lengkapkan ayat. Baca dan buat aksi di tempat sendiri.',
   info('hop slither fly roar')+list(['bird','lion','rabbit','snake'].map(s=>'I can '+blank(54)+' like a '+s+'.')))
  +trace('fly swim hop run')
  +group('D','Roll twice. Act it out and let a friend guess.','Baling dadu dua kali. Catat nombor dan nama haiwan. Buat aksi untuk diteka rakan.',
   rollNote('Animal')+row('I can '+blank(42)+' like a '+blank(44)+'.','u6Centre'));
  break;
 case 65:
  work=group('A','Look at page 65. Write the dice numbers.','Rujuk arahan permainan. Tulis nombor dadu yang sepadan dengan setiap gambar.',
   cards([[1039,596,106,56],[990,325,127,60],[1004,661,142,68],[1009,394,95,61]].map(a=>photo(38,a,'Food task',41,21)+box())))
  +group('B','Do tasks 3 and 4. Write your own answers.','Tulis satu makanan yang kamu suka dan satu lagi yang kamu tidak suka. Sebut kedua-duanya.',
   info('rice eggs pizza fish apples')+row('3 &nbsp; I like '+blank(46)+'. &nbsp; &nbsp; 4 &nbsp; I don’t like '+blank(46)+'.','u6Centre'))
  +trace('apple banana pizza eggs')
  +group('D','Roll twice. Do both tasks with a friend.','Catat nombor dadu dan satu nama makanan. Jika dapat 2 atau 5, tanya rakan.',
   rollNote('Food')+'<div class="paperTalk u6Talk">'+row('<span>2 &nbsp; Do you like pizza?</span><span>Yes, I do. &nbsp; / &nbsp; No, I don’t.</span>')+row('<span>5 &nbsp; Have we got any eggs?</span><span>Yes, we have. &nbsp; / &nbsp; No, we haven’t.</span>')+'</div>');
 }
 return `<article class="u1Paper u6Paper" data-page="${pg}">
 <header><span>My English Buddy Year 1</span><span>Unit 6 &nbsp; / &nbsp; Yummy Food Time!</span><span>Page ${pg}</span></header>
 <h1>${title}</h1>
 ${row('Name '+blank(68)+' Class '+blank(26)+' Date '+blank(32),'pupilData')}
 <div class="u1Body">${work}</div>
 <footer><span>□ &nbsp; I can ${can}.</span><span>© Mr. Asnawi Romly</span></footer>
 <div class="u1Mark">© Mr. Asnawi Romly</div></article>`
}
