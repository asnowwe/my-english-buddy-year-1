'use strict';
// Animals Everywhere! Frame dimensions refer to the 1200-unit textbook spreads.
function u5Sheet(id){
 const pg=Number(id);
 if(!Number.isInteger(pg)||pg<44||pg>53)return '';
 const title=['Zoo Animals', 'At the Zoo Gate', 'Match and Mime', 'Animal Sounds and Spelling', 'Likes and Dislikes', 'One or Many?', 'What Am I? • Zoo Signs', 'Find the Hidden Animals', 'Count and Match', 'An Invitation to the Zoo'][pg-44];
 const can=['name animals at the zoo','point to animals and count the ducks','guess an animal from a picture or an action','find the first and last sounds in words','say what I like and what I don’t like','use “there is” and “there are”','solve a riddle and read a zoo sign','ask if an animal is in a cage','find one animal or a pair of animals','use a poster to write an invitation'][pg-44];
 const group=(n,en,bm,html)=>`<section><h3><b>${n}</b>${en}</h3><p lang="ms">${bm}</p>${html}</section>`;
 const blank=(mm=25)=>'<span class="handLine" style="width:'+mm+'mm"></span>';
 const box=()=>'<span class="numberBox"></span>';
 const row=(content,cls='')=>'<div class="paperRow '+cls+'">'+content+'</div>';
 const trace=(words,bm='Surih dua kali dan salin sendiri. Sebut setiap perkataan.')=>group('C','Trace and copy.',bm,words.split(' ').map(w=>row('<strong>'+w+'</strong>'+tracePrint(w)+tracePrint(w)+blank(42),'handTrace')).join(''));
 const dialogue=(a,b)=>'<div class="paperTalk"><div><b>A</b>'+a+'</div><div><b>B</b>'+b+'</div></div>';
 const picture=(n,[x,y,w,h],size,alt='Picture')=>`<span class="bookCrop" style="width:${size}mm;height:${size*h/w}mm"><img src="pages/${n}.jpg" alt="${alt}" style="width:${120000/w}%;left:${-100*x/w}%;top:${-100*y/h}%"></span>`;
 const cards=(items,cls='')=>row(items.map(s=>'<div>'+s+'</div>').join(''),'u5Cards '+cls);
 const list=(items,cls='')=>'<div class="u5List '+cls+'">'+items.map((s,i)=>'<div><b>'+(i+1)+'</b> '+s+'</div>').join('')+'</div>';
 const info=(words)=>row(words.split(' ').map(w=>'<span>'+w+'</span>').join(''),'paperBank');

 const photo=(n,a,t,wide=40,tall=24)=>picture(n,a,Math.min(wide,tall*a[2]/a[3]),t);
 const opt=(a,b)=>'<strong>'+a+'</strong> &nbsp;/&nbsp; <strong>'+b+'</strong>';
 let work='';
 switch(pg){
 case 44:
  work=group('A','Point and say. Circle the right animal.','Tunjuk haiwan a, b dan c pada halaman 44. Sebut dan bulatkan namanya.',
   cards([[[0,103,106,76],'bird','cow'],[[505,127,79,55],'sheep','monkey'],[[131,619,141,128],'tiger','horse']].map(([a,l,r],i)=>photo(28,a,'Animal '+('abc'[i]),47,26)+'<b>'+('abc'[i])+'</b> &nbsp; '+l+' / '+r)))
  +group('B','Find four more animals. Write their names.','Cari empat ekor haiwan ini dalam gambar zoo. Pilih dan tulis namanya.',
   info('cow snake sheep horse')+cards([[18,425,153,65],[414,268,105,134],[345,347,105,80],[452,407,71,63]].map(a=>photo(28,a,'Animal',40,21)+blank(39))))
  +trace('bird monkey tiger snake')
  +group('D','Point to a picture and tell a friend.','A tanya. B tunjuk satu gambar di atas dan jawab. Tukar peranan.',
   dialogue('What can you see?','I can see a '+blank(70)+'.'));
  break;
 case 45:
  work=group('A','Write elephant or giraffe.','Rujuk gambar d dan e pada halaman 45. Tulis nama setiap haiwan.',
   cards([[[961,90,153,151],'d','an'],[[1065,226,135,235],'e','a']].map(([a,k,s])=>photo(28,a,'Animal '+k,40,29)+'<b>'+k+'</b> &nbsp; '+s+' '+blank(46))))
  +group('B','Look near the pond and the gate. Circle.','Bulatkan perkataan bagi setiap gambar. Kemudian bulatkan tempat murid berada.',
   cards([[[612,457,64,65],'chicken / horse'],[[729,425,49,40],'cow / duck'],[[964,568,130,132],'ticket / book']].map(([a,s])=>photo(28,a,'Zoo detail',37,20)+s))+
   row('The pupils are at the &nbsp; '+opt('school','zoo')+'.','u5Line'))
  +trace('elephant giraffe duck zoo')
  +group('D','Count the ducks on page 45. Write two or three.','Tunjuk itik di kolam pada halaman 45. Kira dan tulis bilangannya. Sebut jawapan penuh.',
   dialogue('How many ducks can you see?','I can see '+blank(45)+' ducks.'));
  break;
 case 46:
  work=group('A','Join the two halves. Draw three lines.','Padankan bahagian kiri dengan bahagian kanan. Sebut nama setiap haiwan.',
   [[91,211,76,89],[91,305,76,86],[91,397,76,89]].map((a,i)=>{
    const right=[[414,206,78,91],[414,307,78,90],[414,403,78,88]][i];
    return row('<span>'+photo(29,a,'Left half',26,17)+' '+(i+1)+'</span><span>'+('abc'[i])+' '+photo(29,right,'Right half',26,17)+'</span>','linkPair u5Puzzle')
   }).join(''))
  +group('B','Look at the actions. Circle Yes or No.','Bulatkan jawapan berdasarkan aksi. Jika jawapannya No, nyatakan haiwan sebenar.',
   cards([[[201,524,97,106],'rabbit'],[[183,635,132,62],'monkey']].map(([a,w])=>photo(29,a,'Action',36,18)+'Is it a '+w+'?<br>'+opt('Yes','No'))))
  +trace('sheep horse rabbit bird')
  +group('D','Ask a friend. Then act it out.','Tunjuk gambar dan jawab. Kemudian lakonkan satu lagi haiwan untuk diteka oleh rakan.',
   row(photo(29,[243,113,61,48],'Animal photograph',28,20)+dialogue('What’s this?','It’s a '+blank(54)+'.'),'spreadOut'));
  break;
 case 47:
  work=group('A','Say the first sound. Write f, b, l or s.','Ikut rentak pada halaman 47. Sebut bunyi awal dan tulis huruf yang hilang.',
   cards([[[646,98,98,83],'ish'],[[1050,36,84,96],'ear'],[[632,197,115,117],'ion'],[[1067,258,98,78],'nake']].map(([a,w])=>photo(29,a,'Animal',38,27)+blank(14)+w),'u5Gaps'))
  +group('B','Finish the words with ff, ll or ss.','Cari perkataan dalam rangkap di halaman 47. Tulis dua huruf yang sama pada akhir perkataan.',
   cards(['pu','hi','ro','hi'].map((w,i)=>'<small>'+['fish','lion','lion','snake'][i]+'</small>'+w+blank(20)),'u5Gaps'))
  +trace('fish bear lion snake')
  +group('D','Make two animal words.','Susun huruf seperti permainan pada halaman 47. Tulis dan baca kedua-dua perkataan.',
   row(photo(29,[764,549,258,138],'Word game',39,28)+'<div>t &nbsp; c &nbsp; a &nbsp; '+blank(51)+'<br>g &nbsp; r &nbsp; f &nbsp; o &nbsp; '+blank(51)+'</div>','spreadOut'));
  break;
 case 48:
  work=group('A','Who is smiling? Circle what each pupil likes.','Lihat air muka murid pada halaman 48. Bulatkan haiwan yang disukai oleh setiap murid.',
   cards([[[51,94,114,154],'dogs / chickens'],[[291,94,117,161],'tigers / elephants'],[[62,280,104,153],'snakes / cats'],[[311,282,99,150],'giraffes / spiders']].map(([a,s])=>photo(30,a,'Pupil',31,33)+s),'u5Faves'))
  +group('B','Look at the second row on page 48. Write.','Rujuk baris kedua. Tulis jawapan murid di sebelah kiri, kemudian murid di sebelah kanan.',
   info('spiders cats snakes giraffes')+
   list(['I like '+blank(38)+' but I don’t like '+blank(42)+'.','I like '+blank(38)+' but I don’t like '+blank(42)+'.']))
  +trace('like dogs cats tigers')
  +group('D','Your turn. Tell a friend.','Pilih dua haiwan yang berbeza. Tulis dan baca ayat tentang diri sendiri kepada rakan.',
   row('I like '+blank(49)+' but I don’t like '+blank(49)+'.','u5Line'));
  break;
 case 49:
  work=group('A','Listen and circle a or b in each pair.','Dengar latihan aplikasi atau bacaan guru. Bulatkan huruf a atau b dalam setiap pasangan gambar.',
   cards([[94,209],[231,346],[367,482]].map(([top,bottom],i)=>'<b>'+(i+1)+'</b>'+[675,920].map((x,j)=>row(photo(30,[x,top,222,bottom-top],'Choice '+('ab'[j]),46,22),'u5Pair')).join('')),'u5Grid'))
  +group('B','Circle is or are. Read the sentences.','Bulatkan is untuk seekor haiwan atau are untuk lebih daripada seekor haiwan.',
   list(['There &nbsp; '+opt('is','are')+' &nbsp; an elephant.','There &nbsp; '+opt('is','are')+' &nbsp; three ducks.','There &nbsp; '+opt('is','are')+' &nbsp; two monkeys.']))
  +trace('one two three ducks')
  +group('D','Ask about picture 2b.','A tanya. B kira itik dalam gambar 2b, tulis bilangannya dan jawab.',
   dialogue('Are there any ducks?','Yes, there are. There are '+blank(38)+' ducks.'));
  break;
 case 50:
  work=group('A','Read the clues. Write the animal names.','Baca petunjuk. Pilih nama haiwan. Semak dengan bayang-bayang pada halaman 50.',
   info('fish hamster rabbit bird')+
   list(['I hop. I eat carrots.','I fly high in the sky.','I swim in water.','I run round and round.'].map(s=>row(s+blank(55),'u5Riddle'))))
  +group('B','Read the rules. Number the signs.','Tulis nombor peraturan yang sepadan di bawah setiap tanda.',
   '<div class="u5Rules">1 &nbsp; Do not use flash. &nbsp; &nbsp; 2 &nbsp; Do not climb. &nbsp; &nbsp; 3 &nbsp; Do not eat or drink.<br>4 &nbsp; Keep clean. &nbsp; &nbsp; 5 &nbsp; Keep quiet.</div>'+
   cards([[336,610],[249,442],[416,442],[85,442],[164,610]].map(([x,y])=>photo(31,[x,y,92,92],'Zoo sign',19,19)+box()),'u5Signs'))
  +trace('hop fly swim run')
  +group('D','Give a clue and guess.','A sebut satu aksi dalam C. B teka haiwan dalam A. Tukar peranan.',
   dialogue('I can '+blank(35)+'. What am I?','You’re a '+blank(48)+'.'));
  break;
 case 51:
  work=group('A','Find the hidden animals. Write their names.','Lihat halaman 51 dengan lampu suluh atau gunakan aplikasi. Tulis nama haiwan.',
   info('cat rabbit hamster')+
   cards([670,831,994].map((x,i)=>photo(31,[x,148,151,109],'Cage '+(i+1),37,21)+'Cage '+(i+1)+'<br>'+blank(50))))
  +group('B','Check the cages. Circle Yes or No.','Semak keenam-enam sangkar pada halaman 51. Bulatkan jawapan yang betul.',
   list(['Is there a dog in Cage 2?','Are there any snakes in Cage 4?','Are there any cats in Cage 6?','Are there any spiders in Cage 5?'].map(s=>row('<span>'+s+'</span><span>'+opt('Yes','No')+'</span>','u5Riddle'))))
  +trace('cage cat rabbit snakes')
  +group('D','Ask about Cage 3.','Tanya sama ada terdapat arnab dalam Sangkar 3. Lengkapkan soalan dan jawab.',
   dialogue('Is there a '+blank(46)+' in Cage 3?','Yes, there '+blank(28)+'.'));
  break;
 case 52:
  work=group('A','Look at page 52. Write all six names.','Ikut susunan pada halaman 52 dari kiri ke kanan. Tulis nama haiwan di bawah setiap gambar.',
   info('cat dogs rabbit snakes hamster spiders')+
   cards([[80,139,99,111],[253,139,102,111],[416,139,83,111],[68,477,132,90],[238,479,117,87],[393,477,121,86]].map(a=>photo(32,a,'Hidden animal',38,20)+blank(51)),'u5Reverse'))
  +group('B','Count them. Write 1 or 2.','Kira haiwan dalam A. Tulis 1 atau 2 di dalam setiap kotak.',
   cards(['cat','dogs','spiders','hamster'].map(s=>box()+' &nbsp; '+s),'u5Counts'))
  +trace('hamster dogs spiders snakes')
  +group('D','Turn back to page 51. Where are the dogs?','Semak dengan lampu suluh atau aplikasi. Tulis nombor sangkar dan jawab soalan rakan.',
   dialogue('Are there any dogs in Cage 4?','No, there aren’t. The dogs are in Cage '+blank(18)+'.'));
  break;
 case 53:
  work=group('A','Read the poster on page 53. Circle.','Rujuk poster Animal Show. Bulatkan tempat, hari, masa dan bayaran yang betul.',
   row(photo(32,[705,86,399,422],'Animal Show poster',53,46)+list(['Place &nbsp; National Zoo / school','Day &nbsp; Monday / Sunday','Time &nbsp; 8 o’clock / 9 o’clock','Fee &nbsp; RM3 / RM5']),'spreadOut u5Poster'))
  +group('B','Help Ana write to Jon.','Gunakan maklumat poster. Lengkapkan empat tempat kosong seperti pada halaman 53.',
   '<div class="u5Letter">Hi Jon,<br>Let’s go and watch the '+blank(61)+'.<br>It is held at the '+blank(57)+'. It’s on '+blank(42)+'.<br>Let’s meet at '+blank(18)+' o’clock in the morning.<br>Please bring RM5 too. &nbsp; See you soon. &nbsp; Ana</div>')
  +trace('show zoo Sunday eight')
  +group('D','Remind Jon about the fee.','Tulis jumlah bayaran. Baca pesanan kepada rakan yang melakonkan watak Jon.',
   row('Please bring RM'+blank(24)+' too.','u5Line'));
 }
 return `<article class="u1Paper u5Paper" data-page="${pg}">
 <header><span>My English Buddy Year 1</span><span>Unit 5 &nbsp; / &nbsp; Animals Everywhere!</span><span>Page ${pg}</span></header>
 <h1>${title}</h1>
 ${row('Name '+blank(68)+' Class '+blank(26)+' Date '+blank(32),'pupilData')}
 <div class="u1Body">${work}</div>
 <footer><span>□ &nbsp; I can ${can}.</span><span>© Mr. Asnawi Romly</span></footer>
 <div class="u1Mark">© Mr. Asnawi Romly</div></article>`
}
