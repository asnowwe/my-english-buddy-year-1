'use strict';
// Unit 3. Image coordinates refer to a 1200-pixel-wide textbook spread.
function u3Sheet(id){
 const pg=Number(id);
 if(!Number.isInteger(pg)||pg<22||pg>31)return '';
 const group=(n,title,bm,html)=>`<section><h3><b>${n}</b>${title}</h3><p lang="ms">${bm}</p>${html}</section>`;
 const blank=(mm=25)=>'<span class="handLine" style="width:'+mm+'mm"></span>';
 const box=(val='')=>'<span class="numberBox">'+val+'</span>';
 const row=(content,cls='')=>'<div class="paperRow '+cls+'">'+content+'</div>';
 const opts=(list,cls='')=>row(list.map(s=>'<span>'+s+'</span>').join(''),'choices '+cls);
 const trace=(words,bm='Surih dua kali, kemudian salin sendiri. Sebut setiap perkataan.')=>group('C','Trace and copy.',bm,words.split(' ').map(w=>row('<strong>'+w+'</strong>'+tracePrint(w)+tracePrint(w)+blank(42),'handTrace')).join(''));
 const dialogue=(a,b)=>'<div class="paperTalk"><div><b>A</b>'+a+'</div><div><b>B</b>'+b+'</div></div>';
 const crop=(n,x,y,w,h,size,alt)=>`<span class="bookCrop" style="width:${size}mm;height:${size*h/w}mm"><img src="pages/${n}.jpg" alt="${alt}" style="width:${120000/w}%;left:${-100*x/w}%;top:${-100*y/h}%"></span>`;
 const cards=(items,cls='')=>row(items.map(a=>'<div>'+a+'</div>').join(''),'u3Cards '+cls);
 const words=(a,cls='')=>opts(a.split(' '),'u3Choices '+cls);
 const letter=()=>blank(10);
 const title=['Fun Toys • At the Toy Shop','Fun Toys • Chant and Count','My Favourite Toy','My Toy Box','Describing Toys','Colourful Toys','My Dream Toys • At the Shop','My Dream Toys • Three Weeks Later','Bring Your Toy Day','Ming’s Birthday Party'][pg-22];
 const can=['name five toys','chant and count to three','name my favourite toy','read five toy box words','describe two toys','say the colour of a toy','put four story pictures in order','give a reason for my choice','write about my favourite toy','use three clues to choose a gift'][pg-22];
 const list=items=>'<div class="u3List">'+items.map(s=>'<div>'+s+'</div>').join('')+'</div>';
 const toy=(n,a,size,alt='Toy')=>crop(n,...a,size,alt);
 const pics=(n,frames,size)=>cards(frames.map((a,i)=>'<b>'+(i+1)+'</b><div class="u3Frame">'+toy(n,a,Math.min(size,23*a[2]/a[3]))+'</div>'),'u3Details');
 let work='';
 switch(pg){
 case 22:
  work=group('A','Find three toys. Circle the words.','Lihat gambar dan bulatkan nama mainan. Sebut nama itu.',
   cards([[18,[297,624,95,116],24,'kite boat'],[17,[109,534,105,89],34,'train boat'],[17,[215,475,115,55],45,'train kite']].map(([n,a,size,pair])=>toy(n,a,size)+words(pair))))
  +group('B','Finish the words. Write t or b.','Lengkapkan nama mainan. Tunjuk kedua-duanya pada halaman 22.',
   row(toy(17,[79,622,233,189],36,'Bike')+'<span>'+letter()+'ike</span>'+toy(17,[261,682,73,72],26,'Spinning top')+'<span>'+letter()+'op</span>','spreadOut large'))
  +trace('kite train boat bike')
  +group('D','Name a toy. Act it out.','A sebut nama mainan. B tandakan aksi yang sesuai dan lakonkannya. Tukar peranan.',
   dialogue('A kite! &nbsp; / &nbsp; A train!','□ I fly my kite. &nbsp; &nbsp; □ I ride on a train.'));
  break;
 case 23:
  work=group('A','Look and write the picture number.','Tulis nombor gambar bagi setiap mainan. Cari mainan itu pada halaman 23.',
   pics(17,[[701,0,216,102],[1038,129,84,169],[1009,335,136,126],[1024,455,76,117]],39)
   +cards(['robot','doll','plane','teddy bear'].map(w=>box()+' '+w),'u3WordNum'))
  +group('B','Draw one seed in each hole. Count.','Lukis satu biji congkak dalam setiap lubang. Tulis jumlahnya dan kira dengan kuat.',
   row(toy(18,[140,634,139,65],46,'Congkak board')+'<div class="u3Seeds"><i></i><i></i><i></i></div><span>'+box()+' seeds</span>','spreadOut'))
  +trace('plane robot doll bear')
  +group('D','Chant and move.','Ikut rentak halaman 23. Bulatkan aksi yang betul dan lakonkannya bersama rakan.',
   list(['1 &nbsp; <b>Hug &nbsp; / &nbsp; Fly</b> &nbsp; the doll.','2 &nbsp; <b>Ride &nbsp; / &nbsp; Drop</b> &nbsp; a seed into the congkak board.']));
  break;
 case 24:
  work=group('A','Who likes each toy? Write 1 to 4.','Baca dialog pada halaman 24. Tulis nombor murid bagi setiap mainan.',
   pics(18,[[49,389,78,87],[172,382,92,83],[314,388,77,91],[451,380,88,81]],22)
   +cards([[44,624,89,99,'robot'],[295,625,97,118,'kite'],[418,633,116,91,'train'],[139,628,143,73,'congkak']].map(([x,y,w,h,s])=>crop(18,x,y,w,h,Math.min(34,20*w/h),s)+box()+' '+s),'u3WordNum'))
  +group('B','Look at the top of page 24. Circle.','Lihat dua murid di atas halaman 24. Bulatkan mainan kegemaran mereka.',
   list(['The boy likes the &nbsp; <b>train &nbsp; / &nbsp; robot</b>.','The girl likes the &nbsp; <b>kite &nbsp; / &nbsp; teddy bear</b>.']))
  +trace('train robot kite congkak')
  +group('D','Ask a friend. Swap roles.','Tulis pilihan sendiri. Tanya rakan dan dengar jawapannya. Tukar peranan.',
   dialogue('My favourite toy is a '+blank(43)+'. What about you?','My favourite toy is a '+blank(43)+'.'));
  break;
 case 25:
  work=group('A','Fill the gaps. Use g, o, c, k or ck.','Baca setiap perkataan pada halaman 25. Isikan huruf yang hilang.',
   cards([[648,342,79,110,'_irl'],[895,348,115,107,'b_x'],[692,472,133,88,'_ar'],[971,476,106,137,'_ey'],[819,608,129,96,'blo_s']].map(([x,y,w,h,s])=>crop(18,x,y,w,h,Math.min(32,23*w/h),'Sound clue')+s.replace('_',blank(s==='blo_s'?12:9))),'u3Phonics'))
  +group('B','Circle the key. Tick three toys.','Bulatkan kunci di tangan murid. Tandakan tiga mainan dalam kotak.',
   row(toy(18,[704,143,150,140],45,'Girl and toy box')+list(['□ a car &nbsp; &nbsp; &nbsp; □ a train','□ a kite &nbsp; &nbsp; &nbsp; □ a boat','□ blocks &nbsp; &nbsp; □ a doll']),'spreadOut'))
  +trace('girl box car key','Surih dua kali dan salin. Gariskan huruf yang diisi dalam A.')
  +group('D','Show and tell.','Bayangkan kotak itu milik kamu. Tunjuk satu mainan dan jawab soalan rakan.',
   dialogue('What have you got?','I’ve got '+blank(63)+'.'));
  break;
 case 26:
  work=group('A','Read and circle one toy in each pair.','Baca frasa dan bulatkan satu gambar yang betul bagi setiap pasangan.',
   cards([[48,86,222,106,'a new robot'],[311,92,211,100,'a small ball'],[280,278,269,77,'a long congkak']].map(([x,y,w,h,s])=>crop(19,x,y,w,h,56,'Toy pair')+s),'u3Pair'))
  +group('B','Write a or an. Read both phrases.','Rujuk dua anak patung pada halaman 26. Tulis a atau an.',
   row(crop(19,70,248,70,110,20,'Doll')+'<div>'+blank(17)+' beautiful doll</div>'+crop(19,193,248,71,110,20,'Doll')+'<div>'+blank(17)+' ugly doll</div>','spreadOut'))
  +trace('new old big small')
  +group('D','Point to a ball and describe it.','A tanya. B tunjuk satu bola dalam A dan sebut saiznya. Tukar giliran.',
   dialogue('What have you got?','I’ve got a '+blank(38)+' ball.'));
  break;
 case 27:
  work=group('A','Find the colours on page 27.','Rujuk gambar berwarna dalam buku. Bulatkan warna mainan mengikut nombor gambar.',
   '<div class="u3ColourList">'+['2 &nbsp; car &nbsp; <b>yellow / pink</b>','4 &nbsp; robot &nbsp; <b>black / green</b>','5 &nbsp; train &nbsp; <b>purple / red</b>','7 &nbsp; doll &nbsp; <b>pink / orange</b>','8 &nbsp; doll &nbsp; <b>pink / green</b>'].map(s=>'<div>'+s+'</div>').join('')+'</div>')
  +group('B','Read and circle the correct phrase.','Gunakan gambar 1, 3 dan 7 dalam buku jika salinan ini hitam putih.',
   cards([[675,230,95,53,'a blue car','a red car'],[954,195,53,89,'a green robot','a white robot'],[952,362,77,92,'an orange doll','a pink doll']].map(([x,y,w,h,a,b])=>crop(19,x,y,w,h,Math.min(40,24*w/h),'Toy')+a+'<br>'+b),'u3ColourPics'))
  +trace('pink green black purple')
  +group('D','Ask about the car.','Tunjuk kereta di bahagian bawah halaman 27. Lengkapkan jawapan dan tukar peranan.',
   dialogue('What’s this?','It’s a '+blank(35)+' '+blank(36)+'.'));
  break;
 case 28:
  work=group('A','Put the story in order. Write 1 to 4.','Rujuk cerita pada halaman 28. Nomborkan gambar mengikut urutan.',
   cards([[92,398,206,131],[87,166,204,132],[320,547,205,146],[336,231,202,131]].map(a=>toy(20,a,42,'Story picture')+box()),'u3Frames'))
  +group('B','Read and write. Use big, save or blue.','Lengkapkan ayat. Lihat gambar pesawat dan bot dalam buku.',
   list(['1 &nbsp; Look! A '+blank(39)+' plane.','2 &nbsp; It’s a '+blank(39)+' boat.','3 &nbsp; Let’s '+blank(39)+' our money.']))
  +trace('shop plane boat save')
  +group('D','Act out picture 4.','A jadi Ming dan B jadi Jon. Tunjuk dompet kosong dan lakonkan dialog.',
   dialogue('We don’t have much money.','Let’s '+blank(36)+' our money.'));
  break;
 case 29:
  work=group('A','Read pages 28 and 29. Circle Yes or No.','Setiap nombor merujuk gambar dalam cerita. Bulatkan Yes atau No.',
   '<div class="u3Check">'+['They are at the toy shop.','The plane is blue.','The boat is small.','Ming is happy.','They have money.','They buy new toys.'].map((s,i)=>row('<span>'+(i+1)+' &nbsp; '+s+'</span><b>Yes &nbsp; &nbsp; No</b>')).join('')+'</div>')
  +group('B','Look at pictures 5 and 6. Circle.','Bulatkan tempoh menabung dan dua mainan yang dibeli.',
   row(toy(20,[954,150,188,116],52,'Two friends with their toys')+list(['<b>three weeks &nbsp; / &nbsp; three days</b>','a plane &nbsp; • &nbsp; a ball &nbsp; • &nbsp; a boat']),'spreadOut'))
  +trace('toy money buy new')
  +group('D','Choose a toy. Say why.','Pilih mainan pada halaman 29. Beri sebab seperti “it is fun” atau “I like cars”.',
   dialogue('What do you want to buy? Why?','I want a '+blank(33)+' because '+blank(66)+'.'));
  break;
 case 30:
  work=group('A','Read the chat. Write the missing words.','Lengkapkan mesej. Pilih ball, congkak, boat atau robot.',
   cards([[291,313,82,63,'Ana'],[304,398,50,63,'Rani'],[302,489,63,63,'Ming'],[279,581,121,51,'Jon']].map(([x,y,w,h,s])=>'<b>'+s+'</b><div class="u3Frame">'+crop(21,x,y,w,h,Math.min(41,23*w/h),'Toy')+'</div>It’s a<br>'+blank(40)+'.'),'u3Replies'))
  +group('B','Whose toy is it? Circle the name.','Rujuk mesej pada halaman 30. Bulatkan nama pemilik mainan.',
   list(['1 &nbsp; A ball &nbsp; → &nbsp; <b>Ming &nbsp; / &nbsp; Rani</b>','2 &nbsp; A congkak &nbsp; → &nbsp; <b>Ana &nbsp; / &nbsp; Jon</b>','3 &nbsp; A boat &nbsp; → &nbsp; <b>Ana &nbsp; / &nbsp; Ming</b>']))
  +trace('boat robot ball congkak')
  +group('D','Reply to Mr Omar.','Pilih mainan kamu untuk dibawa ke sekolah. Tulis mesej dan baca kepada rakan.',
   dialogue('What’s your favourite toy?','My favourite toy is a '+blank(57)+'.'));
  break;
 case 31:
  work=group('A','Read the chat. Circle Ming’s favourites.','Rujuk mesej pada halaman 31 dalam buku. Bulatkan tiga petunjuk.',
   list(['1 &nbsp; Toy &nbsp; &nbsp; &nbsp; <b>train &nbsp; / &nbsp; plane</b>','2 &nbsp; Colour &nbsp; <b>red &nbsp; / &nbsp; blue</b>','3 &nbsp; Number &nbsp; <b>six &nbsp; / &nbsp; seven</b>']))
  +group('B','Which plane should we buy? Tick one.','Tandakan satu pesawat yang sepadan dengan semua petunjuk dalam A.',
   cards([[798,694,76,49,'A','blue'],[890,694,78,49,'B','red'],[982,694,78,49,'C','red']].map(([x,y,w,h,k,c])=>crop(21,x,y,w,h,43,'Plane '+k)+'□ &nbsp; '+k+' &nbsp; · &nbsp; '+c),'u3ColourPics'))
  +trace('plane red seven toy')
  +group('D','Describe the present.','A tanya. B nyatakan warna dan nombor pada hadiah itu. Lengkapkan ayat.',
   dialogue('What is it?','It’s a '+blank(29)+' plane. It has the number '+blank(28)+'.'));
 }
 return `<article class="u1Paper u3Paper" data-page="${pg}">
 <header><span>My English Buddy Year 1</span><span>Unit 3 &nbsp; / &nbsp; Playtime</span><span>Page ${pg}</span></header>
 <h1>${title}</h1>
 ${row('Name '+blank(68)+' Class '+blank(26)+' Date '+blank(32),'pupilData')}
 <div class="u1Body">${work}</div>
 <footer><span>□ &nbsp; I can ${can}.</span><span>© Mr. Asnawi Romly</span></footer>
 <div class="u1Mark">© Mr. Asnawi Romly</div></article>`
}
