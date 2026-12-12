'use strict';
const RivalNet=(()=>{
 function newer(seq,last){return Number.isSafeInteger(seq)&&seq>=0&&seq>last}
 function blend(a,b,t){return a+(b-a)*Math.max(0,Math.min(1,t))}
 function pose(previous,next,t){if(!previous||Math.hypot(previous.x-next.x,previous.y-next.y)>180)return {...next};return {...next,x:blend(previous.x,next.x,t),y:blend(previous.y,next.y,t),tilt:blend(previous.tilt||0,next.tilt||0,t)}}
 function quality(age,rtt){return age>5000?'Disconnected':age>1500?'Reconnecting':rtt==null?'Measuring':rtt<100?'Good':rtt<220?'Fair':'Poor'}
 function fresh(age){return age<=400}
 function validRoster(rows){if(!Array.isArray(rows)||rows.length<1||rows.length>6)return false;const ids=new Set();for(const p of rows){if(!p||!Number.isInteger(p.id)||p.id<0||p.id>5||ids.has(p.id)||typeof p.name!=='string'||Array.from(p.name).length>16||typeof p.ready!=='boolean'||(p.team!==0&&p.team!==1))return false;ids.add(p.id);}return ids.has(0);}
 function validState(m){
  if(!m||!Number.isSafeInteger(m.match)||m.match<0||!Number.isInteger(m.slot)||m.slot<1||m.slot>5||!Number.isFinite(m.time)||m.time<0||m.time>180||!Array.isArray(m.players)||m.players.length>6||!Array.isArray(m.score)||m.score.length!==6||!m.score.every(v=>Number.isSafeInteger(v)&&v>=0))return false;
  if(!m.players.every((p,i)=>p===null||p&&p.id===i&&[p.x,p.y,p.vx,p.vy,p.hp,p.fuel,p.respawn].every(Number.isFinite)&&p.x>=-100&&p.x<=3400&&p.y>=-100&&p.y<=1000&&p.hp>=0&&p.hp<=160&&p.fuel>=0&&p.fuel<=100&&p.look&&typeof p.look.name==='string'))return false;
  for(const [k,max] of [['shots',512],['drops',24],['roofs',100],['barrels',40],['debris',600],['rings',100],['events',32],['flags',2]])if(!Array.isArray(m[k])||m[k].length>max||!m[k].every(v=>v&&Number.isFinite(v.x)&&Number.isFinite(v.y)))return false;
  return true;
 }
 return {newer,blend,pose,quality,fresh,validState,validRoster}
})();
if(typeof module!=='undefined')module.exports=RivalNet;
