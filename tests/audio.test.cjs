const test=require('node:test'),assert=require('node:assert/strict'),A=require('../audio.js');
test('nearby sound is louder than distant sound',()=>{const p={x:0,y:0};assert.equal(A.spatial(0,0,p).gain,1);assert.ok(A.spatial(100,0,p).gain>A.spatial(900,0,p).gain);assert.equal(A.spatial(1500,0,p).gain,0);});
test('pan is directional and bounded',()=>{const p={x:0,y:0};assert.equal(A.spatial(-900,0,p).pan,-1);assert.equal(A.spatial(900,0,p).pan,1);assert.equal(A.spatial(0,200,p).pan,0);});
test('nonspatial sounds remain centered',()=>assert.deepEqual(A.spatial(undefined,undefined,{x:0,y:0}),{pan:0,gain:1}));
test('all combat and movement sounds have valid presets',()=>{for(const k of ['pistol','rifle','shotgun','launcher','blast','hit','melee','pickup','ko','step','jet','start','end']){assert.ok(A.presets[k]);assert.ok(A.presets[k][1]>0);}});
