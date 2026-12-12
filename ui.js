'use strict';
const RivalUI=(()=>{
 function rankings(players,scores){return players.filter(Boolean).map(p=>({id:p.id,name:p.look?.name||'Rival',kills:scores[p.id]||0,deaths:p.deaths||0,team:p.team})).sort((a,b)=>b.kills-a.kills||a.deaths-b.deaths||a.id-b.id);}
 function feedEntry(e,players){const name=id=>players[id]?.look?.name||'Rival '+(id+1);return {id:e.id,text:e.owner>=0&&e.owner!==e.target?name(e.owner)+'  ›  '+name(e.target):name(e.target)+' was knocked out',target:e.target,owner:e.owner};}
 function timeLabel(t){const n=Math.max(0,Math.ceil(t||0));return Math.floor(n/60)+':'+String(n%60).padStart(2,'0');}
 function ratio(k,d){return (k/Math.max(1,d)).toFixed(2);}
 return {rankings,feedEntry,timeLabel,ratio};
})();if(typeof module!=='undefined')module.exports=RivalUI;
