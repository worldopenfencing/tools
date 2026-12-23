function pairs(n){let seq={6:'12 43 65 31 26 54 16 35 42 51 64 23 14 52 36',7:'14 25 36 71 54 23 67 51 43 62 57 31 46 72 35 16 24 73 65 12 47'}[n]
if(seq)return seq.split(' ').map(s=>[+s[0],+s[1]])
let a=A(n+n%2,j=>j+1),r=[]
for(let j=1;j<a.length;j++){for(let k=0;k<a.length/2;k++){let x=a[k],y=a.at(-1-k);if(x<=n&&y<=n)r.push([x,y])}a.splice(1,0,a.pop())}return r}function spread(slots,list){const club=i=>(list[i-1]?.[1]||'').trim().toLowerCase()
const _x0=a=>{let c=a.map(club).filter(Boolean);return c.length-new Set(c).size}
if(d.spread&&list.length){for(let j=0;j<slots.length;j++){let a=slots[j]
for(let i=0;i<a.length;i++){if(!club(a[i])||!a.slice(0,i).some(v=>club(v)===club(a[i])))continue
outer:for(let k=0;k<slots.length;k++){let b=slots[k];if(a===b)continue
let _x1=_x0(a)+_x0(b)
for(let t of[i,...b.map((_,z)=>z)]){if(t>=b.length)continue
let x=a[i],y=b[t];a[i]=y;b[t]=x
if(_x0(a)+_x0(b)<_x1)break outer
a[i]=x;b[t]=y}}}}}return slots.filter(_x0).map(a=>slots.indexOf(a)+1)}