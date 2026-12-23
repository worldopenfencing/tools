function ranking(){const n=+d[20],key='s'+n,old=d[key]||{},has=()=>Object.values(old).some(Boolean)
d.mode??=has()?1:0
const _x0=d.mode===1
const done=_x0?'done'+n:'doneTotals'
const _x1=!!d[done]
$('fields').hidden=!_x0;$('more').hidden=!_x0
$('mode').innerHTML=[61,62].map((v,i)=>'<button class="'+(i===d.mode?'primary':'')+'" onclick="d.mode='+i+';save();render()">'+T[v]+'</button>').join(' ')
if(_x0){const _x2=A(8,j=>j+3).filter(m=>m!==n&&Object.values(d['s'+m]||{}).some(Boolean))
if(_x2.length)$('mode').innerHTML+='<span>'+T[101]+'</span>'+_x2.map(m=>'<button onclick="switchPool('+m+')">'+T[20]+' '+m+'</button>').join('')
window.switchPool=m=>{d['names'+n]=d.list||''
d.list=d['names'+m]||''
d[20]=m
_x3.value=m;box.value=d.list
save();render()}}const box=document.querySelector('textarea'),_x3=document.querySelector('[data-k="20"]')
box.disabled=_x3.disabled=_x0&&(has()||_x1)&&(!names().length||names().length===n)
const out=$('out')
out.oninput=null
const mark=ready=>{$('print').disabled=!ready||conflict
document.body.classList.toggle('draft',!ready)}
mark(false)
let _x4=false;try{parseRoster(d.list)}catch{_x4=true}if(_x0&&(_x4||!_x3.checkValidity()||!n||(names().length&&names().length!==n))){out.textContent=T[40];return}const _x5=()=>['','','','','']
d.totals??=[_x5(),_x5(),_x5()]
const ids=_x0?(d['ids'+n]??=A(n,i=>'f'+i+'-'+Math.random().toString(36).slice(2))):[]
const _x6=_x0?pairs(n):[]
d[key]??=old
const sk=(x,y)=>ids[x-1]+'_'+ids[y-1]
_x6.forEach(([x,y],i)=>{for(let[u,v]of[[x,y],[y,x]]){const k=i+'_'+u
if(Object.hasOwn(old,k)){old[sk(u,v)]=old[k];delete old[k]}}})
const name=x=>names()[x-1]?.[0]||'#'+x
const _x7=_x0?'<p>'+T[43]+' '+T[83]+'</p><button id="rename">'+T[67]+'</button><div class="scores">'+_x6.map(([x,y],i)=>'<div class="bout"><span>'+name(x)+'</span>'+[[x,y],[y,x]].map(([a,b])=>'<input data-score="'+sk(a,b)+'" aria-label="'+(i+1)+' / '+a+'" inputmode="numeric" maxlength="1" value="'+esc(old[sk(a,b)]||'')+'">').join('')+'<span>'+name(y)+'</span></div>').join('')+'</div>':'<p>'+T[82]+'</p>'+d.totals.map((row,i)=>'<div class="entry">'+row.map((v,j)=>'<label>'+T[[18,77,78,79,80][j]]+'<input data-row="'+i+'" data-col="'+j+'" '+(j?'inputmode="numeric" maxlength="5"':'maxlength="60"')+' value="'+esc(v)+'"></label>').join('')+'<button aria-label="'+T[93]+'" onclick="if(d.totals.length>1&&confirm(T[37])){d.totals.splice('+i+',1);save();render()}">×</button></div>').join('')+'<button id="add">'+T[81]+'</button>'
out.innerHTML='<article><div class="hide" id="editor">'+_x7+'</div><div id="result"></div><div class="hide bar"><button id="confirm" class="primary"></button><button id="fresh">'+T[92]+'</button></div></article>'
$('editor').hidden=_x1
if(_x0)$('rename').onclick=()=>{const i=Number(prompt(T[68]))
if(!Number.isInteger(i)||i<1||i>n)return
const rows=d.list?.trim()?parseRoster(d.list):A(n,k=>['#'+(k+1),''])
const v=prompt(T[67],rows[i-1][0])
if(!v?.trim()||/[\r\n]/.test(v)||!v.split(/[,，]/)[0].trim())return
rows[i-1][0]=v.trim();box.value=d.list=encodeRoster(rows);save();render()}
else $('add').onclick=()=>{d.totals.push(_x5());save();render()}
$('fresh').onclick=()=>{if(!confirm(T[37]))return
if(_x0){d[key]={};delete d['ids'+n];box.value=d.list=''}else delete d.totals
d[done]=false;save();render()}
function update(){let left=0,a=[]
if(_x0){a=A(n,i=>({name:name(i+1),m:0,v:0,t:0,r:0}))
_x6.forEach(([x,y],i)=>{const u=old[sk(x,y)]||'',v=old[sk(y,x)]||''
const ok=/^[0-5]$/.test(u)&&/^[0-5]$/.test(v)&&u!==v
document.querySelectorAll('.bout')[i].classList.toggle('bad',!!(u||v)&&!ok)
if(!ok){left++;return}let p=a[x-1],q=a[y-1];p.m++;q.m++;p.t+=+u;p.r+=+v;q.t+=+v;q.r+=+u;(u>v?p:q).v++})
box.disabled=_x3.disabled=has()||_x1}else d.totals.forEach(([s,...row],i)=>{let[m,v,t,r]=row.map(Number)
let ok=s.trim()&&row.every(x=>/^\d+$/.test(x))&&m>0&&v<=m&&t>=v&&r>=m-v
document.querySelectorAll('.entry')[i].classList.toggle('bad',!ok&&!!(s||row.some(Boolean)))
if(!ok){left++;return}a.push({name:esc(s),m,v,t,r})})
let cmp=(x,y)=>y.v*x.m-x.v*y.m||(y.t-y.r)-(x.t-x.r)||y.t-x.t
if(!left)a.sort(cmp)
let pos=1
$('result').innerHTML='<h2>'+T[_x1&&!left?65:63]+'</h2>'+(left?(_x0?T[42]+' '+left:T[38]):'')+table([T[41],T[18],'M','V','V/M','TS','TR','IND'],a.map((x,j)=>{if(j&&cmp(a[j-1],x))pos=j+1
return[left?'—':pos,x.name,x.m,x.v,x.m?(x.v/x.m).toFixed(3):'—',x.t,x.r,x.t-x.r]}))
mark(_x1&&!left)
const _x8=_x1&&!left?[[T[41],T[18],'M','V','V/M','TS','TR','IND'],...Array.from($('result').querySelectorAll('tbody tr'),tr=>Array.from(tr.cells,td=>td.textContent))]:null;exportButton(_x8,'pool-rankings',$('result'));const _x9=document.querySelector('.roster-tools button');if(_x9)_x9.disabled=demoMode||box.disabled;$('confirm').disabled=!!left&&!_x1
$('confirm').textContent=T[_x1?66:64]
$('confirm').onclick=()=>{if(!_x1||confirm(T[66]+'?')){d[done]=!_x1;save();render()}}}out.oninput=e=>{const el=e.target
if(_x0){if(!el.dataset.score)return;old[el.dataset.score]=el.value}else d.totals[el.dataset.row][el.dataset.col]=el.value
save();update()}
update()}