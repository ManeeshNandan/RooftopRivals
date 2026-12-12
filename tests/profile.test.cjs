const test=require('node:test'),assert=require('node:assert/strict'),p=require('../profile.js');
test('sanitize cosmetics',()=>{assert.equal(p.clean(null).name,'Rival');assert.equal(p.clean({color:'__proto__',helmet:'bad'}).color,'cyan');assert.equal(p.clean({name:'  Alice  '}).name,'Alice');assert.equal(p.clean({name:'a'.repeat(40)}).name.length,16)});
test('record completed match',()=>{assert.deepEqual(p.record({},true,5),{matches:1,wins:1,rounds:5});assert.deepEqual(p.record({matches:1,wins:1,rounds:5},false,2),{matches:2,wins:1,rounds:7})});
test('storage unavailable does not crash',()=>{assert.equal(p.load('x',p.clean).name,'Rival');assert.equal(p.save('x',{}),false)});
