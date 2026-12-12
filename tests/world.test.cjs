const test=require('node:test'),assert=require('node:assert/strict'),world=require('../world.js');
test('five valid arenas',()=>{assert.equal(Object.keys(world.maps).length,5);for(const id of Object.keys(world.maps)){const a=world.build(id);assert.equal(a.length,4);for(let i=0;i<a.length;i++){assert.ok(a[i].w>=180);if(i)assert.ok(a[i].x>=a[i-1].x+a[i-1].w)}for(const i of [0,1]){const s=world.spawn(id,i),r=a[i?3:0];assert.ok(s.x>r.x&&s.x<r.x+r.w);assert.equal(s.y,r.y-40)}}});
test('unknown maps fall back safely',()=>{assert.equal(world.get('__proto__').name,'Sunset Skyline');assert.deepEqual(world.build('missing'),world.build('sunset'))});
test('snow has lower braking',()=>assert.ok(world.get('frozen').drag>world.get('sunset').drag));
