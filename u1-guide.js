'use strict';
// The classroom view and the printable teacher’s guide use the same lesson plans.
const u1Guide = {
  1: {
    goal: 'Pupils return a morning greeting and answer “How are you?” in a short exchange.',
    materials: 'The classroom picture on pages viii and 1, and two smiley face cards.',
    warm: 'Point to the teacher waving. Ask, “Who is he?” Wait for “Mr Omar.” Wave and say, “Hello!” Invite the class to wave and greet you back.',
    model: 'Say, “Good morning, class!” Point to the children and model their reply, “Good morning, Mr Omar!” Read the chant on page 1. Pause after each line so pupils can clap and repeat it.',
    pair: 'Group A asks, “How are you?” Group B holds up the smiley faces and replies, “I am fine. Thank you.” In pairs, pupils start with a morning greeting, ask how their partner is and listen to the reply. Swap roles.',
    check: 'Put the cards away. Listen as pairs repeat the exchange. Ask each listener to hold up one finger for each appropriate reply. Give pupils who need a prompt another turn.',
    say: '“Good morning, class!”  |  “How are you?”',
    support: 'Wave to prompt a greeting. Show a smiley face and start, “I am …” Pause for the pupil to add “fine”.',
    extend: 'Ask pupils to greet a new partner with “Hi!” or “Hello!” and ask how they are.',
    key: 'The class replies, “Good morning, Mr Omar!” For “How are you?”, accept “I am fine. Thank you.” or “I’m fine, thank you.”'
  },
  2: {
    goal: 'Pupils ask for a name, introduce themselves and start a written name with a capital letter.',
    materials: 'The picture on page 2, name cards for Ana, Ming, Jon and Rani, and slips of paper.',
    warm: 'Say, “Point to Ana.” Ask pupils to find Ming, Jon and Rani in turn. Then point to one child without saying the name. Wait for the class to name the child.',
    model: 'Point to Mr Omar and say, “I’m Mr Omar. What’s your name?” Point to Ana and reply, “I’m Ana.” Write Ana on the board and circle the A. Compare it with the first letter in Ming.',
    pair: 'Give each pupil a name card. A says, “Hello! What’s your name?” B uses the name on the card and adds, “Nice to meet you.” A replies, “Nice to meet you, too.” Swap cards and roles. Repeat with nicknames.',
    check: 'Listen to three pairs while everyone practises. Ask each pupil to write a nickname and underline its first letter. Check that the name starts with a capital letter.',
    say: '“Hello! What’s your name?”  |  “Nice to meet you.”',
    support: 'Offer just two name cards. Point to the chosen name and let the pupil complete “I’m …” before trying the full sentence.',
    extend: 'Hide the cards. Ask pupils to greet a partner by name and introduce themselves, as in “Hi, Rani! I’m Ana.”',
    key: 'From left to right, the people are Mr Omar, Ana, Ming, Jon and Rani. The children’s initials are A, M, J and R. Accept a name from a card or a nickname in the role-play.'
  },
  3: {
    goal: 'Pupils count aloud from one to ten and record the correct totals for at least four of the five groups of objects.',
    materials: 'Page 3, a sheet of paper, a pencil and ten bottle tops per pair.',
    warm: 'Point to the cats one at a time. Count from one to five on the top branch. Hold up a sixth finger and continue from six to ten on the lower branch.',
    model: 'Cover the purple box beside the lower picture. Ask, “How many clocks?” Scan from left to right and point to the clock. Put down one bottle top, say “One clock” and write 1 next to a sketch of a clock.',
    pair: 'A points to each pencil once. B moves one bottle top for each pencil, says the total and writes the number. Put the tops back. Swap roles and repeat with books, whiteboards and school bags.',
    check: 'Uncover the purple box. Ask pupils to match their five totals to the pictures in order. Check each match. Ask, “How many school bags?” Have pupils point to each bag as they count aloud.',
    say: '“How many books?”  |  “How many school bags?”',
    support: 'Start with the clock and the bags. Cover each part of the picture as pupils finish counting it to avoid counting an object twice.',
    extend: 'Ask, “Which two groups have seven?” Pupils point to both groups and say, “Seven pencils and seven books.”',
    key: 'There are five cats on the top branch and ten in all. In the lower picture there are 7 pencils, 7 books, 1 clock, 10 whiteboards and 3 school bags. Leave out the examples in the purple box.'
  },
  4: {
    goal: 'Pupils ask a partner’s age, reply with “I’m …” and write a sentence giving an age.',
    materials: 'The playground picture, number cards 6 and 7, paper and pencils.',
    warm: 'Point to Ming and Rani on the swings. Say, “Show me six.” Then say, “Show me seven.” Ask pupils to hold up the right number of fingers each time.',
    model: 'Hold up 6 and speak as Ming, “I’m six. How old are you, Rani?” Move to the other side and hold up 7. Reply, “I’m seven, Ming.” Write “I’m seven.” on the board and underline the age.',
    pair: 'Give one pupil the 6 card for Ming and the other the 7 card for Rani. Act out the exchange, then swap roles. Ask pupils to try two questions in order, “What’s your name?” and “How old are you?” Partners give a separate reply to each.',
    check: 'Have each pupil complete “I’m ___.” on paper. Ask, “How old are you?” Check that the spoken and written ages match. Listen as pupils take turns asking the question.',
    say: '“I’m six. How old are you?”',
    support: 'Point to a name tag for the name question. Hold up fingers for the age question. Let pupils write a number before trying the word.',
    extend: 'Ask both questions with the book closed. The partner gives two sentences, such as “I’m Rani. I’m seven.”',
    key: 'Ming is six and Rani is seven. Both are on the swings. For the writing task, accept the pupil’s own age or the age of the chosen character.'
  },
  5: {
    goal: 'Pupils identify at least three of the four colours and use “I like …” to name a favourite colour.',
    materials: 'Red, white, blue and yellow cards and one classroom object of each colour.',
    warm: 'Lay out all four cards. Say, “Show me blue.” Ask pupils to point to the matching card. Repeat with red, white and yellow in a different order.',
    model: 'Follow the speech bubble to Rani. Read, “I like red.” Ask pupils to find the red card. Repeat for the other children. Hold up a card and say, “I like blue. What about you?”',
    pair: 'Play I Spy. A chooses an object both partners can see and says, “I spy something yellow.” B points to a yellow object and asks, “Is it this?” A says, “Yes” or “Try again.” Swap roles and choose a different colour.',
    check: 'Call out each colour without showing a card. Count the correct matches. Ask partners to take turns asking, “What colour do you like?” Listen for a reply that starts with “I like …”',
    say: '“I spy something yellow.”  |  “What colour do you like?”',
    support: 'Offer two choices, “Red or blue?” Have the pupil choose a card, say the colour and repeat a full sentence after you.',
    extend: 'Ask pupils to tell a new partner their favourite colour and then ask, “What about you?”',
    key: 'Rani likes red, Ming likes white, Ana likes blue and Jon likes yellow. In the textbook game, Mr Omar asks for something yellow. Accept any yellow object the pupil can point to.'
  },
  6: {
    goal: 'Pupils name the capital letters in order and identify at least four of five letters called out in a different order.',
    materials: 'The alphabet chart on page 6, letter cards A, G, M, T and Z, and a blank card.',
    warm: 'Point to A on the chart. Ask pupils to find the first letter of each name in turn, starting with Ana, then Ming, Jon and Rani. Say the letter names together.',
    model: 'Point to each letter as you sing the alphabet song on page 6. Pause after G, N, U and Z. Let pupils repeat one group at a time. Follow the instruction to touch your head at the end.',
    pair: 'A points to a letter and B names it. Swap roles after three letters. Then A hides a letter with the blank card. B names the missing letter before A lifts the card to check.',
    check: 'Call out M, A, Z, G and T one at a time. Pupils point to each letter on the chart. Record the number correct out of five. Finish by asking the class to complete “X, Y, …”',
    say: '“One. D, D.”  |  “Two. M, M.”  |  “Three. Z, Z.”',
    support: 'Show only A to G. Sing slowly and move one finger along the row, one letter at a time. Reveal the next group when pupils are ready.',
    extend: 'Ask which letter starts the next group. Try “G, …”, “N, …” and “U, …” without singing from the beginning.',
    key: 'The initials are A, M, J and R. The song groups are A–G, H–N, O–U and V–Z. H follows G, O follows N and V follows U. The last three letters are X, Y and Z.'
  },
  7: {
    goal: 'Pupils identify the lower-case letter immediately before or after a given letter in at least three of four questions.',
    materials: 'The chart on page 7, two letter strips showing a b c and r s t, and two arrow cards.',
    warm: 'Point to A, B and C on page 6. Say, “Find small a.” Ask pupils to find a on page 7. Repeat with b and c.',
    model: 'Put a finger on b. Ask, “What comes after b?” Move one place to the right and say “c”. Point to s. Ask, “What comes before s?” Move one place to the left and say “r”.',
    pair: 'A points to e and asks, “What comes before e?” B points to d and names it. Swap roles and try “What comes after h?” Give each partner two more turns to choose a letter from the middle of a row.',
    check: 'Ask pupils to write four answers in order. Ask, “What comes after b?” “What comes before s?” “What comes before p?” “What comes after u?” Check that pupils use lower-case letters.',
    say: '“What comes after b?”  |  “What comes before s?”',
    support: 'Use a three-letter strip. Hide the end pupils do not need and show an arrow. Say the three letters in order before asking for the answer.',
    extend: 'Try crossing rows. Ask, “What comes after f?” and “What comes before r?” Trace the path from one row to the next.',
    key: 'In the book, c comes after b and r comes before s. The pair work answers are d and i. The four check answers are c, r, o and v. Across rows, g follows f and q comes before r.'
  },
  8: {
    goal: 'Pupils complete three entries on a name card and introduce themselves by giving a name, an age and a favourite colour.',
    materials: 'Blank cards or folded paper, pencils, coloured pencils and Jon’s example on page 8.',
    warm: 'Cover the text beside Jon. Point to his name tag and ask, “Who is this?” Uncover the text. Ask pupils to find the words that tell us his age and favourite colour.',
    model: 'Draw three boxes on the board. Write Jon, seven and yellow as you point to the matching lines in the book. Speak as Jon, “Hello, friends! I’m Jon. I’m seven. I like yellow.”',
    pair: 'Pupils write a nickname, an age and a colour on separate lines. A introduces themselves. B points to each line as they hear it and signals if A misses a detail. Swap roles.',
    check: 'Ask each pupil to show the card and give three short sentences. Check the capital letter at the start of the name, all three written details and how well the introduction matches the card.',
    say: '“Tell me your name, your age and your favourite colour.”',
    support: 'Offer a character name, a number and a colour card to copy. Point to one line at a time and prompt “I’m …”, “I’m …” and “I like …”',
    extend: 'Ask pupils to turn the card over and introduce themselves from memory. A partner asks a question to check one detail.',
    key: 'Jon’s three details are Jon, seven and yellow. Accept the pupil’s chosen details if the introduction matches the card. A nickname is enough.'
  },
  9: {
    goal: 'Pupils match at least three of four initial sounds to s, a, t and p and read one picture sentence with support.',
    materials: 'Letter cards s, a, t and p, the four pictures on page 9 and a pen.',
    warm: 'Point to the sun, the apple, a teacher and the pen. Say “sun, apple, teacher, pen” as pupils point to the matching pictures. Say the words again in a different order.',
    model: 'Model /s/ in sun, /æ/ in apple, /t/ in teacher and /p/ in pen. Stretch /s/ slightly. Keep /t/ and /p/ short and avoid adding a vowel sound. Invite pupils to copy each sound.',
    pair: 'A says sit, ant, tall or pink. B holds up the matching letter and gives another word with that initial sound. Swap roles. Take turns reading the four picture sentences and pointing to the red letters.',
    check: 'Keep the words hidden. Say “paper, see, two, apple” one at a time. Pupils arrange their cards in the order they hear the sounds. Each pupil chooses a picture and reads its sentence to a partner.',
    say: '“Paper. See. Two. Apple.”',
    support: 'Begin with s and p. Say “sun” or “pen” while pointing to the picture. After two correct matches, add a and t one at a time.',
    extend: 'Ask pupils to find the two words beginning with p in Ming’s sentence. Say both words and find something of that colour in class.',
    key: 'The card order is p, s, t, a. Match Jon with sun, Ana with apple, Rani with teachers and Ming with purple pen. The word arm starts with the letter a, but its first sound differs from /æ/ in ant and apple.'
  }
};
const u1PaperKeys = {
  1: [
    'Circle “Good morning!” for the sun and “Good night!” for the moon.',
    'In order, the replies are “Good morning, Mr Omar!”, “I am fine. Thank you.” and “Nice to meet you, too.”',
    'Trace Hi, Hello and morning twice, then copy each word. Check the capital H in both greetings.',
    '“Hi! How are you?” “I am fine. Thank you.” Check that both pupils take a turn.'
  ],
  2: [
    'From left to right, circle Ana, Ming, Jon and Rani.',
    'The missing capitals are A, M, J and R, in that order.',
    'Trace and copy Ana, Ming, Jon and Rani. Check that each name starts with a capital.',
    'Accept a nickname in the reply, as in “I’m Ana. Nice to meet you.”'
  ],
  3: [
    'From top to bottom, write 7 pencils, 7 books, 1 clock, 10 whiteboards and 3 school bags.',
    'Fill the gaps with 2, 4, 7 and 9 from left to right.',
    'Trace and copy one, three and seven.',
    '“How many school bags?” “I can see three school bags.” Accept 3 or three in the gap.'
  ],
  4: [
    'Ming is six. Rani is seven.',
    'For “I’m seven years old”, expect seven candles. Check that the drawing matches the age given.',
    'Trace, copy and say six, seven and old.',
    'A possible reply is “I’m Rani. I’m seven years old.” Accept the name and age the partner gives.'
  ],
  5: [
    'Use red for Rani, white for Ming, blue for Ana and yellow for Jon. Leave the white circle uncoloured.',
    'Accept any red, yellow and blue classroom objects in order, such as a red pencil, a yellow book and a blue bag.',
    'Trace and copy red, white, blue and yellow.',
    'Accept any favourite colour in “I like blue. What about you?”'
  ],
  6: [
    'Fill in D in row 1, I and M in row 2, R in row 3 and W and Z in row 4.',
    'Say each letter twice. Use D for row 1, M for row 2 and Z for row 3, or mark the letters you called out.',
    'Trace and write A, B, D, G, J, M, S, T, X and Z as capitals.',
    'Colour A red, B yellow, G blue and Z pink. Ask pupils to point to and name each letter.'
  ],
  7: [
    'The top row is c, r, o. The bottom row is o, v, x.',
    'Match B with b, G with g, R with r and T with t.',
    'Trace and write b, d, g, p, q, r, s, t, y and z in lower case.',
    'The letter after b is c. The letter before s is r. Ask pupils to write and say both letters.'
  ],
  8: [
    'Circle Jon, seven and yellow.',
    'Trace and copy name, age and colour.',
    'Check the portrait and all three details. A sample card reads “My name is Ana. I’m seven years old. I like blue.”',
    'Tick each detail as the pupil shares their name, age and favourite colour with a partner.'
  ],
  9: [
    'From left to right, circle s for sun, a for apple, t for teacher and p for pen.',
    'Sort by first letter. Put sit and see under s, ant and arm under a, tall and two under t, and pink and pen under p.',
    'Trace and copy sun, ant, talk and pen. Say the first sounds /s/, /æ/, /t/ and /p/ in order.',
    'Underline purple and pen in “Ming has a purple pen.”'
  ]
};
