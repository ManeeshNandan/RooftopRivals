const test=require('node:test'),assert=require('node:assert/strict'),M=require('../modes.js');
test('teams and friendly fire',()=>{assert.equal(M.enemy(0,2,'team'),false);assert.equal(M.enemy(0,1,'team'),true);assert.equal(M.enemy(0,2,'ffa'),true);assert.deepEqual(M.totals([3,2,1,4],'team'),[4,6]);});
test('survival only supports offline bot mode',()=>{assert.equal(M.normalize('survival','host'),'ffa');assert.equal(M.normalize('survival','bot'),'survival');});
test('flag pickup and capture with home flag present',()=>{let f=M.flags(),p=[{id:0,team:0,x:3210,y:850}],s=[0,0];M.tickFlags(f,p,s,.1);assert.equal(f[1].carrier,0);p[0].x=90;M.tickFlags(f,p,s,.1);assert.equal(s[0],1);assert.equal(f[1].carrier,null);assert.equal(f[1].x,3210);});
test('dropped flag returns after timeout',()=>{let f=M.flags(),p=[{id:0,team:0,x:3210,y:850}],s=[0,0];M.tickFlags(f,p,s,.1);p[0].down=true;M.tickFlags(f,p,s,.1);assert.equal(f[1].carrier,null);M.tickFlags(f,p,s,13);assert.equal(f[1].returnIn,0);});
