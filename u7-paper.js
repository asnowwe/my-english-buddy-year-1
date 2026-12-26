'use strict';
// My Body Frame dimensions refer to the 1200-unit textbook spreads.
function u7Sheet(id){
 const pg=Number(id);
 if(!Number.isInteger(pg)||pg<66||pg>75)return '';
 const title=['Move Your Body','Move with Me','Build a Robot','What Am I?','I Can Jump!','Can You Skip?','My Action Game','I Am Special','The Shape Cat','Action Spinner'][pg-66];
 const can=['name four body parts','follow the actions in a song','spell six robot parts','solve four riddles about my body','say what I can do','ask a friend about an action','listen for names and actions','say something kind to a friend','describe a cat using shapes','ask and answer questions about actions'][pg-66];
 const group=(n,en,bm,html)=>`<section><h3><b>${n}</b>${en}</h3><p lang="ms">${bm}</p>${html}</section>`;
 const blank=(mm=25)=>'<span class="handLine" style="width:'+mm+'mm"></span>';
 const box=()=>'<span class="numberBox"></span>';
 const row=(content,cls='')=>'<div class="paperRow '+cls+'">'+content+'</div>';
 const trace=(words,bm='Surih dua kali dan salin sendiri. Sebut setiap perkataan.')=>group('C','Trace and copy.',bm,words.split(' ').map(w=>row('<strong>'+w+'</strong>'+tracePrint(w)+tracePrint(w)+blank(42),'handTrace')).join(''));
 const dialogue=(a,b)=>'<div class="paperTalk"><div><b>A</b>'+a+'</div><div><b>B</b>'+b+'</div></div>';
 const picture=(n,[x,y,w,h],size,alt='Picture')=>`<span class="bookCrop" style="width:${size}mm;height:${size*h/w}mm"><img src="pages/${n}.jpg" alt="${alt}" style="width:${120000/w}%;left:${-100*x/w}%;top:${-100*y/h}%"></span>`;
 const cards=(items,cls='')=>row(items.map(s=>'<div>'+s+'</div>').join(''),'u7Cards '+cls);
 const list=(items,cls='')=>'<div class="u7List '+cls+'">'+items.map((s,i)=>'<div><b>'+(i+1)+'</b> '+s+'</div>').join('')+'</div>';
 const info=(words)=>row(words.split(' ').map(w=>'<span>'+w+'</span>').join(''),'paperBank');

 const photo=(n,a,t,wide=40,tall=24)=>picture(n,a,Math.min(wide,tall*a[2]/a[3]),t);
 const opt=(a,b)=>'<strong>'+a+'</strong> &nbsp;/&nbsp; <strong>'+b+'</strong>';
 const choices=sets=>list(sets.map(([q,x,y])=>row('<span>'+q+'</span><span>'+opt(x,y)+'</span>','u7Choose')));
 // Numbers replace just the printed word labels. Keep the textbook arrows in place.
 const labelPage=left=>{
  const crop=left?[46,100,509,470]:[641,73,513,492];
  const words=left?['fingers','head','leg','shoulder']:['arm','knee','hand','eye','body'];
  const stickers=left?[[67,194,71],[197,200,100],[234,501,91],[471,525,72]]:[[663,87,67],[1012,209,74],[944,285,72],[1066,289,79],[874,519,75]];
  const [x,y,w,h]=crop;
  const labels=stickers.map(([a,b,d],i)=>'<b style="left:'+100*(a-x)/w+'%;top:'+100*(b-y)/h+'%;width:'+100*d/w+'%">'+(i+1)+'</b>').join('');
  const pointers=left?[[102,220,160,304],[245,221,372,252],[284,520,357,475],[506,547,449,499]]:[[695,109,774,149],[1045,228,964,196],[974,307,895,275],[1108,307,1048,387],[908,537,915,419]];
  const arrowPaths=pointers.map(([a,b,c,d])=>'<path d="M'+a+' '+b+'L'+c+' '+d+'"/><circle cx="'+c+'" cy="'+d+'" r="6"/>').join('');
  const marks='<svg viewBox="'+crop.join(' ')+'" aria-hidden="true"><g stroke="white" stroke-width="6">'+arrowPaths+'</g><g stroke="#151515" stroke-width="3">'+arrowPaths+'</g></svg>';
  const scene='<div class="u7Field">'+photo(39,crop,left?'Rani and Mr Omar':'Ming, Jon and Ana',69,60)+marks+labels+'</div>';
  return group('A','Follow the lines. Write the numbers.',left?'Ikut garisan. Tulis nombor 1 hingga 4 bagi setiap anggota badan.':'Tulis nombor 1 hingga 5. Tunjuk dan sebut setiap anggota badan.',
   row(scene+'<div class="u7Parts">'+words.map(w=>row('<span>'+w+'</span>'+box())).join('')+'</div>','spreadOut'))
 };
 const two=items=>list(items,'u7Two');
 const centre=s=>row(s,'u7Centre');
 let work='';
 switch(pg){
 case 66:
  work=labelPage(true)
  +group('B','Listen to the song. Circle the words.','Dengar bahagian lagu di halaman 66. Bulatkan perkataan yang disebut.',
   choices([['Move your …','body','leg'],['Clap your …','feet','hands'],['Tap your …','feet','fingers']]))
  +trace('head shoulder fingers leg')
  +group('D','Choose a word in A. Ask a partner to point.','Pilih satu perkataan dalam A dan tulis. Rakan tunjuk pada badan sendiri atau gambar.',
   dialogue('Point to your '+blank(52)+'.','Here!'));
  break;
 case 67:
  work=labelPage(false)
  +group('B','Put the last four actions in order.','Dengar empat arahan terakhir dalam lagu di halaman 67. Tulis nombor 1 hingga 4.',
   '<div class="u7Four">'+['Jump up high.','Turn around.','Touch the sky.','Touch the ground.'].map(s=>row(box()+'<span>'+s+'</span>')).join('')+'</div>')
  +trace('hand arm eye knee')
  +group('D','Choose hands or feet. Give your partner a turn.','Tulis hands atau feet. Baca ayat dan tunjuk atau buat aksi sambil duduk. Tukar peranan.',
   centre('Move your '+blank(55)+'.'));
  break;
 case 68:
  work=group('A','Look at the robot. Circle the words.','Rujuk halaman 68. Lihat bahagian yang dipegang. Bulatkan perkataan dan baca kedua-dua ayat.',
   cards([[[178,229,118,134],'leg / arm'],[[288,219,121,125],'eye / arm']].map(([a,t])=>photo(40,a,'Robot part',38,25)+'Here is the '+t+'.')))
  +group('B','Unscramble the words. Join them to the robot.','Susun huruf. Tulis perkataan dan sambungkan ke bahagian robot. Rujuk halaman 68.',
   row([['ehda','mra','gfierns'],null,['yee','bdoy','lge']].map(col=>!col?photo(40,[197,465,192,295],'Robot',39,57):'<div>'+col.map(s=>'<div>'+s+'<br>'+blank(46)+'</div>').join('')+'</div>').join(''),'u7Robot'))
  +trace('head eye arm body')
  +group('D','Choose one part. Write, point and say.','Tulis satu bahagian robot. Tunjuk dan bacakan ayat kepada rakan.',
   centre('Here is the '+blank(55)+'.'));
  break;
 case 69:
  work=group('A','Read the clues. Circle the answers.','Baca petunjuk dan bulatkan anggota badan. Semak teka-teki di halaman 69.',
   cards([[[739,87,95,100],'I say yes.','mouth / nose'],[[972,90,113,96],'I hear a buzz.','legs / ears'],[[697,302,98,128],'I smell pizza.','ears / nose'],[[1032,303,76,125],'I jump.','legs / mouth']].map(([a,s,t])=>photo(40,a,'Clue',33,26)+s+'<br>'+t)))
  +group('B','Write y, z, zz or qu. Sound out the words.','Isi huruf yang hilang. Huruf boleh digunakan semula. Sebut setiap perkataan.',
   '<div class="u7Sounds">'+['__ou','__es','snee__e','pi__a','bu__','__ickly'].map(w=>'<div>'+w.replace('__',blank(20))+'</div>').join('')+'</div>')
  +trace('mouth ears nose legs')
  +group('D','Complete the chant. Say it in pairs.','Tulis mouth atau ears. Baca mengikut rentak sambil menunjuk gambar.',
   dialogue('Mouth, '+blank(48)+', open wide.','Ears, '+blank(48)+', hear the buzz.'));
  break;
 case 70:
  work=group('A','Circle can or can’t. Read as Jon or Rani.','Rujuk bacaan pada halaman 70. Bulatkan jawapan dan baca sebagai Jon atau Rani.',
   cards([[[109,162,80,105],'Jon','jump'],[[363,168,128,95],'Jon','swim'],[[110,331,70,101],'Rani','run'],[[396,330,76,99],'Rani','skip']].map(([a,n,w])=>photo(41,a,n,40,24)+'<b>'+n+'</b><br>I can / can’t '+w+'.')))
  +group('B','Read again. Tick for true or cross for false.','Rujuk A. Tandakan betul (✓) atau salah (×). Perhatikan perkataan can’t.',
   list(['Jon can swim.','Jon can jump.','Rani can’t skip.','Rani can’t run.'].map(s=>row('<span>'+s+'</span>'+box(),'u7Choose')),'u7Two'))
  +trace('jump swim run skip')
  +group('D','Write about yourself or a character. Read aloud.','Pilih dua aksi. Tulis tentang diri sendiri atau watak pilihan. Baca kepada rakan.',
   info('run jump swim skip clap')+centre('I can '+blank(50)+'. &nbsp; &nbsp; I can’t '+blank(50)+'.'));
  break;
 case 71:
  work=group('A','Read and number the pictures from 1 to 4.','Padankan ayat dan gambar di halaman 71. Tulis nombor ayat di bawah setiap gambar.',
   two(['I can skip.','I can jump.','I can’t stand on one leg.','I can’t touch my toes.'])+
   photo(41,[650,534,494,153],'Four children showing actions',141,37)+
   cards(Array.from({length:4},box),'u7Letters'))
  +group('B','Look at A. Circle the replies on this page.','Jawab sebagai Rani dan Ana mengikut gambar di halaman 71. Lakonkan bersama rakan.',
   choices([['Rani, can you skip?','Yes, I can.','No, I can’t.'],['Ana, can you touch your toes?','Yes, I can.','No, I can’t.']]))
  +trace('skip toes leg jump')
  +group('D','Ask a friend. Circle your friend’s reply.','Tanya rakan. Bulatkan jawapan sebenar rakan. Kemudian tukar peranan.',
   dialogue('Can you jump?',opt('Yes, I can.','No, I can’t.')));
  break;
 case 72:
  work=group('A','Listen to the app or your teacher. Tick the speaker.','Tandakan satu nama bagi setiap baris, walaupun kamu mendengar can’t.',
   '<table class="u7Table"><thead><tr><th></th>'+[[[181,94,71,73],'Rani'],[[274,93,68,72],'Ming'],[[368,95,63,71],'Ana'],[[463,93,71,73],'Jon']].map(([a,n])=>'<th>'+photo(42,a,n,21,15)+n+'</th>').join('')+'</tr></thead><tbody>'+['jump','skip','touch my toes','stand on one leg'].map((s,i)=>'<tr><th><b>'+('abcd'[i])+'</b> '+s+'</th><td></td><td></td><td></td><td></td></tr>').join('')+'</tbody></table>')
  +group('B','Look at page 72. Circle the words.','Bulatkan jawapan berdasarkan gambar Jon dan Ana dalam buku.',
   centre('Jon can / can’t jump. &nbsp; &nbsp; Ana can / can’t touch her toes.'))
  +trace('jump skip touch stand')
  +group('D','Draw, write and play the action game.','Lukis satu aksi. Bulatkan can atau can’t. Tulis aksi. Tanya rakan dan tukar peranan.',
   row('<div class="u7Draw"></div><div>I can / can’t '+blank(56)+'.<br>Can you '+blank(65)+'?<br>Yes, I can. &nbsp; / &nbsp; No, I can’t.</div>','spreadOut'));
  break;
 case 73:
  work=group('A','Write the name of each shape.','Namakan bentuk. Gunakan perkataan di bawah.',
   info('rectangle triangle circle square')+
   cards([[673,114,72,71],[793,116,61,65],[899,114,73,70],[1012,114,131,70]].map(a=>photo(42,a,'Shape',37,18)+blank(40))))
  +group('B','Read “I Am Special”. Circle the answers.','Baca cerita di halaman 73. Bulatkan jawapan yang sesuai bagi Robo.',
   row(photo(42,[936,429,69,134],'Robo',34,44)+choices([['At first, Robo feels …','sad','happy'],['His head is a …','circle','triangle'],['His body is a …','square','rectangle'],['At the end, he says, “I’m …”','sad','special']]),'spreadOut'))
  +trace('sad cool strong special')
  +group('D','Choose cool or strong. Say something kind.','Pilih cool atau strong. Lakonkan perbualan dengan rakan dan tukar peranan.',
   dialogue('I’m not like you.','That’s okay. You’re '+blank(40)+'. You’re special.'));
  break;
 case 74:
  work=group('A','Look at the cat. Write the shapes.','Lengkapkan ayat. Pilih satu perkataan untuk setiap bahagian kucing.',
   info('rectangle squares circle triangles')+
   row(photo(43,[295,168,235,248],'Shape cat',52,48)+list(['The head is a ','The body is a ','The ears are ','The legs are '].map(s=>s+blank(48)+'.')),'spreadOut'))
  +group('B','What is missing? Circle the shapes.','Bandingkan dengan A. Bulatkan nama bentuk yang hilang dalam setiap gambar.',
   cards([[[101,473,130,134],'circles / triangles'],[[351,477,128,128],'squares / circles'],[[101,625,132,130],'rectangle / circle'],[[350,626,131,128],'squares / circles']].map(([a,t],i)=>photo(43,a,'Cat '+(i+1),35,26)+t)))
  +trace('circle square triangle rectangle')
  +group('D','Draw the missing shapes in B. Name the animal.','Lengkapkan gambar di B. Jawab soalan rakan.',
   centre('What animal is this? &nbsp; It is a '+blank(42)+'.'));
  break;
 case 75:
  work=group('A','Look at the actions. Write the numbers.','Tulis nombor arahan di bawah gambar. Cari aksi yang sama pada roda di halaman 75.',
   two(['Skip.','Stand on one leg.','Jump.','Touch your toes.','Run.','Stretch.'])+
   cards([[686,358,85,131],[803,474,78,173],[928,203,83,152],[944,483,84,155],[787,200,76,161],[1029,364,96,110]].map(a=>photo(43,a,'Action',27,25)+box())))
  +group('B','Circle the words. Read and move.','Bulatkan perkataan yang betul. Buat aksi kecil atau tunjuk gambar.',
   centre('Touch / Run your toes. &nbsp; &nbsp; Stand / Skip on one leg.')+centre('I jump over a rope. I skip / sit.'))
  +trace('jump run skip stretch')
  +group('D','Spin twice. Ask a friend. Circle the replies.','Putar roda dua kali. Tulis aksi dan bulatkan jawapan rakan. Tukar peranan.',
   '<div class="paperTalk u7Turns">'+[1,2].map(i=>row('<span><b>'+i+'</b>Can you '+blank(66)+'?</span><span>Yes, I can. &nbsp; / &nbsp; No, I can’t.</span>')).join('')+'</div>');
 }
 return `<article class="u1Paper u7Paper" data-page="${pg}">
 <header><span>My English Buddy Year 1</span><span>Unit 7 &nbsp; / &nbsp; My Body</span><span>Page ${pg}</span></header>
 <h1>${title}</h1>
 ${row('Name '+blank(68)+' Class '+blank(26)+' Date '+blank(32),'pupilData')}
 <div class="u1Body">${work}</div>
 <footer><span>□ &nbsp; I can ${can}.</span><span>© Mr. Asnawi Romly</span></footer>
 <div class="u1Mark">© Mr. Asnawi Romly</div></article>`
}
