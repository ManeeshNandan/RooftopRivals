/* PeerJS transport adapter; existing game protocol stays unchanged. */
'use strict';
const RivalRooms=(()=>{
 const valid=id=>typeof id==='string'&&/^rr-[a-f0-9]{32}$/.test(id);
 const id=()=> 'rr-'+Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('');
 function link(room,base){if(!valid(room))throw Error('Invalid room');const u=new URL(base);u.search='';u.searchParams.set('room',room);u.searchParams.set('v','1.1.1');u.hash='';return u.href;}
 function fromLink(base){const u=new URL(base);return u.searchParams.get('room')||new URLSearchParams(u.hash.slice(1)).get('room');}
 function adapt(conn){const ch={onopen:null,onclose:null,onmessage:null,get readyState(){return conn.open?'open':'connecting'},get bufferedAmount(){return conn.dataChannel?.bufferedAmount||0},send(s){conn.send(s)}};
 conn.on('open',()=>ch.onopen?.());conn.on('data',data=>{if(typeof data==='string')ch.onmessage?.({data});else if(data instanceof ArrayBuffer)ch.onmessage?.({data:new TextDecoder().decode(data)});});conn.on('close',()=>ch.onclose?.());conn.on('error',e=>ch.onerror?.(e));return ch;}
 let loading;
 function load(){if(typeof Peer==='function')return Promise.resolve();if(loading)return loading;loading=new Promise((resolve,reject)=>{const script=document.createElement('script');script.src='https://cdn.jsdelivr.net/npm/peerjs@1.5.5/dist/peerjs.min.js';const timer=setTimeout(()=>{script.remove();reject(Error('Room service library timed out. Retry or use manual invitation.'));},12000);script.onload=()=>{clearTimeout(timer);if(typeof Peer==='function')resolve();else reject(Error('Room library unavailable'));};script.onerror=()=>{clearTimeout(timer);script.remove();reject(Error('Could not load room service. Retry or use manual invitation.'));};document.head.append(script);}).catch(e=>{loading=null;throw e;});return loading;}
 function peer(room){if(typeof Peer!=='function')throw Error('Room service unavailable. Reload or use manual invitation.');const options={debug:0};return room?new Peer(room,options):new Peer(options);}
 return {valid,id,link,fromLink,adapt,peer,load};
})();if(typeof module!=='undefined')module.exports=RivalRooms;
