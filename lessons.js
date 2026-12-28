'use strict';
const units = [
 ['Hello, Friends!',1,9,'#087ccc','Greet a friend, count and name colours.'],
 ['My Happy Classroom',10,21,'#0b9674','Name classroom things and follow instructions.'],
 ['Playtime',22,31,'#8650d3','Describe toys and share a favourite.'],
 ['My Fun Day',32,43,'#e36b19','Talk about activities and days of the week.'],
 ['Animals Everywhere!',44,53,'#29864d','Spot animals and ask about them.'],
 ['Yummy Food Time!',54,65,'#e7516d','Name food and talk about likes.'],
 ['My Body',66,75,'#1c83be','Name body parts and act out what you can do.'],
 ['Dress Up Time!',76,87,'#cc4d8b','Talk about clothes and mix colours.'],
 ['Stay Safe, Stay Happy',88,97,'#6558ca','Choose safe actions and name feelings.'],
 ['Love Our Beach',98,111,'#078e97','Describe the beach and sort things for recycling.'],
 ['Other pages',null,null,'#4977be','Explore the covers, the book guide and the people behind the book.']
].map(([name,first,last,colour,goal],i)=>({id:i+1,name,first,last,colour,goal,pages:[]}));
const skills={L:'Listening',S:'Speaking',R:'Reading',W:'Writing',P:'Phonics',A:'Language Arts'};
const pages={};
function p(id,name,skills,...tasks){
 const unit=units.find(u=>u.first&&+id>=u.first&&+id<=u.last)||units[10];
 unit.pages.push(String(id));pages[id]={id:String(id),name,skills,unit,tasks:tasks.flat()};
}
const split=s=>s.split('|');
const quiz=(prompt,ans,...other)=>({type:'quiz',prompt,ans,options:[ans,...other]});
const q=quiz;
const pic=(picture,prompt,ans,...other)=>({...q(prompt,ans,...other),picture});
const read=(story,prompt,ans,...other)=>({...q(prompt,ans,...other),story});
const look=(prompt,ans,...other)=>({...q(prompt,ans,...other),book:true});
const hear=(s,n=3)=>{let opts=split(s);return opts.slice(0,n).map((word,i)=>({...q('Listen and choose.',word,opts[(i+1)%opts.length], opts[(i+2)%opts.length]),audio:word}))};
const echo=(s,prompt='Listen and say it back.')=>split(s).map(word=>({type:'echo',word,prompt}));
const pair=(s,prompt='Match the pairs.')=>({type:'pair',prompt,pairs:split(s).map(x=>x.split('~'))});
const order=(s,prompt='Put the words in order.',picture='')=>({type:'order',prompt,picture,items:split(s)});
const spell=(s,picture)=>order([...s].join('|'),'Spell the word.',picture);
const trace=(s)=>split(s).map(word=>({type:'trace',prompt:'Trace the dotted lines.',word}));
const draw=(prompt)=>({type:'draw',prompt});
const pick=(prompt,s,frame)=>({type:'pick',prompt,options:split(s),frame});
const spin=(s,prompt='Spin and act it out!')=>({type:'spin',prompt,items:split(s)});
const hunt=(s,prompt)=>({type:'hunt',prompt,items:split(s)});
const yes=(prompt,ans=true)=>q(prompt,...(ans?['Yes','No']:['No','Yes']));
const sound=(word,ans,b,c)=>pic(word,'Which pair of letters is in “'+word+'”?',ans,b,c);
const flag='🇲🇾';
const days='Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday';
const actions='Jump|Skip|Touch your toes|Stand on one leg|Stretch|Run on the spot';
const opening='Good morning!|Hello!|Thank you.';
p(1,'Good morning!','LS',hear(opening,1),echo('Hello!'),q('How are you?','I am fine.','I am seven.','I am Ming.'),echo('I am fine.|Thank you.'));
p(2,'Let’s Be Friends','SL',look('Who wears glasses?','Ming','Jon','Ana'),echo("What’s your name?"),{type:'name',prompt:'Make a name badge.'},echo('Nice to meet you.'));
p(3,'Count the kittens','LR',pic('🐱🐱🐱','How many kittens?','Three','Two','Five'),pic('🐱🐱🐱🐱🐱🐱','How many kittens?','Six','Eight','Four'),pair('1~one|2~two|4~four|5~five'),pair('7~seven|8~eight|9~nine|10~ten'),hear('Eight|Ten|Seven',2));
p(4,'How old are you?','SLW',hear('Seven|Six|Three',1),echo('I’m seven.'),pick('How old are you?','six|seven|eight|nine|ten','I am _ years old.'),trace('7'));
p(5,'Fun Colours','LS',hear('Red|Blue|Yellow|White',4),pair('🔴~red|🟡~yellow|⚪~white|🔵~blue'),pick('Choose a colour. Look around!','red|blue|white|yellow','I spy something _.'));
p(6,'Colourful ABCs','LW',order('A|B|C|D|E','Start with A.'),q('H, I, …, K','J','G','L'),order('V|W|X|Y|Z','Finish the alphabet.'),trace('A|B|C'));
p(7,'Little letters','RWL',pair('A~a|B~b|R~r|S~s'),q('What comes before s?','r','t','q'),q('What comes after b?','c','a','d'),trace('a|b|s'));
p(8,'My name card','WS',read('My name is Jon. I am seven. I like yellow.','What colour does Jon like?','yellow','red','blue'),{type:'name',prompt:'Make your own name card.',full:true},draw('Draw yourself on your card.'),echo('Hello!','Say hello. Then tell a friend about your card.'));
p(9,'Sun, apple, teacher, pen','PLW',pair('sun~s|apple~a|teacher~t|pen~p','Match each word to its first letter.'),hear('Sun|Apple|Teacher|Pen',4),trace('s|a|t|p'));

p(10,'In the classroom','LS',look('What tells the time?','clock','window','chair'),pair('🪟~window|🪑~chair|🕒~clock|✏️~pencil'),echo('Chair|Pencil'));
p(11,'What’s this?','LS',hear('Ruler|Book|Bag|Desk',4),pic('📏','What’s this?','It’s a ruler.','It’s a rubber.','It’s a marker.'),echo('Book','Say the word. Then say “It’s a book.”'));
p(12,'Is it a ruler?','SL',pic('📏','Is it a ruler?','Yes, it is.','No, it isn’t.'),pic('🎒','Is it a desk?','No, it isn’t.','Yes, it is.'),order('Is|it|a|book?'),echo('Yes, it is.'));
p(13,'Boom, clap, grab!','PLW',q('Which word has i in the middle?','bin','ten','map'),q('Which word ends with n?','pen','red','map'),pair('map~m|desk~d|zip~i|ten~n','Match the missing letters.  _ap · _esk · z_p · te_'),trace('i|n|m|d'));
p(14,'Oh, No! At home','RS',read('Ming is ready for school. He looks for his pencil. Mum helps him.','What is Ming looking for?','pencil','book','ruler'),look('What does Mum remind him to take?','bag','chair','desk'),echo('Where’s my pencil?'));
p(15,'Oh, No! At school','RS',look('What fell out on the way to school?','book','chair','desk'),look('Look at Picture 8. Where is Ming’s pencil?','Behind his ear','In his bag','On the chair'),order('Where|is|my|book?'),echo('Where’s my book?'));
p(16,'Ready to Learn','LS',hear('Line up.|Sit down.|Open your book.',3),spin('Line up|Sit down|Stand up|Open your book','Listen, then do the action.'));
p(17,'Ask politely','SW',pic('📏','Which is polite?','A ruler, please.','Give me that!'),order('Pass|me|a|ruler,|please.'),echo('Pass me a ruler, please.'),spin('Close your bag|Sit at your desk|Open your book'));
p(18,'Where’s the cat?','LR',{type:'place',prompt:'Put the cat on the desk.',target:'on'},{type:'place',prompt:'Put the cat in the bag.',target:'in'},{type:'place',prompt:'Put the cat under the chair.',target:'under'},pair('on~the desk|in~the bag|under~the chair','Match the places from the game.'));
p(19,'In, on or under?','RW',look('The pencil is … the desk.','on','in','under'),look('The cat is … the desk.','under','on','in'),look('The book is … the bag.','in','on','under'),order('The|bag|is|on|the|chair.'));
p(20,'Review • Hello, Friends!','SL',spin('Say hello|Count to ten|Say your name|Ask a friend’s age|Name three colours','Spin for a challenge!'),pic(flag,'Which colour is on the flag?','blue','green','purple'),echo('How are you?','Ask a friend. Listen to the answer.'));
p(21,'Review • My classroom','LSR',hear('Chair|Bag|Pen',3),pic('📘','Is it a chair?','No, it isn’t.','Yes, it is.'),spin('Point to a chair|Put a pen on a book|Find a ruler|Put a book in your bag'));

p(22,'Let’s play!','LS',hear('Kite|Train|Boat|Bike',4),pair('🪁~kite|🚂~train|⛵~boat|🚲~bike'),echo('Kite'));
p(23,'My toys','LS',hear('Robot|Doll|Teddy bear',3),pic('✈️','Which toy is this?','plane','robot','doll'),look('Which game has a board with little holes?','congkak','train','doll'));
p(24,'My favourite toy','SL',pick('Which toy do you like best?','robot|doll|train|kite|teddy bear|boat','My favourite toy is a _.'),order('My|favourite|toy|is|a|kite.'),echo('My favourite toy is a kite.'));
p(25,'Girl, box, car, key','PWL',hear('Key|Box|Car',2),pair('girl~g|car~c|key~k|blocks~ck','Find the letters.  _irl · _ar · _ey · blo_s'),q('Which letter is missing in b_x?','o','a','i'),spell('car','🚗'),trace('g|o|c|k'));
p(26,'Big or small?','RS',pair('big~small|long~short|new~old','Match the opposites.'),pic('⚽','A tiny ball is …','small','long','big'),read('My robot is old. Your robot is new.','Which robot is new?','Your robot','My robot'),echo('I’ve got a big ball.'));
p(27,'Colour my toys','LS',hear('Pink|Green|Orange|Black|Purple',5),pair('car~blue|train~purple|robot~green','Match the toys. A blue car, a purple train and a green robot.'),pick('Pick a colour for your robot.','pink|purple|orange|green|black|blue','I have a _ robot.'));
p(28,'My Dream Toys','R',look('What colour is the plane?','blue','yellow','red'),look('Which toy is big?','boat','doll','ball'),q('They want to buy toys. What can they do?','Save money','Lose money','Throw money away'));
p(29,'Saving for toys','RW',look('How long do the boys wait?','Three weeks','Three days','One day'),order('See the toys|Save money|Buy the toys','Put the story in order.'),draw('Draw a toy you would save for.'));
p(30,'Bring your toy','RW',look('What is Ming bringing?','ball','boat','robot'),pair('Ana~boat|Rani~robot|Ming~ball|Jon~congkak','Match each friend to a toy.'),order('I|will|bring|my|robot.'));
p(31,'Ming’s birthday','WR',look('Which toy does Ming like?','plane','doll','robot'),look('What colour is the plane?','red','blue','green'),trace('7'),draw('Make a birthday card with a red plane.'));


p(32,'A day at the park','LS',hear('Fly a kite.|Ride a bike.|Listen to music.',3),echo('Ride a bike.'),pick('What do you like to do?','fly a kite|ride a bike|listen to music','I like to _.'));
p(33,'Fun with friends','LS',hear('Read a book.|Play football.|Watch TV.',3),pic('⚽','Which game uses a ball?','football','hide-and-seek','chess'),spin('Read a book|Play football|Hide and seek|Play with friends','Mime it. Let a friend guess!'));
p(34,'My Busy Week','LW',hear('Monday|Wednesday|Friday',3),order('Monday|Tuesday|Wednesday|Thursday','Start the week.'),order('Friday|Saturday|Sunday','Finish the week.'),look('When do I ride my bike?','Tuesday','Monday','Sunday'));
p(35,'Jon’s Holiday Plan','R',look('What does Jon do on Wednesday?','Play the piano','Play chess','Ride a bike'),look('When does Jon do his homework?','Tuesday','Saturday','Friday'),pair('Monday~watch TV|Thursday~music|Friday~ride a bike|Sunday~play chess','Match Jon’s days to his activities.'));
p(36,'My diary','WS',order('Fold|Draw and write|Colour|Talk about it','Make a diary. What comes first?'),pick('Choose a Monday activity.','play football|ride a bike|read a book|listen to music','On Monday, I _.'),draw('Draw your Monday activity.'),echo('On Monday, I read a book.','Say this. Then say your own sentence.'));
p(37,'Jon and Ming’s week','SLR',look('Does Jon play football on Monday?','Yes, he does.','No, he doesn’t.'),look('When does Ming watch TV?','Saturday','Monday','Thursday'),look('Who rides a bike on Thursday?','Ming','Jon'),echo('Do you read a book on Friday?'));
p(38,'Who plays chess?','R',look('Who plays chess on Mondays?','Ana','Rani','Ming'),look('When does Jon play football?','Wednesday','Tuesday','Thursday'),pair('Ana~Monday|Rani~Thursday|Ming~Tuesday|Jon~Wednesday','Match the friends to their days.'));
p(39,'When do you ride a bike?','LS',hear('Tuesday|Thursday|Friday',2),echo('When do you ride a bike?|On Tuesdays.'),pick('When do you play with friends?',days,'I play with friends on _s.'));
p(40,'My Day','PA',q('Which word ends in ck?','lock','get','bed'),pair('b_d~e|r_n~u|pa_~ck|_est~r','Find the missing letters.'),order('Get up|Wash|Pack my bag|Lock the door','Put the morning in order.'),trace('ck'));
p(41,'Sound and spell','PW',spell('run','🏃'),spell('bed','🛏️'),spell('lock','🔒'),spell('rock','🪨'));
p(42,'Review • Playtime','RS',look('What game do the children play?','congkak','football','chess'),q('Where do the seeds go?','In the holes','On the floor','Under the board'),pair('long~short|big~small|old~new','Match the opposites.'),echo('Let’s play congkak!'));
p(43,'Review • My week','LS',hear('Saturday|Sunday|Wednesday',2),q('Today is Thursday. Tomorrow is …','Friday','Saturday','Wednesday'),spin('Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday','Spin a day. Say what you do.'));

p(44,'A trip to the zoo','LS',hear('Bird|Monkey|Tiger|Horse|Sheep',5),pair('🐍~snake|🐑~sheep|🐄~cow|🐎~horse'),echo('Monkey'));
p(45,'At the zoo','LS',hear('Elephant|Giraffe|Duck',3),pic('🐔','Which animal is this?','chicken','duck','snake'),look('What do you need to enter the zoo?','a ticket','a toy','a ruler'));
p(46,'Guess the animal','SL',pic('🐰','Is it a rabbit?','Yes, it is.','No, it isn’t.'),q('I have a long trunk. Who am I?','elephant','duck','fish'),spin('Rabbit|Elephant|Monkey|Snake|Horse|Duck','Act like the animal. A friend guesses.'),echo('Is it a rabbit?'));
p(47,'Fish, bear, lion, snake','PLW',pair('fish~f|bear~b|lion~l|snake~s','Match the first letters.'),hear('Fish|Bear|Lion|Snake',4),pair('puff~ff|hill~ll|hiss~ss','Match the double letters.'),q('Which word begins with h?','hill','roll','puff'),trace('f|l'));
p(48,'Animals I like','SL',read('Ming likes cats. He does not like snakes.','What does Ming like?','cats','snakes','tigers'),order('I|like|dogs|but|I|don’t|like|tigers.'),pick('Which animal do you like?','cats|dogs|rabbits|birds|tigers|snakes','I like _.'),echo('I like cats.'));
p(49,'One or more?','RW',pic('🐘','There … an elephant.','is','are'),pic('🦆🦆🦆','There … three ducks.','are','is'),pic('🐒🐒','How many monkeys?','two','one','three'),order('There|are|two|monkeys.'));
p(50,'What am I?','RA',q('I have long ears. I hop. Who am I?','rabbit','fish','bird'),q('I swim in water. I have fins.','fish','hamster','rabbit'),q('I am small. I run in a wheel.','hamster','bird','fish'),pic('🤫','Which zoo rule is this?','Keep quiet.','Do not climb.','Keep clean.'),pic('📷','Choose a good rule near the animals.','Do not use flash.','Shout loudly.','Climb the fence.'));
p(51,'The hidden animals','RS',hunt('hamster|cat|rabbit|snakes|spiders|dogs','Tap the six cages to find the animals.'),q('Is there a hamster in Cage 1?','Yes, there is.','No, there isn’t.'),q('Are there any cats in Cage 6?','No, there aren’t.','Yes, there are.'),echo('There is a rabbit.'));
p(52,'Torch hunt','LS',hunt('rabbit|cat|hamster|dogs|spiders|snakes','Shine your torch. Tap each dark window.'),hear('Rabbit|Cat|Dog|Snake',3),q('Which animal was in the top middle window?','cat','hamster','rabbit'));
p(53,'Animal Show','RW',look('Where is the show?','National Zoo','At school','At the beach'),look('Which day is the show?','Sunday','Saturday','Friday'),look('How much is a ticket?','RM5','RM8','RM3'),order('Let’s|meet|at|eight|o’clock.'),trace('zoo'));

p(54,'Canteen Day','LR',look('When is Canteen Day?','Wednesday','Tuesday','Saturday'),look('When does it start?','2.30 p.m.','4.30 p.m.','8 a.m.'),hear('Pineapple|Cheese|Fish',3));
p(55,'What shall we buy?','LS',hear('Eggs|Beans|Lettuce|Oranges',4),look('Which stall is on the right?','Pizza Stall','Salad Bar','Juice Stand'),pick('What would you buy?','eggs|lettuce|cheese|oranges','I would like _, please.'));
p(56,'Do you like eggs?','SL',look('What does Ana like?','a banana','chocolate','pizza'),look('Does Ming like pizza?','No, he doesn’t.','Yes, he does.'),echo('Do you like eggs?'),pick('Do you like ice cream?','Yes, I do.|No, I don’t.','_'));
p(57,'Healthy and Yummy','LA',hear('Rice|Eggs|Banana|Oranges',3),look('Which food is missing from the song?','fish','corn','rice'),pick('Choose a food for your lunch.','rice|eggs|corn|carrots','I like _.'),draw('Draw a colourful lunch.'));
p(58,'Alex and the jam','RPL',hear('Jam|Box|Eggs',1),look('What is in the jar?','jam','rice','corn'),pair('jam~j|vase~v|wet~w|box~x','Find the letters.  _am · _ase · _et · bo_'),spell('jam','🍓'),trace('j|v'));
p(59,'What a mess!','RP',look('What animal surprises Alex?','rat','dog','duck'),look('What falls over?','vase','desk','bed'),q('Which word begins with w?','wet','vase','box'),trace('w|x'));
p(60,'In the fridge','LR',look('Which fruit is missing from the fridge?','apple','pineapple','grapes'),look('Are there tomatoes?','Yes','No'),hear('Oranges|Pineapple|Eggs',2),pair('🍇~grapes|🍍~pineapple|🍅~tomato|🍊~orange'));
p(61,'Have we got eggs?','SL',look('Have we got any eggs?','Yes, we have.','No, we haven’t.'),look('Have we got any yogurt?','No, we haven’t.','Yes, we have.'),read('We have carrots. We have no rice.','Have we got any rice?','No, we haven’t.','Yes, we have.'),echo('Have we got any eggs?|Yes, we have.'));
p(62,'Whose lunch box?','R',look('Who has got noodles?','Ming','Ana','Jon'),look('What has Rani got?','an apple','grapes','fish'),pair('Ana~rice|Jon~sandwich|Rani~apple|Ming~noodles','Match each lunch to a friend.'),order('I’ve|got|rice|but|I|haven’t|got|chicken.'));
p(63,'Make a sandwich','WS',{type:'sandwich',prompt:'Pick two or three fillings.'},draw('Draw your sandwich.'),trace('egg'),echo('I’ve got a sandwich.','Say it. Then name your fillings.'));
p(64,'Review • Animal moves','LS',spin('Fly like a bird|Swim like a fish|Roar like a lion|Hop like a rabbit|Slither like a snake|Run like a horse','Spin and move like an animal!'),pair('bird~fly|fish~swim|rabbit~hop|snake~slither','Match the animals and actions.'),echo('I can hop like a rabbit.'));
p(65,'Review • Food game','SL',spin('Name a yellow fruit|Ask about pizza|Say a food you like|Name a green vegetable|Ask about eggs|Name a red fruit','Spin a food challenge.'),hear('Apple|Banana|Cheese',2),pick('Do you like pizza?','Yes, I do.|No, I don’t.','_'));


p(66,'Head to toe','LS',hear('Head|Fingers|Leg',3),look('Which part joins your arm to your body?','shoulder','nose','leg'),spin('Point to your head|Wiggle your fingers|Touch your shoulder|Point to your leg'));
p(67,'Move with me','LS',hear('Hand|Arm|Knee',3),spin('Clap your hands|Tap your feet|Jump|Touch your toes','Listen and move.'),echo('Clap your hands.'));
p(68,'Build a robot','SW',spell('head','🤖'),spell('arm','💪'),spell('leg','🦵'),echo('Here is the arm.'),draw('Draw a robot with two arms and two legs.'));
p(69,'What am I?','RPL',hear('Nose|Ears|Hand',2),q('I open and shut. I help you speak.','mouth','nose','legs'),q('You hear a buzz with me.','ears','nose','legs'),q('I help you smell pizza.','nose','ears','hand'),pair('yes~y|zoo~z|buzz~zz|quick~qu','Match the letters.  _es · _oo · bu_ · _ick'));
p(70,'I can jump!','RW',read('Jon can jump. He can’t swim.','Can Jon swim?','No, he can’t.','Yes, he can.'),look('What can Rani do?','run','skip'),pick('What can you do?','jump|run|skip|swim|clap','I can _.'),trace('can'));
p(71,'Can you skip?','SL',look('Which picture shows “I can skip”?','b','a','d'),look('Which picture shows “I can jump”?','d','a','c'),echo('Can you skip?'),pick('Can you touch your toes?','Yes, I can.|No, I can’t.','_'));
p(72,'My action game','LW',hear('Jump|Touch your toes.|Clap your hands.',2),look('What can Jon do?','jump','swim','clap'),pick('Can you stand on one leg?','Yes, I can.|No, I can’t.','_'),draw('Draw yourself doing an action.'));
p(73,'I Am Special','RA',look('What shape is Robo’s head?','triangle','square','circle'),look('What shape is Robo’s body?','square','triangle','circle'),q('How can we make Robo feel better?','You’re special!','Go away!'),echo('I am special.'));
p(74,'The shape cat','RW',look('What shape is the cat’s head?','circle','triangle','square'),pair('body~rectangle|ears~triangles|legs~squares|head~circle','Match the cat’s shapes.'),look('What is missing in Picture 1?','ears','head','body'),draw('Draw a cat using shapes.'));
p(75,'Action spinner','SL',spin(actions),echo('Can you jump?','Ask a friend to try an action.'),pick('Can you stretch?','Yes, I can.|No, I can’t.','_'));

p(76,'My clothes','LS',hear('Dress|Cap|Shoes',3),look('What colour is the cap?','green','pink','blue'),pair('🧦~socks|🧢~cap|👗~dress|🧥~jacket'));
p(77,'Find the clothes','LS',hear('Shirt|Shorts|Skirt|Trousers',4),look('What colour is the T-shirt in the girl’s hands?','blue','red','yellow'),echo('Trousers'));
p(78,'What are you wearing?','RS',order('I’m|wearing|a|red|T-shirt.'),look('What colour are the trousers at the top?','black','green','yellow'),pick('Choose an outfit.','a red T-shirt|a blue dress|black trousers|a green skirt','I’m wearing _.'),echo('I’m wearing a red T-shirt.'));
p(79,'Where’s Mum?','R',look('Who is Rani looking for?','Mum','Jon','Ming'),look('Who helps Rani?','A police officer','A teacher','A cook'),look('What is Mum wearing?','A pink T-shirt','A blue dress','A yellow cap'));
p(80,'Rani and Mum','RW',order('Rani is lost.|She asks for help.|Mum sees Rani.|They hug.','Put the story in order.'),look('What is Rani wearing?','A red dress','A blue cap','A red shirt'),read('Mum wears a pink T-shirt and black trousers.','Mum’s trousers are …','black','pink','white'),trace('red'));
p(81,'Check my clothes','PA',pair('check~ch|shirt~sh|three~th|long~ng','Choose the missing letters.  _eck · _irt · _ree · lo_'),sound('shoes','sh','ch','ng'),sound('this','th','sh','ch'),trace('sh|ch'));
p(82,'Our traditional clothes','RS',look('What does Ming wear on Malaysia Day?','A red samfu','A green sari','A blue baju kurung'),look('Who wears a blue baju kurung?','Ana','Rani','Jon'),pair('Rani~green sari|Ming~red samfu|Ana~blue baju kurung|Jon~black Bidayuh clothes','Match the friends to their clothes.'));
p(83,'Festival clothes','RW',look('Jon wears Bidayuh clothes for the …','Gawai Festival','school sports day','beach party'),look('What does Rani wear with her sari?','a blouse','a cap','a vest'),order('I|wear|a|sari|for|Deepavali.'),echo('I wear a vest.'));
p(84,'The pink T-shirt','R',look('What colour was the T-shirt at first?','white','green','blue'),look('Which T-shirt did Ana put in with it?','red','black','yellow'),{type:'mix',prompt:'Mix two colours to make pink.',goal:'pink'});
p(85,'Water Flows','RA',order('Line up three cups|Add water to the outer cups|Add colours|Add paper towels','Put the experiment in order.'),...['orange','green','purple'].map(goal=>({type:'mix',prompt:'Mix two colours to make '+goal+'.',goal})));
p(86,'Review • Can you?','SL',spin('Jump|Clap your hands|Touch your toes|Stand on one leg|Skip','Spin and ask “Can you do this?”'),pair('see~eyes|hear~ears|smell~nose|clap~hands','Match the actions and body parts.'),echo('Yes, I can.|No, I can’t.'));
p(87,'Review • Clothes detective','LS',hear('Shoes|Cap|Dress',2),look('Which item is between the T-shirt and the trousers?','skirt','jacket','T-shirt'),q('I go on your feet. You put me on before shoes.','socks','hat','jacket'),{type:'mix',prompt:'Make green for a T-shirt.',goal:'green'});

p(88,'Cross the road','LS',look('What do the children do at the bus stop?','Line up','Play football','Run'),pic('🚦','What is this?','traffic light','bus','helmet'),order('Stop|Look both ways|Cross when it is clear','Practise crossing with an adult.'),echo('Stop and wait.'));
p(89,'On the way to school','LS',hear('Bus|Car|Bike',3),look('What do the riders wear?','helmets','caps','crowns'),pic('🚗','What do you fasten in a car?','seatbelt','bag','shoes'));
p(90,'The zebra crossing','R',look('Where do the children cross?','At the zebra crossing','Behind a bus','Between cars'),look('Which light do they wait for?','green','red','yellow'),q('Before crossing, what do they do?','Look both ways','Close their eyes','Start to run'),q('Where can the children play?','In a playground','On the road'));
p(91,'Road sounds','PR',pair('wait~ai|green~ee|light~igh|road~oa','Find the letters.  w_t · gr_n · l_t · r_d'),q('Which word has oo as in room?','zoom','wait','rain'),pair('rain~wait|see~green|right~light|zoom~room','Match the vowel sounds.'),trace('oo'));
p(92,'How do you go to school?','SW',hear('Car|Bus|Train',2),pick('How do you go to school?','by car|by bus|by train|by bike|by boat|on foot','I go to school _.'),order('I|go|to|school|by|bus.'),trace('bus'));
p(93,'Let’s share','LSW',look('What are the boys holding?','A toy car','A book','A pencil'),q('A friend wants a turn. What can you say?','Let’s share.','Go away!'),order('I|can|help|you.'),echo('Let’s share.|Thank you.'));
p(94,'Look out, Rani!','R',look('What does Rani do in Picture 1?','She runs.','She sits.','She swims.'),look('What comes along the road?','A motorbike','A train','A boat'),look('Where do the pupils cross at the end?','At the zebra crossing','Behind the school','At the gate'),echo('I’m sorry.'));
p(95,'How do you feel?','LS',hear('Happy|Sad|Angry|Scared|Tired',5),look('Look at number 2. Is he scared?','Yes, he is.','No, he isn’t.'),pick('How do you feel today?','happy|sad|tired|angry|scared','I feel _.'));
p(96,'My emotion face','WA',order('Draw lines|Colour|Write the days|Draw faces|Present','Make an emotion plate.'),pick('Choose a feeling to draw.','happy|sad|angry|scared|tired','I feel _.'),draw('Draw your emotion face.'),trace('sad'));
p(97,'Calm Down Corner','RS',look('When I feel sad, I can …','talk to someone','keep it all inside'),look('When I feel scared, I can …','go to a safe place','run into the road'),pair('1~stop and think|2~talk to someone|3~count to ten|4~go to a safe place','Match the four pictures in the book.'),order('1|2|3|4|5|6|7|8|9|10','Count slowly from one to ten.'));

p(98,'At the beach','LS',hear('Kite|Ball|Crab|Beach',4),look('What does the family have on the mat?','a picnic','a bike','a train'),echo('Fly a kite.'));
p(99,'Beach explorers','LS',hear('Seashell|Sandcastle|Turtle',3),look('Who is taking a photo?','Ana','Ming','Jon'),look('Look at the rubbish. Which animal is hiding?','turtle','horse','tiger'),echo('Let’s help the turtle.'));
p(100,'Let’s have a picnic','RS',pair('🪁~fly a kite|🏊~go swimming|⚽~play with a ball|🧺~have a picnic'),q('Your friend says “Let’s have a picnic!” You want to go. Say …','Good idea!','No, thank you.'),pick('What shall we do?','have a picnic|make a sandcastle|fly a kite|play with a ball','Let’s _!'),echo('Good idea!'));
p(101,'What’s she doing?','SL',look('Look at the girl with the camera. What’s she doing?','Taking a photo','Flying a kite','Eating ice cream'),look('What is the boy with glasses doing?','Playing with a ball','Surfing','Swimming'),order('She’s|making|a|sandcastle.'),echo('He’s flying a kite.'));
p(102,'Where is it?','R',look('Where is the bottle?','In the basket','On the sandcastle','Under the chair'),look('Where is the crab?','Under the mat','On the chair','In the basket'),look('Where is the turtle?','Under the chair','In the basket','On the mat'),pair('starfish~on the sandcastle|ball~under the umbrella|kite~on the sand','Match the other beach things.'));
p(103,'Down under the sea','PW',pair('shark~ar|snorkel~or|turtle~ur|crown~ow','Match the letters.  sh_k · sn_kel · t_tle · cr_n'),q('Which word has oi like oil?','coins','surf','brown'),spell('surf','🏄'),trace('oi'));
p(104,'Sea sounds','PAS',pair('star~shark|shore~snorkel|hurt~turtle|down~now','Find the same vowel sounds.'),q('Which word has the same vowel sound as noise?','coin','shark','hurt'),echo('Turtle|Seashell'));
p(105,'Keep the beach clean','RS',pic('🦀','Does a crab belong on the beach?','Yes','No'),pic('🗞️','Is an old newspaper on the sand litter?','Yes','No'),pic('🥫','Where should an empty can go?','In a recycling bin','In the sea'),pic('🐚','Which one belongs on the beach?','seashell','plastic bottle','newspaper'));
p(106,'Let’s clean up','RWLS',hear('Paper|Bottle|Glass',3),look('Which bin is for paper?','blue','orange','brown'),pair('paper~blue bin|glass~brown bin|plastic~orange bin','Match the materials to the book’s bins.'),spell('paper','📄'),echo('Paper','Say the word. Then say “Put paper in the blue bin.”'));
p(107,'Recycling Race','RW',{type:'sort',prompt:'Choose a bin for each item.'},order('Put|glass|in|the|brown|bin.'),trace('bin'));
p(108,'Send Me Home','R',look('Who needs help?','A baby turtle','A kitten','A bird'),look('Where is the event?','Bari Beach','National Zoo','At school'),look('What time does it start?','8 o’clock','10 o’clock','5 o’clock'),look('Which month is on the poster?','December','January','May'));
p(109,'An email to Ana','WR',q('Who is writing back to Ana?','Rani','Ming','Jon'),order('Dear Ana,|That’s a good idea.|I want to help the turtles too.|See you at 8 on Sunday.|Your friend, Rani','Help Rani put the email in order.'),trace('Ana'),echo('See you on Sunday.'));
p(110,'Review • Safe or not?','RS',q('Stop and wait.','Safe','Not safe'),q('Run on the road.','Not safe','Safe'),q('Use the zebra crossing with an adult.','Safe','Not safe'),q('Play on the road.','Not safe','Safe'),q('Wear a seatbelt.','Safe','Not safe'),echo('Look both ways.'));
p(111,'Review • Beach charades','SL',spin('Go swimming|Fly a kite|Play with a ball|Make a sandcastle|Take a photo|Collect seashells','Act it out. Can your friend guess?'),{type:'sort',prompt:'Sort the beach litter.'},echo('Keep the beach clean.'),draw('Draw a clean beach for the turtle.'));

p('cover','Front cover','RS',look('What is the girl sitting on?','a mat','a chair','a boat'),look('What toy is the boy with glasses holding?','robot','teddy bear','ball'),echo('Hello!'));
p('rukun','Rukun Negara','RS',pic(flag,'Which country is this?','Malaysia','Japan','Australia'),q('Which words show respect?','Thank you.','Go away!'),echo('Thank you.'));
p('i','The title page','R',look('Which subject is this book for?','English','Art','Science'),look('Which year is on the kite?','Year 1','Year 3','Year 2'));
p('ii','Making a book','R',look('Which year is printed here?','2026','2020','2024'),q('What should we do with a school book?','Keep it clean','Tear the pages'));
p('iii','Contents hunt','R',look('Where does Playtime start in the contents?','23','33','45'),look('Which title is on page 67?','My Body','Playtime','My Fun Day'));
p('iv','Meet the books','R',look('Which book has extra exercises?','Activity Book','Textbook','User Guide'),pair('Textbook~learn|Activity Book~practise|User Guide~resources'));
p('v','What do the icons mean?','R',pair('🎧~Listening|🎤~Speaking|📚~Reading|✏️~Writing','Match the icons to the skills.'),look('What helps you find a hidden picture?','torch','pencil','ruler'));
p('vi','Find a topic','R',look('Which unit has toys?','Playtime','My Body','My Fun Day'),look('Which unit has food?','Yummy Food Time!','Dress Up Time!','Playtime'));
p('vii','Sounds and values','PR',look('Which unit has the sounds s, a, t, p?','Hello, Friends!','My Body','Playtime'),q('What can we do for animals?','Care for them','Scare them'));
p('viii','Meet Mr Omar','LS',look('Who is greeting the class?','Mr Omar','Jon','Ming'),echo('Good morning!','Greet your teacher.'));
p(112,'Thank you!','RS',q('How can we thank the people who made our book?','Thank you!','Goodnight!'),order('Thank|you|for|our|book!'),echo('Thank you.'));
p('loan','Book care','RW',look('What can you see on the book loan page?','A table for names','A beach','A zoo'),q('What keeps your book dry?','A book cover','A cup of water'),trace('book'));
p('back','Back cover','LS',look('Which animal is with the girl?','cat','dog','duck'),order('A|B|C','Put the big letters in order.'),echo('Goodbye!'));

