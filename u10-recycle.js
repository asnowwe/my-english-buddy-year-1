'use strict';
/* The second half of Love Our Beach, including both review pages.
   These rectangles use the printed spreads, with a 1050-wide working grid. */
(()=>{
 const box=(...a)=>a.map(v=>Math.round(v*8/7));
 const cut=n=>(...a)=>[n,...box(...a)],c58=cut(58),c59=cut(59),c60=cut(60),c61=cut(61);
 const word=(s,m,p)=>[s,m,p];
 const choose=(ask,ms,pic,opts,key,hint,good,line=ask,read=good)=>({ask,ms,pic,opts,key,hint,good,line,read});
 const order=(ask,ms,pic,parts,extra,hint,good=parts.join(' '),line=good)=>({ask,ms,pic,build:parts,extra,hint,good,line,read:good});
 const pair=(pic,speak,ms='Dengar dan baca bergilir-gilir. Kemudian tukar peranan.')=>({ask:'Read with a partner.',ms,pic,speak,hint:'A reads the first line. B replies. Swap.',confirm:'We took turns!',good:'We took turns!',read:speak.at(-1)});
 const spell=(pic,text,hint,ms='Susun huruf. Tulis perkataan dalam buku latihan.')=>({ask:'Spell the word.',pic,spell:text,ms,line:text,hint,good:text,read:text});
 const picture=(pic,text,say=text)=>({pic,text,say});
 const find=(ask,ms,pic,spots,key,line,hint,good,cover='ring')=>({ask,ms,pic,spots,key,line,hint,good,read:line,require:true,cover});
 const itemPics=[[636,207,64,67],[855,199,78,78],[644,286,49,92],[870,286,48,92],[634,381,73,86],[853,388,83,76],[629,480,80,76],[861,477,64,80],[626,572,83,76],[858,575,69,75]].map(x=>c58(...x));
 const names=['ball','umbrella','plastic bottle','glass bottle','bucket','crab','newspaper','can','turtle','seashell'];
 const meanings=['bola','payung','botol plastik','botol kaca','baldi','ketam','surat khabar','tin','penyu','kulit kerang'];
 const hints=['We play with it. Take it home.','It gives us shade. Take it home.','An empty bottle left on the sand is litter.','A glass bottle on the sand can break. Tell an adult.','Use it to build a sandcastle. Take it home.','It lives on the beach. Watch it from a distance.','An old newspaper left on the sand is litter.','The crushed can is litter. Tell an adult.','This animal belongs here. Give it space.','Leave it on the sand.'];
 const beachWords=names.map((s,i)=>word(s,meanings[i],itemPics[i]));
 const faces=['Happy','Sad'];
 const comic=[c59(63,61,190,162),c59(259,43,192,180),c59(61,231,192,177),c59(259,232,193,178)];
 const firstLine='The beach is dirty.';
 const materials=['paper','plastic','glass'],colours=['blue','orange','brown'];
 const binPics=[c59(111,552,91,96),c59(299,552,90,96),c59(205,552,91,96)];
 const binLabels=colours.map(c=>c+' bin');
 const materialPics=[itemPics[6],itemPics[2],itemPics[3]];
 const materialWords=materials.map((s,i)=>word(s,['kertas','plastik','kaca'][i],materialPics[i]));
 const binWords=binLabels.map((s,i)=>word(s,['tong biru','tong jingga','tong coklat'][i],binPics[i]));
 const binSet=c59(109,550,282,107),sortedBins=c59(704,565,198,111);
 const blueBrownOrange=[[115,558,83,86],[209,558,81,86],[301,558,82,86]].map(r=>box(...r));
 const blueOrangeBrown=[[708,584,57,70],[769,584,62,70],[836,584,55,70]].map(r=>box(...r));
 const binLine=i=>'Put '+materials[i]+' in the '+binLabels[i]+'.';
 const race=c59(608,442,372,241);
 const qCard=[c59(606,128,301,34),c59(607,217,261,34),c59(605,306,289,34)];
 const recycleRole=i=>[materials[i][0].toUpperCase()+materials[i].slice(1),materialPics[i],['Where does it go?','In the '+binLabels[i]+'.',binLine(i),'Good idea.']];
 const poster=c60(97,109,342,524),baby=c60(130,285,229,162),posterBody=c60(100,257,331,199),facts=c60(111,449,277,133);
 const factPics=[c60(115,452,189,44),c60(115,495,244,43),c60(115,538,263,44)];
 const factSpots=[[122,456,180,39],[121,499,232,39],[121,540,251,38]].map(r=>box(...r));
 const factWords=['eight to ten o’clock','the fifth of December','Bari Beach'];
 const email=['Dear Ana,','That’s a good idea.','I want to help the turtles too.','See you at 8 o’clock on Sunday.','Your friend, Rani'];
 const slideLetter=['a','c','b','d','e'];
 const mailSpots=[[600,145,172,50],[600,208,166,58],[777,136,191,66],[768,204,250,61],[694,272,175,67]];
 const envelope=c60(596,134,426,207),template=c60(610,351,351,319),invite=c60(558,67,466,65);
 const letterPics=mailSpots.map(r=>c60(...r));
 const cards=[[48,243,125,103],[194,243,121,103],[340,243,116,103],[48,377,124,100],[195,377,119,102],[341,377,116,102]].map(r=>c61(...r));
 const rules=['Stop and wait.','Run on the road.','Look left, look right.','Play on the road.','Use the zebra crossing.','Wear a seatbelt.'];
 const roadWords=['Stop and wait.','run','Look both ways.','play','zebra crossing','seatbelt'];
 const rulesMS=['Berhenti dan tunggu.','berlari','Pandang kedua-dua arah.','bermain','lintasan belang','tali pinggang keledar'];
 const emotions=['happy','sad','angry','scared','tired'];
 const moodPics=emotions.map((x,i)=>c61(50+53*i,559,52,59));
 const lamps=c61(329,532,134,118);
 const actionPics=[[589,242,122,104],[733,242,117,104],[875,242,124,104],[589,377,122,101],[733,377,117,101],[875,377,124,101]].map(r=>c61(...r));
 const actions=['go swimming','fly a kite','play with a ball','make a sandcastle','take a photo','collect seashells'];
 const mime=['Move your arms as if you are in the water.','Pretend to pull a string. Look up.','Pretend to throw and catch.','Pat the sand. Make two towers.','Hold up a pretend camera. Click!','Pretend to find shells in the sand.'];
 const home=c61(856,536,153,79),turtleCard=c61(853,509,160,136);
 Object.assign(seaBook10,{
  105:{
   title:'Keep the Beach Clean',skills:'RSW',thumb:itemPics[5],goal:'Name ten things. Mark each face and tell a friend why.',
   words:beachWords,trace:'ball crab can turtle bucket bottle shell sand beach clean',
   play:'Ask a friend about a picture. Draw the face and explain why.',playBM:'A tanya tentang gambar. B tunjuk wajah dan beri sebab. Tukar peranan.',
   roles:[['Crab',itemPics[5],['What is it?','It’s a crab.','Happy or sad?','Happy. It lives here.']],['Can',itemPics[7],['What is it?','It’s a can.','Happy or sad?','Sad. It’s litter.']],['Ball',itemPics[0],['Can I play with the ball?','Yes. Take it home.']],['Turtle',itemPics[8],['What can you see?','A turtle.','What can we do?','Keep the beach clean.']]],
   groups:[
    ['Read and draw',...names.map((w,i)=>{
     const key=[2,3,6,7].includes(i)?1:0;
     return {...choose('Picture '+(i+1)+' · '+w,'Pilih wajah gembira bagi benda yang sesuai di pantai. Pilih wajah sedih bagi sampah. Lukis wajah itu.',itemPics[i],faces,key,hints[i],faces[key]+'. '+hints[i],w,faces[key]),
      stamp:i,draw:true}
    })],
    ['Find a clue',
     choose('Which one lives in the sea?','Tunjuk haiwan yang hidup di laut. Sebut namanya.',null,[picture(itemPics[4],'bucket'),picture(itemPics[8],'turtle'),picture(itemPics[2],'plastic bottle')],1,'Look for a head and four flippers.','A turtle.'),
     choose('Which two are litter on the sand?','Cari dua benda yang menjadi sampah jika ditinggalkan di atas pasir.',null,['a ball and a bucket','a crab and a turtle','a can and a newspaper'],2,'Think about pictures 7 and 8.','A can and a newspaper.'),
     choose('After our picnic, what do we take home?','Jangan ganggu haiwan. Pilih barang permainan kita.',null,[picture(itemPics[0],'ball'),picture(itemPics[5],'crab')],0,'Choose the toy.','Take the ball home.')
    ],
    ['Speak for the turtle',
     order('Make a beach sign.','Susun perkataan untuk papan tanda. Salin dalam buku latihan.',itemPics[8],['Keep','the','beach','clean.'],['dirty.'],'Start with Keep.'),
     pair(itemPics[3],['Look! A glass bottle.','Tell an adult.','Can I touch it?','No. Stay away.'],'A tunjuk gambar botol. B beri nasihat. Gunakan gambar sahaja.')]
   ],
   game:['Mystery bag',...[
    [0,3,4,'I bounce.','I am round.'],[4,8,1,'Fill me with sand.','I have a handle.'],[1,0,6,'I give you shade.','Look for the red and white stripes.'],
    [6,7,5,'You can read me.','Look for printed words.'],[7,2,9,'I am made of metal.','I am crushed.'],[9,2,6,'I have a spiral.','Look for a striped shell.'],
    [5,8,3,'I have two claws.','I walk sideways.'],[8,7,4,'I swim with flippers.','My shell is on my back.']
   ].map(([v,a,b,ask,hint],i)=>{const ids=[a,b];ids.splice((i+1)%3,0,v);return choose(ask,'Teka berdasarkan petunjuk. Pilih gambar dan sebut namanya.',null,ids.map((j,k)=>picture(itemPics[j],'ABC'[k],names[j])),ids.indexOf(v),hint,names[v],ask,names[v])})]
  },
  106:{
   title:'Let’s Clean It!',skills:'RWS',thumb:comic[0],goal:'Read four scenes. Write the materials and number the bins.',
   words:[word(firstLine,'Pantai ini kotor.',comic[0]),...materialWords,...binWords],
   trace:'paper plastic glass bin blue brown orange clean bottle beach',
   play:'A names a material. B points to a bin and reads the instruction.',playBM:'A sebut nama bahan. B tunjuk tong dan baca arahan. Tukar giliran.',
   roles:[['Beach',comic[0],[firstLine,'Let’s clean it.']],...[0,2,1].map(recycleRole)],
   groups:[
    ['Read four pictures',
     choose('The beach is ___.','Perhatikan pasir di hadapan murid. Pilih perkataan untuk melengkapkan ayat.',c59(66,134,184,87),['clean','dirty'],1,'Look at the litter.','The beach is dirty. Let’s clean it.','dirty beach',firstLine),
     ...[0,2,1].map((m,i)=>choose('Put ___ in the '+binLabels[m]+'.','Baca label pada tong. Pilih bahan dalam tangan murid.',[c59(263,111,185,111),c59(65,235,184,100),c59(263,236,183,102)][i],materials,m,'Look at the label on the bin.',binLine(m),binLabels[m],binLine(m)))
    ],
    ['Write the labels',...materials.map((s,i)=>({...spell(materialPics[i],s,['Start with p. End with er.','Find p, l and a first.','Start with g. End with two s letters.'][i]),ask:(i+1)+' · Spell the material.'}))],
    ['Number the bins',...[0,2,1].map((m,i)=>({
     ...choose(['Left','Middle','Right'][i]+' · Which number?','Pilih nombor bahan seperti dalam buku. Tulis nombor itu di bawah gambar tong.',binPics[m],['1 · paper','2 · plastic','3 · glass'],m,'Read the label on the bin. Match it to a material.',(m+1)+' · '+materials[m],binLabels[m],materials[m]),
     next:find('Find the same bin.','Dengar nama bahan. Tunjuk tong yang sepadan.',binSet,blueBrownOrange,i,materials[m],'Look for the '+binLabels[m]+'.',binLine(m))
    }))],
    ['Read it back',...[0,2,1].map((m,i)=>order('Read picture '+(i+2)+'.','Susun ayat. Tunjuk tong sambil membaca arahan.',binPics[m],['Put',materials[m],'in','the',colours[m],'bin.'],[colours[(m+1)%3]],'Start with Put. Check the colour.'))]
   ],
   game:['Listen and sort',...[2,0,1,1,2,0].map((m,i)=>i<3?
    find('Which bin?','Dengar nama bahan. Pilih tong yang betul.',binSet,blueBrownOrange,[0,2,1][m],materials[m],'Think of the '+binLabels[m]+'.',binLine(m)):
    {...choose('What goes here?','Dengar nama tong. Pilih gambar bahan yang sesuai.',binPics[m],[1,0,2].map((j,k)=>picture(materialPics[j],'ABC'[k],materials[j])),[1,0,2][m],'Say the material from the label.',binLine(m),binLabels[m],binLine(m)),require:true})]
  },
  107:{
   title:'Recycling Race',skills:'RLSW',thumb:race,goal:'Complete three sentences. Race in pairs with picture cards.',
   words:[...materialWords.map(([s,m],i)=>word(s,m,[c59(613,65,119,54),c59(755,65,105,54),c59(875,65,99,54)][i])),...binWords,word('stopwatch','jam randik',c59(783,492,26,27)),word('newspaper','surat khabar',c59(798,529,43,49)),word('plastic bottle','botol plastik',c59(774,522,27,48)),word('jar','balang',c59(863,548,36,39))],
   trace:'jar bottle blue brown paper orange plastic glass bin clean',
   play:'Pick a card. Ask where it goes. Your partner gives a complete answer.',playBM:'Pilih satu kad. Tanya tong yang sesuai. Rakan jawab dengan ayat lengkap. Guna gambar sahaja.',
   roles:[['Bottle',materialPics[1],['Where does the plastic bottle go?','It goes in the orange bin.']],['Jar',c59(863,548,36,39),['Where does the glass jar go?','It goes in the brown bin.']],['News',materialPics[0],['Where does the newspaper go?','It goes in the blue bin.']],['Race',race,['What does the teacher have?','A stopwatch.','Are you ready?','Yes!']]],
   groups:[
    ['Read and complete',...['A plastic bottle','A glass jar','A newspaper'].map((s,i)=>{
     const m=[1,2,0][i],complete=s+' goes into the '+binLabels[m]+'.';
     return {...choose(s+' goes into the ___.','Baca soalan. Pilih a, b atau c. Kemudian cari tong dalam gambar permainan.',qCard[i],['a · blue bin','b · orange bin','c · brown bin'],m,'Think of the material. '+binLine(m),complete,s,complete),
      next:find('Prove it in the picture.','Dengar nama benda. Tekan tong yang betul dalam gambar.',sortedBins,blueOrangeBrown,m,['plastic bottle','jar','newspaper'][i],'Check the bin colour and the label.',complete)}
    })],
    ['Write the sentences',...['A plastic bottle','A glass jar','A newspaper'].map((s,i)=>{
     const m=[1,2,0][i];return order('Finish sentence '+(i+1)+'.','Susun bahagian ayat. Baca dan salin ayat lengkap.',binPics[m],[s,'goes','into','the',colours[m],'bin.'],[colours[(m+1)%3]],'Start with '+s+'.')
    })],
    ['Look at the race',
     find('Find the stopwatch.','Dengar dan cari jam randik yang dipegang oleh guru.',race,[[773,483,46,41],[708,531,37,40],[869,549,36,31]].map(a=>box(...a)),0,'stopwatch','Look at the teacher’s hand.','A stopwatch.'),
     ...[2,1,0].map(m=>find('Find it in the race.','Dengar nama benda. Tekan benda yang dipegang murid.',race,[[710,527,37,46],[773,518,32,52],[868,549,36,35]].map(a=>box(...a)),m,['newspaper','plastic bottle','jar'][m],'Look at the hands of the pupils.',binLine(m)))
    ],
    ['Check a partner',
     choose('A newspaper goes in the brown bin.','Betul atau salah? Baiki ayat yang salah.',materialPics[0],['Right','Wrong'],1,'A newspaper is paper.',binLine(0)),
     choose('A jar is made of glass. Which bin?','Pilih tong berdasarkan bahan balang.',c59(863,548,36,39),binLabels,2,'Look for the word glass.','The brown bin.'),
     pair(race,['What goes in the orange bin?','Plastic.','What goes in the blue bin?','Paper.'])
    ]
   ],game:'race'
  },
  108:{
   title:'Send Me Home!',skills:'RLS',thumb:baby,goal:'Read a poster. Point to the time, date and place. Find out who needs help.',
   words:[word('Send me home!','Bantu saya pulang!',c60(110,112,244,108)),word('baby turtle','anak penyu',baby),word('sea','laut',c60(338,290,96,72)),word('sand','pasir',c60(319,397,115,55)),word('sun','matahari',c60(347,132,63,68)),...factWords.map((s,i)=>word(s,['pukul lapan hingga sepuluh','lima Disember','Pantai Bari'][i],factPics[i]))],
   trace:'sea sand beach help turtle home baby time sun date',
   play:'A asks about the event. B finds the answer on the poster. Swap.',playBM:'A tanya tentang program. B tunjuk jawapan pada poster dan sebut. Tukar peranan.',
   roles:[['Who?',baby,['Who needs help?','A baby turtle.','Where is its home?','In the sea.']],['When?',facts,['What day of the month?','The fifth of December.','What time?','Eight to ten o’clock.']],['Where?',poster,['Where is the event?','Bari Beach.','Can you help?','Yes, I can.']]],
   groups:[
    ['Read and guess',
     choose('Who says “Send me home”?','Lihat poster. Siapakah yang memerlukan bantuan?',poster,['a crab','a baby turtle','a shark'],1,'Look for the little animal with a shell.','A baby turtle.'),
     choose('How does the baby turtle look?','Lihat mata dan mulut anak penyu.',baby,['sad','happy'],0,'Look at the tears.','It looks sad.'),
     choose('Where is it now?','Lihat di bawah badannya. Di manakah anak penyu sekarang?',posterBody,['in the sea','on the sand'],1,'Find the flippers on the brown ground.','On the sand.'),
     choose('Where is its home?','Cari tempat tinggal penyu laut.',posterBody,['in the sea','in the sky','in a tree'],0,'Look at the waves.','In the sea.')
    ],
    ['Find the information',...[
     ['What time?','Waktu','8 to 10 o’clock','2 to 4 o’clock','Look for the clock.'],
     ['What date?','Tarikh','5 December','15 December','Look for the calendar.'],
     ['Where?','Tempat','Bari Beach','National Zoo','Look for the location pin.']
    ].map(([ask,label,a,b,hint],i)=>({
      ...find(ask,'Dengar dan tunjuk maklumat pada poster. '+label+' program.',poster,factSpots,i,factWords[i],hint,a),
      next:choose(ask,'Baca butiran pada poster. Pilih jawapan yang tepat.',factPics[i],i===1?[a,b]:[b,a],i===1?0:1,hint,a,ask,factWords[i])
    }))],
    ['Complete the notice',
     choose('We start at ___ o’clock.','Pilih waktu mula program.',factPics[0],['10','8'],1,'Read the first number.','Eight o’clock.','What time does it start?'),
     choose('We finish at ___ o’clock.','Pilih waktu tamat program.',factPics[0],['10','8'],0,'Read the last number.','Ten o’clock.','What time does it finish?'),
     choose('5 December 20__ · What is missing?','Lihat tempat kosong selepas 20. Apakah yang tidak lengkap?',factPics[1],['the month','the place','the year'],2,'December is a month. The last two spaces are blank.','The year is not complete.','What is missing?'),
     order('Make the title.','Susun perkataan untuk membina tajuk poster.',baby,['Send','Me','Home!'],['Sea'],'Start with Send.')
    ],
    ['Tell a friend',
     choose('What is the poster about?','Baca ayat di bawah tajuk. Pilih tujuan poster.',poster,['a swimming race','helping a lost baby turtle','a beach picnic'],1,'Read “Help The Lost Baby Turtle!”','Helping a lost baby turtle.'),
     order('Make an invitation.','Susun ayat untuk mengajak rakan membantu anak penyu.',baby,['Let’s','help','the','turtle.'],['shark.'],'Start with Let’s.'),
     pair(poster,['Where is the event?','Bari Beach.','What time?','Eight to ten o’clock.'],'Tanya rakan tentang tempat dan waktu. Tunjuk bukti pada poster.')
    ]
   ],
   game:['Poster detective',...[
    ['Bari Beach','Where?','When?','Find the map pin.',2],['5 December','What date?','What time?','Find the calendar.',1],['8 to 10 o’clock','What time?','Where?','Find the clock.',0]
   ].map(([s,a,b,h,j],i)=>choose('Which question fits?','Baca jawapan. Padankan dengan soalan yang betul.',factPics[j],i===1?[a,b]:[b,a],i===1?0:1,h,a+' '+s,factWords[j],a)),
   ...[1,0,2].map(j=>{const q=['What time?','What date?','Where?'][j];return {...find(q,'Baca soalan. Tunjuk jawapan pada poster.',poster,factSpots,j,q,['Look beside the clock.','Look beside the calendar.','Look beside the map pin.'][j],['8 to 10 o’clock','5 December','Bari Beach'][j]),require:false,read:factWords[j]}}),
   spell(baby,'turtle','Start with tur. End with tle.')]
  },
  109:{
   title:'A Reply to Ana',skills:'WRL',thumb:envelope,email,
   goal:'Put five parts in order. Help Rani write a reply to Ana.',
   words:[word('an email','e-mel',template),word('subject','perkara',c60(621,407,39,21)),...['Dear Ana,','good idea','help the turtles','eight o’clock','Your friend,'].map((s,i)=>word(s,['Untuk Ana,','cadangan yang baik','bantu penyu','pukul lapan','Rakanmu,'][i],i===3?c60(897,215,75,22):letterPics[i])),word('Sunday','Ahad',c60(836,238,70,24))],
   trace:'dear idea friend help send name time sea turtle write',
   play:'A is Ana. B is Rani. Read the invitation and the reply. Write on paper only.',playBM:'A jadi Ana. B jadi Rani. Baca pelawaan dan jawapan. Tulis dalam buku latihan sahaja.',
   roles:[['Invitation',invite,['Rani, can you help the turtles?','That’s a good idea.','Can you come?','I want to help the turtles too.']],['Time',letterPics[3],['What time?','Eight o’clock.','What day?','Sunday.']],['Reply',template,['Who is the reply for?','Ana.','Who is writing?','Rani.']]],
   groups:[
    ['Read the invitation',
     choose('Who invites Rani?','Baca ayat pertama. Siapakah yang mengajak Rani?',invite,['Ana','Rani','Ming'],0,'Read the first name.','Ana.'),
     choose('Who writes the reply?','Siapakah yang membalas e-mel Ana?',template,['Ana','Rani'],1,'Look at the name at the end.','Rani.'),
     choose('What is the subject?','Cari baris Subject dalam contoh e-mel.',template,['My toys','A picnic','Help the turtles'],2,'Look under the line marked To.','Help the turtles.')
    ],
    ['Number 1–5',...email.map((s,i)=>({
     ...find(['1 · Start the email.','2 · Say yes to the idea.','3 · Offer to help.','4 · Give a time and a day.','5 · End with a name.'][i],
      'Dengar petunjuk. Pilih bahagian e-mel untuk nombor '+(i+1)+'.',envelope,mailSpots.map(r=>box(...r)),i,['Dear Ana,','good idea','help the turtles','Sunday','Your friend,'][i],
      ['Look for Dear.','Find the word idea.','Look for help.','Find Sunday.','Find the writer’s name.'][i],slideLetter[i]+' = '+(i+1)+' · '+s),mail:i
    }))],
    ['Rewrite the reply',...[
     ['Dear','Ana,'],['That’s','a','good','idea.'],['I','want','to','help','the','turtles','too.'],['See','you','at','8','o’clock','on','Sunday.'],['Your','friend,','Rani']
    ].map((parts,i)=>({...order('Write line '+(i+1)+'.','Dengar, susun dan salin baris '+(i+1)+' ke dalam buku latihan. Jangan hantar e-mel.',null,parts,[[ 'Rani,' ],['bad'],['crabs'],['Monday.'],['Ana']][i],'Start with '+parts[0]+'.',email[i]),mail:i}))],
    ['Check the reply',
     {...choose('Which day does Rani say?','Rujuk baris yang menyatakan waktu pertemuan.',null,['Monday','Sunday'],1,'Look for the word after on.','Sunday.'),mail:5},
     {...choose('Which ending is correct?','Pilih penutup dengan tanda baca dan nama yang betul.',null,['Your friend, Rani','your friend rani','Your friend, Ana'],0,'Who wrote the reply? Use a capital R.','Your friend, Rani'),mail:5},
     {...pair(template,email,'Baca balasan Rani secara bergilir. Semak tulisan dengan rakan. Jangan hantar e-mel.'),mail:5}
    ]
   ],
   game:['Fix my reply',...[
    ['Dear ___,',['Rani','Ana'],1,0,'The message is for Ana.'],
    ['That’s a good ___.',['idea','beach'],0,1,'Read the first short answer.'],
    ['I want to ___ the turtles too.',['see','help'],1,2,'Read the line about helping.'],
    ['See you ___ 8 o’clock on Sunday.',['at','on'],0,3,'Use at before a time.'],
    ['See you at 8 o’clock ___ Sunday.',['at','on'],1,3,'Use on before a day.'],
    ['Your ___, Rani',['friend','teacher'],0,4,'Read the closing words.']
   ].map(([s,opts,key,i,hint])=>choose(s,'Dengar dan baiki bahagian yang hilang. Baca semula ayat lengkap.',null,opts,key,hint,email[i],email[i],email[i]))]
  },
  110:{
   title:'Safe or Not Safe?',skills:'RLS',thumb:cards[0],goal:'Check six road cards. Read five faces and the three lights.',
   rules,words:[...roadWords.map((s,i)=>word(s,rulesMS[i],cards[i])),...emotions.map((w,i)=>word(w,['gembira','sedih','marah','takut','letih'][i],moodPics[i]))],
   trace:'stop wait look safe road left right green play red',
   play:'Take turns. Read the card and ask “Safe or not safe?” Change unsafe actions.',playBM:'Baca kad bergilir-gilir. Beri jawapan dan baiki tindakan yang tidak selamat. Kekal duduk.',
   roles:[['Wait',cards[0],[rules[0],'Safe!']],['Run',cards[1],[rules[1],'Not safe!','What can we do?','Stop and wait.']],['Cross',cards[4],[rules[4],'Safe with an adult when it is clear.']],['Play',cards[3],[rules[3],'Not safe!','Where can we play?','At the playground.']]],
   groups:[
    ['Six safety cards',...rules.map((s,i)=>{
     const bad=[1,3].includes(i);
     const answer=['Safe. Stop and wait.','Not safe. Do not run.','Safe. Look both ways.','Not safe. Play at the playground.','Safe. Cross with an adult when it is clear.','Safe. Wear a seatbelt.'][i];
     const row=choose((i+1)+' · '+s,'Baca kad. Pilih tindakan selamat atau tidak selamat. Tunjuk gambar sahaja.',cards[i],['Safe','Not safe'],Number(bad),
      ['Are the children waiting?','Look at his feet. Is he running near cars?','Look at the arrows beside his head.','A road is for traffic.','Look for the white stripes. Cross with an adult.','Look at the belt across her body.'][i],answer,s,answer);
     if(bad)row.next=i===1?choose('Help the boy.','Pilih tindakan selamat untuk budak ini.',cards[1],['Run faster.','Stop and wait.'],1,'He needs to wait.','Stop and wait.'):choose('Where can we play?','Pilih tempat yang lebih selamat untuk bermain.',cards[3],['At the playground.','On the road.'],0,'Choose a place away from traffic.','At the playground.');
     return row
    })],
    ['How do you feel?',...emotions.map((w,i)=>{
     const order=[(i+1)%5,(i+3)%5];order.splice((i+2)%3,0,i);
     return choose('I feel ___.','Lihat wajah. Pilih perasaan dan sebut ayat sebagai watak dalam gambar.',moodPics[i],order.map(j=>emotions[j]),order.indexOf(i),
      ['Look at the smile.','Find the tear.','Look at the eyebrows.','Look at the wide eyes.','Look at the sleepy eyes.'][i],'I feel '+w+'.',w,'I feel '+w+'.')
    })],
    ['Read the lights',...['Red','Yellow','Green'].map((s,i)=>{
     const labels=['Stop','Ready to stop','Go'];
     return {...choose(s+' · What does it mean?','Padankan lampu isyarat kenderaan dengan perkataan dalam buku.',c61(337,533,48,115),labels,i,'Find the '+['top','middle','bottom'][i]+' light.',s+' · '+labels[i],s,labels[i]),
      next:find('Find the light.','Dengar. Tunjuk lampu yang sepadan.',lamps,[[344,544,34,30],[344,576,34,30],[344,608,34,32]].map(r=>box(...r)),i,s,'Check the colour word.',s+' · '+labels[i])}
    })],
    ['Swap roles',
     pair(cards[1],['Safe or not safe?','Not safe!','What can we do?','Stop and wait.'],'Tanya rakan. Kekal duduk dan tunjuk pada kad.'),
     pair(cards[4],['Where do we cross?','At the zebra crossing.','Who goes with us?','An adult.'],'Baca bersama rakan. Tunjuk jalur putih dalam gambar.')]
   ],game:'safety'
  },
  111:{
   title:'Beach Charades',skills:'LSR',thumb:actionPics[1],goal:'Mime six actions, sort three materials and help the turtle.',
   words:[...actions.map((s,i)=>word(s,['berenang','bermain layang-layang','bermain bola','membina istana pasir','mengambil gambar','mengutip kulit kerang'][i],actionPics[i])),...materialWords,word('sea','laut',home)],
   trace:'swim kite ball clean beach paper sea photo turtle glass',
   play:'Show an action with your hands. Your friend guesses. Swap roles.',playBM:'Tunjukkan aksi dengan tangan sambil duduk. Rakan teka. Kemudian tukar giliran.',
   roles:[['Card 1',actionPics[0],['What can I do?','Go swimming.']],['Card 4',actionPics[3],['What can I do?','Make a sandcastle.']],['Card 5',actionPics[4],['What can I do?','Take a photo.']],['Turtles',home,['Where do turtles live?','In the sea.','What can we do?','Keep the beach clean.']]],
   groups:[
    ['Read the cards',...actions.map((s,i)=>{
     const order=[(i+1)%6,(i+4)%6];order.splice((i+1)%3,0,i);
     return choose('Card '+(i+1)+' · What is the action?','Pilih aksi. Kemudian lakonkan dengan tangan sambil duduk. Rakan teka.',actionPics[i],order.map(j=>actions[j]),order.indexOf(i),mime[i],s,s,s)
    })],
    ['Let’s recycle',...materials.map((s,i)=>({
     ...choose('Put '+s+' in the ___ bin.','Pilih warna tong seperti dalam buku. Kemudian susun ayat arahan.',materialPics[i],colours,i,'Find the bin for '+s+'.',binLine(i),s,binLine(i)),
     next:order('Say the whole line.','Susun ayat dan sebut kepada rakan.',binPics[i],['Put',s,'in','the',colours[i],'bin.'],[colours[(i+1)%3]],'Check the colour of this bin.')
    }))],
    ['Read about turtles',
     choose('Turtles live in the ___.','Lihat gambar dan lengkapkan ayat.',home,['sky','sea','tree'],1,'Look at the water.','Turtles live in the sea.','Where do turtles live?'),
     order('Help the turtle.','Susun pesanan untuk menjaga pantai. Baca kepada rakan.',home,['Keep','the','beach','clean.'],['dirty.'],'End with clean.'),
     choose('Which one is litter on the beach?','Cari sampah yang boleh membahayakan penyu jika ditinggalkan.',null,[picture(itemPics[2],'plastic bottle'),picture(itemPics[5],'crab')],0,'Look for a plastic object.','A plastic bottle.','Look at the litter.','plastic bottle'),
     pair(turtleCard,['Where do turtles live?','In the sea.','What can we do?','Keep the beach clean.'],'A tanya dua soalan. B tunjuk bukti dan jawab. Kemudian tukar peranan.')
    ]
   ],game:'charades'
  }
 });
})();

// Six physical-card turns. The deck stays on the shared device. No names or scores are stored.
function seaPlay10(n){
 const page=+n,book=seaBook10[page],race=page===107,safe=page===110;
 const root=document.createElement('section');root.className='shorePair10';
 cZone().replaceChildren(root);
 const button=(action,label,i=0,cl='lite',attrs='')=>'<button type="button" data-shore="'+action+'" data-i="'+i+'" class="'+cl+'" '+attrs+'>'+label+'</button>';
 const row=s=>'<div class="shoreRow">'+s+'</div>';
 const b=(action,text)=>button(action,esc(text),0,'bigbtn blue');
 const talk=(k,s='Listen')=>button('listen',icon('sound')+esc(s),k,'sayBtn');
 const show=(pic,t)=>cPhoto(pic,t,'','shoreImage');
 const head=race?'Recycling Race':safe?'Safe or Not Safe?':'Beach Charades';
 const map=[0,1,2,2,0,1],cards=race?[book.words[7],book.words[8],book.words[9],seaBook10[105].words[3],book.words[0],seaBook10[105].words[2]]:book.words.slice(0,6).map(([w,m,p],i)=>[safe?book.rules[i]:w,m,p]);
 const safetyTips=['Keep your feet still at the kerb.','Wait with an adult.','Check both ways. Keep looking.','Play away from the road.','Cross with an adult when it is clear.','Buckle up before the car moves.'];
 const hints=['Move both arms in the water.','Look up. Pull a string.','Throw and catch.','Build towers on the sand.','Hold a camera. Click!','Look for shells on the sand.'];
 const raceClue=['A newspaper is made of paper.','This bottle is plastic.','The jar is made of glass.','Think of a glass bottle.','Read the word paper.','Look at the crumpled plastic bottle.'];
 const gameHint=i=>race?raceClue[i]:safe?['Look at the children’s feet.','Is he running near cars?','Look at the two arrows.','Should we play near traffic?','Find the white stripes.','Look across her chest.'][i]:hints[i];
 const done=new Set(),deck=shuffle([0,1,2,3,4,5]);
 const bins=['blue','orange','brown'],destinations=['paper','plastic','glass'];
 const total=6;
 let phase='deck',item=-1,actor='',partner='',correct=-1,sounds=[],began=0,elapsed=0;
 const timed=()=>'<span class="shoreClock">'+icon('play')+' <span>'+Math.floor(elapsed/1000)+' s</span></span>';
 function startClock(){
  const turn=began=performance.now();
  function tick(){
   if(!root.isConnected||phase!=='guess'||turn!==began)return;
   const ms=elapsed+performance.now()-turn;
   $('.shoreClock span',root).textContent=Math.floor(ms/1000)+' s';
   setTimeout(tick,1000-ms%1000+1);
  }
  setTimeout(tick,1000-elapsed%1000+1)
 }
 const talkBack=()=>race?'Put '+destinations[map[item]]+' in the '+bins[map[item]]+' bin.':safe?(correct===0?'Safe!':'Not safe!'):cards[item][0];
 const picture=()=>show(cards[item][2],race?'Material card':safe?'Road card':'Action card');
 const chips=()=>row('<span class="cRound">Pupil '+actor+' → Pupil '+partner+'</span>'+cProgress()+(race?timed():''));
 const prompt=(title,ms)=>'<h3 tabindex="-1">'+esc(title)+'</h3>'+cm(ms);
 function render(){
  actor=done.size%2?'B':'A';partner=actor==='A'?'B':'A';
  const hide=(phase==='pass'&&!safe&&!race);
  let html='';sounds=[];
  if(phase==='deck'){
   const text=race?'Use picture cards only. Sort all six together.':'Choose one card. Take turns.';
   const ms=race?'Gunakan kad gambar sahaja. A pilih dan sebut nama bahan. B pilih tong. Kemudian tukar peranan.':safe?'A pilih dan baca satu kad. B pilih Safe atau Not safe. Kekal duduk. Tukar giliran.':'A pilih kad. B pejam mata. A lakonkan aksi sambil duduk tanpa bersuara. Kemudian tukar giliran.';
   const list=deck.map(i=>button('pick',icon(done.has(i)?'check':'star')+' '+(i+1),i,'shoreBack',done.has(i)?'disabled aria-label="Card '+(i+1)+' complete"':'aria-label="Pick card '+(i+1)+'"')).join('');
   html=prompt('Pupil '+actor+' · Pick a card',ms)+'<div class="shoreDeck">'+list+'</div><p class="shoreRule">'+text+'</p>';
   if(race)html+='<p class="shoreRule">The clock runs while you sort. Take your time.</p>';
  }else if(phase==='private'){
   html=prompt('Pupil '+actor+' · Look quietly','Rakan pejam mata. Ingat aksi ini. Sembunyikan gambar dahulu sebelum berlakon.')+
    '<div class="shoreStage">'+picture()+'<div><strong>'+esc(cards[item][0])+'</strong>'+cm(cards[item][1])+esc(hints[item])+row(b('pass','Hide my card →'))+'</div></div>';
  }else if(phase==='pass'){
   const label=race?'Name the card.':'Ask your partner.';
   const turn=race?'Sebut nama bahan. Serahkan giliran kepada rakan untuk memilih tong.':'Baca ayat pada kad. Tanya rakan sama ada tindakan ini selamat. Gunakan kad sahaja.';
   const ask=race?'Which bin?':'Safe or not safe?';
   if(hide){
    html=prompt('Pupil '+actor+' · Act it out','Tunjuk aksi tanpa suara. Rakan sebut tekaan sebelum memilih jawapan.')+
     '<div class="shoreCurtain">'+icon('star')+'<strong>?</strong></div>'+row(b('guess','Pupil '+partner+' · Guess →'))
   }else{
    sounds=[cards[item][0],ask];
    html=prompt('Pupil '+actor+' · '+label,turn)+'<div class="shoreStage">'+picture()+'<div><strong>'+esc(cards[item][0])+'</strong><p>'+ask+'</p>'+
     row(talk(0,'Card')+talk(1,'Ask'))+row(b('guess','Pupil '+partner+' · Answer →'))+'</div></div>';
   }
  }else if(phase==='guess'){
   const ms=race?'Tekan tong untuk bahan pada kad. Sebut warna tong.':safe?'Adakah tindakan ini selamat? Pilih jawapan. Sebut sebab kepada rakan.':'Lihat aksi rakan. Pilih frasa yang betul. Minta rakan ulang aksi jika perlu.';
   let question=race?'Which bin?':safe?'Safe or not safe?':'What is the action?';
   let options='';
   if(race){
    options='<div class="shoreDeck">'+bins.map((c,i)=>button('answer',show(book.words[i+3][2],c+' bin')+'<span>'+c+'</span>',i,'shorePick')).join('')+'</div>';
   }else if(safe){
    options=row(['Safe','Not safe'].map((s,i)=>button('answer',s,i,'shorePick')).join(''))
   }else{
    const ids=shuffle([item,(item+1)%6,(item+4)%6]);
    options=row(ids.map(i=>button('answer',esc(cards[i][0]),i,'shorePick')).join(''));
   }
   sounds=race||safe?[cards[item][0]]:[];
   const tools=row((sounds.length?talk(0):'')+button('hint','Hint'));
   const left=(!safe&&!race)?'':picture();
   html=prompt('Pupil '+partner+' · '+question,ms)+
    (left?'<div class="shoreStage">'+left+'<div><strong>'+esc(cards[item][0])+'</strong>'+tools+options+'</div></div>':options+tools)+
    '<div class="shoreStatus" role="status"></div>';
  }else if(phase==='echo'){
   const phrase=talkBack();sounds=[phrase];
   const model=phrase+(safe?' '+safetyTips[item]:'');
   html=prompt('Say it together.','Dengar dan ulang bersama-sama. Tukar peranan untuk kad seterusnya.')+
    '<div class="shoreStage">'+picture()+'<div><strong>✓ '+esc(model)+'</strong>'+row(talk(0,'Repeat')+button('slow',icon('slow')+'Slow',0,'sayBtn'))+
    row(b('next',done.size===total-1?'Finish ✓':'Swap roles →'))+'</div></div>';
  }else{
   html='<h3>Six cards together!</h3>'+cm('Kedua-dua murid sudah bertukar peranan. Cuba lagi dengan susunan baharu.')+
    row('<span class="cRound">A · 3</span><span class="cRound">B · 3</span>'+cProgress()+(race?timed():''))+
    '<div class="shoreDeck shoreDone">'+[...done].map(i=>button('review',show(cards[i][2],'Card '+(i+1))+'<span>'+esc(race?bins[map[i]]+' bin':safe?[1,3].includes(i)?'Not safe':'Safe':cards[i][0])+'</span>',i,'shorePick')).join('')+'</div>'+
    row(cButton('redo',icon('undo')+'Play again',0,'lite'));
  }
  root.innerHTML='<h2>'+head+'</h2>'+(phase==='done'?'':chips())+html;
  cUpdateMeter(done.size,total);
  if(phase!=='done'&&root.getBoundingClientRect().top<0)root.scrollIntoView({block:'start'});
 }
 root.addEventListener('click',e=>{
  const el=e.target.closest('[data-shore]');
  if(!el||el.disabled||!root.isConnected||!classOn||step!==2||cp()!==page)return;
  const cmd=el.dataset.shore,i=Number(el.dataset.i);
  if(cmd==='review'&&phase==='done'){speak(cards[i][0],1,el);return}
  if(!active)return;
  if(cmd==='listen'||cmd==='slow'){if(sounds[i])speak(sounds[i],cmd==='slow'?.72:1,el);return}
  if(cmd==='pick'&&phase==='deck'&&!done.has(i)){
   item=i;correct=race?map[i]:safe?Number(i===1||i===3):i;
   phase=race||safe?'pass':'private';
  }else if(cmd==='pass'&&phase==='private')phase='pass';
  else if(cmd==='guess'&&phase==='pass'){phase='guess';if(race)startClock()}
  else if(phase==='guess'&&(cmd==='answer'||cmd==='hint')){
   if(cmd==='hint'||i!==correct){
    const status=$('.shoreStatus',root);
    status.innerHTML=(cmd==='hint'?'':'Try again. ')+esc(gameHint(item))+cm(race?'Padankan bahan dengan tulisan pada tong.':safe?'Lihat tindakan dalam gambar sekali lagi.':'Minta rakan ulang aksi.');
    if(status.getBoundingClientRect().bottom>innerHeight)status.scrollIntoView({block:'nearest'});return
   }
   if(race)elapsed+=performance.now()-began;
   phase='echo';
  }else if(cmd==='next'&&phase==='echo'){
   done.add(item);item=-1;phase=done.size===total?'done':'deck';
  }else return;
  stopVoice();render();
  if(phase==='echo')speak(talkBack());
 });
 render();
}
