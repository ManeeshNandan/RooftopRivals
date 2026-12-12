/* PeerJS transport adapter; existing game protocol stays unchanged. */
'use strict';
const RivalRooms=(()=>{
 const valid=id=>typeof id==='string'&&/^rr-[a-f0-9]{32}$/.test(id);
 const id=()=> 'rr-'+Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('');
 function link(room,base){if(!valid(room))throw Error('Invalid room');const u=new URL(base);u.search='';u.hash='room='+room;return u.href;}
 function fromLink(base){return new URLSearchParams(new URL(base).hash.slice(1)).get('room');}
 function adapt(conn){const ch={onopen:null,onclose:null,onmessage:null,get readyState(){return conn.open?'open':'connecting'},get bufferedAmount(){return conn.dataChannel?.bufferedAmount||0},send(s){conn.send(s)}};
 conn.on('open',()=>ch.onopen?.());conn.on('data',data=>ch.onmessage?.({data}));conn.on('close',()=>ch.onclose?.());conn.on('error',()=>ch.onclose?.());return ch;}
 function peer(room){if(typeof Peer!=='function')throw Error('Room service unavailable. Reload or use manual invitation.');return new Peer(room,{debug:0,config:{iceServers:[{urls:['stun:stun.l.google.com:19302','stun:stun1.l.google.com:19302']}]}});}
 return {valid,id,link,fromLink,adapt,peer};
})();if(typeof module!=='undefined')module.exports=RivalRooms;
