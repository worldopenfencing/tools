function comparePlans(when,mins){const _x0=d.plans||[]
const row=[d[20],d[21],d[22],d[23],d[24],d[29],when,mins]
window.addPlan=()=>{d.plans=[..._x0,row].slice(-3);save();render()}
window.dropPlan=i=>{_x0.splice(i,1);save();render()}
return'<div class="bar"><button onclick="addPlan()" '+(_x0.length>=3?'disabled':'')+'>'+T[69]+'</button></div>'+(_x0.length?table([20,21,22,23,24,29,30].map(k=>T[k]).concat('min',''),_x0.map((r,i)=>r.map(esc).concat('<button class="hide" onclick="dropPlan('+i+')">×</button>'))):'')}