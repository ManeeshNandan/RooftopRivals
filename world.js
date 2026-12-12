'use strict';
const RivalWorld=(()=>{
const maps={
sunset:{name:'Sunset Skyline',weather:'clear',sky:['#100f2c','#613e69','#eb876d','#ffd0a0'],light:'#ffe1b4',trim:'#91a8c4',drag:.025,layout:[[35,390,245],[340,340,190],[590,340,180],[830,390,235]]},
neon:{name:'Neon District',weather:'clear',sky:['#080b26','#21184b','#612574','#262c65'],light:'#dbaaff',trim:'#65e7ff',drag:.025,layout:[[35,360,225],[320,305,205],[580,385,190],[830,345,235]]},
storm:{name:'Thunder City',weather:'rain',sky:['#101a2b','#263d50','#496677','#718797'],light:'#acbdcd',trim:'#94b4cb',drag:.025,layout:[[35,400,245],[335,365,190],[585,305,190],[830,380,235]]},
frozen:{name:'Frozen Skyline',weather:'snow',sky:['#142d52','#466687','#9bc2d9','#deedf5'],light:'#eaf8ff',trim:'#e2f7ff',drag:.18,layout:[[35,370,245],[335,330,205],[595,365,180],[830,370,235]]},
industrial:{name:'Industrial Inferno',weather:'embers',sky:['#261522','#55232c','#a34130','#f0a05c'],light:'#ffba77',trim:'#ffae64',drag:.025,layout:[[35,390,225],[320,345,205],[585,345,205],[850,390,215]]}
};
function get(id){return Object.hasOwn(maps,id)?maps[id]:maps.sunset}
function build(id){return get(id).layout.map(([x,y,w])=>({x,y,w}))}
function spawn(id,i){const a=build(id),r=a[i?a.length-1:0];return {x:r.x+r.w/2,y:r.y-40}}
// Shared deterministic arena geometry; coordinates in world units.
function battlefield(id){
 const base=build(id), platforms=[], walls=[], rooms=[], W=3300, floor=850;
 for(let zone=0;zone<3;zone++){
  const o=zone*1100,shift=id==='frozen'?20:id==='storm'?-20:0;
  for(let i=0;i<base.length;i++){const r=base[i];platforms.push({x:o+r.x,y:r.y-65+(zone%2)*30,w:r.w,kind:'roof',stable:i%2===0});}
  const interior=zone===1?{x:o+165,y:435,w:770,h:265}:{x:o+135,y:470,w:825,h:230};
  rooms.push({...interior,label:zone===1?'CENTRAL WAREHOUSE':zone===0?'WEST BUNKER':'EAST HANGAR'});
  platforms.push({x:o+125,y:700,w:850,kind:'floor',stable:true},{x:o+130,y:450+shift,w:195,kind:'bridge',stable:true},{x:o+430,y:420+shift,w:240,kind:'bridge',stable:true},{x:o+775,y:450+shift,w:195,kind:'bridge',stable:true},{x:o+345,y:565,w:190,kind:'catwalk',stable:true},{x:o+690,y:585,w:165,kind:'catwalk',stable:true});
  // Open entrances at both ends and clear upper routes.
  walls.push({x:o+275,y:635,w:30,h:65},{x:o+585,y:635,w:34,h:65},{x:o+900,y:620,w:36,h:80},{x:o+465,y:780,w:32,h:70});
  platforms.push({x:o+35,y:775,w:155,kind:'step',stable:true},{x:o+965,y:775,w:100,kind:'step',stable:true});
 }
 platforms.push({x:1010,y:520,w:175,kind:'bridge',stable:true},{x:2110,y:520,w:175,kind:'bridge',stable:true},{x:0,y:floor,w:W,kind:'ground',stable:true,ground:true});
 return {width:W,height:900,floor,platforms,walls,rooms};
}
function overlaps(x,y,wall){return x+14>wall.x&&x-14<wall.x+wall.w&&y>wall.y&&y-46<wall.y+wall.h;}
function moveAgainstWalls(p,dx,dy,walls){
 let x=p.x+dx,y=p.y;
 for(const w of walls)if(overlaps(x,y,w)&&!overlaps(p.x,y,w)){x=dx>0?w.x-14:w.x+w.w+14;p.vx=0;}
 p.x=x;y+=dy;
 for(const w of walls)if(overlaps(x,y,w)&&!overlaps(x,p.y,w)){y=dy>0?w.y:w.y+w.h+46;p.vy=0;if(dy>0)p.ground=true;}
 p.y=y;
}
return {maps,get,build,spawn,battlefield,overlaps,moveAgainstWalls};
})();
if(typeof module!=='undefined')module.exports=RivalWorld;
