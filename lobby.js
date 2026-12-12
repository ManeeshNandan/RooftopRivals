'use strict';
const RivalLobby=(()=>{
 function cleanTeam(v,fallback=0){return v===0||v===1?v:fallback;}
 function canStart(rows,pending,mode){if(pending||rows.length<2||rows.some(r=>!r.ready))return false;return mode!=='team'&&mode!=='ctf'||rows.some(r=>r.team===0)&&rows.some(r=>r.team===1);}
 function roster(host,peers){return [host,...peers.filter(p=>p.connected)].map(p=>({id:p.id,name:String(p.name||'Rival').slice(0,16),ready:p.ready===true,team:cleanTeam(p.team,p.id%2)})).sort((a,b)=>a.id-b.id);}
 return {cleanTeam,canStart,roster};
})();if(typeof module!=='undefined')module.exports=RivalLobby;
