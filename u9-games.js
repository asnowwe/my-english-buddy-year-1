'use strict';
// Tabletop tasks. Only the two chosen journeys and four faces are kept for partner talk.
function journeyGame9(n){
 const zone=cZone();
 zone.innerHTML='<section class="j9Game">'+cTitle(cb().play)+'<div class="j9Content"></div><div role="status" class="j9Note"></div></section>';
 const root=$('.j9Game',zone),body=$('.j9Content',root),msg=$('.j9Note',root);
 const key=(k,i,label,cl='',attr='')=>'<button type="button" data-j9="'+k+'" data-i="'+i+'" class="'+cl+'" '+attr+'>'+label+'</button>';
 const get=(k,i=0)=>$('[data-j9="'+k+'"][data-i="'+i+'"]',root);
 const photo=(crop,label='')=>cPhoto(crop,label,'','j9Image');
 const row=(s,cl='j9Row')=>'<div class="'+cl+'">'+s+'</div>';
 const title=t=>'<h3 tabindex="-1">'+t+'</h3>';
 const split=(pic,content)=>'<div class="j9Split"><div class="j9Panel">'+pic+'</div><div>'+content+'</div></div>';
 const next=(last=false)=>key('next',0,last?'I said it! Finish ✓':'I said it! Next →','j9Main');
 const say=(text,b,slow=false)=>speak(text,slow?.73:1,b);
 const note=(text,bm)=>{msg.innerHTML='<b>'+text+'</b>'+cm(bm)};
 let cue='',help=null,tap=null;
 const audio=(text,hint=null)=>{
  cue=text;help=hint;
  return row(key('listen',0,icon('sound')+'Listen','j9Sound')+key('slow',0,icon('slow')+'Slow','j9Sound')+(hint?key('hint',0,'Hint','j9Sound'):'')+cProgress())
 };
 const show=(html,num,total,focus=false)=>{
  body.innerHTML=html;msg.innerHTML='';
  if(focus&&!modal.open){
   const el=$('h3',body)||$('button',body);
   if(el)el.focus({preventScroll:true});
   if(body.getBoundingClientRect().top<header.offsetHeight)body.scrollIntoView({block:'start'})
  }
  cUpdateMeter(num,total)
 };
 const tip=(k,i,text,bm,b)=>{
  const target=get(k,i);
  if(target)target.classList.add('j9Hint');
  if(b)b.classList.add('j9Try');
  note((b?'Try again. ':'')+text,bm);
  say(text,get('slow'),true)
 };
 root.onclick=e=>{
  const b=e.target.closest('[data-j9]');
  if(!b||b.disabled||!root.isConnected||!root.contains(b)||cp()!==n||!classOn||step!==2)return;
  const k=b.dataset.j9,i=+b.dataset.i;
  if(k==='listen'||k==='slow'){say(cue,b,k==='slow');return}
  if(k==='hint'&&help){help();return}
  tap(k,i,b)
 };
 const feelings=['angry','sad','happy','scared','tired'];
 function face(i,x,y,r){
  const mouths=['M-9 9 Q0 -1 9 9','M-9 11 Q0 2 9 11','M-10 5 Q0 17 10 5','M-4 9 a4 6 0 1 0 8 0 a4 6 0 1 0 -8 0','M-5 9 Q0 8 5 9'];
  const brows=['M-14 -11 L-5 -7 M5 -7 L14 -11','M-14 -7 L-6 -11 M6 -11 L14 -7','','M-14 -9 Q-10 -14 -6 -11 M6 -11 Q10 -14 14 -9','M-13 -8 H-6 M6 -8 H13'];
  return '<g transform="translate('+x+' '+y+') scale('+r/24+')" stroke="#402c32" fill="none" stroke-width="2.6" stroke-linecap="round"><circle r="23" fill="#ffdf76" stroke="#eb9b31"/><path d="'+brows[i]+'"/>'+
   (i===4?'<path d="M-14 -2 Q-10 2 -6 -2 M6 -2 Q10 2 14 -2"/>':'<g fill="#402c32"><circle cx="-9" cy="-2" r="1.5"/><circle cx="9" cy="-2" r="1.5"/></g>')+
   '<path d="'+mouths[i]+'"/>'+(i===1?'<path d="M-12 1 q-7 10 0 9 q6 0 0 -9" stroke="none" fill="#449be8"/>':'')+'</g>'
 }
 const facePic=(i,w=54)=>'<svg width="'+w+'" height="'+w+'" aria-hidden="true" viewBox="0 0 52 52">'+face(i,26,26,24)+'</svg>';
 if(n===92){
  const rides=['car','train','bike','bus','motorbike','boat'];
  const photos=[[52,156,185,74,47],[52,162,232,82,53],[52,173,119,71,63],[52,337,125,104,56],[52,378,179,64,56],[52,361,238,77,44]];
  const pupils=[['Ana',[52,165,318,130,135]],['Jon',[52,303,319,121,134]],['Ming',[52,152,458,156,157]],['Rani',[52,312,467,91,147]]];
  const ask='How do you go to school?',reply=i=>'I go to school by '+rides[i]+'.';
  const picks=[];let round=0,chosen=-1;
  const hint=b=>tip('vehicle',round,reply(round),'Lihat gambar dan dengar lagi.',b);
  const card=(i,k)=>key(k,i,photo(photos[i])+'<span>'+rides[i]+'</span>','j9Vehicle');
  function render(focus=false){
   const known=round<4,paired='AB'[round%2],partner='BA'[round%2];
   const person=known?pupils[round][0]:'Pupil '+partner;
   const left=(known?photo(pupils[round][1],person):'')+title('Pupil '+paired+' · Ask')+key('ask',0,ask+icon('sound'))+
    '<p><b>'+person+' · Answer</b></p>'+row('<span>'+(chosen<0?'I go to school by ___.':reply(chosen))+'</span>','j9Slot');
   const right=chosen<0?cm(known?'Pilih kenderaan murid ini.':'Pilih mana-mana kenderaan. Boleh guna jawapan rekaan.')+
    row([3,0,5,2,1,4].map(i=>card(i,'vehicle')).join(''),'j9Six')+audio(known?reply(round):ask,known?()=>hint():null):
    photo(photos[chosen],rides[chosen])+audio(reply(chosen))+cm('Sebut ayat penuh dan tukar peranan.')+next(round===5);
   show(split(left,right),round,6,focus)
  }
  tap=(k,i,b)=>{
   if(k==='ask'){say(ask,b);return}
   if(k==='review'){say(reply(i),b);return}
   if(!active)return;
   if(k==='vehicle'&&chosen<0){
    if(round<4&&i!==round){hint(b);return}
    chosen=i;render(true);say(reply(i),get('listen'))
   }else if(k==='next'&&chosen>=0){
    if(round>=4)picks.push(chosen);
    round++;chosen=-1;
    if(round===6){
     session.rides9=picks.map(i=>rides[i]);
     show(title('Two more journeys')+row(picks.map((v,j)=>key('review',v,'<span>'+('BA'[j])+' · '+reply(v)+'</span>'+icon('sound'))).join(''))+audio(ask),6,6,true);return
    }
    render(true);say(ask,get('ask'))
   }
  };
  render();return
 }
 if(n===90){
  const story=[
   ['Let’s use the zebra crossing.','Choose a crossing.','Cari lintasan berjalur putih.',[51,48,163,231,124],'zebra crossing','bus stop'],
   ['Wait for the green light.','The light is red.','Tunggu lampu hijau.',[51,314,137,215,147],'wait','walk'],
   ['Stop! Look both ways, Ming!','Green light. A car!','Kereta masih di situ. Tunggu dan lihat kedua-dua arah.',[51,53,357,223,142],'stop and look','cross now'],
   ['Cross with an adult when it is clear.','Green light. The road is clear.','Selepas melihat dan mendengar, melintas bersama orang dewasa hanya apabila selamat.',[51,306,352,229,152],'walk with an adult','run alone'],
   ['Don’t play on the road.','Where can we play?','Pilih taman permainan.',[51,51,574,224,139],'playground','road']
  ];
  const track=()=>row(story.map((r,j)=>'<div class="j9Stop '+(j<turn||j===turn&&ready?'done':j===turn?'cur':'')+'">'+cPhoto(r[3],'','','j9Thumb')+'<i>'+(j<turn||j===turn&&ready?'✓':j+1)+'</i></div>').join(''),'j9Track');
  let turn=0,ready=false;
  const hint=b=>tip('answer',turn,story[turn][0],story[turn][2],b);
  function render(focus=false){
   const [line,prompt,bm,pic,word,other]=story[turn];
   const correct=key('answer',turn,word),incorrect=key('answer',turn+5,other);
   const board=cPhoto(pic,prompt,'','j9Scene')+
    '<p><b>Tabletop only · Stay seated.</b></p>'+cm('Latihan di meja sahaja. Di jalan sebenar, sentiasa bersama orang dewasa.');
   const task=ready?title(line)+cm(bm)+audio(line)+next(turn===4):
    title('Picture '+(turn+1)+' · '+prompt)+row([1,2].includes(turn)?incorrect+correct:correct+incorrect)+audio(line,()=>hint());
   show(track()+split(board,task),turn,5,focus)
  }
  tap=(k,i,b)=>{
   if(k==='review'){say(story[i][0],b);return}
   if(!active)return;
   if(k==='answer'&&!ready){
    if(i!==turn){hint(b);return}
    ready=true;render(true);say(story[i][0],get('listen'))
   }else if(k==='next'&&ready){
    turn++;ready=false;
    if(turn===5){show(track()+title('Tell the story')+row(story.map((r,j)=>key('review',j,(j+1)+' · '+r[0]+icon('sound'))).join(''))+cProgress(),5,5,true);return}
    render(true)
   }
  };
  render();return
 }
 if(n===97){
  const rows=[
   ['angry','count from one to ten','sleep',0,[54,655,538,64,94],[54,702,316,188,141],'Kira dengan jari.'],
   ['sad','run','talk to someone',1,[54,916,532,61,102],[54,923,135,186,133],'Cari seseorang untuk berbual.'],
   ['scared','jump','go to a safe place',1,[54,659,650,60,97],[54,921,315,191,143],'Cari tempat yang selamat.'],
   ['angry','stop and think','eat',0,[54,915,641,70,104],[54,703,133,186,134],'Berhenti sebentar dan fikir.']
  ];
  const numbers=['one','two','three','four','five','six','seven','eight','nine','ten'];
  const sentence=i=>'When I’m '+rows[i][0]+', I '+rows[i][rows[i][3]+1]+'.';
  let turn=0,ready=false,count=0;
  const hint=b=>tip('action',rows[turn][3],sentence(turn),rows[turn][6],b);
  const helpCount=b=>tip('count',count,numbers[count],'Cari nombor '+(count+1)+'.',b);
  function render(focus=false){
   const [feeling,a,b,answer,pic,scene,bm]=rows[turn],line=sentence(turn);
   const art=ready?cPhoto(scene,'Picture '+(turn+1),'','j9Scene'):cPhoto(pic,feeling,'','j9Character');
   const prompt=ready?title(line)+cm('Baca jawapan sebagai Sam.')+audio(line)+next():
    title('When I’m '+feeling+', I …')+row(key('action',0,'a · '+a)+key('action',1,'b · '+b))+audio(line,()=>hint());
   show(split(art+'<p><b>Sam · '+(turn+1)+' / 4</b></p>',prompt),turn,5,focus)
  }
  function countView(){
   const done=count===10;
   const buttons=numbers.map((s,j)=>key('count',j,String(j+1),j===count?'cur':'','aria-label="'+s+'" '+(j<count&&!done?'disabled':''))).join('');
   show(title('Count from one to ten.')+cm('Tekan nombor mengikut urutan dan sebut perlahan-lahan.')+row(buttons,'j9Count')+
    (done?'<p>You can ask a trusted adult for help.</p>'+cm('Kamu boleh meminta bantuan orang dewasa yang dipercayai.'):'')+
    audio('Count from one to ten.',done?null:()=>helpCount()),done?5:4,5,count===0);
   if(count<10)get('count',count).focus({preventScroll:true})
  }
  tap=(k,i,b)=>{
   if(k==='count'&&count===10){say(numbers[i],b);return}
   if(!active)return;
   if(k==='action'&&turn<4&&!ready){
    if(i!==rows[turn][3]){hint(b);return}
    ready=true;render(true);say(sentence(turn),get('listen'))
   }else if(k==='next'&&ready){
    turn++;ready=false;
    if(turn===4)countView();else render(true)
   }else if(k==='count'&&turn===4){
    if(i!==count){helpCount(b);return}
    count++;countView();say(numbers[i])
   }
  };
  render();return
 }
 if(n===96){
  const days=['Monday','Tuesday','Wednesday','Thursday'],colours=['green','red','yellow','blue'],dyes=['#76df95','#fd8681','#ffea68','#87cfff'];
  const instructions=['Draw lines.','Colour.','Write the days.','Draw faces.','Present.'];
  const names=['line','paint','day','face','present'];
  const faces=[];let lines=0,paint=0,labels=0,selected=-1,phase=0;
  const sentence=j=>'On '+days[j]+' I feel '+feelings[faces[j]]+'.';
  function plate(){
   const points=[[120,120],[240,120],[120,240],[240,240]],spot=[0,paint,labels,faces.length,selected][phase];
   const arcs=['M42 180A138 138 0 0 1 180 42','M180 42A138 138 0 0 1 318 180','M180 318A138 138 0 0 1 42 180','M318 180A138 138 0 0 1 180 318'];
   const angle=[-41,41,41,-41],slots=[[71,79],[289,79],[71,296],[289,296]];
   return '<svg viewBox="0 0 360 360" role="img" class="j9Plate" aria-label="Paper plate. '+days.slice(0,labels).map((d,j)=>d+' '+(feelings[faces[j]]||'')).join('. ')+
    '"><circle cx="180" cy="180" r="175" fill="#fff" stroke="#bed9ff" stroke-width="5"/><circle cx="180" cy="180" r="138" stroke="#abc2dc" stroke-width="2" fill="#fafcff"/>'+
    points.map(([x,y],j)=>{
     const [a,b]=slots[j];
     return '<path d="'+arcs[j]+'L180 180Z" fill="'+(j<paint?dyes[j]:'transparent')+'"/>'+
      (j<labels?'<text x="'+a+'" y="'+b+'" text-anchor="middle" font-size="17" fill="#183b67" font-weight="bold" transform="rotate('+angle[j]+' '+a+' '+b+')">'+days[j]+'</text>':'')+
      (j<faces.length?face(faces[j],x,y,46):lines===3?'<text x="'+x+'" y="'+(y+8)+'" text-anchor="middle" font-size="25" font-weight="bold" fill="#183b67">'+(j+1)+'</text>':'')+
      (phase>0&&spot===j?'<circle cx="'+x+'" cy="'+y+'" r="51" fill="none" stroke="#4932ac" stroke-dasharray="6 5" stroke-width="4"/>':'')
    }).join('')+
    ['M180 42V318','M42 180H318'].map((d,j)=>'<path d="'+d+'" stroke="#284564" stroke-width="4" '+((lines&(1<<j))?'':'opacity=".35" stroke-dasharray="6 7"')+'/>').join('')+'</svg>'
  }
  const hint=b=>{
   const i=phase===1?paint:labels;
   tip(names[phase],i,phase===1?colours[i]:days[i],'Lihat bahagian bernombor '+(i+1)+'.',b)
  };
  function render(focus=false){
   let text=instructions[phase],options='';
   if(phase===0){
    options=cm('Guna pembaris. Tekan kedua-dua garisan.')+row(['│ Down','─ Across'].map((s,j)=>key('line',j,s,'',lines&(1<<j)?'disabled':'')).join(''))
   }else if(phase===1||phase===2){
    const i=phase===1?paint:labels;
    text=(phase===1?colours:days)[i];
    options=title((i+1)+' · '+text)+cm(phase===1?'Cari warna ini. Ikut contoh dalam buku.':'Cari nama hari ini.')+
     row([2,0,3,1].map(j=>key(names[phase],j,phase===1?'<span class="j9Swatch" style="--swatch:'+dyes[j]+'"></span>'+colours[j]:days[j],'',j<i?'disabled':'')).join(''),'j9Days')
   }else if(phase===3){
    text=days[faces.length];
    options=title(text)+cm('Pilih satu wajah untuk hari ini. Boleh guna watak rekaan.')+row(feelings.map((f,j)=>key('face',j,facePic(j)+f,'j9Face')).join(''))
   }else{
    if(selected>=0)text=sentence(selected);
    options=cm('Pilih hari. Tunjukkan pinggan dan baca ayat kepada rakan.')+row(days.map((d,j)=>key('present',j,d,'','aria-pressed="'+(selected===j)+'"')).join(''),'j9Days')+
     (selected>=0?title(text):'')
   }
   const controls=audio(text,[1,2].includes(phase)?()=>hint():null)+(selected>=0?next(true):'');
   show(split(plate(),title((phase+1)+' · '+instructions[phase])+options+controls),phase,5,focus)
  }
  tap=(k,i,b)=>{
   if(k==='review'){say(sentence(i),b);return}
   if(!active)return;
   if(k==='next'&&phase===4&&selected>=0){
    session.plate9=faces.map(i=>feelings[i]);
    show(split(plate(),title('My Emotion Face')+row(days.map((d,j)=>key('review',j,sentence(j)+icon('sound'))).join(''))+cProgress()),5,5,true);return
   }
   if(k!==names[phase])return;
   let text=instructions[phase];
   if(phase===0){
    lines|=1<<i;if(lines===3)phase++
   }else if(phase===1){
    if(i!==paint){hint(b);return}
    text=colours[i];if(++paint===4)phase++
   }else if(phase===2){
    if(i!==labels){hint(b);return}
    text=days[i];if(++labels===4)phase++
   }else if(phase===3){
    faces.push(i);text=feelings[i];if(faces.length===4)phase++
   }else{
    selected=i;text=sentence(i)
   }
   render(true);say(text)
  };
  render()
 }
}
