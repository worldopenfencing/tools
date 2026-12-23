
(function setupSharedNavigation(){const _x0=new URL('.',document.currentScript.src);const _x1='https://worldopenfencing.github.io/';const _x2={ja:'メインホーム',en:'Home',fr:'Accueil',zh:'首頁',es:'Inicio'};const _x3=document.querySelector('header');const _x4=document.getElementById('language');const lang=_x4?.value||document.documentElement.lang||'en';if(_x3&&_x4&&!_x3.querySelector('.main-home-link')){const _x5=document.createElement('div');_x5.className='header-controls';const home=document.createElement('a');home.className='main-home-link';home.href=_x1+"?lang="+(lang.startsWith("zh")?"zh-Hant":lang);const _x6=_x2[lang]||_x2.en;home.setAttribute('aria-label','Open Fencing — '+_x6);home.innerHTML='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 10 9-7 9 7M5 9v11h5v-6h4v6h5V9"/></svg><span></span>';home.querySelector('span').textContent=_x6;_x3.insertBefore(_x5,_x4);_x5.append(home,_x4);}const _x7=_x3?.querySelector('.main-home-link');if(_x7){document.querySelectorAll('a[href]').forEach(a=>{const u=new URL(a.getAttribute('href'),document.baseURI);if(a!==_x7&&u.origin==='https://worldopenfencing.github.io'&&u.pathname==='/')a.remove();});}const hero=document.querySelector('.landing .hero');if(hero){hero.classList.add('has-fencing-art');hero.querySelector(':scope > svg')?.remove();}})();const $=id=>document.getElementById(id),A=(n,f)=>Array.from({length:n},(_,j)=>f(j)),esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
$('language').onchange=e=>{const u=new URL(route[e.target.value],location.href);if(demoMode)u.searchParams.set('demo','1');location.href=u.href}
const names=()=>{try{return parseRoster(d.list).map(r=>r.map(esc))}catch{return[]}}
function init(){if(I<0)return
let f='',pool=[0,8].includes(I),_x8=pool||I===1||I===5
function field(k,v='',lo,hi,type=lo?'number':'text'){d[k]??=v
f+='<label>'+T[k]+'<input data-k="'+k+'" type="'+type+'" value="'+esc(d[k])+'" '+(type==='number'?'required min="'+lo+'" max="'+hi+'"':'maxlength="48"')+'></label>'}if(I<5||I===8)[12,13,14,...(I===4?[]:[15,16])].forEach(k=>field(k,'',0,0,k===13?'date':'text'))
if(_x8||I>=6)field(20,I===1?16:I===5?5:I===0?6:24,I===1?2:3,I===1?128:I===5?10:512)
if(pool||I===6||I===7)field(21,I===0?1:4,1,170)
if(I===6||I===7)field(22,16,1,512)
if(I===7){[4,4,5,15,30,5].forEach((v,j)=>field(j+23,v,j<4?1:0,600,'number'));field(29,'09:00',0,0,'time')}$('fields').innerHTML=f
if(_x8)$('more').innerHTML='<p>'+T[39]+'</p><textarea data-k="list" aria-label="'+T[39]+'" placeholder="1. …">'+esc(d.list||'')+'</textarea><small>'+T[40]+'</small>'
if(pool)$('more').innerHTML+='<p><input type="checkbox" id="spread" '+(d.spread?'checked':'')+' onchange="d.spread=this.checked;save();render()"> '+T[70]+'</p><button onclick="document.body.classList.toggle(&quot;mini&quot;)">＋ / −</button>'
if(I===5)$('clear').textContent=T[36]+' ('+T[61]+' + '+T[62]+')'
if(I===7){document.querySelector('[data-k="29"]').required=true;const _x9=document.createElement('label');_x9.textContent=U[16];const _xa=document.createElement('input');_xa.type='time';_xa.dataset.k='target';_xa.value=d.target||'';_x9.append(_xa);$('fields').append(_x9);}if(_x8)rosterControls();if([0,1,8].includes(I))setupRosterGrid();$('pane').oninput=e=>{let k=e.target.dataset.k;if(!k)return;if(I===5&&k==='20'){d['names'+d[20]]=d.list||'';d.list=d['names'+e.target.value]||'';let box=document.querySelector('textarea');box.value=d.list;delete box.dataset.ok}d[k]=e.target.value;if(k==='20'&&[0,1,8].includes(I))refreshRosterGrid();save();render()}
$('clear').onclick=async()=>{if(demoMode){location.reload();return}if(confirm(T[37])){d={};if(await save()){try{localStorage.removeItem('openfencing.tools.2.'+I)}catch{}location.reload()}else if(!conflict)location.reload()}}
$('state').textContent=demoMode?dl[1]:T[stored?34:35];render()}const table=(heads,rows,c='')=>'<table class="'+c+'"><thead><tr>'+heads.map(h=>'<th>'+h+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')+'</tbody></table>'
const meta=()=>[12,13,14,15,16].filter(k=>d[k]!=null).map(k=>T[k]+'　'+(esc(d[k])||'____________')).join('　 ')
const page=(s,h='')=>'<article><h2>'+T[I]+'　'+h+'</h2>'+meta()+s+'</article>'
const sign=()=>'<p>'+T[17]+'　 A __________________　 B __________________　 '+T[16]+' __________________</p>'
function render(){if(I===5)return ranking()
let n=+d[20],g=+d[21],q=+d[22],list=names(),out=$('out'),b=$('print')
b.disabled=true
let err=m=>out.innerHTML='<p class="error">'+m+'</p>'
if(document.querySelector('#fields :invalid'))return err(T[38])
if(g&&(n<3*g||n>10*g))return err(T[55])
if(q>n)return err(T[58])
let raw=[];try{raw=parseRoster(d.list)}catch{return err(U[14])}if(list.length&&list.length!==n)return err(T[40])
b.disabled=false
let name=i=>list[i-1]?.[0]||'',_xb=A(g,()=>[])
if(g)for(let i=0;i<n;i++)_xb[Math.floor(i/g)%2?g-1-i%g:i%g].push(i+1)
let s=''
if(I===0||I===8){let _xc=spread(_xb,list)
if(_xc.length)s='<p class="error">'+T[71]+' · Pool '+_xc.join(', ')+'</p>'
s+=_xb.map((a,j)=>{let m=a.length,rows=a.map((x,k)=>[k+1,name(x),list[x-1]?.[1]||'',...A(m,l=>k===l?'╳':''),...Array(6).fill('')])
return page(table(['#',T[18],T[19],...A(m,k=>k+1),'V','V/M','TS','TR','IND',T[41]],rows,'sheet')+'<b>'+T[[6,7].includes(m)?32:56]+'</b><div class="order">'+pairs(m).map(([x,y],k)=>'<span><em>'+(k+1)+'</em>'+x+' – '+y+'</span>').join('')+'</div><p>'+T[16]+' / '+T[17]+' _________________________</p>','Pool '+(j+1)+' / '+g)}).join('')}if(I===1)s=bracket(n,i=>name(i)+(list[i-1]?.[1]?' / '+list[i-1][1]:''))
if(I===2)s=page(table(['#',T[18]+' A',T[46]+' A',T[46]+' B',T[18]+' B',T[45],T[16]+' / '+T[17]],A(15,j=>[j+1,...Array(6).fill('')])))
if(I===3)s=page('<p>A '+(demoMode?esc(U[23]):'__________________________')+'　 B '+(demoMode?esc(U[24]):'__________________________')+'</p>'+table(['#','A',T[18]+' A',T[46]+' A','≤',T[46]+' B',T[18]+' B','B'],['34','16','25','14','35','26','15','24','36'].map(([a,b],j)=>[j+1,a,demoMode?'A'+a:'',demoMode?5*(j+1):'',5*(j+1),demoMode?3*(j+1):'',demoMode?'B'+b:'',b]))+'A ↔ ___________________　 B ↔ ___________________'+sign())
if(I===4)s=page('<div class="steps">'+A(4,j=>'<div><h2>'+T[84+j]+'</h2>'+T[88+j].split(',').map((item,z)=>{let k=j*8+z;return'<label><input type=checkbox '+(d['c'+k]?'checked':'')+' onchange="d.c'+k+'=this.checked;save()"> '+item+'</label>'}).join('')+'</div>').join('')+'</div>')
if(I===6||I===7){let _xd=_xb.map(a=>a.length*(a.length-1)/2),p=_xd.reduce((x,y)=>x+y,0)
s='<p>'+T[52]+'　'+_xb.map(x=>x.length).join(' / ')+'</p>'+table([T[52],T[53],T[31]],[[p,q-1,p+q-1]])
if(I===7){let cap=Math.min(+d[23],+d[24]),[h,m]=(d[29]||'09:00').split(':').map(Number),_xe=h*60+m;let p=renderTimePlan(_xd,q,cap,_xe);s+='<div class="num">'+T[30]+' '+p.clock(p.end)+' · '+p.mins+' min</div>'+timeSummary(p,_xd,q,_xe)+table(['',T[29],'min',T[30]],p.rows)+'<small>'+T[54]+'</small>'+comparePlans(p.clock(p.end),p.mins)}s=page(s)}out.innerHTML=s
if(poolTool())addPoolExport(_xb,raw);}function poolTool(){return[0,8].includes(I)}const uiLang=(document.documentElement.lang||'en').split('-')[0];const demoLabels={ja:['サンプルで試す','サンプル：保存されません','通常画面に戻る'],en:['Try sample','Sample — not saved','Return to normal'],fr:['Essayer un exemple','Exemple — non enregistré','Retour'],zh:['試用範例','範例 — 不會儲存','返回一般模式'],es:['Probar ejemplo','Ejemplo — no se guarda','Volver']};const dl=demoLabels[uiLang]||demoLabels.en;;(()=>{if(location.origin!=='https://worldopenfencing.github.io'||window.WorldOpenFencing||document.querySelector('script[data-wof-shared]'))return;const _xf=document.createElement('script');_xf.src='/shared/site.js?v=1';_xf.dataset.wofShared='true';_xf.async=true;document.head.appendChild(_xf);})();