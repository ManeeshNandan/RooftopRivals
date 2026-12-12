const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{const browser=await chromium.launch({headless:true});try{
 const host=await browser.newPage(),guest=await browser.newPage(),errors=[];
 for(const p of [host,guest]){p.on('pageerror',e=>errors.push(e.message));await p.goto('http://127.0.0.1:8000/');await p.locator('#solo').waitFor();await p.evaluate(()=>{connection=()=>new RTCPeerConnection({iceServers:[]});openLinkRoom=()=>{};});}
 await host.locator('#gameMode').selectOption('team');await host.locator('#host').click();await host.locator('#roomInvite').click();
 await host.waitForFunction(()=>document.getElementById('code').value.includes('"offer"'),{},{timeout:15000});
 const offer=await host.locator('#code').inputValue();await guest.locator('#join').click();await guest.locator('#code').fill(offer);await guest.locator('#apply').click();
 await guest.waitForFunction(()=>document.getElementById('code').value.includes('"answer"'),{},{timeout:15000});
 await host.locator('#code').fill(await guest.locator('#code').inputValue());await host.locator('#apply').click();
 await guest.locator('#roomLobby').waitFor({timeout:20000});await host.locator('#roomLobby').waitFor({timeout:20000});
 await guest.waitForFunction(()=>playerSlot===1&&lobbyRows.length===2);await host.locator('#roomReady').click();await guest.locator('#roomReady').click();
 await host.waitForFunction(()=>!document.getElementById('roomStart').disabled);await host.locator('#roomStart').click();
 await guest.waitForFunction(()=>!lobbyOpen&&players[1]&&gameMode==='team',{},{timeout:15000});
 assert.equal(await guest.evaluate(()=>players[1].team),1);assert.equal(await host.evaluate(()=>players[0].team),0);
 await guest.evaluate(()=>{keys.d=true;keys.f=true;});await host.waitForFunction(()=>peers.get(1)?.input.r===true&&peers.get(1)?.input.f===true);await guest.evaluate(()=>{keys.d=false;keys.f=false;});
 await host.evaluate(()=>{time=0;});await guest.locator('#results').waitFor({timeout:15000});await host.locator('#resultAgain').click();await guest.locator('#roomLobby').waitFor({timeout:15000});await guest.waitForFunction(()=>lobbyRows.every(r=>!r.ready));assert.equal(await host.locator('#roomStart').isDisabled(),true);
 await guest.locator('#roomLeave').click();await host.waitForFunction(()=>peers.size===0);assert.deepEqual(errors,[]);console.log('Two-browser WebRTC match, rematch and disconnect PASS');
 }finally{await browser.close();}})().catch(e=>{console.error(e);process.exitCode=1;});
