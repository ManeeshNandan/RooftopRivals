const test=require('node:test'), assert=require('node:assert/strict'), n=require('../net.js');
test('only newer valid sequences accepted',()=>{assert.equal(n.newer(2,1),true);for(const x of [1,0,-1,NaN,2.1,'2'])assert.equal(n.newer(x,1),false)});
test('interpolation and teleport',()=>{assert.equal(n.pose({x:0,y:0},{x:100,y:20},.5).x,50);assert.equal(n.pose({x:0,y:0},{x:500,y:0},.5).x,500);assert.equal(n.pose(null,{x:4,y:5},.5).y,5)});
test('stale input and connection quality',()=>{assert.equal(n.fresh(400),true);assert.equal(n.fresh(401),false);assert.equal(n.quality(0,50),'Good');assert.equal(n.quality(0,150),'Fair');assert.equal(n.quality(0,300),'Poor');assert.equal(n.quality(2000,50),'Reconnecting');assert.equal(n.quality(6000,50),'Disconnected')});
