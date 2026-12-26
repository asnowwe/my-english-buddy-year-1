'use strict';
// My Fun Day. Use 1200-wide coordinates from each textbook spread.
function u4Sheet(id){
 const pg=Number(id);
 if(!Number.isInteger(pg)||pg<32||pg>43)return '';
 const title=['At the Park','Games with Friends','My Busy Week','Jon’s Holiday Plan','My Diary','Jon and Ming’s Timetables','Who Plays When?','Listen and Point','My Day • Word Swatter','Snakes and Ladders','Playtime • Toy Review','Weekly Activity Chain'][pg-32];
 const can=['say three things to do in the park','name four activities with friends','say the seven days in order','read a holiday plan','share one day in my diary','ask a question about a timetable','find a name and a day in a chart','ask when a friend does something','find a word when I hear it','blend sounds to read a word','name and describe toys','say what I do each day'][pg-32];
 const group=(n,en,bm,html)=>`<section><h3><b>${n}</b>${en}</h3><p lang="ms">${bm}</p>${html}</section>`;
 const blank=(mm=25)=>'<span class="handLine" style="width:'+mm+'mm"></span>';
 const box=()=>'<span class="numberBox"></span>';
 const row=(content,cls='')=>'<div class="paperRow '+cls+'">'+content+'</div>';
 const trace=(words,bm='Surih dua kali dan salin sendiri. Sebut setiap perkataan.')=>group('C','Trace and copy.',bm,words.split(' ').map(w=>row('<strong>'+w+'</strong>'+tracePrint(w)+tracePrint(w)+blank(42),'handTrace')).join(''));
 const dialogue=(a,b)=>'<div class="paperTalk"><div><b>A</b>'+a+'</div><div><b>B</b>'+b+'</div></div>';
 const picture=(n,[x,y,w,h],size,alt='Picture')=>`<span class="bookCrop" style="width:${size}mm;height:${size*h/w}mm"><img src="pages/${n}.jpg" alt="${alt}" style="width:${120000/w}%;left:${-100*x/w}%;top:${-100*y/h}%"></span>`;
 const cards=(items,cls='')=>row(items.map(s=>'<div>'+s+'</div>').join(''),'u4Cards '+cls);
 const list=(items,cls='')=>'<div class="u4List '+cls+'">'+items.map((s,i)=>'<div><b>'+(i+1)+'</b> '+s+'</div>').join('')+'</div>';
 const info=(words)=>row(words.split(' ').map(w=>'<span>'+w+'</span>').join(''),'paperBank');
 const table=(head,rows)=>'<table class="u4Table"><thead><tr>'+head.map(s=>'<th>'+s+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map((s,i)=>i?'<td>'+s+'</td>':'<th>'+s+'</th>').join('')+'</tr>').join('')+'</tbody></table>';
 const check=items=>'<div class="u4Check">'+items.map((s,i)=>row('<span>'+(i+1)+' &nbsp; '+s+'</span><b>Yes &nbsp; &nbsp; No</b>')).join('')+'</div>';
 // The numbering in 32–33 and the listening grid in 39 follow the app's own scripts.
 let work='';
 switch(pg){
 case 32:
  work=group('A','Listen and number. Use 1, 2 and 3.','Dengar tiga aktiviti dalam aplikasi atau bacaan guru. Tulis nombor mengikut urutan.',
   cards([[[412,148,124,145],'a','fly a kite'],[[17,278,133,211],'b','listen to music'],[[345,301,192,281],'c','ride a bike']].map(([a,k,t])=>picture(22,a,34*a[2]/a[3],t)+'<div>'+k+' &nbsp; '+box()+'</div>'+t),'u4Park'))
  +group('B','Circle the action word.','Bulatkan perkataan yang sesuai. Kemudian baca setiap frasa.',
   list(['<strong>fly &nbsp; / &nbsp; ride</strong> &nbsp; a kite','<strong>play &nbsp; / &nbsp; listen</strong> &nbsp; to music','<strong>read &nbsp; / &nbsp; ride</strong> &nbsp; a bike']))
  +trace('fly kite music bike')
  +group('D','Mime an action. Tell a friend.','A tanya. B pilih aksi dalam A, lakonkan dan jawab. Tukar peranan.',
   dialogue('What do you do at the park?','I '+blank(79)+'.'));
  break;
 case 33:
  work=group('A','Listen and number. Use 4 to 7.','Dengar empat aktiviti dalam aplikasi atau bacaan guru. Tulis nombor mengikut urutan.',
   cards([[[611,380,228,215],'d','play football'],[[1077,400,123,87],'e','play with friends'],[[839,354,236,235],'f','play hide-and-seek'],[[1042,483,157,235],'g','read a book']].map(([a,k,t])=>picture(22,a,27*a[2]/a[3],t)+'<div>'+k+' &nbsp; '+box()+'</div>'+t),'u4Park'))
  +group('B','Write tree, football or book.','Pilih perkataan yang sesuai. Tunjuk setiap benda dalam gambar pada halaman 33.',
   list(['I read a '+blank(46)+'.','I play '+blank(46)+'.','I hide behind a '+blank(46)+'.']))
  +trace('play hide read book')
  +group('D','Ask and answer.','Pilih satu gambar dalam A. Tanya dan jawab bersama rakan.',
   dialogue('What do you do at the park?','I '+blank(90)+'.'));
  break;
 case 34:
  work=group('A','Sing. Write the missing days.','Ikut lagu pada halaman 34. Pilih nama hari untuk setiap gambar.',
   info('Thursday Saturday Tuesday')+cards([[345,247,142,97],[348,440,135,95],[240,584,133,95]].map(a=>picture(23,a,39)+blank(50))))
  +group('B','Look at the song. Circle the day.','Rujuk lagu. Bulatkan hari bagi setiap aktiviti.',
   list(['play with friends &nbsp; &nbsp; <strong>Friday &nbsp; / &nbsp; Monday</strong>','listen to music &nbsp; &nbsp; <strong>Sunday &nbsp; / &nbsp; Wednesday</strong>','do some sports &nbsp; &nbsp; <strong>Sunday &nbsp; / &nbsp; Tuesday</strong>']))
  +trace('Monday Tuesday Friday Sunday','Surih dan salin nama hari. Bulatkan huruf besar pada awal setiap nama hari.')
  +group('D','Sing and ask.','Baca soalan dan jawab mengikut lagu. Kemudian lakonkan aksi itu.',
   dialogue('What do you do on Saturday?','I play '+blank(76)+'.'));
  break;
 case 35:
  work=group('A','Read Jon’s plan. Circle Yes or No.','Lihat jadual cuti Jon pada halaman 35. Bayangkan kamu ialah Jon.',
   check(['I watch TV on Monday.','I play chess on Thursday.','I play the piano on Wednesday.','I do my homework on Saturday.','I listen to music on Tuesday.','I ride my bike on Friday.']))
  +group('B','Fix two days. Write Sunday or Tuesday.','Lihat gambar dan tulis hari yang betul mengikut jadual Jon.',
   cards([[[979,320,111,75],'chess'],[[785,139,111,78],'homework']].map(([a,w])=>picture(23,a,34,w)+blank(52))))
  +trace('watch piano ride chess')
  +group('D','Be Jon. Talk to a friend.','A tanya. B jadi Jon dan jawab berdasarkan jadual. Tukar peranan.',
   dialogue('What do you do on Saturday?','I play '+blank(50)+' on Saturday.'));
  break;
 case 36:
  work=group('A','Tick three things for your diary.','Tandakan tiga bahan yang diperlukan pada halaman 36.',
   cards(['A4 paper','pencils','a toy car','coloured pencils'].map(s=>'□ '+s),'u4Supplies'))
  +group('B','Put the steps in order. Write 1 to 4.','Nomborkan langkah membuat diari. Kemudian cuba dengan kertas A4.',
   cards([[77,566,172,127],[73,357,170,121],[315,561,166,125],[332,351,156,115]].map((a,i)=>picture(24,a,37)+['Colour.','Fold.','Talk about it.','Draw and write.'][i]+'<br>'+box()),'u4Steps'))
  +trace('fold draw write colour')
  +group('D','Make one diary entry.','Lukis dan warnakan satu aktiviti. Tulis ayat dan baca kepada rakan.',
   row('<div class="u4Draw">Draw here</div><div class="u4Entry">I '+blank(75)+'<br>on '+blank(60)+'.</div>','spreadOut'));
  break;
 case 37:
  work=group('A','Look at both tables on page 37. Circle.','Baca nama dan hari. Bulatkan perkataan yang sepadan dengan gambar dalam jadual.',
   list(['Jon • Monday &nbsp; &nbsp; <strong>football &nbsp; / &nbsp; piano</strong>','Ming • Monday &nbsp; &nbsp; <strong>book &nbsp; / &nbsp; piano</strong>','Jon • Tuesday &nbsp; &nbsp; <strong>book &nbsp; / &nbsp; TV</strong>','Ming • Thursday &nbsp; &nbsp; <strong>football &nbsp; / &nbsp; bike</strong>']))
  +group('B','Be Jon, then Ming. Circle Yes or No.','Jawab soalan 1 dan 2 sebagai Jon. Jawab soalan 3 dan 4 sebagai Ming.',
   check(['Do you ride a bike on Saturday?','Do you play the piano on Monday?','Do you read a book on Friday?','Do you play football on Friday?']))
  +trace('Jon Ming Monday Friday','Surih dan salin. Gunakan huruf besar pada awal nama orang dan nama hari.')
  +group('D','Answer the same question twice.','Jawab sebagai Ming dan kemudian sebagai Jon. Sebut jawapan penuh.',
   row(picture(24,[817,580,186,166],38,'Jon and Ming')+'<div>Do you watch TV on Saturday?<br>Ming &nbsp; '+blank(65)+'<br>Jon &nbsp; &nbsp; '+blank(65)+'</div>','spreadOut'));
  break;
 case 38:
  work=group('A','Read the bubbles. Write four names.','Rujuk dialog pada halaman 38. Isi empat petak kosong dengan nama yang betul.',
   info('Rani Ming Ana Jon')+table(['Game','Mon','Tue','Wed','Thu'],[['chess','','Ming','Jon',''],['football','Rani','','','Ana']]))
  +group('B','Who says “No, I don’t”? Circle.','Baca kedua-dua dialog. Bulatkan nama murid yang menjawab “No, I don’t.”',
   cards([[[318,170,200,106],'Ana &nbsp; / &nbsp; Rani'],[[319,395,204,100],'Jon &nbsp; / &nbsp; Ming']].map(([a,s])=>picture(25,a,51)+s)))
  +trace('Ana Rani Ming Jon')
  +group('D','Answer as Rani.','A jadi guru. B jadi Rani. Rujuk jadual dan lengkapkan jawapan.',
   dialogue('Do you play chess on Mondays?','No, I don’t. I play chess on '+blank(55)+'.'));
  break;
 case 39:
  work=group('A','Listen and tick one day in each row.','Dengar latihan aplikasi atau bacaan guru. Tandakan satu hari bagi setiap aktiviti.',
   table(['Activity','Mon','Tue','Wed','Thu','Fri'],['read books','ride a bike','play with friends','listen to music','play hide-and-seek'].map(w=>[w,'','','','',''])))
  +group('B','Read your ticks. Write the answers.','Rujuk tanda dalam A. Pilih Tuesdays atau Thursdays untuk melengkapkan jawapan.',
   list(['When do you ride a bike? &nbsp; On '+blank(50)+'.','When do you listen to music? &nbsp; On '+blank(50)+'.']))
  +trace('when books ride friends')
  +group('D','Ask a friend. Write the day.','Tanya rakan tentang aktivitinya sendiri. Catat jawapan. Tukar peranan.',
   row(picture(25,[815,239,184,170],29,'Jon and Ming')+dialogue('When do you play with friends?','On '+blank(56)+'.'),'spreadOut'));
  break;
 case 40:
  work=group('A','Look at the chant. Circle the word.','Rujuk aktiviti pada halaman 40. Bulatkan perkataan yang betul.',
   list(['I &nbsp; <strong>get &nbsp; / &nbsp; rest</strong> &nbsp; up.','I &nbsp; <strong>read &nbsp; / &nbsp; run</strong> &nbsp; to the sink.','I &nbsp; <strong>lock &nbsp; / &nbsp; pack</strong> &nbsp; the door.','I &nbsp; <strong>rest &nbsp; / &nbsp; read</strong> &nbsp; a book.']))
  +group('B','Word Swatter • Listen and number.','Dengar empat perkataan yang guru sebut. Tulis nombor 1 hingga 4 di sebelahnya.',
   '<div class="u4Board">'+['run','pack','up','read','bed','get','lock','rest'].map(s=>'<div>'+box()+s+'</div>').join('')+'</div>')
  +trace('bed up rest pack')
  +group('D','Play with a partner.','A sebut satu perkataan dalam B. B sentuh perkataan itu dengan jari dan ulang sebut.',
   row(picture(26,[155,564,280,168],47,'Word Swatter game')+'<div>A &nbsp; Say a word.<br>B &nbsp; Point and say it.<br>Swap roles.</div>','spreadOut'));
  break;
 case 41:
  work=group('A','Say the sounds. Circle the word.','Sebut bunyi dan cantumkan. Bulatkan perkataan yang sepadan dengan gambar.',
   cards([[[932,562,85,79],'r-u-n','run','rest'],[[1038,479,80,74],'l-o-ck','rock','lock'],[[687,478,93,40],'p-e-n','pen','bed'],[[921,379,95,64],'b-e-d','back','bed']].map(([a,s,w,v])=>picture(26,a,Math.min(37,24*a[2]/a[3]))+'<strong>'+s+'</strong><br>'+w+' / '+v),'u4Blend'))
  +group('B','Write ck, oo or ea. Blend the sounds.','Cari petak 16, 6 dan 13 pada halaman 41. Lengkapkan setiap perkataan.',
   cards([[[696,132,88,67],'ro',''],[[822,458,56,74],'d','r'],[[940,266,64,70],'r','d']].map(([a,s,t])=>picture(26,a,Math.min(40,20*a[2]/a[3]))+s+blank(16)+t),'u4Gaps'))
  +trace('run lock pen bed')
  +group('D','Move to square 17.','Sebut tiga bunyi. Cantumkan, tulis perkataan dan baca kepada rakan.',
   dialogue('b &nbsp; • &nbsp; a &nbsp; • &nbsp; ck','The word is '+blank(45)+'.'));
  break;
 case 42:
  work=group('A','Look and write the toy names.','Pilih nama mainan yang betul. Baca ayat tentang mainan pada halaman 42.',
   info('doll kite robot train')+cards([[105,146,90,109],[204,174,108,59],[321,146,80,109],[407,144,69,110]].map(a=>picture(27,a,Math.min(39,22*a[2]/a[3]))+blank(38))))
  +group('B','Compare each pair. Circle.','Rujuk pasangan gambar di halaman 42. Bulatkan perkataan yang sesuai.',
   cards([[[60,583,76,84],'The bear on the right is','big / small'],[[252,582,65,99],'The snake on the left is','short / long'],[[135,621,121,57],'The car on the right is','old / new']].map(([a,s,words])=>picture(27,a,Math.min(45,21*a[2]/a[3]))+s+'<br><strong>'+words+'</strong>.'),'u4Pairs'))
  +trace('kite train robot doll')
  +group('D','Name this game. Circle two things.','Namakan permainan. Bulatkan dua benda yang boleh dimasukkan ke dalam lubang.',
   row(picture(27,[45,363,215,100],43,'Traditional game')+'<div>It is '+blank(52)+'.<br>seeds &nbsp; / &nbsp; books &nbsp; / &nbsp; marbles</div>','spreadOut'));
  break;
 case 43:
  work=group('A','Follow the chain. Write three words.','Ikut laluan pada halaman 43. Pilih draw, read atau sing untuk melengkapkan ayat.',
   list(['On Monday, I play football.','On Tuesday, I '+blank(45)+'.','On Wednesday, I '+blank(45)+'.','On Thursday, I '+blank(45)+' a book.']))
  +group('B','Follow the last three days. Circle.','Ikut laluan dari Jumaat hingga Ahad. Bulatkan perkataan yang sepadan.',
   cards([[[1028,392,46,49],'Friday','book / bike'],[[942,392,46,50],'Saturday','kite / bike'],[[863,393,45,51],'Sunday','music / football']].map(([a,d,w])=>'<strong>'+d+'</strong>'+picture(27,a,18)+w)))
  +trace('draw sing read week')
  +group('D','Start your own chain.','Isi hari ini dan esok. Sebut dua hari itu dan minta rakan sambung urutan hari.',
   dialogue('Today is '+blank(61)+'.','Tomorrow is '+blank(61)+'.'));
 }
 return `<article class="u1Paper u4Paper" data-page="${pg}">
 <header><span>My English Buddy Year 1</span><span>Unit 4 &nbsp; / &nbsp; My Fun Day</span><span>Page ${pg}</span></header>
 <h1>${title}</h1>
 ${row('Name '+blank(68)+' Class '+blank(26)+' Date '+blank(32),'pupilData')}
 <div class="u1Body">${work}</div>
 <footer><span>□ &nbsp; I can ${can}.</span><span>© Mr. Asnawi Romly</span></footer>
 <div class="u1Mark">© Mr. Asnawi Romly</div></article>`
}
