const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.join(__dirname,'..');
function boot(){
 const html=fs.readFileSync(path.join(root,'index.html'),'utf8'),elements=new Map(),frames=[];
 const noop=()=>{};const gradient={addColorStop:noop};const ctx=new Proxy({createLinearGradient:()=>gradient,createRadialGradient:()=>gradient,measureText:()=>({width:10})},{get:(o,k)=>k in o?o[k]:noop});
 function element(){return {value:'',style:{setProperty:noop},dataset:{},hidden:false,checked:false,textContent:'',classList:{add:noop,remove:noop,toggle:noop,contains:()=>false},getBoundingClientRect:()=>({width:844,height:390,left:0,top:0}),getContext:()=>ctx,addEventListener:noop,setAttribute:noop,replaceChildren:noop,append:noop,appendChild:noop,click:noop,hasPointerCapture:()=>false};}
 for(const m of html.matchAll(/\bid="([^"]+)"/g))elements.set(m[1],element());
 elements.get('aimPad').getBoundingClientRect=()=>({width:110,height:110,left:0,top:0});
 Object.assign(elements.get('arena'),{value:'sunset'});elements.get('roomSize').value='4';elements.get('botDifficulty').value='normal';elements.get('gameMode').value='ffa';
 let now=0;const doc={getElementById:id=>{assert.ok(elements.has(id),'Missing DOM id '+id);return elements.get(id);},createElement:element,querySelectorAll:()=>[],querySelector:()=>element(),addEventListener:noop,body:element(),documentElement:element(),hidden:false};
 const sandbox={document:doc,navigator:{maxTouchPoints:0},devicePixelRatio:1,performance:{now:()=>now},localStorage:{getItem:()=>null,setItem:noop},addEventListener:noop,requestAnimationFrame:cb=>frames.push(cb),setTimeout,clearTimeout,console};sandbox.window=sandbox;vm.createContext(sandbox);
 for(const m of html.matchAll(/<script src="([^"?]+)\?[^"]+"><\/script>/g))vm.runInContext(fs.readFileSync(path.join(root,m[1]),'utf8'),sandbox,{filename:m[1]});
 return {elements,eval:code=>vm.runInContext(code,sandbox),step:()=>{now+=1000/60;assert.ok(frames.length);frames.shift()(now);}};
}
test('entry point loads and renders initial frame',()=>{const g=boot();g.step();g.step();assert.equal(g.eval('mode'),'menu');});
test('all offline modes initialize and simulate without runtime errors',()=>{for(const mode of ['ffa','team','survival','ctf']){const g=boot();g.elements.get('gameMode').value=mode;g.elements.get('solo').onclick();for(let i=0;i<90;i++)g.step();assert.equal(g.eval('gameMode'),mode);assert.equal(g.eval('players.length'),4);assert.ok(g.eval('players.every(p=>Number.isFinite(p.x)&&Number.isFinite(p.y))'));g.elements.get('exit').onclick();g.step();assert.equal(g.eval('mode'),'menu');}});
test('upward joystick fires and release clears input',()=>{const g=boot();g.elements.get('solo').onclick();g.eval("begin(1,100,100);aimMove(100,50)");assert.equal(g.eval('input(0).j'),true);assert.equal(g.eval('input(0).f'),true);g.eval('clearTouch()');assert.equal(g.eval('input(0).f'),false);});
test('host waiting room does not advance match timer',()=>{const g=boot();g.eval('openLinkRoom=()=>{}');g.elements.get('host').onclick();for(let i=0;i<90;i++)g.step();assert.equal(g.eval('lobbyOpen'),true);assert.equal(g.eval('time'),180);assert.equal(g.elements.get('roomStart').disabled,true);});

test('invitation parser rejects wrong code type and accepts SDP offer',()=>{const g=boot();assert.equal(g.eval("parseSignal(JSON.stringify({type:'offer',sdp:'v=0\\r\\n'}),'offer').type"),'offer');assert.throws(()=>g.eval("parseSignal(JSON.stringify({type:'offer',sdp:'v=0'}),'answer')"));});
