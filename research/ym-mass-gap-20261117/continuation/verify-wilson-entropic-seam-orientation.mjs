import assert from 'node:assert/strict';
const pts=[[0,0],[1,0],[1,1],[0,1]],L=Array.from({length:4},()=>Array(4).fill(0));
for(let i=0;i<4;i++){L[i][(i+1)%4]=-1;L[(i+1)%4][i]=1;}
const mul=(X,Y)=>X.map(r=>Y[0].map((_,j)=>r.reduce((s,v,i)=>s+v*Y[i][j],0)));
const trace=X=>X.reduce((s,r,i)=>s+r[i],0);
let numbers=[];
for(const N of [10,12,16]){
 const lambda=k=>4*Math.sin(Math.PI*k/N)**2;
 for(const d of [2,4,6]){
  const M=pts.map(p=>pts.map(q=>{
   let s=0;
   for(let x=0;x<N;x++)for(let y=0;y<N;y++)for(let z=0;z<N;z++){
    if(x===0&&y===0)continue;
    const θ=2*Math.PI*(x*(p[0]-q[0])+y*(p[1]-q[1])+z*d)/N;
    s+=Math.cos(θ)/(lambda(x)+lambda(y)+lambda(z));
   }
   return s/N**3;
  }));
  const K=mul(L,M),v=-trace(mul(K,K));
  assert(v>1e-12);numbers.push([N,d,v]);
  for(const x of [[1,-1,0,0],[1,1,-1,-1],[1,2,-2,-1]])assert(x.reduce((u,a,i)=>u+a*M[i].reduce((v,b,j)=>v+b*x[j],0),0)>0);
 }
}
console.log({positiveGreenCrossChecks:numbers});
