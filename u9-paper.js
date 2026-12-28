'use strict';
// Unit 9 • Classroom practice. Crops refer to the textbook spreads at a width of 1200.
function u9Sheet(id){
 const pg=Number(id);
 if(!Number.isInteger(pg)||pg<88||pg>97)return '';
 const title=['At the School Gate','A Safe Journey','At the Zebra Crossing','On the Road Rap','How Do You Go to School?','Let’s Share','Look Out, Rani!','How Do They Feel?','My Emotion Face','Calm Down Corner'][pg-88];
 const can=['name two actions at the school gate','name two things that help me stay safe','tell a friend where to cross','read words with matching letters','say how I go to school','offer help and share a toy','tell a friend what Rani learns','ask how someone feels','show and describe an emotion face','name a way to calm down'][pg-88];
 const group=(n,en,bm,html)=>`<section><h3><b>${n}</b>${en}</h3><p lang="ms">${bm}</p>${html}</section>`;
 const blank=(mm=25)=>'<span class="handLine" style="width:'+mm+'mm"></span>';
 const box=(text='')=>'<span class="numberBox">'+text+'</span>';
 const row=(content,cls='')=>'<div class="paperRow '+cls+'">'+content+'</div>';
 const trace=words=>group('C','Trace and copy.','Surih dua kali dan salin sendiri. Sebut setiap perkataan.',words.split(' ').map(w=>row('<strong>'+w+'</strong>'+tracePrint(w)+tracePrint(w)+blank(42),'handTrace')).join(''));
 const dialogue=(a,b)=>'<div class="paperTalk"><div><b>A</b>'+a+'</div><div><b>B</b>'+b+'</div></div>';
 const photo=([x,y,w,h],wide,tall,alt='Picture')=>{
  const size=Math.min(wide,tall*w/h),spread=50+Math.floor((pg-88)/2);
  return `<span class="bookCrop" style="width:${size}mm;height:${size*h/w}mm"><img src="pages/${spread}.jpg" alt="${alt}" style="width:${120000/w}%;left:${-100*x/w}%;top:${-100*y/h}%"></span>`
 };
 const cards=(items,cls='')=>row(items.map(s=>'<div>'+s+'</div>').join(''),'u9Cards '+cls);
 const gallery=(areas,w,h,labels=[])=>cards(areas.map((a,i)=>photo(a,w,h,'Picture '+(i+1))+(labels[i]||box())));
 const frames=(areas,width)=>cards(areas.map(([x,y,w,h,cx,cy,r],i)=>{
  const mark='<b style="left:'+100*(cx-x-r/2)/w+'%;top:'+100*(cy-y-r/2)/h+'%;width:'+100*r/w+'%;height:'+100*r/h+'%">'+'abcde'[i]+'</b>';
  return '<div class="u9Panel">'+photo([x,y,w,h],width,33,'Scene '+'abcde'[i])+mark+'</div>'+box()
 }),'u9Story');
 const list=(items,cls='',letters=false)=>'<div class="u9List '+cls+'">'+items.map((s,i)=>'<div><b>'+(letters?'ABCDE'[i]:i+1)+'</b>'+s+'</div>').join('')+'</div>';
 const bank=items=>row(items.map(w=>'<span>'+w+'</span>').join(''),'paperBank');
 const choices=sets=>list(sets.map(([q,x,y])=>row('<span>'+q+'</span><strong>'+x+' &nbsp;/&nbsp; '+y+'</strong>','u9Choose')));
 const two=items=>list(items,'u9Two',true);
 const centre=s=>row(s,'u9Centre');
 const answers=items=>'<div class="u9Blanks">'+items.map(s=>'<div>'+s+'</div>').join('')+'</div>';
 const scene=left=>{
  const [x,y,w,h]=left?[0,140,600,470]:[600,113,600,493];
  const words=left?['bike','traffic light','cross the road','line up']:['stop','bus','seatbelt','motorbike','helmet','car'];
  const marks=left?[[56,180,131],[376,203,93],[275,395,146],[403,548,73]]:[[1062,203,92],[875,323,93],[1083,362,92],[842,435,92],[633,564,73],[1009,572,125]];
  const nums=marks.map(([xx,yy,ww],i)=>'<b style="left:'+100*(xx-x)/w+'%;top:'+100*(yy-y)/h+'%;width:'+100*ww/w+'%">'+(i+1)+'</b>').join('');
  const image='<div class="u9Scene">'+photo([x,y,w,h],79,65,'At the school gate')+nums+'</div>';
  return group('A','Look and match. Write the numbers.','Pilih nombor 1 hingga '+words.length+' mengikut gambar. Tunjuk dan sebut bersama rakan.',
    row(image+'<div class="u9Words">'+words.map(w=>row('<span>'+w+'</span>'+box())).join('')+'</div>','spreadOut'))
 };
 let work='';
 switch(pg){
 case 88:
  work=scene(true)
  +group('B','Listen and circle. Then mime the actions.','Dengar lagu di halaman 88. Bulatkan jawapan. Tunjukkan aksi sambil duduk di dalam kelas.',
   choices([['Stop and …','run','wait'],['Look …','both ways','down'],['Walk …','slowly','quickly'],['Cross with an adult when the road is …','busy','clear']]))
  +trace('stop wait look road')
  +group('D','Write and say. Point left and right.','Lengkapkan ayat dengan look atau walk. Tunjuk kiri dan kanan.',
   centre('I '+blank(46)+' both ways.'));
  break;
 case 89:
  work=scene(false)
  +group('B','Listen and circle. Show each action.','Dengar lagu di halaman 89. Pilih jawapan. Tunjukkan aksi kepada rakan.',
   choices([['In the car, I click my …','seatbelt','shoes'],['On my head, I wear a …','belt','helmet'],['For the bus, I stand in …','line','bed']]))
  +trace('bus car helmet stop')
  +group('D','Write one word. Ask and answer.','Pilih perkataan dalam A. Tulis, baca dan tukar peranan.',
   dialogue('What do you wear on a motorbike?','I wear a '+blank(60)+'.'));
  break;
 case 90:
  work=group('A','Read page 90. Number the pictures from 1 to 5.','Susun gambar a hingga e mengikut cerita. Tulis nombor dalam kotak. Tunjuk kereta dan bola.',
   frames([[43,293,239,213,66,346,44],[43,509,239,209,65,573,44],[36,99,244,194,58,136,44],[302,301,237,207,321,348,44],[295,90,244,201,315,136,44]],33))
  +group('B','Write the missing words. Read the lines.','Rujuk gambar 1, 2 dan 3 dalam buku. Gunakan setiap perkataan sekali.',
   bank(['ways','crossing','green'])+
   answers(['Let’s use the zebra '+blank(60)+'.','Wait for the '+blank(47)+' light.','Stop! Look both '+blank(48)+', Ming!']))
  +trace('wait green ways play')
  +group('D','Point to the ball. Warn a friend.','Lengkapkan pesanan dengan road atau playground. Lakonkan dialog sambil duduk.',
   dialogue('Don’t play on the '+blank(53)+'!','Let’s play in the playground.'));
  break;
 case 91:
  work=group('A','Match the pictures to verses 1, 2 and 3.','Baca tiga rangkap di halaman 91. Tulis nombor rangkap bagi setiap gambar.',
   list(['the light','cars going by','rain'],'u9Three')+
   gallery([[968,145,178,138],[969,323,178,140],[968,509,179,140]],45,29))
  +group('B','Add the missing letters. Read across each row.','Contoh perkataan ialah again. Guna semula huruf jika perlu. Semak senarai di halaman 91.',
   bank(['ai','ee','igh','oa','oo','<small>Example</small> &nbsp;ag<u>ai</u>n'])+
   '<div class="u9Sounds">'+['r_n','s_','l_t','r_d','l_k','w_t','gr_n','r_t','z_m','r_m'].map(w=>'<div>'+w.replace('_',blank(17))+'</div>').join('')+'</div>')
  +trace('rain wait light room')
  +group('D','Say the words. Circle the one that rhymes.','Dengar bunyi akhir. Bulatkan perkataan yang berima dengan room. Baca bersama.',
   centre('room &nbsp; &nbsp; &nbsp; &nbsp; look &nbsp; / &nbsp; zoom'));
  break;
 case 92:
  work=group('A','Match the six vehicles. Write the numbers.','Tulis satu nombor bagi setiap kenderaan. Tunjuk dan sebut.',
   list(['car','bus','boat','bike','motorbike','train'],'u9Three')+
   gallery([[176,122,65,58],[156,186,72,47],[166,235,76,48],[336,125,106,54],[378,177,62,58],[367,239,68,42]],26,20))
  +group('B','How do they go to school? Circle the answers.','Lihat mainan setiap murid. Sebut “I go to school by …” sebagai watak itu.',
   gallery([[168,311,121,139],[305,310,121,140],[151,462,156,140],[320,462,84,142]],36,27,['car / train','boat / train','bike / bus','bus / car']))
  +trace('bike train bus boat')
  +group('D','Write and ask a friend. Swap roles.','Tulis by dan nama kenderaan atau on foot jika berjalan kaki. Boleh pilih watak dalam B.',
   dialogue('How do you go to school?','I go to school '+blank(83)+'.'));
  break;
 case 93:
  work=group('A','Listen to the class script. Number the lines.','Dengar contoh dialog guru. Tulis nombor 1 hingga 6 mengikut gelembung kata. Ulang setiap ayat.',
   cards([photo([690,236,410,239],79,39,'Scene a'),photo([690,483,410,241],79,39,'Scene b')])+
   '<div class="u9Lines">'+['It’s my toy.','Don’t fight!','Thank you.','We’re sorry. Let’s share.','I’m sad.','I can help you.'].map(s=>row(box()+s)).join('')+'</div>')
  +group('B','Write one word in each gap.','Guna toy, sad atau help. Baca ayat untuk gelembung kata 2, 3 dan 5.',
   cards(['2 &nbsp; It’s my '+blank(30)+'.','3 &nbsp; I’m '+blank(31)+'.','5 &nbsp; I can '+blank(28)+' you.']))
  +trace('toy sad help share')
  +group('D','Write the last word. Act with a partner.','Pilih share atau fight. A dan B baca ayat terakhir bersama-sama.',
   '<div class="paperTalk"><div><b>A</b>I can help you. &nbsp; &nbsp; &nbsp; <b>B</b>Thank you.</div><div>Both &nbsp; We’re sorry. Let’s '+blank(47)+'.</div></div>');
  break;
 case 94:
  work=group('A','Read page 94. Put the pictures in order.','Susun gambar a hingga d. Tulis nombor 1 hingga 4. Tunjuk gambar yang ada motosikal.',
   frames([[289,64,249,205,320,128,42],[293,267,246,195,314,315,41],[43,257,252,224,64,314,42],[43,87,251,178,65,128,42]],39))
  +group('B','Read again. Circle Yes or No.','Rujuk buku. Lihat wajah Rani dan Encik Omar dalam gambar 3. Bulatkan jawapan.',
   choices(['The pupils are at school.','Rani runs on the road.','Rani is happy in picture 3.','Mr Omar is sad in picture 3.','The pupils use the zebra crossing.'].map(s=>[s,'Yes','No'])))
  +trace('run look sorry safe')
  +group('D','Speak as Mr Omar and Rani. Swap roles.','Isi tempat kosong dengan ways atau sorry. Guna suara dan gerak tangan sahaja.',
   dialogue('Please look both '+blank(36)+' before crossing.','I’m '+blank(47)+'.'));
  break;
 case 95:
  work=group('A','Name the feelings. Write A, B, C, D or E.','Padankan setiap wajah dengan huruf bagi perkataan yang betul. Sebut perasaan itu.',
   list(['happy','tired','angry','scared','sad'],'u9Five',true)+
   gallery([665,764,864,961,1058].map(x=>[x,98,88,89]),27,24))
  +group('B','Look at the scene. Circle the correct reply.','Lihat orang bernombor 1 hingga 5. Bulatkan jawapan dan sebut ayat penuh bersama rakan.',
   row(photo([665,421,481,311],76,49,'The five people on page 95')+
   '<div class="u9People">'+[['he','tired'],['he','happy'],['she','happy'],['he','sad'],['she','tired']].map(([pro,feel],i)=>row('<span>'+(i+1)+' &nbsp; Is '+pro+' '+feel+'?</span><strong>Yes / No</strong>')).join('')+'</div>','spreadOut'))
  +trace('happy sad angry tired')
  +group('D','Find child 2. Complete the question.','Lihat lebah berhampiran budak lelaki itu dalam B. Pilih scared atau happy. Tanya rakan.',
   centre('Is he '+blank(49)+'? &nbsp; &nbsp; Yes, he is.'));
  break;
 case 96:
  work=group('A','Circle the three things you need.','Bulatkan nama bahan di bawah setiap gambar. Tunjukkan alat untuk melukis garisan.',
   gallery([[125,203,80,75],[233,189,130,91],[385,208,126,62]],41,22,['paper plate / bowl','pencils / magic pens','ruler / pen']))
  +group('B','Read page 96. Write 1 to 5 under the pictures.','Susun cara membuat pinggan emosi. Baca arahan kepada rakan.',
   gallery([[408,389,134,117],[88,389,112,117],[345,588,98,111],[242,389,133,117],[143,591,117,103]],31,25,['Write the days.','Draw lines.','Present.','Colour.','Draw faces.'].map(s=>s+'<br>'+box())))
  +trace('draw days face show')
  +group('D','Draw a face for Monday. Write and present.','Lukis wajah sendiri atau rekaan. Tulis happy, sad, angry, scared atau tired. Tunjuk dan sebut.',
   row('<div class="u9Face"></div><span>On Monday I feel '+blank(53)+'.</span>','spreadOut'));
  break;
 case 97:
  work=group('A','Read and match. Write A, B, C or D.','Padankan huruf dengan gambar. Tunjukkan satu aksi sambil duduk.',
   two(['count from one to ten','stop and think','go to a safe place','talk to someone'])+
   gallery([[728,140,156,126],[950,140,153,125],[730,322,154,133],[960,325,147,129]],38,25))
  +group('B','Read each line. Circle a or b.','Baca situasi di halaman 97. Bulatkan tindakan yang sesuai. Baca semula ayat.',
   list([['angry','count from one to ten','sleep'],['sad','run','talk to someone'],['scared','jump','go to a safe place'],['angry','stop and think','eat']].map(([f,a,b])=>'<div class="u9Plans"><span>When I’m '+f+', I …</span><span>a) '+a+'</span><span>b) '+b+'</span></div>')))
  +trace('stop talk ten safe')
  +group('D','Write the missing numbers. Count slowly.','Tulis nombor yang tertinggal. Tunjuk setiap kotak sambil mengira bersama rakan.',
   row(Array.from({length:10},(_,i)=>box(i%2?'':i+1)).join(''),'u9Count'));
 }
 return `<article class="u1Paper u9Paper" data-page="${pg}">
 <header><span>My English Buddy Year 1</span><span>Unit 9 &nbsp; / &nbsp; Stay Safe, Stay Happy</span><span>Page ${pg}</span></header>
 <h1>${title}</h1>
 ${row('Name '+blank(68)+' Class '+blank(26)+' Date '+blank(32),'pupilData')}
 <div class="u1Body">${work}</div>
 <footer><span>□ &nbsp; I can ${can}.</span><span>© Mr. Asnawi Romly</span></footer>
 <div class="u1Mark">© Mr. Asnawi Romly</div></article>`
}
