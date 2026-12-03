import assert from "node:assert/strict";
let count=0,state=9612;
const rr=()=>((state=(Math.imul(1664525,state)+1013904223)>>>0)/4294967296);
const ck=x=>{assert.ok(x);count++};
const mm=(A,B)=>A.map(r=>B[0].map((_,j)=>r.reduce((s,x,i)=>s+x*B[i][j],0)));
const normalize=G=>{const z=Math.max(...G.flat());return G.map(row=>row.map(x=>x/z));};
const chi=G=>{let d=0;for(let x=0;x<G.length;x++)for(let u=0;u<x;u++)for(let y=0;y<G[0].length;y++)for(let v=0;v<y;v++)d=Math.max(d,Math.abs(Math.log(G[x][y])+Math.log(G[u][v])-Math.log(G[x][v])-Math.log(G[u][y])));return d};
for(let it=0;it<160;it++){
 const b=.2+2.4*rr(),n=2+it%7,d=2+it%4;
 let G=Array.from({length:d},()=>Array.from({length:d},()=>Math.exp(b*(2*rr()-1))));
 for(let k=1;k<n;k++){
  const K=Array.from({length:d},()=>Array.from({length:d},()=>Math.exp(b*(2*rr()-1))));
  const U=Array.from({length:d},()=>Math.exp(5*(2*rr()-1)));
  G=normalize(mm(G.map(row=>row.map((x,j)=>x*U[j])),K));
 }
 const c=chi(G);
 ck(c<=4*b*Math.tanh(b)**(n-1)+1e-11);
 const u=G.map(row=>row.reduce((r,v)=>r+v,0)),v=G[0].map((_,j)=>G.reduce((r,row)=>r+row[j],0)),z=u.reduce((r,x)=>r+x,0);
 for(let i=0;i<d;i++)for(let j=0;j<d;j++)ck(Math.abs(Math.log(G[i][j]*z/(u[i]*v[j])))<=c+1e-11);
}
function grid(n,M){
 const m=Math.floor(n/M),rem=n-m*M,coords=new Set();let z=0;
 for(let j=0;j<m;j++){coords.add(z);z+=M+Math.floor(rem/m)+(j<rem%m?1:0);}
 ck(z===n);return coords;
}
for(let i=0;i<30;i++){
 const M=3+i%8, n=3*M+1+i%11,A=grid(n,M),B=grid(n,M+1),C=grid(n,Math.max(3,M-1)), sets=[A,B,C];
 const degree=x=>sets.reduce((s,p,j)=>s+Number(p.has(x[j])),0), active=x=>degree(x)>=2;
 for(let x=0;x<n;x++)for(let y=0;y<n;y++)for(let z=0;z<n;z++){
  const p=[x,y,z];if(!active(p))continue;
  let k=0;for(let j=0;j<3;j++)for(const d of [-1,1])k+=Number(active(p.map((v,i)=>i===j?(v+d+n)%n:v)));
  ck(k===(degree(p)===3?6:2));
 }
}
console.log(count+" true cyclic-geometry and likelihood checks passed");
