'use strict';
const RivalPerf=(()=>{
 function visible(x,y,w,h,cx,cy,vw,vh,pad=0){return x+w>=cx-pad&&x<=cx+vw+pad&&y+h>=cy-pad&&y<=cy+vh+pad;}
 function canvasSize(w,h,d,cap){const scale=Math.min(d,Math.sqrt(cap/Math.max(1,w*h)));return {width:Math.max(1,Math.floor(w*scale)),height:Math.max(1,Math.floor(h*scale))};}
 function crosses(x,y,tx,ty,r){let lo=0,hi=1;for(const [p,d,min,max] of [[x,tx-x,r.x,r.x+r.w],[y,ty-y,r.y,r.y+r.h]]){if(Math.abs(d)<1e-9){if(p<min||p>max)return false;continue;}let a=(min-p)/d,b=(max-p)/d;if(a>b)[a,b]=[b,a];lo=Math.max(lo,a);hi=Math.min(hi,b);if(lo>hi)return false;}return hi>1e-5&&lo<1-1e-5;}
 function clearLine(x,y,tx,ty,walls,roofs){for(const w of walls)if(crosses(x,y,tx,ty,w))return false;for(const r of roofs)if(r.hp>0&&crosses(x,y,tx,ty,{x:r.x,y:r.y,w:r.w,h:12}))return false;return true;}
 return {visible,canvasSize,crosses,clearLine};
})();if(typeof module!=='undefined')module.exports=RivalPerf;
