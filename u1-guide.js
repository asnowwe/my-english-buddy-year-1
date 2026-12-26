'use strict';
const u1Guide = {
  1: {
    goal: 'Murid membalas sapaan pagi dan menjawab pertanyaan khabar dalam dua giliran.',
    materials: 'Gambar kelas pada halaman viii dan 1 serta dua kad wajah ceria.',
    warm: 'Tunjuk guru yang melambai. Tanya “Who is he?” Terima “Mr Omar.” Lambaikan tangan dan sebut “Hello!” Murid membalas sambil melambai.',
    model: 'Sebut “Good morning, class!” Tunjuk murid dalam gambar dan contohkan “Good morning, Mr Omar!” Baca rangkap berirama pada halaman 1. Berhenti selepas setiap baris supaya kelas dapat meniru sambil menepuk tangan.',
    pair: 'Bahagikan kelas kepada dua kumpulan. Kumpulan A bertanya “How are you?” Kumpulan B mengangkat kad wajah dan menjawab “I am fine. Thank you.” Ulang secara berpasangan, bermula dengan sapaan pagi. Tukar peranan.',
    check: 'Turunkan kad. Minta pasangan saling menyapa dan bertanya khabar. Rakan mengangkat satu jari bagi setiap respons yang sesuai. Dengar semula murid yang memerlukan bantuan.',
    support: 'Lambai sebagai isyarat untuk menyapa. Tunjuk wajah ceria dan sebut “I am …” Tunggu murid melengkapkan “fine”.',
    extend: 'Minta murid memulakan perbualan dengan “Hi!” atau “Hello!” dan bertanya khabar rakan lain.',
    key: 'Ketika melakonkan watak murid, balas “Good morning, Mr Omar!” Bagi “How are you?”, terima “I am fine. Thank you.” atau “I’m fine, thank you.”'
  },
  2: {
    goal: 'Murid bertanya nama, memperkenalkan diri dan menulis huruf besar pada awal nama.',
    materials: 'Gambar lima watak, kad nama Ana, Ming, Jon dan Rani serta kertas kecil.',
    warm: 'Sebut “Point to Ana.” Kemudian minta murid mencari Ming, Jon dan Rani. Tunjuk satu watak tanpa menyebut nama dan tunggu jawapan kelas.',
    model: 'Tunjuk Mr Omar. Baca “I’m Mr Omar. What’s your name?” Tunjuk Ana dan jawab “I’m Ana.” Tulis Ana di papan dan bulatkan A. Bandingkan dengan huruf pertama dalam Ming.',
    pair: 'Setiap murid memilih kad watak. A menyapa dan bertanya “What’s your name?” B menjawab mengikut kad dan menyebut “Nice to meet you.” A membalas “Nice to meet you, too.” Tukar kad dan giliran. Ulang dengan nama panggilan sendiri.',
    check: 'Semua pasangan bersoal jawab serentak. Dengar tiga pasangan secara bergilir. Minta semua murid menulis nama panggilan dan menggariskan huruf pertama. Semak penggunaan huruf besar.',
    support: 'Mulakan dengan dua kad sahaja. Tunjuk nama pada kad pilihan dan beri masa untuk murid melengkapkan “I’m …” sebelum mencuba ayat penuh.',
    extend: 'Tutup kad. Minta murid menyapa rakan dengan namanya, contohnya “Hi, Rani! I’m Ana.”',
    key: 'Dari kiri ke kanan ialah Mr Omar, Ana, Ming, Jon dan Rani. Huruf awal nama empat murid ialah A, M, J dan R. Dalam permainan, terima nama pada kad atau nama panggilan murid.'
  },
  3: {
    goal: 'Murid menyebut nombor satu hingga sepuluh dan merekod bilangan yang tepat bagi sekurang-kurangnya empat daripada lima kumpulan objek.',
    materials: 'Halaman 3, sehelai kertas untuk menutup petak ungu, pensel dan sepuluh penutup botol.',
    warm: 'Tunjuk kucing satu demi satu. Kira “one” hingga “five” pada dahan atas. Angkat satu lagi jari untuk menyambung “six” hingga “ten” pada dahan bawah.',
    model: 'Tutup petak contoh berwarna ungu dalam gambar bawah. Tanya “How many clocks?” Imbas dari kiri ke kanan dan tunjuk jam. Letakkan satu penutup botol, sebut “One clock.” Kemudian tulis 1 di sebelah lukisan jam pada kertas.',
    pair: 'A mencari semua pensel sambil menunjuk satu demi satu. B mengalihkan satu penutup botol bagi setiap pensel dan menyebut jumlahnya. Catat angka. Kosongkan kiraan dan tukar peranan untuk buku, papan putih dan beg.',
    check: 'Buka petak ungu. Murid memadankan lima angka dengan gambar mengikut turutan. Semak setiap padanan dan tanya “How many school bags?” Minta mereka menunjukkan bukti dalam gambar.',
    support: 'Mulakan dengan jam dan beg. Tutup bahagian yang sudah dikira dengan kertas supaya objek yang sama tidak dikira dua kali.',
    extend: 'Tanya “Which two groups have seven?” Murid menunjuk kedua-dua kumpulan dan menyebut “Seven pencils and seven books.”',
    key: 'Dahan atas ada 5 ekor kucing dan kedua-dua dahan ada 10. Jawapan gambar bawah mengikut petak dari atas ialah 7 pensel, 7 buku, 1 jam, 10 papan putih dan 3 beg sekolah. Abaikan ikon contoh dalam petak ungu.'
  },
  4: {
    goal: 'Murid bertanya umur rakan, memberi jawapan dengan “I’m …” dan menulis umur dalam satu ayat.',
    materials: 'Gambar taman permainan, kad angka 6 dan 7, kertas dan pensel.',
    warm: 'Tunjuk Ming dan Rani di atas buaian. Sebut “Show me six.” Kemudian “Show me seven.” Murid menunjukkan bilangan jari yang diminta.',
    model: 'Pegang kad 6 ketika menjadi Ming. Sebut “I’m six. How old are you, Rani?” Beralih ke sebelah lain dan angkat kad 7. Jawab “I’m seven, Ming.” Tulis “I’m seven.” dan tunjuk tempat menulis umur.',
    pair: 'Seorang memegang kad Ming dan seorang lagi kad Rani. Lakonkan dialog dan tukar watak. Kemudian minta murid bertanya “What’s your name?” diikuti “How old are you?” Rakan memberikan dua jawapan berasingan.',
    check: 'Minta setiap murid melengkapkan “I’m ___.” pada kertas. Tanya “How old are you?” Semak sama ada umur yang disebut sepadan dengan umur yang ditulis. Dengar juga murid bertanya umur rakan.',
    support: 'Bezakan soalan dengan dua isyarat. Tunjuk tanda nama apabila bertanya nama dan angkat jari apabila bertanya umur. Terima angka dahulu sebelum menulis perkataan.',
    extend: 'Minta murid bertanya kedua-dua soalan tanpa melihat buku. Rakan menjawab dengan dua ayat, contohnya “I’m Rani. I’m seven.”',
    key: 'Ming berumur enam tahun dan Rani tujuh tahun. Kedua-duanya bermain buaian. Terima umur sendiri atau umur watak yang dipilih dalam latihan menulis.'
  },
  5: {
    goal: 'Murid mengenal pasti sekurang-kurangnya tiga daripada empat warna dan menyatakan warna kegemaran dengan “I like …”',
    materials: 'Kad merah, putih, biru dan kuning serta satu objek kelas bagi setiap warna.',
    warm: 'Bentangkan empat kad. Sebut “Show me blue.” Murid menunjuk kad yang betul. Ulang dengan red, white dan yellow dalam urutan berbeza.',
    model: 'Ikut hujung belon kata Rani ke gambar budak perempuan itu. Baca “I like red.” Minta murid mencari kad merah. Ulang untuk tiga watak lain. Pegang kad pilihan sendiri dan tanya “I like blue. What about you?”',
    pair: 'Main I Spy. A memilih objek yang boleh dilihat oleh kedua-duanya dan berkata “I spy something yellow.” B menunjuk objek kuning dan meneka “Is it this?” A menjawab “Yes” atau “Try again.” Tukar peranan dan warna.',
    check: 'Sebut empat warna tanpa mengangkat kad. Kira padanan yang tepat. Minta pasangan bertanya “What colour do you like?” dan dengar sama ada rakan menjawab dengan “I like …”',
    support: 'Berikan dua pilihan dahulu, misalnya “Red or blue?” Murid memilih kad, menyebut warna dan mengulang ayat lengkap selepas guru.',
    extend: 'Minta murid menyebut warna kegemaran sendiri dan mengajukan “What about you?” kepada pasangan yang baharu.',
    key: 'Rani suka merah, Ming putih, Ana biru dan Jon kuning. Dalam I Spy, guru meminta murid mencari sesuatu yang berwarna kuning. Terima mana-mana objek kuning yang dapat ditunjukkan.'
  },
  6: {
    goal: 'Murid menyebut nama huruf besar mengikut urutan dan mengenal pasti sekurang-kurangnya empat daripada lima huruf yang disebut secara rawak.',
    materials: 'Carta abjad pada halaman 6, kad A, G, M, T dan Z serta kad kosong.',
    warm: 'Tunjuk A pada carta. Minta murid mencari huruf pertama bagi Ana, Ming, Jon dan Rani. Sebut nama huruf bersama-sama.',
    model: 'Tunjuk huruf sambil menyanyikan lagu pada halaman 6. Berhenti selepas G, N, U dan Z. Murid mengulang satu kumpulan pada satu masa. Ikut arahan menyentuh kepala pada akhir lagu.',
    pair: 'A menunjuk satu huruf pada carta dan B menyebut namanya. Tukar peranan selepas tiga huruf. Kemudian tutup satu huruf dengan kad kosong. B menyebut huruf yang hilang sebelum A membuka kad.',
    check: 'Sebut M, A, Z, G dan T secara berasingan. Murid menunjuk setiap huruf pada carta. Catat bilangan tepat daripada lima, kemudian minta mereka menyambung “X, Y, …”',
    support: 'Hadkan carian kepada A hingga G. Nyanyi perlahan sambil menggerakkan jari satu huruf bagi setiap sebutan. Buka bahagian seterusnya apabila murid sudah yakin.',
    extend: 'Minta murid mencari huruf yang menyambung kumpulan lagu. Cuba “G, …”, “N, …” dan “U, …” tanpa menyanyi dari awal.',
    key: 'Nama bermula dengan A, M, J dan R. Kumpulan lagu ialah A–G, H–N, O–U dan V–Z. Selepas G ialah H, selepas N ialah O dan selepas U ialah V. Urutan terakhir ialah X, Y, Z.'
  },
  7: {
    goal: 'Murid menentukan huruf kecil sebelum dan selepas huruf sasaran bagi sekurang-kurangnya tiga daripada empat soalan.',
    materials: 'Carta huruf kecil halaman 7, jalur a b c, jalur r s t dan dua kad anak panah.',
    warm: 'Tunjuk A, B dan C pada halaman 6. Sebut “Find small a.” Murid mencari a pada halaman 7. Ulang untuk b dan c.',
    model: 'Letak jari pada b. Tanya “What’s after b?” Gerakkan jari satu tempat ke kanan dan sebut “c”. Letak jari pada s. Tanya “What’s before s?” Gerakkan jari satu tempat ke kiri dan sebut “r”.',
    pair: 'A menunjuk e lalu bertanya “What’s before e?” B menjawab “d” sambil menunjuk. Tukar peranan dan cuba “What’s after h?” Beri setiap murid dua giliran lagi untuk memilih huruf di tengah baris.',
    check: 'Minta murid menulis empat jawapan mengikut urutan. Tanya “What’s after b?” diikuti “What’s before s?” Kemudian tanya “What’s before p?” dan “What’s after u?” Semak sama ada murid menggunakan huruf kecil.',
    support: 'Gunakan jalur tiga huruf. Tutup huruf di sebelah yang tidak diperlukan dan tunjuk anak panah. Sebut semula tiga huruf sebelum menjawab.',
    extend: 'Cuba soalan merentas baris. Tanya “What’s after f?” dan “What’s before r?” Bantu murid mengikut urutan dari hujung satu baris ke awal baris seterusnya.',
    key: 'Contoh buku ialah c selepas b dan r sebelum s. Latihan pasangan ialah d dan i. Jawapan semakan ialah c, r, o dan v. Bagi soalan merentas baris, g selepas f dan q sebelum r.'
  },
  8: {
    goal: 'Murid mengisi tiga butiran pada kad dan memperkenalkan diri dengan menyatakan nama, umur dan warna kegemaran.',
    materials: 'Kad kosong atau kertas dilipat tiga, pensel, pensel warna dan contoh Jon pada halaman 8.',
    warm: 'Tutup teks di sebelah Jon. Tunjuk tanda namanya dan tanya “Who is this?” Buka teks. Minta murid mencari perkataan yang menyatakan umur dan warna.',
    model: 'Lukis tiga ruang di papan. Tulis Jon, seven dan yellow sambil menunjuk baris yang sepadan dalam buku. Baca semula sebagai Jon, “Hello, friends! I’m Jon. I’m seven. I like yellow.”',
    pair: 'Murid menulis nama panggilan, umur dan perkataan warna pada tiga baris kad sendiri. A memperkenalkan diri. B menunjuk baris yang didengar dan memberi isyarat jika ada butiran yang tertinggal. Tukar peranan.',
    check: 'Minta murid menunjukkan kad dan menyebut tiga ayat pendek. Semak huruf besar pada awal nama, ketiga-tiga butiran bertulis dan padanan antara kad dengan ayat lisan.',
    support: 'Beri pilihan nama watak, angka dan kad warna untuk disalin. Murid boleh menunjuk satu baris pada satu masa sambil melengkapkan “I’m …”, “I’m …” dan “I like …”',
    extend: 'Murid membalikkan kad dan memperkenalkan diri daripada ingatan. Rakan bertanya satu soalan tentang nama, umur atau warna untuk menyemak semula.',
    key: 'Contoh Jon mengandungi Jon, seven dan yellow. Untuk kad sendiri, terima butiran pilihan murid yang sepadan dengan perkenalan mereka. Nama panggilan sudah memadai.'
  },
  9: {
    goal: 'Murid memadankan sekurang-kurangnya tiga daripada empat bunyi awal dengan huruf s, a, t dan p serta membaca satu ayat bergambar dengan bimbingan.',
    materials: 'Kad huruf s, a, t dan p, empat gambar pada halaman 9 dan sebatang pen.',
    warm: 'Tunjuk matahari, epal, guru dan pen. Sebut “sun, apple, teacher, pen” sambil murid menunjuk gambar yang sepadan. Ulang dalam urutan lain.',
    model: 'Contohkan bunyi awal /s/ dalam sun, /æ/ dalam apple, /t/ dalam teacher dan /p/ dalam pen. Panjangkan /s/ sedikit. Sebut /t/ dan /p/ dengan pendek tanpa menambah bunyi vokal. Minta murid mengulang.',
    pair: 'A menyebut sit, ant, tall atau pink. B mengangkat kad huruf awal dan menyebut satu lagi perkataan daripada kumpulan yang sama. Tukar giliran. Baca empat ayat bergambar secara bergilir dan tunjuk huruf berwarna merah.',
    check: 'Tanpa menunjukkan perkataan, sebut “paper, see, two, apple” satu demi satu. Murid menyusun kad mengikut bunyi yang didengar. Setiap murid memilih satu gambar dan membaca ayatnya kepada rakan.',
    support: 'Mulakan dengan s dan p sahaja. Sebut “sun” atau “pen” sambil menunjuk gambar. Selepas dua padanan tepat, tambah a dan t satu demi satu.',
    extend: 'Minta murid mencari dua perkataan yang bermula dengan huruf p dalam ayat Ming. Cuba sebut kedua-duanya dan cari benda sewarna di kelas.',
    key: 'Urutan kad semakan ialah p, s, t, a. Pasangan dalam gambar ialah Jon dan sun, Ana dan apple, Rani dan teachers, Ming dan purple pen. Perkataan arm bermula dengan huruf a tetapi bunyi awalnya berbeza daripada /æ/ dalam ant dan apple.'
  }
};
const u1PaperKeys = {
  1: [
    'Matahari — Good morning! Bulan — Good night!',
    'Dari atas, padankan dengan “Good morning, Mr Omar!”, “I am fine. Thank you.” dan “Nice to meet you, too.”',
    'Surih dua kali dan salin Hi, Hello, morning. Semak huruf besar H bagi dua sapaan.',
    '“Hi! How are you?” — “I am fine. Thank you.” Kedua-dua murid mengambil giliran.'
  ],
  2: [
    'Dari kiri ke kanan ialah Ana, Ming, Jon dan Rani.',
    'Huruf yang hilang mengikut urutan ialah A, M, J dan R.',
    'Ana, Ming, Jon, Rani. Semak huruf besar pada awal setiap nama.',
    'Contoh jawapan ialah “I’m Ana. Nice to meet you.” Terima nama panggilan murid.'
  ],
  3: [
    'Dari atas ke bawah ialah 7 pensel, 7 buku, 1 jam, 10 papan putih dan 3 beg sekolah.',
    'Isikan 2, 4, 7 dan 9 dari kiri ke kanan.',
    'Surih dan salin one, three, seven.',
    '“How many school bags?” — “I can see three school bags.” Terima 3 atau three dalam ruang kosong.'
  ],
  4: [
    'Ming is six. Rani is seven.',
    'Contohnya, “I’m seven years old.” Semak bahawa tujuh lilin dilukis jika umur yang ditulis ialah tujuh.',
    'Surih, salin dan sebut six, seven, old.',
    'Contohnya, “I’m Rani. I’m seven years old.” Terima nama panggilan dan umur yang diberi oleh rakan.'
  ],
  5: [
    'Rani merah, Ming putih, Ana biru dan Jon kuning. Biarkan bulatan putih tanpa warna.',
    'Contoh lukisan mengikut urutan ialah pensel merah, buku kuning dan beg biru. Terima objek kelas yang sepadan warnanya.',
    'Surih dan salin red, white, blue, yellow.',
    'Contohnya, “I like blue. What about you?” Terima warna pilihan murid.'
  ],
  6: [
    'Baris 1 diisi dengan D. Baris 2 diisi dengan I dan M. Baris 3 diisi dengan R. Baris 4 diisi dengan W dan Z.',
    'Sebut nama huruf dua kali bagi setiap baris. Cadangan jawapan ialah 1 D, 2 M, 3 Z. Semak mengikut huruf yang guru sebut.',
    'Surih dan tulis A, B, D, G, J, M, S, T, X, Z dalam huruf besar.',
    'Warnakan A merah, B kuning, G biru dan Z merah jambu. Tunjuk dan sebut nama setiap huruf.'
  ],
  7: [
    'Baris atas ialah c, r, o. Baris bawah ialah o, v, x.',
    'Pasangan yang betul ialah B dengan b, G dengan g, R dengan r dan T dengan t.',
    'Surih dan tulis b, d, g, p, q, r, s, t, y, z dalam huruf kecil.',
    'Selepas b ialah c. Sebelum s ialah r. Minta murid menulis dan menyebut kedua-dua huruf.'
  ],
  8: [
    'Bulatkan Jon, seven dan yellow.',
    'Surih dan salin name, age, colour.',
    'Lukis potret diri. Contoh kad ialah “My name is Ana. I’m seven years old. I like blue.” Terima butiran pilihan murid.',
    'Tandakan nama, umur dan warna selepas murid menyebut setiap butiran pada kad kepada rakan.'
  ],
  9: [
    'Dari kiri ke kanan, bulatkan s bagi sun, a bagi apple, t bagi teacher dan p bagi pen.',
    'Kumpulan s — sit, see. Kumpulan a — ant, arm. Kumpulan t — tall, two. Kumpulan p — pink, pen.',
    'Surih dan salin sun, ant, talk, pen. Sebut bunyi awal /s/, /æ/, /t/ dan /p/ mengikut urutan.',
    'Gariskan kedua-dua perkataan purple dan pen dalam ayat “Ming has a purple pen.”'
  ]
};
