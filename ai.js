'use strict';
const RivalAI=(()=>{
const levels={easy:{reaction:.55,error:110,range:420,lead:0,heal:25,cover:false,strafe:false},normal:{reaction:.28,error:55,range:650,lead:.45,heal:45,cover:true,strafe:false},hard:{reaction:.15,error:27,range:850,lead:.8,heal:60,cover:true,strafe:true},expert:{reaction:.09,error:12,range:1000,lead:1,heal:70,cover:true,strafe:true}};
const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
function decide(p,players,drops,walls,platforms,level,dt,visible,random=Math.random,objective=null){
 const cfg=levels[level]||levels.normal;
 const enemies=players.filter(q=>q&&q.id!==p.id&&!q.down);
 const target=enemies.reduce((best,q)=>!best||distance(p,q)<distance(p,best)?q:best,null);
 if(!target)return {};
 const seen=visible(p.x,p.y-22,target.x,target.y-22),dist=distance(p,target);
 p.aiClock=(p.aiClock||0)-dt;p.aiStuck=(Math.abs(p.vx)<18&&p.aiMove? (p.aiStuck||0)+dt:0);
 if(p.aiClock<=0||!p.aiGoal){
  p.aiClock=cfg.reaction;
  let goal={x:target.x,y:target.y},state='PURSUE';
  const heals=drops.filter(d=>d.kind==='health'&&distance(p,d)<850).sort((a,b)=>distance(p,a)-distance(p,b));
  if(p.hp<cfg.heal&&heals.length){goal={x:heals[0].x,y:heals[0].y+16};state='RECOVER';}
  else if(p.hp<cfg.heal&&cfg.cover&&seen){
   const candidates=walls.filter(w=>Math.abs(w.y+w.h-p.y)<85&&Math.abs(w.x-p.x)<460).map(w=>({x:target.x>p.x?w.x-32:w.x+w.w+32,y:w.y+w.h}));
   const safe=candidates.filter(g=>!visible(g.x,g.y-22,target.x,target.y-22)).sort((a,b)=>distance(p,a)-distance(p,b));
   goal=safe[0]||{x:p.x-Math.sign(target.x-p.x)*220,y:p.y};state=safe.length?'COVER':'RETREAT';
  }else if(seen&&dist<240){goal={x:p.x+(cfg.strafe?-Math.sign(target.x-p.x)*100:0),y:p.y};state='ENGAGE';}
  else if(seen&&dist<cfg.range*.7&&cfg.strafe){goal={x:p.x+(random()<.5?-1:1)*120,y:p.y};state='STRAFE';}
  if(objective){goal={x:objective.x,y:objective.y};state='OBJECTIVE';}p.aiGoal=goal;p.aiState=state;
  const lead=Math.min(.65,dist/850)*cfg.lead;
  p.aiAim={x:target.x+(target.vx||0)*lead+(random()-.5)*cfg.error,y:target.y-22+(target.vy||0)*lead+(random()-.5)*cfg.error};
 }
 const g=p.aiGoal,dx=g.x-p.x,dy=g.y-p.y;let move=Math.abs(dx)>24?Math.sign(dx):0;
 if(g.x<20&&p.x<30||g.x>3280&&p.x>3270)move=0;
 const obstruction=move&&walls.some(w=>p.y>w.y&&p.y-46<w.y+w.h&&(move>0?w.x>=p.x&&w.x-p.x<70:w.x+w.w<=p.x&&p.x-w.x-w.w<70));
 const higher=dy<-35,lower=dy>65;
 const overhead=platforms.some(r=>r.hp>0&&r.x<p.x+18&&r.x+r.w>p.x-18&&r.y<p.y-45&&p.y-r.y<95);
 const fly=p.fuel>12&&(higher||obstruction||p.aiStuck>.5)&&(!overhead||higher);
 p.aiMove=move;
 return {l:move<0,r:move>0,j:!!fly,d:!fly&&lower,f:seen&&dist<cfg.range&&p.aiState!=='COVER'&&p.aiState!=='RECOVER',aim:p.aiAim};
}
return {levels,decide};})();
if(typeof module!=='undefined')module.exports=RivalAI;
