import assert from 'node:assert/strict';
let checks=0;const ck=x=>{assert.ok(x);checks++;};
const mm=(A,B)=>A.map((r,i)=>B[0].map((_,j)=>r.reduce((s,v,k)=>s+v*B[k][j],0)));
for(let trial=1;trial<=40;trial++){
 const T=[[.5+trial/120,.18],[.18,.8+trial/230]], P=[[[1,0],[0,1]]], N=16, g=[.7,-.27];
 for(let t=0;t<N;t++)P.push(mm(P[t],T));
 for(const W of [0,1]){
  const n=12,Z=P[N][W][W], norms=[], fs=[];
  for(let k=0;k<=n;k++){
   const mk=(i)=>P[k][W][i]*P[N-k][i][W]/Z;
   fs[k]=[0,1].map(i=>{
     const den=P[N-k][i][W];
     return den?g.reduce((a,b,j)=>a+b*P[n-k][i][j]*P[N-n][j][W],0)/den:0;
   });
   norms[k]=fs[k].reduce((z,a,i)=>z+mk(i)*a*a,0);
  }
  let acc=0;
  for(let k=2;k<=n;k++){
   let v=0;
   for(let i=0;i<2;i++){
    const q=[0,1].map(j=>T[i][j]*P[N-k][j][W]/P[N-k+1][i][W]);
    ck(Math.abs(q[0]+q[1]-1)<1e-12);
    const e=q.reduce((a,b,j)=>a+b*fs[k][j],0);
    ck(Math.abs(e-fs[k-1][i])<1e-12);
    v+=P[k-1][W][i]*P[N-k+1][i][W]/Z*q.reduce((a,b,j)=>a+b*(fs[k][j]-e)**2,0);
   }
   ck(Math.abs(v-(norms[k]-norms[k-1]))<1e-12);acc+=v;
  }
  ck(Math.abs(acc-(norms[n]-norms[1]))<1e-12);
 }
}
console.log(checks+" finite bridge and martingale increment checks passed");
