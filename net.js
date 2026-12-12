'use strict';
const RivalNet=(()=>{
 function newer(seq,last){return Number.isSafeInteger(seq)&&seq>=0&&seq>last}
 function blend(a,b,t){return a+(b-a)*Math.max(0,Math.min(1,t))}
 function pose(previous,next,t){if(!previous||Math.hypot(previous.x-next.x,previous.y-next.y)>180)return {...next};return {...next,x:blend(previous.x,next.x,t),y:blend(previous.y,next.y,t),tilt:blend(previous.tilt||0,next.tilt||0,t)}}
 function quality(age,rtt){return age>5000?'Disconnected':age>1500?'Reconnecting':rtt==null?'Measuring':rtt<100?'Good':rtt<220?'Fair':'Poor'}
 function fresh(age){return age<=400}
 return {newer,blend,pose,quality,fresh}
})();
if(typeof module!=='undefined')module.exports=RivalNet;
