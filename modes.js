'use strict';
const RivalModes=(()=>{
const names={ffa:'FREE FOR ALL',team:'TEAM DEATHMATCH',survival:'SURVIVAL',ctf:'CAPTURE THE FLAG'};
const normalize=(id,transport)=>Object.hasOwn(names,id)&&(id!=='survival'||transport==='bot')?id:'ffa';
const team=(id,mode)=>mode==='survival'?(id===0?0:1):mode==='team'||mode==='ctf'?id%2:-1;
const enemy=(a,b,mode)=>a!==b&&(mode==='ffa'||team(a,mode)!==team(b,mode));
const totals=(scores,mode)=>scores.reduce((a,v,i)=>{const t=team(i,mode);if(t>=0)a[t]+=v||0;return a;},[0,0]);
const flags=()=>[{team:0,x:90,y:850,baseX:90,baseY:850,carrier:null,returnIn:0},{team:1,x:3210,y:850,baseX:3210,baseY:850,carrier:null,returnIn:0}];
function home(f){f.x=f.baseX;f.y=f.baseY;f.carrier=null;f.returnIn=0;}
function tickFlags(fs,players,points,dt){
 for(const f of fs){
  if(f.carrier!==null){const p=players[f.carrier];if(!p||p.down){f.carrier=null;f.returnIn=12;}else{f.x=p.x;f.y=p.y;}}
  else if(f.returnIn>0){f.returnIn=Math.max(0,f.returnIn-dt);if(!f.returnIn)home(f);}
  if(f.carrier===null)for(const p of players){if(!p||p.down||Math.hypot(p.x-f.x,p.y-f.y)>45)continue;if(p.team===f.team){if(f.returnIn>0)home(f);}else{f.carrier=p.id;f.returnIn=0;break;}}
 }
 for(const f of fs){if(f.carrier===null)continue;const p=players[f.carrier],own=fs[p.team];if(own.carrier===null&&own.returnIn===0&&Math.hypot(p.x-own.baseX,p.y-own.baseY)<55){points[p.team]++;home(f);}}
}
return {names,normalize,team,enemy,totals,flags,tickFlags};
})();if(typeof module!=='undefined')module.exports=RivalModes;
