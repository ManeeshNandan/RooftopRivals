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
return {maps,get,build,spawn};
})();
if(typeof module!=='undefined')module.exports=RivalWorld;
