const test=require('node:test'),assert=require('node:assert/strict'),U=require('../ui.js');
test('ranking sorts kills then deaths then id',()=>{const ps=[{id:0,deaths:3,look:{name:'A'}},{id:1,deaths:1,look:{name:'B'}},null,{id:3,deaths:0,look:{name:'C'}}];assert.deepEqual(U.rankings(ps,[5,5,0,2]).map(p=>p.id),[1,0,3]);});
test('time formatting clamps negative time',()=>{assert.equal(U.timeLabel(180),'3:00');assert.equal(U.timeLabel(61),'1:01');assert.equal(U.timeLabel(-1),'0:00');});
test('feed handles knockouts without a credited opponent',()=>{assert.equal(U.feedEntry({id:1,owner:-1,target:0},[{look:{name:'A'}}]).text,'A was knocked out');});
test('ratio handles zero deaths',()=>{assert.equal(U.ratio(5,0),'5.00');assert.equal(U.ratio(5,2),'2.50');});
