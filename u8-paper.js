'use strict';
// Crop dimensions refer to the 1200-unit textbook spreads.
function u8Sheet(id){
 const pg=Number(id);
 if(!Number.isInteger(pg)||pg<76||pg>87)return '';
 const title=['My Clothes','Find the Clothes','What Are You Wearing?','Where’s Mum?','Rani and Mum','Check My Clothes','Our Traditional Clothes','Festival Clothes','The Pink T-Shirt','Water Flows','My Body Review','Clothes Detective'][pg-76];
 const can=['point to six items of clothing','name the clothes in the picture','say what I am wearing','ask for help in a story','tell the story in order','chant and find letter pairs','name traditional clothes','talk about clothes for a festival','tell how a T-shirt changed colour','predict three new colours','ask a friend about actions','give a clue about clothes'][pg-76];
 const group=(n,en,bm,html)=>`<section><h3><b>${n}</b>${en}</h3><p lang="ms">${bm}</p>${html}</section>`;
 const blank=(mm=25)=>'<span class="handLine" style="width:'+mm+'mm"></span>';
 const box=()=>'<span class="numberBox"></span>';
 const row=(content,cls='')=>'<div class="paperRow '+cls+'">'+content+'</div>';
 const trace=(words,bm='Surih dua kali dan salin sendiri. Sebut setiap perkataan.')=>group('C','Trace and copy.',bm,words.split(' ').map(w=>row('<strong>'+w+'</strong>'+tracePrint(w)+tracePrint(w)+blank(42),'handTrace')).join(''));
 const dialogue=(a,b)=>'<div class="paperTalk"><div><b>A</b>'+a+'</div><div><b>B</b>'+b+'</div></div>';
 const picture=(n,[x,y,w,h],size,alt='Picture')=>`<span class="bookCrop" style="width:${size}mm;height:${size*h/w}mm"><img src="pages/${n}.jpg" alt="${alt}" style="width:${120000/w}%;left:${-100*x/w}%;top:${-100*y/h}%"></span>`;
 const cards=(items,cls='')=>row(items.map(s=>'<div>'+s+'</div>').join(''),'u8Cards '+cls);
 const list=(items,cls='')=>'<div class="u8List '+cls+'">'+items.map((s,i)=>'<div><b>'+(i+1)+'</b> '+s+'</div>').join('')+'</div>';
 const info=(words)=>row(words.split(' ').map(w=>'<span>'+w+'</span>').join(''),'paperBank');

 const photo=(n,a,t,wide=40,tall=24)=>picture(n,a,Math.min(wide,tall*a[2]/a[3]),t);
 const opt=(a,b)=>'<strong>'+a+'</strong> &nbsp;/&nbsp; <strong>'+b+'</strong>';
 const choices=sets=>list(sets.map(([q,x,y])=>row('<span>'+q+'</span><span>'+opt(x,y)+'</span>','u8Choose')));
 const two=items=>list(items,'u8Two');
 const centre=s=>row(s,'u8Centre');
 const yesNo=items=>choices(items.map(s=>[s,'Yes','No']));
 const gallery=(n,areas,h,w=34)=>cards(areas.map((a,i)=>photo(n,a,'Picture '+(i+1),w,h)+box()),'u8Pics');
 const matchWords=(n,areas,words,h)=>two(words)+gallery(n,areas,h,26);
 const blanks=(items)=>'<div class="u8Blanks">'+items.map(s=>'<div>'+s+'</div>').join('')+'</div>';
 const scene=left=>{
  // Cover only the labels on the two halves of the textbook scene.
  const [x,y,w,h]=left?[0,246,600,576]:[600,170,600,652];
  const words=left?['cap','shoes','dress','jacket','socks','hat']:['skirt','shirt','shorts','trousers','T-shirt','blouse'];
  const marks=left?[[413,356,88],[396,494,70],[366,618,79],[302,716,82],[59,666,79],[152,728,102]]:[[681,247,78],[717,338,96],[708,674,89],[759,749,86],[918,633,108],[943,706,104]];
  const nums=marks.map(([xx,yy,ww],i)=>'<b style="left:'+100*(xx-x)/w+'%;top:'+100*(yy-y)/h+'%;width:'+100*ww/w+'%">'+(i+1)+'</b>').join('');
  const image='<div class="u8Scene">'+photo(44,[x,y,w,h],'Clothes in the bedroom',70,66)+nums+'</div>';
  return group('A','Find each item. Write its number.','Cari pakaian dalam gambar. Tulis nombor 1 hingga 6. Sebut setiap perkataan.',
    row(image+'<div class="u8Parts">'+words.map(w=>row('<span>'+w+'</span>'+box())).join('')+'</div>','spreadOut'))
 };
 let work='';
 switch(pg){
 case 76:
  work=scene(true)
  +group('B','Look again. Circle one word.','Bulatkan satu perkataan bagi setiap ayat. Semak gambar di halaman 76.',
    choices([['The boy is holding a …','hat','cap'],['On the wall, I see a …','dress','jacket'],['Under the bed, I see …','shoes','hats']]))
  +trace('cap hat dress socks')
  +group('D','Choose one item. Write and say.','Pilih cap, hat, dress atau jacket. Baca ayat. Minta rakan tunjuk pada gambar.',
    centre('I can see a '+blank(53)+'.'));
  break;
 case 77:
  work=scene(false)
  +group('B','Read and circle. Show your partner.','Bulatkan jawapan berdasarkan gambar di halaman 77. Tunjuk kepada rakan.',
    choices([['The girl is holding a …','T-shirt','dress'],['On the hanger, I see a …','skirt','shirt'],['Which item has two long legs?','trousers','shorts']]))
  +trace('shirt skirt shorts blouse')
  +group('D','Point and say. Swap roles.','Guna a untuk satu pakaian seperti a shirt. Sebut shorts atau trousers tanpa a.',
    centre('What can you see? &nbsp; I can see '+blank(55)+'.'));
  break;
 case 78:
  work=group('A','Add one word to each sentence. Then read.','Lihat gambar berwarna pada halaman 78. Guna setiap perkataan sekali. Baca ketiga-tiga ayat.',
   info('trousers T-shirt red')+
   row(photo(45,[451,61,86,182],'Outfit',37,40)+blanks(['I’m wearing a '+blank(38)+'.','I’m wearing a '+blank(28)+' T-shirt.','I’m wearing a red T-shirt and black '+blank(42)+'.']),'spreadOut'))
  +group('B','Play in pairs. Say it, then move one space.','Mula di petak 1. Sebut “I’m wearing …” dan tandakan petak. Bergilir hingga petak 6.',
   cards([[117,409,57,59],[180,411,67,65],[249,382,62,60],[312,353,65,63],[375,371,78,69],[365,451,87,46]].map((a,i)=>'<div class="u8Cell">'+(i+1)+' '+box()+'</div>'+photo(45,a,'Space '+(i+1),26,17)),'u8Path'))
  +trace('red black shoes jacket')
  +group('D','Pick two items. Write and tell a friend.','Pilih dua pakaian di papan permainan. Gunakan a jika perlu. Tanya dan jawab.',
   dialogue('What are you wearing?','I’m wearing '+blank(51)+' and '+blank(51)+'.'));
  break;
 case 79:
  work=group('A','Who says it? Write 1, 2 or 3.','Baca cerita pada halaman 79. Tulis nombor watak di sebelah setiap ayat.',
   row(photo(45,[683,154,164,88],'Rani with a policeman',52,25)+photo(45,[982,385,100,135],'Mum',27,25)+
   '<div><div>1 &nbsp; Policeman</div><div>2 &nbsp; Rani</div><div>3 &nbsp; Mum</div></div>','spreadOut')+
   '<div class="u8Speech">'+['I can’t find my mother.','What’s wrong?','I can’t find my daughter.'].map(s=>row(box()+s)).join('')+'</div>')
  +group('B','Read the story again. Circle the answers.','Rujuk gambar berwarna pada halaman 79. Bulatkan satu jawapan bagi setiap ayat.',
   choices([['Rani is looking for …','Jon','Mum'],['Mum is wearing a …','pink T-shirt','green skirt'],['Mum is also wearing …','black trousers','blue shorts'],['Rani is wearing a …','red shirt','red dress']]))
  +trace('Mum help pink red')
  +group('D','Act out the scene. Write the missing word.','Lakonkan watak polis dan Rani. Tulis mother atau daughter. Tukar peranan.',
   dialogue('What’s wrong?','I can’t find my '+blank(48)+'.'));
  break;
 case 80:
  work=group('A','Number these four pictures from 1 to 4.','Susun empat gambar ini sahaja mengikut urutan cerita. Nombor 1 ialah peristiwa paling awal.',
   cards([50,176,302,428].map((x,i)=>photo(46,[x,102,107,131],'Picture '+'abcd'[i],38,33)+'abcd'[i]+' &nbsp;'+box())))
  +group('B','Read and circle Yes or No.','Baca cerita pada halaman 79. Bulatkan jawapan yang betul.',
   yesNo(['The policeman is wearing black shoes.','Rani is wearing a blue cap.','Rani’s mother is wearing a pink T-shirt.','Rani is wearing a red shirt.']))
  +trace('dress pink black trousers')
  +group('D','Write pink, dress or trousers. Read as Rani.','Guna setiap perkataan sekali. Baca ayat sebagai Rani kepada rakan.',
   row(photo(46,[58,573,172,146],'Rani and Mum',42,33)+blanks(['I’m wearing a red '+blank(42)+'.','My mother is wearing a '+blank(34)+' T-shirt','and black '+blank(48)+'.']),'spreadOut'));
  break;
 case 81:
  work=group('A','Chant and match. Write the action numbers.','Ikut sebutan berirama di halaman 81. Padankan pakaian dengan aksi. Tulis nombor 1 hingga 4.',
   two(['Clap your hands.','Stomp your feet.','Touch your head.','Tap your knees.'])+
   cards([[[660,375,141,131],'cap and hat'],[[698,166,99,89],'T-shirt'],[[982,549,111,115],'socks'],[[1039,289,119,107],'shoes']].map(([a,t])=>photo(46,a,t,35,25)+t+' &nbsp;'+box())))
  +group('B','Write ch, sh, th or ng. Read the words.','Isi pasangan huruf yang hilang. Gunakan semula jika perlu. Baca perlahan-lahan.',
   '<div class="u8Sounds">'+['__irt','__eck','__iny','lo__','__is','__oes','__ree','__at'].map(w=>'<div>'+w.replace('__',blank(19))+'</div>').join('')+'</div>')
  +trace('check shoes this long')
  +group('D','Finish the lines. Chant with your partner.','Pilih hat atau cap mengikut urutan di halaman 81. Tunjuk gambar dan sebut bersama.',
   dialogue('This is my '+blank(38)+'.','This is my '+blank(38)+'.'));
  break;
 case 82:
  work=group('A','It is Malaysia Day. Match the clothes.','Tulis nombor pakaian di bawah nama setiap murid. Rujuk halaman 82.',
   two(['a green sari','black Bidayuh clothes','a red samfu','a blue baju kurung'])+
   cards([[[43,242,102,248],'Ming'],[[151,246,97,244],'Ana'],[[268,249,173,244],'Rani'],[[442,236,102,257],'Jon']].map(([a,t])=>photo(47,a,t,41,37)+t+' &nbsp;'+box())))
  +group('B','Read and circle Yes or No.','Baca ayat. Semak warna dan jenis pakaian dalam A.',
   yesNo(['Ming wears a red samfu.','Rani wears a yellow sari.','Ana wears a black baju kurung.','Jon wears black Bidayuh clothes.']))
  +trace('samfu sari blue green')
  +group('D','Choose a child in A. Write and role-play.','Pilih watak dalam A. Tulis nama dan pakaiannya. Baca ayat sebagai watak itu.',
   centre('I’m '+blank(36)+'. &nbsp; I wear '+blank(90)+'.'));
  break;
 case 83:
  work=group('A','Read as Jon. Fill in the three gaps.','Gunakan setiap pilihan sekali untuk melengkapkan cerita Jon.',
   info('vest Gawai&nbsp;Festival Bidayuh&nbsp;clothes')+
   row(photo(47,[684,120,108,251],'Jon',39,30)+blanks(['I’m Jon. I wear '+blank(73)+'.','The clothes include a '+blank(40)+'.','I wear the clothes during the '+blank(66)+'.']),'spreadOut'))
  +group('B','Read as Rani. Fill in the three gaps.','Gunakan setiap pilihan sekali untuk melengkapkan cerita Rani.',
   info('blouse Deepavali sari')+
   row(photo(47,[1004,422,171,237],'Rani',38,29)+blanks(['I’m Rani. I wear a '+blank(45)+'.','I also wear a '+blank(50)+'.','I wear the clothes during '+blank(60)+'.']),'spreadOut'))
  +trace('wear vest sari blouse')
  +group('D','Ask and answer. Try a role.','Jawab sendiri atau sebagai watak pilihan. Contohnya, a baju kurung.',
   dialogue('What do you wear during Hari Raya?','I wear '+blank(85)+'.'));
  break;
 case 84:
  work=group('A','Read page 84. Number the pictures from 1 to 5.','Tulis nombor di bawah gambar mengikut urutan cerita Ana.',
   gallery(48,[[431,134,108,141],[88,148,137,110],[332,409,180,141],[277,133,104,121],[140,405,144,127]],32,33))
  +group('B','Read again. Circle the answers.','Rujuk dialog pada halaman 84. Pilih jawapan dan lakonkan satu babak.',
   choices([['Who offers to help?','Ana','Mum'],['What does Mum say?','Mix them.','Keep them apart.'],['What does Ana say at the end?','Sorry, Mum!','Thank you!']]))
  +trace('white red pink sorry')
  +group('D','What happens to the white T-shirt?','Warnakan baju kosong. Tulis warna baharu dalam soalan ibu. Lakonkan bersama rakan.',
   row(photo(48,[78,625,109,92],'White T-shirt',22,20)+'white &nbsp; + '+photo(48,[263,625,103,93],'Red T-shirt',22,20)+'red &nbsp; = <svg class="u8Shirt" viewBox="0 0 80 70"><path d="M26 4Q40 22 54 4L77 17L68 33L58 28V66H22V28L12 33L3 17Z"/></svg>','u8Colour')+
   centre('Mum &nbsp; Why is it '+blank(33)+'? &nbsp; &nbsp; Ana &nbsp; Oh no!'));
  break;
 case 85:
  work=group('A','Look at page 85. Circle what you need.','Bulatkan bahan dan bilangan yang betul. Pilih full atau empty untuk cawan tengah.',
   cards([[[657,249,104,44],'two / three cups'],[[940,239,98,57],'one / two strips'],[[1074,216,81,78],'milk / water']].map(([a,t])=>photo(48,a,'Materials',39,21)+t))+
   row(photo(48,[786,237,113,56],'Food colouring',29,15)+'<div>Use red, yellow and blue food colouring.<br>At first, leave the middle cup &nbsp; full / empty.</div>','u8Water'))
  +group('B','Write 1 to 4. Tell a partner what to do.','Susun langkah mengikut halaman 85. Tunggu satu jam selepas langkah keempat.',
   '<div class="u8Step">'+['Add water to the end cups.','Put in the paper towels.','Line up three cups.','Add food colouring.'].map(s=>row(box()+s)).join('')+'</div>')
  +trace('cups water red blue')
  +group('D','Predict the new colours. Check after one hour.','Tulis jangkaan. Bandingkan dengan warna sebenar atau gambar pada halaman 85.',
   info('green purple orange')+
   '<div class="u8Mix">'+['red + yellow','blue + yellow','red + blue'].map(s=>'<div>'+s+'<br>'+blank(47)+'</div>').join('')+'</div>');
  break;
 case 86:
  work=group('A','My body. Write the numbers from the picture.','Ulang kaji Unit 7. Tulis nombor bagi lapan anggota badan. Rujuk halaman 86.',
   row(photo(49,[339,85,193,173],'Body part numbers',62,49)+
    '<div class="u8Grid">'+['fingers','head','knee','eye','leg','hand','shoulder','arm'].map(s=>row(box()+s)).join('')+'</div>','spreadOut'))
  +group('B','What can you do? Match the actions.','Tuliskan nombor aksi di bawah setiap gambar. Sebut dan tunjuk aksi.',
   matchWords(49,[[317,265,52,68],[310,355,70,46],[220,270,49,64],[435,356,57,57],[432,266,63,68],[224,355,44,53]],['jump','run','skip','clap','swim','touch your toes'],19))
  +trace('hand knee jump clap')
  +group('D','Ask your partner. Circle the reply.','Pilih satu aksi dalam B. Tulis dan tanya rakan. Rakan boleh tunjuk gambar atau buat aksi kecil.',
   centre('Can you '+blank(61)+'? &nbsp; Yes, I can. &nbsp; / &nbsp; No, I can’t.'));
  break;
 case 87:
  work=group('A','Be a clothes detective. Circle the words.','Bulatkan perkataan yang sepadan dengan setiap gambar pada halaman 87.',
   cards([[[937,145,60,54],'skirt / shirt'],[[803,317,85,52],'cap / hat'],[[1050,231,71,59],'shoes / socks'],[[821,231,51,57],'dress / skirt'],[[923,319,77,49],'cap / hat'],[[811,139,66,60],'shirt / T-shirt']].map(([a,t])=>photo(49,a,'Clothing',26,24)+t),'u8Detective'))
  +group('B','Make new colours. Write the answers.','Isikan warna baharu. Guna setiap perkataan sekali.',
   info('pink orange purple green')+
   '<div class="u8Colours">'+['red + yellow','blue + yellow','red + blue','red + white'].map(s=>row(s+' = '+blank(37))).join('')+'</div>')
  +trace('skirt shoes hat cap')
  +group('D','Give a clue. Ask your group to find the card.','Pilih pakaian di halaman 87. Lukis dan warnakan kad. Tulis warna dan pakaian. Rakan cari kad.',
    row('<div class="u8Draw"></div><div>I’m looking for<br>'+blank(88)+'.<br>Here it is!</div>','spreadOut'));
 }
 return `<article class="u1Paper u8Paper" data-page="${pg}">
 <header><span>My English Buddy Year 1</span><span>Unit 8 &nbsp; / &nbsp; Dress Up Time!</span><span>Page ${pg}</span></header>
 <h1>${title}</h1>
 ${row('Name '+blank(68)+' Class '+blank(26)+' Date '+blank(32),'pupilData')}
 <div class="u1Body">${work}</div>
 <footer><span>□ &nbsp; I can ${can}.</span><span>© Mr. Asnawi Romly</span></footer>
 <div class="u1Mark">© Mr. Asnawi Romly</div></article>`
}
