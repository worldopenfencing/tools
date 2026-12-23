const demoMode=[0,1,3,5,7,8].includes(I)&&new URLSearchParams(location.search).get('demo')==='1';const key='openfencing.tools.3.'+I
let d={},stored=true,raw=null,conflict=false
try{if(!demoMode){raw=localStorage.getItem(key)
const prior=raw??localStorage.getItem('openfencing.tools.2.'+I)
d=JSON.parse(prior||'{}')
if(!raw&&I===4)for(let i=0;i<5;i++)delete d['c'+i]}}catch{stored=false}function stopSaving(){conflict=true
$('state').innerHTML=T[59]+' <button onclick="location.reload()">'+T[60]+'</button>'
$('state').className='error'
document.body.classList.add('blocked')
$('pane').inert=true;$('out').inert=true;$('print').disabled=true}addEventListener('storage',e=>{if(!demoMode&&I>=0&&(e.key===null||(e.key===key&&e.newValue!==raw)||(e.key==='openfencing.tools.2.'+I&&e.newValue===null)))stopSaving()})
function save(){if(demoMode)return Promise.resolve(false);const _x0=JSON.stringify({...d,version:Date.now()+Math.random()})
function commit(){if(conflict)return false
try{if(localStorage.getItem(key)!==raw){stopSaving();return false}localStorage.setItem(key,_x0);raw=_x0;stored=true}catch{stored=false}$('state').textContent=T[stored?34:35]
return stored}return navigator.locks?navigator.locks.request(key,commit):Promise.resolve(commit())}