'use strict';
const RivalProfile=(()=>{
const colors={cyan:'#4de3ff',lime:'#a5ff66',gold:'#ffd36a',violet:'#c8a5ff',white:'#eef5ff',red:'#ff7777'};
function clean(p={}){if(!p||typeof p!=='object')p={};return {name:typeof p.name==='string'?Array.from(p.name.replace(/[\u0000-\u001f\u007f]/g,'').trim()).slice(0,16).join('')||'Rival':'Rival',color:Object.hasOwn(colors,p.color)?p.color:'cyan',helmet:['visor','pilot','hood'].includes(p.helmet)?p.helmet:'visor',armor:['light','heavy'].includes(p.armor)?p.armor:'light',weapon:['steel','gold','carbon'].includes(p.weapon)?p.weapon:'steel'}}
function stats(s={}){if(!s||typeof s!=='object')s={};return Object.fromEntries(['matches','wins','rounds'].map(k=>[k,Number.isSafeInteger(s[k])&&s[k]>=0?Math.min(s[k],1000000):0]))}
function record(s,won,rounds){s=stats(s);return stats({matches:s.matches+1,wins:s.wins+(won?1:0),rounds:s.rounds+Math.max(0,Math.min(5,Number.isInteger(rounds)?rounds:0))})}
function load(key,fn){try{return fn(JSON.parse(localStorage.getItem(key)||'{}'))}catch{return fn({})}}
function save(key,value){try{localStorage.setItem(key,JSON.stringify(value));return true}catch{return false}}
return {colors,clean,stats,record,load,save};
})();
if(typeof module!=='undefined')module.exports=RivalProfile;
