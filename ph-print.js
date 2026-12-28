'use strict';
/* Offline partner cards. Keep the same spelling groups and A/B positions as the screen. */
window.PHPrint=(()=>{
 const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const pad=n=>String(n).padStart(2,'0');
 const credit='<a class="pcCredit" href="https://asnowwe.github.io/my-english-buddy-year-1/ph-licence.txt">Adapted Noto Emoji · © Google · Apache 2.0</a>';
 const ref=i=>'https://asnowwe.github.io/my-english-buddy-year-1/?demo=1#phonics/clip/'+i;
 function label(i){
  const {deckUnit}=window.PHData,unit=deckUnit[i];
  return unit?'Unit '+unit+' · '+'ABCDEFGHIJKLMNOPQRSTUVWXYZ'[i-deckUnit.indexOf(unit)]:'Starter'
 }
 function brand(text,tag){
  return '<div class="pcBrand"><div><img alt="" src="art/logo.svg"><strong>My English Buddy Year 1</strong><span>Phonics</span></div><b>'+text+'</b><span>'+tag+'</span></div>'
 }
 const dot='<i></i>';
 const arrow='<svg viewBox="0 0 100 16" aria-hidden="true"><path d="M3 8H96M88 2L97 8L88 14" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
 function strip(w,no,i){
  const {words,pair}=window.PHData, {parts,breakAt}=words[w];
  const word=parts.join(''),k=(breakAt>0&&breakAt<parts.length)?breakAt:1;
  const unit=parts.reduce((n,s)=>n+Math.max(1,s.length*.84),0);
  const letters=Math.min(30,Math.floor(136/Math.max(word.length,1)));
  const cells=parts.map(s=>'<div style="flex:'+Math.max(1,s.length*.84)+'">'+escape(s)+dot+'</div>').join('');
  const pics=pair(w).map((id,n)=>'<div class="pcChoice"><div class="pcArt">'+window.PHPic(id)+'</div><b>'+'AB'[n]+'</b></div>').join('');
  return '<div class="pcStrip pcStrip'+i+'" style="--pcType:'+Math.min(31,Math.floor(117/unit))+'pt;--pcWord:'+letters+'pt">'+
   '<span class="pcIndex">'+pad(no)+'</span><span class="pcWater">© Mr. Asnawi Romly</span>'+
   '<div class="pcPanel"><div class="pcBoxes">'+cells+'</div></div>'+
   '<div class="pcPanel"><div class="pcBoxes pcChunk"><span>'+escape(parts.slice(0,k).join(''))+dot+'</span>'+(parts.length>1?'<span>'+escape(parts.slice(k).join(''))+dot+'</span>':'')+'</div></div>'+
   '<div class="pcPanel"><div class="pcBoxes pcWhole">'+escape(word)+dot+arrow+'</div></div>'+pics+'</div>'
 }
 function sheet(i){
  const {decks,sets,deckUnit}=window.PHData,unit=deckUnit[i];
  const focus=unit?sets[unit-1].focus:['a'];
  return '<article class="pcSheet">'+brand('<a href="'+ref(i)+'">'+label(i)+'</a>','Sheet '+pad(i+1))+
   '<div class="pcTitle"><h1>Blend and clip</h1><div class="pcFocus">'+(unit?'Unit focus':'Short vowel')+focus.map(s=>'<b>'+escape(s)+'</b>').join('')+'</div></div>'+
   '<div class="pcSteps"><div><b>1</b>Tap and say.</div><div><b>2</b>Blend.</div><div><b>3</b>Read.</div><div><b>4</b>Clip the picture.</div></div>'+
   '<div class="pcDeck">'+decks[i].map((w,j)=>strip(w,4*i+j+1,j)).join('')+'</div>'+
   '<div class="pcFoot"><span>Cut on the dotted lines. Clip or point.</span>'+credit+'<b>© Mr. Asnawi Romly</b></div></article>'
 }
 function key(start){
  const {decks,pair}=window.PHData;
  const last=Math.min(start+12,decks.length),rows=decks.slice(start,last).map((ws,j)=>{
   let i=j+start;
   return '<tr><th><a href="'+ref(i)+'">'+pad(i+1)+'&nbsp; '+label(i)+'</a></th>'+ws.map((w,m)=>'<td><div><small>'+pad(i*4+m+1)+'</small><strong>'+escape(w)+'</strong><b>'+'AB'[pair(w).indexOf(w)]+'</b></div></td>').join('')+'</tr>'
  });
  const tip=start===0?[
   ['Model one card','Cover both pictures. Tap h, a and t. Say their sounds. Blend h with at, then slide your finger under hat. Reveal the pictures and clip the hat.'],
   ['If a pupil guesses','Cover the pictures again. Change the first sound from h to m. Keep the ending at. Ask the pupil to read mat before choosing a picture.']
  ]:[
   ['Keep each spelling together','Point to the whole spelling on each tile. In light, keep igh together. Compare book and moon. The letters oo can sound different.'],
   ['Listen for the difference','Say three and this. Feel the throat vibrate at the start of this. Practise one word at a time, then swap roles.']
  ];
  return '<article class="pcSheet pcGuide">'+brand('Teacher key','Sheets '+pad(start+1)+'–'+pad(last))+
   '<h1>Blend and clip</h1><p>Use the number on each strip to find its answer. <b>A</b> is the left picture. <b>B</b> is the right picture. Select a sheet name to open its class demo. Print the cards in colour for the word red on sheet 08.</p>'+
   '<table><thead><tr><th>Sheet</th><th>First card</th><th>Second card</th><th>Third card</th><th>Fourth card</th></tr></thead><tbody>'+rows.join('')+'</tbody></table>'+
   '<div class="pcTeaching">'+tip.map(([h,t])=>'<div><h2>'+h+'</h2><p>'+t+'</p></div>').join('')+'</div>'+
   '<p class="pcAssess"><b>Check independently</b> &nbsp; Show four cards in a new order. Ask each pupil to read the words without pictures, then clip the matching pictures. Revisit any missed cards.</p><div class="pcRecord"><span>Pupil &nbsp;<i></i></span><span>Read &nbsp;<i></i> / 4</span><span>Matched &nbsp;<i></i> / 4</span><span>Try again &nbsp;<i></i></span></div>'+
   '<div class="pcFoot"><span>Teacher copy &nbsp; / &nbsp; Cards '+pad(4*start+1)+'–'+pad(last*4)+'</span>'+credit+'<b>© Mr. Asnawi Romly</b></div></article>'
 }
 const wrap=body=>'<div id="phPrint" lang="en">'+body+'</div>';
 return {
  html:i=>wrap(sheet(Number(i))),
  all:()=>{
   const {decks}=window.PHData;
   let body=decks.map((_,i)=>sheet(i)).join('');
   for(let i=0;i<decks.length;i+=12)body+=key(i);
   return wrap(body)
  }
 }
})();
