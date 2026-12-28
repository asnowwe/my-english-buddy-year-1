'use strict';
// One A4 practice sheet per textbook page. The picture coordinates use a 1050-wide spread.
function u10Sheet(id){
 const pg=Number(id);
 if(!Number.isInteger(pg)||pg<98||pg>111)return '';
 const lesson=seaBook10[pg];
 const can=['name two things on the beach','say what people do on the beach','invite a friend to play','ask what someone is doing','say where a thing is','find matching letters in sea words','answer a chant with a partner','tell an animal from litter','name three materials','choose a bin for an item','find three facts on a poster','start and end a reply','say which actions are safe','guess a beach action'][pg-98];
 const blank=(mm=35)=>'<span class="handLine" style="width:'+mm+'mm"></span>';
 const fill=s=>s.replace(/_(\d+)/g,(_,n)=>blank(n));
 const box='<span class="numberBox"></span>';
 const group=(n,en,ms,html)=>'<section><h3><b>'+n+'</b>'+en+'</h3><p lang="ms">'+ms+'</p>'+html+'</section>';
 const A=(...args)=>group('A',...args),B=(...args)=>group('B',...args),D=(...args)=>group('D',...args);
 const row=(content,cl='')=>'<div class="paperRow '+cl+'">'+content+'</div>';
 const middle=s=>row(fill(s),'t10Middle');
 const bank=words=>row(words.split('|').map(s=>'<span>'+s+'</span>').join(''),'paperBank');
 const C=group('C','Trace twice. Copy once.','Surih dua kali. Salin di atas garisan dan sebut setiap perkataan.',
   lesson.trace.split(' ').slice(0,4).map(w=>row('<strong>'+w+'</strong>'+tracePrint(w)+tracePrint(w)+blank(45),'handTrace')).join(''));
 const dialogue=(a,b)=>'<div class="paperTalk"><div><b>A</b>'+fill(a)+'</div><div><b>B</b>'+fill(b)+'</div></div>';
 const photo=([spread,x,y,w,h],mw,mh,alt='Picture')=>{
  const width=Math.min(mw,mh*w/h);
  return '<span class="bookCrop" style="width:'+width+'mm;height:'+width*h/w+'mm"><img src="pages/'+spread+'.jpg" alt="'+alt+'" style="width:'+105000/w+'%;left:'+(-100*x/w)+'%;top:'+(-100*y/h)+'%"></span>'
 };
 const gallery=(items,h,labels=[],cl='')=>row(items.map((area,i)=>'<div>'+photo(area,170/items.length-1,h,'Picture '+(i+1))+(labels[i]||box)+'</div>').join(''),'t10Gallery '+cl);
 const side=(pic,width,h,content,alt)=>row(photo(pic,width,h,alt)+'<div class="t10Along">'+content+'</div>','spreadOut');
 const list=(items,n=1,cl='')=>'<div class="t10Options '+cl+'" style="grid-template-columns:repeat('+n+',1fr)">'+items.map(t=>'<div>'+fill(t)+'</div>').join('')+'</div>';
 const labels=(words,n)=>list(words.split('|').map((s,i)=>'<b>'+'ABCDEF'[i]+'</b>'+s),n,'t10Labels');
 const choose=items=>list(items.map(([lead,opts],i)=>row('<span><b>'+(i+1)+'</b>'+lead+'</span><strong>'+opts+'</strong>')));
 const match=(left,right)=>'<div class="t10Matching">'+left.map((s,i)=>row('<span>'+s+'</span><span>'+right[i]+'</span>')).join('')+'</div>';
 const pair=['ball / kite','swim / picnic','kite / ball','picnic / swim'];
 const at=(spread,areas)=>areas.map(a=>[spread,...a]);
 const action=at(61,[[588,243,123,104],[732,243,118,104],[874,243,122,104],[586,377,128,103],[732,377,117,103],[874,377,122,103]]);
 const items=at(58,[[635,207,66,69],[854,199,81,79],[641,287,55,90],[869,287,49,90],[635,386,71,82],[854,384,81,82],[629,488,78,64],[867,480,61,83],[626,572,82,74],[860,578,72,70]]);
 const pick=(all,ids)=>ids.map(i=>all[i]);
 let work;
 switch(pg){
 case 98:
  work=A('Look at the pictures. Circle one word for each.','Bulatkan satu perkataan bagi setiap gambar. Tunjukkan aksi itu di halaman 98.',
   gallery(at(55,[[320,0,162,143],[393,161,97,43],[287,254,180,117],[1,214,237,99]]),31,pair))
  +B('Draw a line to finish each action.','Sambung titik untuk melengkapkan frasa. Sebut frasa dan tunjuk gambar yang betul.',
   match(['play','have','fly','go'],['a kite','swimming','a picnic','with a ball']))
  +C+D('Draw a crab or a starfish. Tell a friend.','Pilih satu haiwan di halaman 98. Lukis, tulis namanya dan tunjuk kepada rakan.',
   row('<div class="t10Draw"></div><span>I can see a '+blank(54)+'.</span>','spreadOut'));
  break;
 case 99:
  work=A('Which action? Write A, B, C, D or E.','Padankan huruf dengan gambar. Tunjuk dan sebut frasa bersama rakan.',
   labels('eat ice cream|go surfing|take a photo|collect seashells|make a sandcastle',3)+gallery(at(55,[[842,94,104,111],[621,305,155,150],[761,274,111,162],[529,230,107,136],[876,203,91,206]]),25))
  +B('Circle the word. Read each action.','Lihat perkataan dalam A. Bulatkan perkataan yang sesuai dan baca frasa penuh.',
   list(['take a &nbsp; photo / shell','go &nbsp; bucket / surfing','eat &nbsp; ice cream / sand','collect &nbsp; photos / seashells','make a &nbsp; sandcastle / turtle'],2,'t10Compact'))
  +C+D('Find the hidden animal. Write its name.','Lihat sampah di halaman 99 dan gambar di bawah halaman 100. Pilih crab atau turtle.',
   side([56,89,603,183,88],56,27,dialogue('What is it?','It’s a _42.'),'The torch clue'));
  break;
 case 100:
  work=A('What can we do? Match the pictures.','Pilih frasa yang sesuai. Tulis huruf A hingga E. Sebut cadangan bermula dengan Let’s.',
   labels('fly a kite|play with a ball|have a picnic|go swimming|make a sandcastle',3)+gallery(at(56,[[55,77,119,61],[206,51,105,87],[367,68,71,71],[119,170,119,80],[263,174,147,77]]),20))
  +B('Find the replies. Fill in the missing words.','Baca tiga jawapan dalam gambar. Tulis satu perkataan pada setiap garisan.',
   side([56,76,309,366,249],65,40,list(['Good _42.','I’m not _38.','No, _37 you.']),'Friends making plans'))
  +C+D('Invite a friend. Say yes. Then swap.','Pilih satu frasa dalam A. B jawab dengan menyatakan persetujuan. Tukar peranan.',
   dialogue('Let’s _70!','Good _34.'));
  break;
 case 101:
  work=A('Look at the children. Circle the action.','Pilih aksi yang sepadan dengan gambar. Kemudian sebut he atau she.',
   gallery(at(56,[[593,72,178,110],[819,60,177,122],[610,539,164,108],[814,539,160,108]]),25,['making / flying','taking / flying','playing / taking','making / taking'],'t10Compact'))
  +B('Write He or She. Say the whole sentence.','Ikut gambar dari kiri ke kanan. Tulis He atau She dan baca ayat penuh.',
   list(['_26 is making a sandcastle.','_26 is flying a kite.','_26 is playing with a ball.','_26 is taking a photo.']))
  +C+D('Point to the camera. Ask and answer.','Cari kamera dalam A. Pilih he atau she. Lengkapkan jawapan dengan taking atau flying.',
   dialogue('What’s _28 doing?','She’s _44 a photo.'));
  break;
 case 102:
  work=A('Find the six things. Tick each word you find.','Tandakan setiap benda yang dijumpai. Bulatkan ketam dalam gambar.',
   side([57,45,134,426,210],91,44,list(['crab','kite','bottle','ball','starfish','turtle'].map(s=>box+s),2),'The beach scene'))
  +B('Where is it? Join the two parts.','Sambung titik berdasarkan gambar dan baca keenam-enam ayat.',
   match(['The bottle is','The crab is','The turtle is','The starfish is','The ball is','The kite is'],['on the sand.','on the sandcastle.','in the basket.','under the chair.','under the mat.','under the umbrella.']))
  +C+D('Ask a friend about the starfish.','Pilih in, on atau under untuk melengkapkan jawapan. Tunjuk tapak sulaiman.',
   dialogue('Where’s the starfish?','It’s _35 the sandcastle.'));
  break;
 case 103:
  work=A('Which picture? Write 1 or 2 beside each word.','Cari sepuluh perkataan. Tulis nombor gambar yang betul. Baca bersama rakan.',
   row(photo([57,575,113,216,304],39,53,'Sea 1')+photo([57,804,113,207,304],39,53,'Sea 2')+'<div class="t10Along">'+list(['oil','snorkel','coins','shark','turtle','surf','crown','seahorse','brown','starfish'].map(w=>box+w),2)+'</div>','spreadOut'))
  +B('Find the missing letters in the words above.','Pilih dua huruf untuk setiap perkataan. Tunjukkan huruf yang sama di halaman 103.',
   bank('or|ow|ar|oi|ur')+list(['st_15fish','seah_15se','s_16f','br_15n','c_15ns'],5,'t10Sounds'))
  +C+D('Find a colour. Tell your partner.','Lihat air dalam gambar 2 di halaman 103. Pilih blue atau brown dan sebut ayat lengkap.',
   dialogue('What colour is the water in picture 2?','It’s _48.'));
  break;
 case 104:
  work=A('Read the chant. Match each question to a clue.','Rujuk halaman 104. Sambung titik daripada soalan kepada petunjuk dalam jawapan.',
   match(['What do you see?','By the shore?','What do you hear?','How do waves go?','What’s that noise?'],['a turtle','a coin','a shark','a snorkel','up and down']))
  +B('Circle one word in each row. Read it aloud.','Lihat pasangan huruf di sebelah kiri. Bulatkan perkataan yang mempunyai huruf itu.',
   choose([['ar','shark &nbsp; / &nbsp; shore'],['or','turtle &nbsp; / &nbsp; snorkel'],['ur','hurt &nbsp; / &nbsp; now'],['ow','noise &nbsp; / &nbsp; down'],['oi','coin &nbsp; / &nbsp; waves']] ))
  +C+D('Finish the last reply. Read in two groups.','Lengkapkan baris terakhir dengan satu perkataan dalam C. Bergilir-gilir membaca.',
   dialogue('What’s that noise?','Ting! Ting! There’s a _38.'));
  break;
 case 105:
  work=A('Which things belong here? Draw the faces.','Lukis wajah gembira bagi benda yang sesuai di pantai dan wajah sedih bagi sampah.',
   gallery(pick(items,[0,2,5,6,7,8]),23,Array(6).fill('<span class="t10RoundFace"></span>')))
  +B('Name the four pictures. Write A, B, C or D.','Padankan gambar dengan perkataan. Bulatkan benda yang menjadi sampah jika ditinggalkan.',
   labels('seashell|glass bottle|bucket|umbrella',4)+gallery(pick(items,[4,9,1,3]),22))
  +C+D('Name the two animals in A. Tell a friend.','Pilih dua nama haiwan dalam C. Tulis dan baca ayat itu.',
   middle('I can see a _40 and a _46.'));
  break;
 case 106:
  work=A('Look at the four scenes. Circle one word each.','Rujuk gambar di halaman 106. Lihat pasir dahulu. Kemudian cari label pada setiap tong.',
   gallery(at(59,[[66,136,183,89],[263,111,185,111],[65,235,184,100],[263,236,183,102]]),28,['dirty / clean','paper / glass','plastic / glass','plastic / paper'],'t10Compact'))
  +B('Which material goes in each bin? Write its name.','Gunakan perkataan dalam kotak. Lihat label dan tulis nama bahan di bawah setiap tong.',
   bank('plastic|paper|glass')+gallery(at(59,[[112,555,96,92],[208,555,91,92],[299,555,91,92]]),21,Array(3).fill(blank(44))))
  +C+D('Complete the first two lines. Say them together.','Pilih clean atau dirty. Gunakan setiap perkataan sekali.',
   middle('The beach is _41. &nbsp; Let’s _40 it.'));
  break;
 case 107:
  work=A('Look at the race. Circle Yes or No.','Cari jam randik, surat khabar dan tong dalam gambar. Bulatkan jawapan.',
   side([59,610,446,374,239],70,43,choose([['A stopwatch?','Yes / No'],['A newspaper?','Yes / No'],['A kite?','Yes / No'],['Four bins?','Yes / No']]),'Recycling Race'))
  +B('Read the bin labels. Write the colours.','Rujuk gambar atau halaman 107. Tulis warna tong yang betul. Gunakan setiap warna sekali.',
   bank('orange|brown|blue')+list(['A glass jar goes into the _45 bin.','A newspaper goes into the _45 bin.','A plastic bottle goes into the _45 bin.']))
  +C+D('Ask about the orange bin. Swap roles.','Pilih paper, plastic atau glass. Gunakan huruf besar pada awal ayat.',
   dialogue('What goes in the orange bin?','_49 goes in the orange bin.'));
  break;
 case 108:
  work=A('Look at the baby turtle. Circle the answers.','Lihat gambar anak penyu. Tunjuk matanya dan pasir. Pilih jawapan yang betul.',
   side([60,100,250,335,205],74,47,choose([['What is it?','a crab / a turtle'],['How does it feel?','sad / happy'],['Where is it?','sand / sea'],['Where is home?','sand / sea']]),'The lost baby turtle'))
  +B('Read the event details. Circle three answers.','Baca maklumat pada poster. Cari masa mula, tarikh dan tempat program.',
   side([60,116,454,287,126],77,39,choose([['Start','8 / 10 o’clock'],['Date','5 / 15 December'],['Place','Bari Beach / Zoo']]),'Poster details'))
  +C+D('Complete the message. Read it aloud.','Isi tempat kosong dengan help atau beach. Mulakan ayat dengan huruf besar.',
   middle('_42 the lost baby turtle!'));
  break;
 case 109:
  work=A('Who writes to whom? Circle one name each time.','Baca maklumat tentang jemputan. Cari orang yang mengajak dan orang yang membalas.',
   middle('Ana invites Rani to help the turtles. &nbsp; Rani writes back.')+
   choose([['Who invites a friend?','Ana / Rani'],['Who writes the reply?','Ana / Rani']]))
  +B('Fill in Rani’s reply. Read it to a partner.','Pilih perkataan yang sesuai untuk setiap tempat kosong. Gunakan setiap perkataan sekali.',
   bank('friend|Sunday|Dear|idea|help')+list(['_34 Ana,','That’s a good _34.','I want to _34 the turtles too.','See you at 8 o’clock on _46.','Your _37, &nbsp; Rani']))
  +C+D('Write the time. Ask and answer.','Rujuk balasan Rani. Tulis nombor dan baca jawapan. Latihan ini di atas kertas sahaja.',
   dialogue('What time on Sunday?','At _27 o’clock.'));
  break;
 case 110:
  work=A('Circle the four safe pictures.','Bulatkan empat gambar aksi yang selamat. Baca kad di halaman 110. Kekal di tempat duduk.',
   gallery(at(61,[[49,243,124,103],[195,243,119,103],[341,243,115,103],[48,377,126,103],[194,377,121,103],[341,377,116,103]]),25,['wait','run','look','play','crossing','seatbelt'],'t10Compact'))
  +B('How do they feel? Write A, B, C, D or E.','Padankan huruf dengan wajah. Tunjuk dan baca setiap perkataan kepada rakan.',
   labels('sad|tired|happy|scared|angry',5)+gallery([50,104,156,208,261].map(x=>[61,x,559,51,54]),21))
  +C+D('Match each light to a word or phrase.','Sambung titik mengikut gambar lampu isyarat di halaman 110. Gunakan gambar sahaja.',
   match(['red','yellow','green'],['Go.','Stop.','Get ready to stop.']));
  break;
 case 111:
  work=A('Match the action cards to the words.','Tulis nombor kad di sebelah setiap frasa. Lakonkan satu aksi sambil duduk.',
   gallery(action,24,Array(6).fill(' '))+list(['take a photo','go swimming','collect seashells','fly a kite','play with a ball','make a sandcastle'].map(s=>box+s),3,'t10Compact'))
  +B('Finish the three recycling tips.','Pilih satu bahan bagi setiap tong. Semak dengan halaman 111 dan baca bersama.',
   bank('glass|plastic|paper')+list(['Put _40 in the blue bin.','Put _40 in the orange bin.','Put _40 in the brown bin.']))
  +C+D('Read the message to a friend.','Gunakan clean dan sea. Lengkapkan dua ayat tentang penyu dan pantai.',
   middle('Turtles live in the _33. &nbsp; Keep the beach _37.'));
  break;
 }
 return '<article class="u1Paper u10Paper" data-page="'+pg+'">'+
  '<header><span>My English Buddy Year 1</span><span>Unit 10 &nbsp; / &nbsp; Love Our Beach</span><span>Page '+pg+'</span></header>'+
  '<h1>'+lesson.title+'</h1>'+row('Name '+blank(68)+' Class '+blank(26)+' Date '+blank(32),'pupilData')+
  '<div class="u1Body">'+work+'</div>'+
  '<footer><span>□ &nbsp; I can '+can+'.</span><span>© Mr. Asnawi Romly</span></footer><div class="u1Mark">© Mr. Asnawi Romly</div></article>'
}

// The order matches sections A–D of each printed sheet.
const seaKeys10={
 98:[
  'Circle kite, swim, ball and picnic.',
  'Join play with a ball, have a picnic, fly a kite and go swimming.',
  'Trace and copy kite, ball, swim and picnic.',
  'Accept a matching drawing and sentence, such as “I can see a starfish.” or “I can see a crab.”'
 ],
 99:[
  'Write B, E, C, D, A for surfing, making a sandcastle, taking a photo, collecting seashells and eating ice cream.',
  'Circle photo, surfing, ice cream, seashells and sandcastle.',
  'Trace and copy sand, shell, bucket and photo.',
  'Write turtle. Ask “What is it?” Listen for “It’s a turtle.”'
 ],
 100:[
  'Write D, A, B, E, C. Start each suggestion with “Let’s”.',
  'Write idea, sure and thank. Practise the three replies in friendly voices.',
  'Trace and copy good, idea, sure and kite.',
  'Accept any activity from A. For example, “Let’s fly a kite!” “Good idea.”'
 ],
 101:[
  'Circle making, flying, playing and taking.',
  'Write She, He, He and She. Ask pupils to read all four sentences.',
  'Trace and copy he, she, making and flying.',
  'Write she and taking. “What’s she doing?” “She’s taking a photo.”'
 ],
 102:[
  'Tick all six words. The crab is under the mat near the bottom of the picture.',
  'Match bottle to in the basket, crab to under the mat, turtle to under the chair, starfish to on the sandcastle, ball to under the umbrella and kite to on the sand.',
  'Trace and copy bottle, crab, ball and kite.',
  'Write on. “It’s on the sandcastle.”'
 ],
 103:[
  'Read across the rows. Write 2, 1 / 1, 2 / 2, 1 / 1, 2 / 2, 1.',
  'Write ar, or, ur, ow and oi to make starfish, seahorse, surf, brown and coins.',
  'Trace and copy shark, surf, oil and crown.',
  'Write brown. If printing in black and white, show the colours on textbook page 103.'
 ],
 104:[
  'Match the questions in order to a shark, a snorkel, a turtle, up and down, and a coin.',
  'Circle shark, snorkel, hurt, down and coin. Point to the matching letters.',
  'Trace and copy shore, hurt, down and coin.',
  'Write coin. Read the question and reply in groups, then swap.'
 ],
 105:[
  'Draw happy, sad, happy, sad, sad and happy. Take beach toys home.',
  'Write C, A, D, B. Circle the glass bottle. Tell an adult about litter.',
  'Trace and copy ball, crab, can and turtle.',
  'Accept crab and turtle in either order.'
 ],
 106:[
  'Circle dirty, paper, glass and plastic.',
  'Write paper under the blue bin, glass under the brown bin and plastic under the orange bin.',
  'Trace and copy paper, plastic, glass and bin.',
  'Write dirty and clean. “The beach is dirty. Let’s clean it.”'
 ],
 107:[
  'Circle Yes, Yes, No and No. The teacher holds a stopwatch. There are three bins.',
  'Write brown for the glass jar, blue for the newspaper and orange for the plastic bottle.',
  'Trace and copy jar, bottle, blue and brown.',
  'Write Plastic. “Plastic goes in the orange bin.” Use picture cards only.'
 ],
 108:[
  'Circle a turtle, sad, sand and sea. Point to the tears, sand and waves.',
  'Circle 8, 5 and Bari Beach. The event runs from 8 to 10 o’clock on 5 December. Leave the year open.',
  'Trace and copy sea, sand, beach and help.',
  'Write Help with a capital H. “Help the lost baby turtle!”'
 ],
 109:[
  'Circle Ana for the invitation and Rani for the reply.',
  'Write Dear, idea, help, Sunday and friend. Model the capital letters in Dear and Sunday.',
  'Trace and copy dear, idea, friend and help.',
  'Write 8. “At 8 o’clock.” Sunday comes from the reply. Keep the activity on paper.'
 ],
 110:[
  'Circle 1, 3, 5 and 6. Ask pupils to name the unsafe actions on cards 2 and 4. Keep the activity seated.',
  'Write C, A, E, D, B for happy, sad, angry, scared and tired.',
  'Trace and copy stop, wait, look and safe.',
  'Match red to Stop, yellow to Get ready to stop and green to Go. Use the picture only.'
 ],
 111:[
  'Write 5, 1, 6 on the first row and 2, 3, 4 on the second. Mime while seated.',
  'Write paper, plastic and glass for the blue, orange and brown bins.',
  'Trace and copy swim, kite, ball and clean.',
  'Write sea and clean. “Turtles live in the sea. Keep the beach clean.”'
 ]
};
