// Numeric controls for torus packing and the sparse pairing argument (not Wilson spectra).
const check=(b,s)=>{if(!b)throw Error(s)};
let packing=0,schur=0,rankOne=0,conv=0;
for(let L of [24,36,48,60])for(let R of [3,4,6,9]){
 let n=Math.max(1,Math.floor(L/R)), grid=Array.from({length:n},(_,i)=>Math.floor(L*i/n)), ds=v=>Math.min(v,L-v);
 let row=0;
 for(let x of grid)for(let y of grid)for(let z of grid){let r=ds(x)+ds(y)+ds(z); if(!r)continue;check(r>=R,'packing');row+=1/(1+r)**7;packing++}
 check(row*R**7<20,'summable packing')
}
for(let n=2;n<=30;n++){
 let E=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i==j?0:(((7*i-11*j)%3===0)?-1:1)/(10*(1+Math.abs(i-j))**3)));
 let rows=E.map(r=>r.reduce((a,b)=>a+Math.abs(b),0)),cols=Array.from({length:n},(_,j)=>E.reduce((a,b)=>a+Math.abs(b[j]),0));
 let bound=Math.sqrt(Math.max(...rows)*Math.max(...cols));
 let f=Array.from({length:n},(_,i)=>Math.cos(i));let output=E.map((r,i)=>f[i]+r.reduce((v,x,j)=>v+x*f[j],0));
 check(Math.hypot(...output)>=(1-bound)*Math.hypot(...f)-1e-10,'nonselfadjoint Schur');schur++;
 const all=Array(n).fill(0);all[0]=1;all[1]=-1;check(all.reduce((a,b)=>a+b,0)===0,'rank-one diagonal not enough');rankOne++;
}
for(let r=1;r<240;r++){const k=2;let near=Math.exp(-r/4)*2, far=2/(1+r/(4*k))**9;
 check((near+far)*(1+r)**7<1e8,'time split tail');conv++}
console.log(JSON.stringify({packing,schur,rankOne,conv}));
