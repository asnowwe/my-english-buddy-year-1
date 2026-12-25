'use strict';
// Page title, language target, picture, cue, two answers, pencil practice and a short final task.
// The same map supplies the child's screen and the A4 print sheets.
const easyRows=`
1|Hello!|Hello!|👋|Say hello.|Hello!|Bye!|hi|wave
2|My name|What’s your name?|👧|My name is …|Ana|a pen|a|name
3|Count cats|Two|🐱🐱|How many?|two|one|2|num
4|My age|I’m seven.|7|I am …|seven|four|7|age
5|Fun colours|Red|🔴|What colour?|red|blue|red|red
6|Big letters|A|Aa|Find big A.|A|B|A|abc
7|Small letters|b|Bb|Find small b.|b|d|b|small
8|My card|Hello!|👦|My name is …|Jon|a bag|J|name
9|S for sun|Sun|☀️|_un|s|p|s|sat
10|My chair|Chair|🪑|What is this?|chair|bag|c|room
11|My book|Book|📘|What is this?|book|pen|b|book
12|A ruler?|Ruler|📏|Is it a ruler?|Yes|No|r|room
13|D for desk|Desk|@desk|_esk|d|m|d|desk
14|My pencil|Pencil|✏️|Ming needs a …|pencil|book|p|room
15|Find my book|Where’s my book?|📘|What fell out?|book|chair|b|book
16|Sit down|Sit down.|@sit|Look and choose.|Sit down.|Stand up.|sit|move
17|Please|Pass me a ruler, please.|📏|A ruler, …|please|bye|p|please
18|Where is the cat?|Cat|@on|The cat is … the desk.|on|in|on|on
19|In the bag|Bag|@in|The cat is … the bag.|in|on|in|in
20|Say hello|Good morning!|🌞|Good …|morning|night|m|wave
21|My pen|Pen|🖊️|What is this?|pen|bag|pen|room
22|My kite|Kite|🪁|What is this?|kite|boat|k|kite
23|My robot|Robot|🤖|What is this?|robot|doll|r|toy
24|My toy|Teddy bear|🧸|I like my …|teddy bear|train|t|chooseToy
25|C for car|Car|🚗|_ar|c|b|car|car
26|Big or small?|Ball|@big|Which ball is big?|A|B|big|size
27|My green toy|Green|🟢|What colour?|green|pink|g|green
28|A big boat|Boat|⛵|I see a …|boat|kite|b|boat
29|Save up|One|🪙|How many coins?|one|two|1|coin
30|Bring a toy|Ball|⚽|Ming has a …|ball|car|b|toy
31|A red plane|Red|@plane|What colour?|red|blue|red|plane
32|Ride a bike|Ride a bike.|🚲|Ride a …|bike|book|b|fun
33|Play football|Play football.|⚽|I play …|football|chess|f|fun
34|Monday|Monday|@mon|Which day?|Monday|Friday|M|days
35|Jon’s plan|Watch TV.|📺|On Monday I watch …|TV|a ball|T|plan
36|My diary|Read a book.|📖|I read a …|book|bike|b|diary
37|Ming’s day|Ride a bike.|🚲|Ming rides a …|bike|boat|b|fun
38|A game|Play football.|⚽|I play …|football|chess|f|sport
39|Tuesday|Tuesday|@tue|Which day?|Tuesday|Sunday|T|days
40|Get up!|Sun|☀️|The sun is …|up|in|up|sun
41|My bed|B|🛏️|_ed|b|s|bed|bed
42|Toy time|Train|🚂|What is this?|train|doll|t|toy
43|My week|Sunday|@sun|Which day?|Sunday|Monday|S|days
44|A tiger|Tiger|🐯|Which animal?|tiger|monkey|t|zoo
45|At the zoo|Elephant|🐘|Which animal?|elephant|duck|e|zoo
46|A rabbit?|Rabbit|🐇|Is it a rabbit?|Yes|No|r|animal
47|F for fish|Fish|🐟|_ish|f|s|f|fish
48|I like cats|I like cats.|🐱|I like …|cats|dogs|cat|pet
49|Two ducks|Two|🦆🦆|How many ducks?|two|one|2|num
50|I can swim|Fish|🐟|I live in water.|fish|bird|f|fish
51|Find a rabbit|Rabbit|🐇|Which animal?|rabbit|cat|r|hunt1
52|Torch time|Cat|🐱|Which animal?|cat|dog|cat|hunt2
53|Zoo day|Sunday|@sun|The show is on …|Sunday|Monday|S|zoo
54|Canteen food|Cheese|🧀|What is this?|cheese|fish|c|foods
55|Eggs|Eggs|🥚🥚|What are these?|eggs|oranges|e|foods
56|I like fruit|Banana|🍌|I like …|bananas|eggs|b|fruit
57|Yummy rice|Rice|🍚|I like …|rice|corn|r|lunch
58|A jar of jam|Jam|@jam|_am|j|b|jam|jam
59|A sad cat|Sad|😢|Alex is …|sad|happy|sad|face
60|In the fridge|Oranges|🍊🍊|We have …|oranges|eggs|o|fruit
61|Have we got eggs?|Eggs|🥚🥚|Have we got eggs?|Yes|No|egg|foods
62|My lunch box|Rice|🍚|Ana has …|rice|fish|r|lunch
63|My sandwich|I’ve got a sandwich.|🥪|I have a …|sandwich|banana|s|sandwich
64|Animal moves|Bird|🐦|A bird can …|fly|read|b|animal
65|My snack|Apple|🍎|What is this?|apple|egg|a|fruit
66|My head|Head|@head|Point to your …|head|leg|h|body
67|Clap!|Clap your hands.|👏|Clap your …|hands|feet|h|move
68|Robot arm|Arm|💪|Here is an …|arm|eye|arm|robot
69|My nose|Nose|👃|I smell with my …|nose|ears|n|body
70|I can jump|Jump|@jump|Jon can …|jump|swim|j|jump
71|Can you skip?|Skip|@skip|I can …|skip|sit|s|jump
72|I can run|Run on the spot.|🏃|I can …|run|sit|run|jump
73|Robo|I am special.|▲|Robo’s head is a …|triangle|circle|t|shape
74|A shape cat|Cat|@shapeCat|The head is a …|circle|square|c|cat
75|Let’s move|Stand on one leg.|@balance|How many legs on the ground?|one|two|1|spin
76|My cap|Cap|🧢|What is this?|cap|dress|cap|clothes
77|My shirt|Shirt|👕|What is this?|shirt|skirt|sh|clothes
78|Red T-shirt|Red|@tshirt|My T-shirt is …|red|blue|red|shirt
79|Find Mum|Pink|@pink|Mum’s T-shirt is …|pink|blue|p|shirt
80|Rani’s dress|Dress|👗|Rani wears a …|dress|cap|d|clothes
81|My shoes|Shoes|👟👟|__oes|sh|ch|sh|shoes
82|Malaysia Day|Green|@sari|Rani’s sari is …|green|red|g|shirt
83|My vest|I wear a vest.|@vest|I wear a …|vest|cap|v|clothes
84|A pink shirt|Pink|@pink|What colour?|pink|blue|p|pink
85|Mix colours|Orange|🟠|Red and yellow make …|orange|green|o|orange
86|I can clap|Clap your hands.|👏|I can …|clap|sleep|c|move
87|Find a cap|Cap|🧢|I wear it on my …|head|feet|cap|clothes
88|Stop!|Stop and wait.|🛑|What do we do?|Stop.|Run.|s|stop
89|The school bus|Bus|🚌|What is this?|bus|car|bus|travel
90|Look both ways|Look both ways.|👀|We look with our …|eyes|ears|e|stop
91|Green light|Green|🟢|gr__n|ee|oa|ee|light
92|To school|Car|🚗|I go by …|car|bus|car|travel
93|Let’s share|Let’s share.|🚗|Let’s share the …|car|book|c|toy
94|Look out!|Stop and wait.|🏍️|A motorbike is coming.|Wait.|Run.|w|stop
95|How do you feel?|Happy|😀|I feel …|happy|sad|h|feel
96|My face|Sad|😢|I feel …|sad|happy|sad|face
97|Calm down|Ten|10|Count to …|ten|two|ten|calm
98|At the beach|Fly a kite.|🪁|Fly a …|kite|ball|k|kite
99|Find a shell|Seashell|🐚|What is this?|seashell|crab|sh|beach
100|Beach picnic|Ball|⚽|Play with a …|ball|book|b|beach
101|Fly a kite|He’s flying a kite.|🪁|He has a …|kite|ball|k|kite
102|On the sand|Crab|🦀|I see a …|crab|duck|c|beach
103|Under the sea|Turtle|🐢|t__tle|ur|ow|ur|sea
104|Sea sounds|Turtle|🐢|Which animal?|turtle|shark|t|sea
105|A clean beach|Seashell|🐚|What belongs here?|seashell|litter|s|beach
106|Paper|Paper|📄|What is this?|paper|glass|p|sort
107|A blue bin|Blue|@bluebin|Paper goes in the … bin.|blue|brown|b|sort
108|Help a turtle|Turtle|🐢|Help the …|turtle|cat|t|sea
109|Dear Ana|See you on Sunday.|@sun|See you on …|Sunday|Tuesday|S|mail
110|Safe or not?|Stop and wait.|🛑|Stop and wait.|Safe|Not safe|s|stop
111|Beach game|Fly a kite.|🪁|What can you fly?|kite|crab|k|beachspin
112|Thank you!|Thank you.|🙏|Thank …|you|me|y|thanks
cover|My book|Book|📘|What is this?|book|bag|b|book
rukun|Malaysia|Thank you.|🇲🇾|Which flag?|Malaysia|Japan|M|flag
i|Year 1|One|1|Which year?|one|two|1|num
ii|Book care|Book|📕|Keep the book …|clean|dirty|b|book
iii|Find a page|One|1|Find the number.|1|3|1|num
iv|My books|Two|📘📕|How many books?|two|one|2|book
v|Listen|Listen to music.|🎧|I use my …|ears|nose|e|body
vi|Toy words|Kite|🪁|Find the toy.|kite|milk|k|toy
vii|A kind friend|I like cats.|🐱|Be kind to the …|cat|pen|c|cat
viii|Good morning!|Good morning!|🌞|Good …|morning|night|m|wave
loan|My school book|Book|📖|I read a …|book|ball|b|name
back|See you!|Goodbye!|👋|Good …|bye|night|b|wave
`.trim().split('\n').map(r=>r.split('|'));

const littleTasks=`
wave|Wave and say hello.|Lambai dan ucapkan “Hello!”.
name|Write your name.|Tulis nama panggilan kamu.
num|Draw {n} dots.|Lukis {n} titik.
age|Draw 7 candles.|Lukis 7 batang lilin.
red|Draw a red ball.|Lukis bola merah.
abc|Write a big A.|Tulis huruf A besar.
small|Write a small b.|Tulis huruf b kecil.
sat|Draw the sun.|Lukis matahari.
room|Point to a {w}.|Tunjuk benda ini di kelas.
book|Draw a book.|Lukis sebuah buku.
desk|Draw a desk.|Lukis sebuah meja.
move|Listen and act.|Dengar dan ikut pergerakan guru.
please|Ask for a ruler.|Minta pembaris dengan sopan.
on|Draw a ball on a desk.|Lukis bola di atas meja.
in|Draw a ball in a bag.|Lukis bola di dalam beg.
kite|Draw a kite.|Lukis layang-layang.
toy|Draw a toy.|Lukis satu mainan.
chooseToy|Name a toy you like.|Sebut satu mainan kegemaran.
car|Draw two wheels.|Lukis dua roda.
size|Draw a small ball.|Lukis bola kecil.
green|Draw a green ball.|Lukis bola hijau.
boat|Draw a boat.|Lukis sebuah bot.
coin|Draw one coin.|Lukis satu syiling.
plane|Draw a red plane.|Lukis kapal terbang merah.
fun|Act it out.|Lakonkan aktiviti ini.
days|Say the day again.|Sebut nama hari ini sekali lagi.
plan|Draw a TV.|Lukis sebuah TV.
diary|Draw a book.|Lukis sebuah buku.
sport|Draw a ball.|Lukis sebiji bola.
sun|Draw the sun.|Lukis matahari.
bed|Draw a bed.|Lukis katil.
zoo|Name a zoo animal.|Sebut seekor haiwan di zoo.
animal|Act like this animal.|Lakukan gaya haiwan ini.
fish|Draw a fish.|Lukis seekor ikan.
pet|Draw a cat.|Lukis seekor kucing.
hunt1|Draw two rabbit ears.|Lukis dua telinga arnab.
hunt2|Draw a cat’s face.|Lukis muka kucing.
foods|Name a food you like.|Sebut satu makanan kegemaran.
fruit|Draw one fruit.|Lukis sebiji buah.
lunch|Draw your lunch.|Lukis makanan tengah hari kamu.
jam|Draw a jar.|Lukis sebuah balang.
face|Draw a sad face.|Lukis muka sedih.
sandwich|Draw a sandwich.|Lukis sandwic.
body|Point and say.|Tunjuk anggota badan dan sebut.
robot|Draw two arms.|Lukis dua lengan.
jump|Show the action.|Tunjukkan aksi ini.
shape|Draw a triangle.|Lukis segi tiga.
cat|Draw a cat’s face.|Lukis muka kucing.
spin|Stand on one leg.|Berdiri dengan sebelah kaki.
clothes|Point and say.|Tunjuk pakaian ini dan sebut.
shirt|Draw a T-shirt.|Lukis sehelai kemeja-T.
shoes|Draw a shoe.|Lukis sebelah kasut.
pink|Draw a pink heart.|Lukis bentuk hati berwarna merah jambu.
orange|Draw an orange ball.|Lukis bola jingga.
stop|Say “Stop and wait.”|Sebut “Stop and wait.” sambil mengangkat tangan.
travel|Draw a wheel.|Lukis satu roda.
light|Draw a green circle.|Lukis bulatan hijau.
feel|Draw a happy face.|Lukis muka gembira.
calm|Count to ten.|Kira hingga sepuluh dalam bahasa Inggeris.
beach|Draw a shell.|Lukis cangkerang.
sea|Draw a turtle.|Lukis seekor penyu.
sort|Draw a blue bin.|Lukis tong biru.
mail|Draw a little card.|Lukis sekeping kad kecil.
beachspin|Show a beach activity.|Lakonkan satu aktiviti di pantai.
thanks|Thank a friend.|Ucapkan terima kasih kepada rakan.
flag|Draw a star.|Lukis satu bintang.
bye|Wave goodbye.|Lambai dan ucapkan selamat tinggal.
`.trim().split('\n').reduce((a,r)=>{let [id,en,bm]=r.split('|');a[id]=[en,bm];return a},{});
const firstAid={'_un':'Apakah huruf pertama bagi sun?','_esk':'Pilih huruf pertama bagi desk.','_ar':'Apakah huruf pertama bagi car?','_ed':'Pilih huruf pertama bagi bed.','_ish':'Apakah huruf pertama bagi fish?','_am':'Pilih huruf pertama bagi jam.','__oes':'Pilih huruf awal bagi shoes.','gr__n':'Lengkapkan perkataan green.','t__tle':'Lengkapkan perkataan turtle.','How many?':'Kira gambar. Pilih jawapan.','What colour?':'Lihat gambar dan pilih warna.','Which day?':'Pilih nama hari.','What is this?':'Pilih nama benda dalam gambar.','Which animal?':'Pilih nama haiwan dalam gambar.','How many legs on the ground?':'Berapa kaki yang menyentuh tanah?'};
function finalTask(row){
 const [id,,word,,,,,,k]=row;
 if(k==='wave'&&word==='Good morning!')return {type:'act',prompt:'Wave and say “Good morning!”',bm:'Lambai dan ucapkan “Good morning!”'};
 if(k==='stop'&&word==='Look both ways.')return {type:'act',prompt:'Say “Look both ways.”',bm:'Pandang ke kiri dan ke kanan sambil menyebut “Look both ways.”'};
 let [prompt,bm]=littleTasks[id==='back'?'bye':k];
 const n=id==='3'||id==='49'?2:1;
 prompt=prompt.replace('{w}',word.toLowerCase()).replace('{n}',n).replace('1 dots','1 dot');
 bm=bm.replace('{n}',n);
 if(k==='name')return {type:'name',prompt:'My name',bm:'Taip nama panggilan. Kemudian, baca kad.'};
 if(k==='spin'||k==='beachspin')return {type:'spin',prompt:'Spin and move!',bm:'Tekan Spin dan lakonkan aksi ini.',items:k==='spin'?['Clap your hands.','Stand on one leg.','Touch your toes.']:['Fly a kite.','Jump!','Run on the spot.']};
 if(k==='hunt1'||k==='hunt2')return {type:'hunt',prompt:'Find the animals.',bm:'Buka tiga petak. Dengar dan sebut.',items:k==='hunt1'?['rabbit','cat','duck']:['dog','rabbit','cat']};
 if(k==='sort')return {type:'sort',prompt:'Find the bin.',bm:'Pilih tong biru untuk kertas dan tong jingga untuk botol plastik.'};
 if(k==='pink'||k==='orange')return {type:'mix',goal:k,prompt:'Make '+k+'.',bm:'Tekan warna merah dan '+(k==='pink'?'putih.':'kuning.')};
 if(/^(Write|Draw)/.test(prompt))return {type:'draw',prompt,bm};
 return {type:'act',prompt,bm}
}
for(const r of easyRows){
 let [id,title,word,symbol,prompt,answer,other,traceWord,k]=r;
 let page=pages[id];
 page.more=page.tasks;page.simpleName=title;page.cue=symbol;page.short=finalTask(r);
 const write={type:'trace',word:traceWord,prompt:'Trace '+traceWord+'.',bm:'Mula di titik hijau. Ikut garisan putus-putus.'};
 const interactive=['spin','mix','sort','hunt','name'].includes(page.short.type);
 const last=interactive||['move','fun','jump','wave','body','animal','stop','thanks','age','kite','face','shape','red','big','green','fruit','cat','beach','flag','sun','light','feel','plane'].includes(k)?page.short:write;
 page.easy=[
 {type:'echo',word,prompt:'Listen and say.',bm:'Tekan Listen. Dengar dan ikut sebut.'},
 {type:'quiz',prompt,ans:answer,options:[answer,other],bm:firstAid[prompt]||'Lihat gambar. Pilih satu jawapan.'},
 last];
 page.practise=last===write?page.short:write;
}

