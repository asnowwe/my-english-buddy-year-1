'use strict';
// A printable classroom activity for each page of Hello, Friends!
function u1Sheet(id){
 const pg=Number(id);
 if(!Number.isInteger(pg)||pg<1||pg>9)return '';
 const group=(n,title,bm,html)=>`<section><h3><b>${n}</b>${title}</h3><p lang="ms">${bm}</p>${html}</section>`;
 const blank=(mm=25)=>'<span class="handLine" style="width:'+mm+'mm"></span>';
 const box=(val='')=>'<span class="numberBox">'+val+'</span>';
 const icon=(paths,w=20)=>`<svg viewBox="0 0 60 60" width="${w}mm" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
 const sun=icon('<circle cx="30" cy="30" r="15"/><path d="M30 4v6m0 40v6M4 30h6m40 0h6M11 11l5 5m28 28 5 5M11 49l5-5m28-28 5-5M24 27v2m12-2v2M25 35q5 6 10 0"/>',12);
 const moon=icon('<path d="M40 9a22 22 0 1 0 12 33A23 23 0 0 1 40 9ZM45 17v12m-6-6h12M30 14v5m-2.5-2.5h5"/>',12);
 // Crop the current textbook spread. Relative coordinates also work on higher-resolution JPEGs.
 const crop=(n,x,y,w,h,size,alt)=>`<span class="bookCrop" style="width:${size}mm;height:${size*h/w}mm"><img src="pages/${n}.jpg" alt="${alt}" style="width:${120000/w}%;left:${-100*x/w}%;top:${-100*y/h}%"></span>`;
 const row=(content,cls='')=>'<div class="paperRow '+cls+'">'+content+'</div>';
 const opts=(list,cls='')=>row(list.map(s=>'<span>'+s+'</span>').join(''),'choices '+cls);
 const trace=words=>words.map(w=>row('<strong>'+w+'</strong>'+tracePrint(w)+tracePrint(w)+blank(42),'handTrace')).join('');
 const dialogue=(a,b)=>'<div class="paperTalk"><div><b>A</b>'+a+'</div><div><b>B</b>'+b+'</div></div>';
 const bank=(list)=>row(list.split(' ').map(x=>'<span>'+x+'</span>').join(''),'paperBank');
 const match=(left,right)=>left.map((word,i)=>row('<span>'+word+'</span><span>'+right[i]+'</span>','linkPair')).join('');
 const title=['','Hello, Mr Omar!','Let’s be friends','Look and count','How old are you?','Fun colours','Colourful ABCs','Before and after','My name card','First sounds'][pg];
 const can=['','greet my teacher','say my name','count to ten','say my age','name four colours','read capital letters','name the next letter','introduce myself','hear the first sound'][pg];
 let work='';
 switch(pg){
 case 1:
  work=group('A','Circle the greeting.','Lihat gambar. Bulatkan ucapan yang sesuai untuk setiap waktu.',
   row(crop(6,205,129,119,234,22,'Mr Omar')+'<div>'+row(sun+'<span>Good morning!</span><span>Good night!</span>','salute')+row(moon+'<span>Good night!</span><span>Good morning!</span>','salute')+'</div>','spreadOut'))
  +group('B','Draw lines to match the replies.','Padankan setiap sapaan atau soalan dengan jawapan yang sesuai.',
   match(['Good morning, class!','How are you?','Nice to meet you.'],['I am fine. Thank you.','Nice to meet you, too.','Good morning, Mr Omar!']))
  +group('C','Trace and copy.','Surih dua kali. Kemudian salin sendiri.',trace(['Hi','Hello','morning']))
  +group('D','Greet a friend.','Lambai kepada rakan. Sebut dan tukar peranan.',dialogue('Hi! How are you?','I am fine. Thank you.'));
  break;
 case 2:
  work=group('A','Who is it? Circle the name.','Rujuk buku halaman 2. Bulatkan nama yang betul di bawah setiap gambar.',
   row([[154,205,'Ana','Rani'],[255,200,'Jon','Ming'],[357,194,'Ming','Jon'],[452,196,'Rani','Ana']].map(([x,y,a,b])=>'<div>'+crop(7,x,y,84,86,26,'Pupil')+opts([a,b])+'</div>').join(''),'faces'))
  +group('B','Write the first letter.','Pilih huruf besar yang betul untuk melengkapkan nama.',
   bank('M R A J')+opts(['na','ing','on','ani'].map(s=>blank(14)+s),'large'))
  +group('C','Trace and copy the names.','Surih dan salin nama. Mulakan dengan huruf besar.',trace(['Ana','Ming','Jon','Rani']))
  +group('D','Meet a new friend.','Isi nama panggilan. Lakonkan dialog dan tukar peranan.',dialogue('Hello! What’s your name?','I’m '+blank(50)+'. Nice to meet you.'));
  break;
 case 3:
  work=group('A','Count the objects. Write each number.','Kira objek dalam gambar di sebelah kiri sahaja. Tandakan objek yang sudah dikira.',
   row(crop(7,659,417,321,332,68,'Count these objects')+'<div class="countTargets">'+[['pencils',1021,455],['books',1021,500],['clocks',1021,553],['whiteboards',1021,604],['school bags',1021,654]].map(([w,x,y])=>row(crop(7,x,y,54,46,13,w)+'<span>'+w+'</span>'+box())).join('')+'</div>','spreadOut'))
  +group('B','Fill in the missing numbers.','Sebut satu hingga sepuluh. Tulis nombor yang tertinggal.',row([1,'',3,'',5,6,'',8,'',10].map(n=>box(n)).join(''),'sequence'))
  +group('C','Trace and copy.','Surih dan salin perkataan nombor.',trace(['one','three','seven']))
  +group('D','Ask and answer.','Tanya rakan tentang beg sekolah dalam gambar. Tukar objek dan ulang.',dialogue('How many school bags?','I can see '+blank(29)+' school bags.'));
  break;
 case 4:
  work=group('A','Circle the right age.','Baca dialog pada halaman 4. Bulatkan umur Ming dan Rani.',
   row(crop(8,90,207,199,176,45,'Ming and Rani')+'<div>'+opts(['Ming is','six','seven'])+opts(['Rani is','six','seven'])+'</div>','spreadOut ages'))
  +group('B','How old are you?','Tulis umur kamu. Lukis lilin di atas kek mengikut umur kamu.',
   row('<div>I’m '+blank(25)+' years old.</div>'+icon('<path d="M5 54h50M9 53V32h42v21M9 36q5 9 10 0 5 9 10 0 5 9 10 0 5 9 12 0M11 46h38"/>',49),'spreadOut cake'))
  +group('C','Trace and copy.','Surih dan salin. Kemudian sebut setiap perkataan.',trace(['six','seven','old']))
  +group('D','Interview a friend.','Tanya nama panggilan dan umur rakan. Tulis jawapan dan tukar peranan.',
   dialogue('Hi! What’s your name? &nbsp; How old are you?','I’m '+blank(41)+'. &nbsp; I’m '+blank(26)+' years old.'));
  break;
 case 5:
  work=group('A','Read and colour.','Rujuk halaman 5. Warnakan bulatan mengikut ayat. Biarkan putih untuk white.',
   row([['Rani','red'],['Ming','white'],['Ana','blue'],['Jon','yellow']].map(([n,c])=>'<div><b>'+n+'</b><div>I like '+c+'.</div>'+icon('<circle cx="30" cy="30" r="27"/>',21)+'</div>').join(''),'colours'))
  +group('B','Play I Spy. Draw what you see.','Cari dan lukis satu benda di kelas bagi setiap warna di bawah.',
   row(['red','yellow','blue'].map(c=>'<div>I spy something '+c+'.</div>').join(''),'drawBoxes'))
  +group('C','Trace and copy.','Surih dan salin empat perkataan warna.',trace(['red','white','blue','yellow']))
  +group('D','Tell a friend.','Nyatakan warna kegemaran kamu. Kemudian tanya rakan.',dialogue('What colour do you like?','I like '+blank(45)+'. What about you?'));
  break;
 case 6:
  work=group('A','Sing and fill in the gaps.','Nyanyi bersama guru. Tulis huruf besar yang tertinggal. Semak pada halaman 6.',
   ['ABC_EFG','H_JKL_N','OPQ_STU','V_XY_'].map(line=>row([...line].map(x=>x==='_'?box():'<span>'+x+'</span>').join(''),'letterTrack')).join(''))
  +group('B','Listen and circle.','Guru menyebut satu huruf bagi setiap baris. Bulatkan huruf yang didengar.',
   row(['B D P','M N W','S X Z'].map((s,i)=>'<div><b>'+(i+1)+'</b>'+s+'</div>').join(''),'letterListen'))
  +group('C','Trace the capitals. Write them again.','Surih setiap huruf besar. Tulis sekali lagi di bawahnya.',
   row([...'ABDGJMSTXZ'].map(c=>'<span>'+tracePrint(c)+blank(13)+'</span>').join(''),'letterCopy'))
  +group('D','Colour and point.','Warnakan huruf mengikut arahan. Tunjuk dan sebut kepada rakan.',
   row([['A','red'],['B','yellow'],['G','blue'],['Z','pink']].map(([c,w])=>'<div><b>'+c+'</b>'+w+'</div>').join(''),'colourLetters'));
  break;
 case 7:
  work=group('A','Write the letter before or after.','Lengkapkan urutan huruf kecil. Rujuk halaman 7 jika perlu.',
   ['ab_ _st mn_','_pq tu_ _yz'].map(line=>row(line.split(' ').map(s=>'<div>'+[...s].map(c=>c==='_'?box():c).join('')+'</div>').join(''),'neighbours')).join(''))
  +group('B','Match the big and small letters.','Padankan huruf besar dengan huruf kecil.',match(['B','G','R','T'],['r','t','b','g']))
  +group('C','Trace and write.','Surih huruf kecil dan tulis sekali lagi di bawahnya.',
   row([...'bdgpqrstyz'].map(c=>'<span>'+tracePrint(c)+blank(13)+'</span>').join(''),'letterCopy'))
  +group('D','Take turns. Write and say.','Bergilir-gilir bertanya dan menjawab. Tulis jawapan pada garisan.',
   dialogue('What’s after b? &nbsp; '+blank(22),'What’s before s? &nbsp; '+blank(22)));
  break;
 case 8:
  work=group('A','Read Jon’s card. Circle the answers.','Rujuk halaman 8. Bulatkan maklumat yang betul tentang Jon.',
   row(crop(10,203,47,301,359,31,'Jon')+'<div>'+opts(['Name','Ming','Jon'])+opts(['Age','seven','six'])+opts(['Colour','yellow','blue'])+'</div>','spreadOut ages'))
  +group('B','Trace and copy.','Surih dan salin perkataan untuk kad kamu.',trace(['name','age','colour']))
  +group('C','Make your own name card.','Lukis wajah kamu. Isi nama panggilan, umur dan warna kegemaran.',
   '<div class="nameCraft"><div class="portraitSpace">My picture</div><div><b>Hello, friends!</b><div>My name is '+blank(52)+'.</div><div>I’m '+blank(27)+' years old.</div><div>I like '+blank(47)+'.</div></div></div>')
  +group('D','Show and tell.','Tunjuk kad, baca kepada rakan dan tanda selepas menyebut setiap maklumat.',
   opts(['□ &nbsp; My name','□ &nbsp; My age','□ &nbsp; My colour']));
  break;
 case 9:
  work=group('A','Say the word. Circle the first letter.','Sebut perkataan bagi setiap gambar. Bulatkan huruf awal yang betul.',
   row([[sun,'sun','s','p'],
    [icon('<path d="M30 20C6 8 2 37 18 51Q23 55 30 52Q40 57 46 46C60 22 45 11 30 20ZM30 20Q30 9 25 5M31 15Q34 3 46 6Q44 16 31 15M16 27Q13 32 16 36"/>'),'apple','t','a'],
    [crop(6,205,129,119,165,16,'teacher'),'teacher','t','s'],
    [icon('<path d="M8 53L13 40L44 9Q47 6 51 10Q55 14 52 17L21 48ZM13 40L21 48M39 14L47 22M7 54L10 51M44 10L40 7L25 22"/>'),'pen','a','p']].map(([pic,word,l,r])=>'<div><div class="phonicsImage">'+pic+'</div><div>'+word+'</div>'+opts([l,r])+'</div>').join(''),'faces sounds'))
  +group('B','Sort the words.','Salin setiap perkataan mengikut huruf pertama.',
   bank('pink ant sit tall pen see two arm')+row([...'satp'].map(c=>'<div><b>'+c+'</b>'+blank(36)+blank(36)+'</div>').join(''),'soundSort'))
  +group('C','Trace and copy.','Surih dan salin. Sebut bunyi awal setiap perkataan.',trace(['sun','ant','talk','pen']))
  +group('D','Read and underline.','Baca bersama rakan. Gariskan dua perkataan yang bermula dengan huruf p.',
   row('Ming has a purple pen.','readAloud'));
 }
 return `<article class="u1Paper" data-page="${pg}">
 <header><span>My English Buddy Year 1</span><span>Unit 1 &nbsp; / &nbsp; Hello, Friends!</span><span>Page ${pg}</span></header>
 <h1>${title}</h1>
 ${row('Name '+blank(68)+' Class '+blank(26)+' Date '+blank(32),'pupilData')}
 <div class="u1Body">${work}</div>
 <footer><span>□ &nbsp; I can ${can}.</span><span>© Mr. Asnawi Romly</span></footer>
 <div class="u1Mark">© Mr. Asnawi Romly</div></article>`
}
