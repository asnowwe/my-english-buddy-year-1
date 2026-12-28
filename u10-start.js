'use strict';
for(const [id,b] of Object.entries(seaBook10)){
 b.rounds=b.groups.flatMap(([name,...rounds])=>rounds.map(q=>[name,q]));
 const g=teach10[id];
 classBook[id]={title:b.title,skills:b.skills,names:['Words','Listen','Play','Trace','Talk','Textbook'],
  stepSkills:['LS','LR',+id===107?'LR':+id===104?'PS':'RS','W','LS',b.skills],
  trace:b.trace.split(' '),talk:[b.play,b.playBM],roles:b.roles,exit:g.exit,can:g.can};
 pages[id].class=['model','practice','game','trace','dialogue','textbook'].map(type=>({type}))
}
