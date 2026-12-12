const test=require('node:test'),assert=require('node:assert/strict'),P=require('../perf.js');
test('canvas respects pixel budget',()=>{const s=P.canvasSize(1920,1080,2,2400000);assert.ok(s.width*s.height<=2400000);assert.ok(s.width>0&&s.height>0);});
test('culling handles visible and offscreen objects',()=>{assert.equal(P.visible(95,95,10,10,100,100,200,200),true);assert.equal(P.visible(0,0,10,10,100,100,200,200),false);});
test('line detects thin obstacles without sampling gaps',()=>{const w={x:100,y:20,w:2,h:60};assert.equal(P.crosses(0,50,200,50,w),true);assert.equal(P.crosses(0,0,200,0,w),false);});
test('destroyed platform no longer blocks sight',()=>{const r={x:0,y:100,w:200,hp:0};assert.equal(P.clearLine(50,50,50,150,[],[r]),true);r.hp=100;assert.equal(P.clearLine(50,50,50,150,[],[r]),false);});
