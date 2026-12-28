'use strict';
window.PHData=(()=>{
 const marks=['s a t p','i n m d','g o c k ck','ck e u r','h b f ff l ll ss','j v w x','y z zz qu','ch sh th ng','ai ee igh oa oo','ar or ur ow oi'];
 const pages=[9,13,25,40,47,58,69,81,91,103];
 const deckUnit=[0,1,1,2,2,3,3,4,4,5,5,5,6,6,7,7,8,8,9,9,9,10,10,10];
 const decks=`hat cab lab mat
sun sit ant cat
tap ten pen tag
bin pin net hen
map man dog bed
goat log box pot
cap key sock duck
rock lock egg red
cup bus run rat
hat hand bag bat
fish puff leg bell
hill kiss fox grass
jam jar van vest
web wet six fox
yes yarn zip zebra
buzz fizz queen quilt
chip chick ship shell
three this ring wing
rain tail feet bee
night light boat moon
road book tree train
car star fork corn
surf bird cow crown
oil coin shark down`.trim().split('\n').map(a=>a.split(' '));
 const soundMap={c:'k',ck:'k',ff:'f',ss:'s',ll:'l',zz:'z',ey:'ee',ir:'ur',ay:'ai',oy:'oi',ou:'ow',ie:'igh',ea:'ee',ph:'f',bb:'b',dd:'d',mm:'m',nn:'n',pp:'p',tt:'t',gg:'g',rr:'r'};
 const groups='igh ck ff ss ll zz ch sh th ng ai ee oa oo ar or ur ow oi qu ir ey ay oy ou ie ea ph bb dd mm nn pp tt gg rr'.split(' ');
 const alt={grass:{2:'ar'},glass:{2:'ar'},this:{0:'dh'},that:{0:'dh'},them:{0:'dh'},then:{0:'dh'},with:{2:'dh'},book:{1:'book'},look:{1:'book'},good:{1:'book'},foot:{1:'book'},cook:{1:'book'},wood:{1:'book'},wool:{1:'book'},took:{1:'book'},hook:{1:'book'},hood:{1:'book'},shook:{1:'book'},his:{2:'z'},is:{1:'z'},has:{2:'z'},as:{1:'z'},of:{1:'v'},zebra:{1:'e',4:'schwa'},holidays:{3:'i',6:'z'},days:{2:'z'},kids:{3:'z'},dogs:{3:'z'},hats:{3:'s'},hands:{4:'z'},legs:{3:'z'},eggs:{2:'z'},sees:{2:'z'},teeth:{2:'th'},tooth:{2:'th'}};
 const forced={holidays:'h o l i d ay s',zebra:'z e b r a',this:'th i s',yes:'y e s',key:'k ey',dress:'d r e ss',queen:'qu ee n',quilt:'qu i l t',six:'s i x',green:'g r ee n',three:'th r ee',thin:'th i n',red:'r e d',star:'s t ar',down:'d ow n',tree:'t r ee',farm:'f ar m',too:'t oo'};
 function map(word,bm='',pair=''){
  let parts=[];
  if(forced[word])parts=forced[word].split(' ');
  else for(let i=0;i<word.length;){const chunk=groups.find(k=>word.startsWith(k,i))||word[i];parts.push(chunk);i+=chunk.length}
  const sounds=parts.map((k,i)=>alt[word]?.[i]||soundMap[k]||k);
  const first=sounds.findIndex(k=>'a e i o u ai ee igh oa oo book ar or ur ow oi schwa'.split(' ').includes(k));
  return {word,parts,sounds,bm,pair,breakAt:word==='zebra'?2:word==='holidays'?3:Math.min(Math.max(1,first),parts.length-1)}
 }
 const words=Object.create(null);
 const raw=`hat|run|topi
cab|cat|teksi
lab|tag|makmal
mat|jam|alas meja
sun|sock|matahari
sit|run|duduk
ant|bat|semut
cat|cap|kucing
tap|cap|paip air
ten|six|sepuluh
pen|hen|pen
pin|pen|pin
bin|pen|tong sampah
log|leg|batang kayu
net|bed|jaring
hen|pen|ayam betina
map|mat|peta
man|map|lelaki
dog|duck|anjing
bed|bell|katil
goat|boat|kambing
leg|egg|kaki
box|fox|kotak
pot|hat|periuk
cap|cat|topi berlidah
key|car|kunci
sock|lock|stoking
duck|dog|itik
rock|sock|batu
lock|clock|mangga kunci
egg|leg|telur
red|sun|merah
cup|cap|cawan
bus|bin|bas
run|sit|berlari
rat|cat|tikus
hand|hat|tangan
bag|bat|beg
bat|bag|kelawar
fish|ship|ikan
puff|hill|hembus
bell|bed|loceng
hill|bell|bukit
kiss|fish|ciuman
fox|box|rubah
grass|glass|rumput
jam|hat|jem
jar|car|balang
van|web|van
vest|net|jaket keselamatan
web|vest|sarang labah-labah
wet|red|basah
six|ten|enam
yes|run|ya
yarn|zebra|benang bulu
zip|bag|zip
zebra|yarn|kuda belang
buzz|fizz|dengung
fizz|buzz|buih minuman
queen|wing|permaisuri
quilt|bed|selimut
chip|ship|kentang goreng
chick|hen|anak ayam
ship|chip|kapal
shell|bell|cangkerang
three|six|tiga
this|three|ini
ring|wing|cincin
wing|ring|sayap
rain|train|hujan
tail|feet|ekor
feet|wing|kaki
bee|tree|lebah
night|sun|malam
light|moon|lampu
boat|goat|bot
moon|sun|bulan
road|boat|jalan
book|moon|buku
tree|bee|pokok
train|rain|kereta api
car|star|kereta
star|car|bintang
fork|corn|garpu
corn|coin|jagung
surf|ship|meluncur ombak
bird|bee|burung
cow|crown|lembu
crown|cow|mahkota
oil|coin|minyak
coin|corn|syiling
shark|star|jerung
down|crown|ke bawah
tag|lab|tanda harga
clock|lock|jam
glass|grass|gelas
holidays|hat|cuti`;
 for(const row of raw.trim().split('\n')){
  const [word,pair,bm]=row.split('|');
  words[word]=map(word,bm,pair)
 }
 const sets=marks.map((f,i)=>{
  const choices=decks.filter((_,n)=>deckUnit[n]===i+1).flat();
  return {name:units[i].name,focus:f.split(' '),words:choices,page:pages[i],number:i+1}
 });
 const right=new Set('hat mat sun pen ant ten hen pig map dog goat pot key duck red lock rat bus hand bat puff bell hill grass jar van wet six yarn zip fizz quilt chick shell three wing tail feet light moon road train star corn bird crown coin down'.split(' '));
 function pair(w){return right.has(w)?[words[w].pair,w]:[w,words[w].pair]}
 return {sets,words,decks,deckUnit,pair,map}
})();
