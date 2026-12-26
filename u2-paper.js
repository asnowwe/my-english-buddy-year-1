'use strict';
// Unit 2. Image coordinates refer to a 1200-pixel-wide textbook spread.
function u2Sheet(id){
 const pg=Number(id);
 if(!Number.isInteger(pg)||pg<10||pg>21)return '';
 const group=(n,title,bm,html)=>`<section><h3><b>${n}</b>${title}</h3><p lang="ms">${bm}</p>${html}</section>`;
 const blank=(mm=25)=>'<span class="handLine" style="width:'+mm+'mm"></span>';
 const box=(val='')=>'<span class="numberBox">'+val+'</span>';
 const row=(content,cls='')=>'<div class="paperRow '+cls+'">'+content+'</div>';
 const opts=(list,cls='')=>row(list.map(s=>'<span>'+s+'</span>').join(''),'choices '+cls);
 const trace=(words,bm='Surih dua kali, kemudian salin sendiri. Sebut setiap perkataan.')=>group('C','Trace and copy.',bm,words.split(' ').map(w=>row('<strong>'+w+'</strong>'+tracePrint(w)+tracePrint(w)+blank(42),'handTrace')).join(''));
 const dialogue=(a,b)=>'<div class="paperTalk"><div><b>A</b>'+a+'</div><div><b>B</b>'+b+'</div></div>';
 const crop=(n,x,y,w,h,size,alt)=>`<span class="bookCrop" style="width:${size}mm;height:${size*h/w}mm"><img src="pages/${n}.jpg" alt="${alt}" style="width:${120000/w}%;left:${-100*x/w}%;top:${-100*y/h}%"></span>`;
 const cards=(items,cls='')=>row(items.map(a=>'<div>'+a+'</div>').join(''),'u2Cards '+cls);
 const words=(a,cls='')=>opts(a.split(' '),'u2Choices '+cls);
 const letter=()=>blank(10);
 const title=['Point and Name','What’s This?','Guess the Objects','Boom, Clap, Grab','Oh, No! • At Home','Oh, No! • At School','Ready to Learn','Ask Politely','Where Is It?','Look and Write','Hello, Friends! • Review','My Happy Classroom • Review'][pg-10];
 const can=['name three things in my classroom','say what an object is','ask and answer a yes or no question','hear the sounds of i, n, m and d','put four pictures in order','name things in the story','follow classroom instructions','ask politely','use on, in and under','write where things are','greet a friend and say my age','name the colours of our flag'][pg-10];
 let work='';
 switch(pg){
 case 10:
  work=group('A','Look and circle.','Bulatkan perkataan yang sepadan dengan setiap gambar.',
   cards([crop(11,410,34,104,119,23,'Clock')+words('clock bag'),crop(11,3,101,267,205,34,'Window')+words('desk window'),crop(11,555,528,157,281,15,'Chair')+words('chair book')]))
  +group('B','Look on the desk. Write 1 or 2.','Tulis nombor gambar dalam kotak. Tunjuk kedua-dua benda pada halaman 10.',
   row('<b>1</b>'+crop(11,335,591,151,49,36,'Coloured pencils')+'<b>2</b>'+crop(11,309,548,108,45,34,'Pencil case')+'<div>'+row(box()+'pencil case')+row(box()+'coloured pencils')+'</div>','u2Identify'))
  +trace('clock window chair pencil')
  +group('D','Play “Point to it”.','Pilih satu perkataan dalam A. Beri arahan dan minta rakan tunjuk objek. Tukar peranan.',
   dialogue('Point to the '+blank(45)+', please.','Here it is!'));
  break;
 case 11:
  work=group('A','Finish the words.','Tulis huruf yang hilang. Rujuk kad pada papan putih di halaman 11.',
   cards([crop(11,686,151,81,66,32,'Ruler')+'r'+letter()+'ler',crop(11,775,149,87,64,36,'Rubber')+'r'+letter()+'bber',crop(11,873,145,88,67,34,'Book')+'b'+letter()+' '+letter()+'k'],'large'))
  +group('B','Draw lines to match.','Padankan perkataan dengan gambar. Tunjuk benda yang sama di dalam kelas.',
   ['desk','bag','marker'].map((s,i)=>row('<span>'+s+'</span><span>'+[crop(15,703,220,109,128,12,'Bag'),crop(11,887,415,90,18,32,'Marker'),crop(12,1044,283,66,66,14,'Desk')][i]+'</span>','linkPair u2Match')).join(''))
  +trace('ruler rubber book bag')
  +group('D','Point and ask.','Tunjuk papan putih dalam buku. Lengkapkan jawapan bersama rakan. Tukar peranan.',
   dialogue('What’s this?','It’s a '+blank(60)+'.'));
  break;
 case 12:
  work=group('A','Read each question. Circle Yes or No.','Lihat benda yang dipegang. Baca soalan bersama rakan dan bulatkan jawapan.',
   cards([[92,282,94,107,'ruler'],[325,272,100,112,'rubber'],[79,518,82,81,'book'],[72,651,85,88,'ruler']].map(([x,y,w,h,n],i)=>crop(12,x,y,w,h,28,'Picture '+(i+1))+'<b>'+(i+1)+'</b> Is it a '+n+'?'+words('Yes No')),'u2Ask'))
  +group('B','Say what it is. Finish each reply.','Pilih pen atau pencil case untuk membetulkan tekaan yang salah.',
   opts(['2 &nbsp; It’s a '+blank(36)+'.','4 &nbsp; It’s a '+blank(53)+'.']))
  +trace('ruler pen book case')
  +group('D','Hide an object. Guess and swap.','Sorok satu objek. Rakan meneka. Jawab dan tunjukkan objek. Tukar peranan.',
   dialogue('Is it a '+blank(45)+'?','Yes, it is. &nbsp; / &nbsp; No, it isn’t. It’s a '+blank(43)+'.'));
  break;
 case 13:
  work=group('A','Say each word. Write n, d, i or m.','Sebut nama setiap benda. Tulis huruf yang hilang.',
   cards([[697,130,65,63,'b_n'],[1023,141,93,45,'pe_'],[689,289,92,62,'_ap'],[1041,284,67,65,'_esk']].map(([x,y,w,h,s])=>'<div class="u2Sound">'+crop(12,x,y,w,h,25,'Sound picture')+'</div>'+s.replace('_',letter())),'large'))
  +group('B','Circle the letter for each sound.','Dengar bunyi yang disebut oleh guru. Bulatkan huruf itu dalam setiap perkataan.',
   cards(['i · zip','n · ten','m · mother','d · red'].map(s=>'<b>'+s[0]+'</b> → '+s.slice(4)),'u2Hear'))
  +trace('bin pen map desk','Surih dan salin. Gariskan huruf yang kamu tulis dalam A.')
  +group('D','Boom, Clap, Grab!','Tepuk tangan. Sebut satu bunyi. Rakan menyentuh kotak huruf yang betul. Tukar peranan.',
   cards([...'imdn'].map(k=>'<strong>'+k+'</strong>'),'u2Clap'));
  break;
 case 14:
  work=group('A','What happens first? Write 1 to 4.','Lihat cerita pada halaman 14. Nomborkan gambar mengikut urutan.',
   cards([[81,422,189,123],[97,186,184,120],[338,575,189,123],[342,303,166,108]].map(a=>crop(13,...a,41,'Story picture')+box()),'u2Frames'))
  +group('B','Read and circle.','Bulatkan perkataan yang sepadan dengan cerita.',
   '<div class="u2List"><div>Ming looks for his &nbsp; <b>pencil &nbsp; / &nbsp; desk</b> &nbsp; at home.</div><div>Mum says, “Wait! Your &nbsp; <b>ruler &nbsp; / &nbsp; bag</b> !”</div><div>A &nbsp; <b>book &nbsp; / &nbsp; chair</b> &nbsp; falls out.</div></div>')
  +trace('Mum pencil bag book')
  +group('D','Act out picture 3.','Seorang murid menjadi Ming dan seorang lagi menjadi ibu. Lakonkan dan tukar peranan.',
   dialogue('Bye, Mum.','Wait! Your '+blank(33)+'!'));
  break;
 case 15:
  work=group('A','What’s this? Write the picture number.','Lihat gambar kecil ini. Tulis nombor yang betul di sebelah setiap perkataan.',
   cards([686,798,910,1025].map((x,i)=>'<b>'+(i+1)+'</b>'+crop(13,x,639,87,89,26,'Detail '+(i+1))),'u2Details')
    +cards(['book','bag','pencil','ruler'].map(s=>box()+' '+s),'u2WordNum'))
  +group('B','Read the story. Write Ming or book.','Lengkapkan dialog pada halaman 15. Sebut dengan nada ceria, kemudian nada risau.',
   opts(['“Hello, '+blank(36)+'.”','“Where’s my '+blank(32)+'?”']))
  +trace('bag ruler book pencil')
  +group('D','Point, ask and answer.','Pilih satu gambar dalam A. Tanya rakan, kemudian cari objek itu dalam cerita.',
   dialogue('What’s this?','It’s a '+blank(49)+'.'));
  break;
 case 16:
  work=group('A','Number the actions from 1 to 4.','Ikut lagu Ready to Learn pada halaman 16. Nomborkan aksi mengikut urutan lagu.',
   row([['Open your book.','Sit down.'],['Line up.','Clean your desk.']].map(list=>'<div>'+list.map(s=>row(box()+s)).join('')+'</div>').join(''),'u2Action'))
  +group('B','Read and circle the letters.','Bulatkan huruf yang ditunjukkan dalam setiap perkataan. Sebut bersama guru.',
   cards(['i · sit','n · on','m · me','d · desk'].map(s=>'<b>'+s[0]+'</b> → '+s.slice(4)),'u2Hear'))
  +trace('line clean open sit')
  +group('D','Sing and act.','Pilih satu arahan dalam A dan sebut mengikut rentak. Rakan membuat aksi. Tukar peranan.',
   row(crop(14,87,319,137,294,17,'Singer')+'<div>'+row('□ I said the words.')+row('□ I did the action.')+'</div>'+crop(14,402,306,171,316,20,'Singer'),'spreadOut'));
  break;
 case 17:
  work=group('A','Which picture? Write 1 to 4.','Padankan setiap arahan dengan nombor gambar yang betul.',
   cards([[682,341],[943,343],[692,554],[941,553]].map(([x,y],i)=>'<b>'+(i+1)+'</b>'+crop(14,x,y,202,119,42,'Picture '+(i+1))),'u2Details')
    +row([['Pass me a ruler, please.','Open your book, please.'],['Sit at your desk, please.','Close your bag, please.']].map(list=>'<div>'+list.map(s=>row(box()+s)).join('')+'</div>').join(''),'u2Action u2Please'))
  +group('B','Write the missing words.','Gunakan perkataan dalam A untuk melengkapkan arahan.',
   opts(['Close your '+blank(25)+'.','Open your '+blank(25)+'.','Pass me a '+blank(25)+'.'],'u2Short'))
  +trace('close open pass sit')
  +group('D','Ask a friend politely.','Minta pembaris dengan sopan. Ucapkan terima kasih dan tukar peranan.',
   dialogue('Pass me a ruler, please.','Here you are. &nbsp; &nbsp; <b>A</b>Thank you.'));
  break;
 case 18:
  work=group('A','Where is the cat? Circle the word.','Lihat kedudukan kucing. Bulatkan perkataan yang betul.',
   cards([[51,203,137,141,'under on'],[222,204,132,139,'in on'],[394,209,140,134,'on under']].map(([x,y,w,h,s])=>crop(15,x,y,w,h,31,'Cat')+words(s))))
  +group('B','Look and write on, in or under.','Lengkapkan frasa, kemudian sebut kedudukan pemadam, pembaris dan pen.',
   cards([[102,409,147,116,'the desk'],[106,544,135,75,'the case'],[115,635,110,123,'the chair']].map(([x,y,w,h,s])=>'<div class="u2Where">'+crop(15,x,y,w,h,Math.min(36,26*w/h),'Object')+'</div>'+blank(24)+' '+s),'u2Place'))
  +trace('on in under cat')
  +group('D','Ask a friend.','Tanya tentang pembaris dalam gambar B. Kemudian tukar objek dan ulang.',
   dialogue('Where’s the ruler?','It’s '+blank(30)+' the pencil case.'));
  break;
 case 19:
  work=group('A','Find the pencil and the book.','Bulatkan pensel. Gariskan buku dalam gambar.',
   crop(15,673,202,369,184,94,'Classroom scene'))
  +group('B','Finish each sentence.','Lengkapkan ayat. Gunakan on, in, under, desk atau bag. Boleh guna lebih daripada sekali.',
   '<div class="u2Sentences">'+['The pencil is '+blank(31)+' the desk.','The bag is '+blank(31)+' the chair.','The cat is '+blank(31)+' the '+blank(40)+'.','The book is '+blank(31)+' the '+blank(40)+'.'].map((s,i)=>'<div>'+(i+1)+' &nbsp; '+s+'</div>').join('')+'</div>')
  +trace('desk chair bag book')
  +group('D','Cover the answers. Ask and say.','Tutup jawapan dalam B. Tanya rakan dan tunjuk kucing semasa menjawab.',
   dialogue('Where’s the cat?','The cat is '+blank(32)+' the '+blank(35)+'.'));
  break;
 case 20:
  work=group('A','Play spaces 1 and 7. Circle the answers.','Main permainan halaman 20. Bulatkan jawapan yang betul bagi petak 1 dan 7.',
   row(crop(15,393,210,142,132,38,'Cat and chair')+'<div class="u2List"><div>1 &nbsp; We say hello to greet others.</div>'+words('Yes No')+'<div>7 &nbsp; The cat is <b>on / under</b> the chair.</div></div>','spreadOut'))
  +group('B','Space 9. Count and write.','Tulis nombor yang hilang. Tunjuk dan sebut nombor satu hingga sepuluh.',
   row([1,'',3,'',5,'',7,8,'',10].map(n=>box(n)).join(''),'sequence'))
  +trace('hello cat ten age')
  +group('D','Play with a partner.','Di petak 8, gerak satu petak ke hadapan. Di petak 10, langkau satu giliran. Di petak 11, jawab.',
   dialogue('Hello! How old are you?','Hi! I’m '+blank(39)+' years old.'));
  break;
 case 21:
  work=group('A','Space 3. Tick four colours.','Rujuk bendera Malaysia pada halaman 21. Tandakan empat warna bendera.',
   row(crop(16,1020,271,93,48,46,'Malaysian flag')+'<div class="u2List">'+opts(['□ red','□ green','□ blue'])+opts(['□ white','□ yellow','□ pink'])+'</div>','spreadOut'))
  +group('B','Play spaces 5 and 12.','Petak 5, tunjuk dan sebut tiga benda di dalam kelas. Petak 12, bulatkan dua jawapan.',
   '<div class="u2List"><div>5 &nbsp; I can see a '+blank(27)+', a '+blank(27)+' and a '+blank(27)+'.</div>'
   +row(crop(16,787,636,79,52,29,'Object in space 12')+'<div>12 &nbsp; Is it a ruler? &nbsp; <b>Yes / No</b><br>It’s a &nbsp; <b>ruler / rubber</b> .</div>','spreadOut')+'</div>')
  +trace('red white blue yellow')
  +group('D','Where do you go next?','Ikut arahan pada papan permainan. Tulis nombor petak seterusnya. Tunjuk cara bermain.',
   row(['2 → '+box(),'4 &nbsp; Lose a turn.','6 → '+box()].map(s=>'<span>'+s+'</span>').join(''),'spreadOut'));
 }
 return `<article class="u1Paper u2Paper" data-page="${pg}">
 <header><span>My English Buddy Year 1</span><span>Unit 2 &nbsp; / &nbsp; My Happy Classroom</span><span>Page ${pg}</span></header>
 <h1>${title}</h1>
 ${row('Name '+blank(68)+' Class '+blank(26)+' Date '+blank(32),'pupilData')}
 <div class="u1Body">${work}</div>
 <footer><span>□ &nbsp; I can ${can}.</span><span>© Mr. Asnawi Romly</span></footer>
 <div class="u1Mark">© Mr. Asnawi Romly</div></article>`
}
