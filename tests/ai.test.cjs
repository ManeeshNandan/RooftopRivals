const test=require('node:test'),assert=require('node:assert/strict'),AI=require('../ai.js');
const bot=()=>({id:0,x:100,y:300,hp:100,vx:0,vy:0,fuel:100});
const enemy={id:1,x:450,y:300,vx:40,vy:0};
test('difficulty changes aim and engagement range',()=>{assert.ok(AI.levels.expert.error<AI.levels.easy.error);assert.ok(AI.levels.expert.reaction<AI.levels.easy.reaction);assert.ok(AI.levels.expert.range>AI.levels.easy.range);});
test('bots do not shoot through cover',()=>{const p=bot();const a=AI.decide(p,[p,enemy],[],[],[],'expert',1/120,()=>false,()=>.5);assert.equal(a.f,false);assert.equal(a.r,true);});
test('injured bot seeks health pickup',()=>{const p=bot();p.hp=20;const a=AI.decide(p,[p,enemy],[{kind:'health',x:50,y:284}],[],[],'normal',1/120,()=>true,()=>.5);assert.equal(p.aiState,'RECOVER');assert.equal(a.l,true);assert.equal(a.f,false);});
test('bot uses jetpack toward upper target',()=>{const p=bot();const a=AI.decide(p,[p,{...enemy,y:100}],[],[],[],'normal',1/120,()=>false,()=>.5);assert.equal(a.j,true);});
test('bot descends toward lower target',()=>{const p=bot();const a=AI.decide(p,[p,{...enemy,y:600}],[],[],[],'normal',1/120,()=>false,()=>.5);assert.equal(a.d,true);});
