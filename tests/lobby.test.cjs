const test=require('node:test'),assert=require('node:assert/strict'),L=require('../lobby.js');
const host={id:0,name:'Host',ready:true,team:0};const guest={id:1,name:'Guest',ready:true,team:1,connected:true};
test('host cannot start alone or with an outstanding invitation',()=>{assert.equal(L.canStart([host],false,'ffa'),false);assert.equal(L.canStart([host,guest],true,'ffa'),false);});
test('all connected players must be ready',()=>{assert.equal(L.canStart([host,{...guest,ready:false}],false,'ffa'),false);assert.equal(L.canStart([host,guest],false,'ffa'),true);});
test('team modes require both teams',()=>{assert.equal(L.canStart([host,{...guest,team:0}],false,'team'),false);assert.equal(L.canStart([host,guest],false,'ctf'),true);});
test('roster excludes disconnected guests and validates teams',()=>{assert.deepEqual(L.roster(host,[{...guest,connected:false}]),[host]);assert.equal(L.roster(host,[{...guest,team:99}])[1].team,1);});
