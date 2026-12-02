import assert from "node:assert/strict";
let checked=0;const ok=x=>{assert.ok(x);checked++;};
for(const H of [3,4,5,7,12,30])for(const n of [H*H,H*H+1,H*H+H-1,H*H+2*H+1,3*H*H+1]){
 const m=Math.floor(n/H),r=n-m*H,ls=Array.from({length:m},(_,i)=>H+(i<r?1:0));
 ok(ls.reduce((a,b)=>a+b,0)===n);
 const part=[], end=[];for(let j=0;j<m;j++)for(let k=0;k<ls[j];k++){part.push(j);end.push(k===0||k===ls[j]-1);}
 let q=0,v=0,C=0;
 for(let a=0;a<Math.min(10,m);a++)for(let b=0;b<Math.min(7,m);b++)for(let c=0;c<Math.min(4,m);c++)for(let d=0;d<Math.min(4,m);d++){
  const n0=[ls[a],ls[b],ls[c],ls[d]], V=n0.reduce((p,x)=>p*x,1);
  const E=n0.reduce((p,x)=>p+V*(1-1/x),0);
  q+=E-V+1;v+=V;C++;
 }
 ok(Math.abs(3*v-q)<=4*v/H);
 ok(C>0);
 for(let x=0;x<n;x++)if(part[x]!==part[(x+1)%n])
   ok(end[x]&&end[(x+1)%n]);
}
for(const e of [.00001,.0001,.001,.01,.04]){
 const h=Math.sqrt(e),G=t=>-4.5*Math.log(t);
 ok(Math.abs(-G(1+h)/h-4.5)<=5*h);
 ok(Math.abs(G(1-h)/h-4.5)<=7*h);
}
for(const H of [4,5,11,31,50]){
 // For an integer box [0,H]^4, count free edges and rooted forest size.
 const free=4*H*(H-1)**3;
 const tree=(H-1)**4;
 const rank=free-tree;
 ok(Math.abs(rank-3*H**4)<=13*H**3);
 const faces=6*H**2*(H+1)**2;
 ok(Math.abs(1.5*faces-3*rank)<=64*H**3);
}
console.log(checked+" box-boundary, Gaussian-rank and secant checks");
