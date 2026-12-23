function bracket(n,name){let _x0=[1,2]
while(_x0.length<n){let z=_x0.length*2+1;_x0=_x0.flatMap(x=>[x,z-x])}let _x1=Math.ceil(_x0.length/16)
function tree(labels,title,win){let a=labels.length,_x2=Math.log2(a),w=1100/(_x2+1),s='<svg class="tree" viewBox="0 0 1110 590" xmlns="http://www.w3.org/2000/svg">'
for(let l=0;l<=_x2;l++){let h=550/(a>>l),x=l*w+3
s+='<text x="'+x+'" y="18" fill="#116b68" font-weight="bold">'+(l===_x2?win:'T'+((a>>l)*(win===T[45]?1:_x1)))+'</text>'
for(let j=0;j<a>>l;j++){let y=40+(j+.5)*h,txt=l===0?labels[j]:l===1&&labels[j*2+1]==='BYE'?labels[j*2]:''
s+='<text x="'+x+'" y="'+(y-6)+'" font-size="15" '+(txt.length>19?'textLength="'+(w-30)+'" lengthAdjust="spacingAndGlyphs"':'')+'>'+txt+'</text><path stroke="#345168" fill="none" d="M'+x+' '+y+'h'+(w-16)+(l===_x2?'':'v'+(j%2?-h/2:h/2)+'h16')+'"/>'}}return page(s+'</svg>',title)}let s=A(_x1,j=>tree(_x0.slice(j*16,j*16+16).map(k=>k>n?'BYE':k+' '+name(k)),'T'+_x0.length+' · '+(j+1)+' / '+_x1,_x1===1?T[45]:'W'+(j+1))).join('')
if(_x1>1)s+=tree(A(_x1,j=>'W'+(j+1)),T[53],T[45])
return s}