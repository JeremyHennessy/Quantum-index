import assert from 'node:assert/strict';
let checks=0; const ok=x=>{assert.ok(x);checks++};
const mm=(A,B)=>A.map(r=>B[0].map((_,j)=>r.reduce((s,v,i)=>s+v*B[i][j],0)));
const plus=(A,B)=>A.map((r,i)=>r.map((v,j)=>v+B[i][j]));
const sq=A=>A.flat().reduce((s,v)=>s+v*v,0);
const I=(n)=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?1:0));
const zero=(n)=>I(n).map(x=>x.map(()=>0));
function approx(a,b){ok(Math.abs(a-b)<=1e-10*Math.max(1,Math.abs(a),Math.abs(b)))}
const H=[[1,1,1,1],[1,1,-1,-1],[1,-1,1,-1],[1,-1,-1,1]];
const A=[[0,1,-1,0],[-1,0,0,1],[1,0,0,-1],[0,-1,1,0]];
for(const L of [[1,.5,.5,.125],[1,.5,.25,.125],[1,.875,.0625,.03125]]){
 const Q=H.map((r,i)=>H.map((s,j)=>r.reduce((a,v,l)=>a+v*L[l]*s[l]/4,0)));
 ok(Q.flat().every(x=>x>0));const Z=A.map(r=>r.map(v=>v/128));
 const R=Z.map((r,i)=>r.map((v,j)=>v/Q[i][j]));
 const r2=R.reduce((a,r,i)=>a+r.reduce((a,v,j)=>a+Q[i][j]*v*v/4,0),0);
 const delta=4*Math.min(...Q.flat()),D=4*Math.max(...Q.flat());let q=I(4),K=zero(4),C=zero(4);
 const R2=R.map((r,i)=>r.map((v,j)=>Q[i][j]*v*v));
 for(let k=1;k<=24;k++){
  C=plus(plus(mm(C,Q),mm(K,Z).map(r=>r.map(v=>v*2))),mm(q,R2));
  K=plus(mm(K,Q),mm(q,Z));q=mm(q,Q);
  const Ctotal=C.flat().reduce((a,b)=>a+b,0)/4;
  approx(Ctotal,k*r2);
  const ret=K.reduce((a,r,i)=>a+r.reduce((b,v,j)=>b+v*v/(4*q[i][j]),0),0);
  ok(ret<=k*k*L[1]**(2*k-2)*D/(1-(1-delta)**k)*r2+1e-11);
  const uncond=2*(Ctotal-ret);
  ok(uncond>=-1e-11);
  const qhat=mm(mm(H,K),H).map(r=>r.map(x=>x/4));
  const ahat=mm(mm(H,Z),H).map(r=>r.map(x=>x/4));
  for(let i=0;i<4;i++)for(let j=0;j<4;j++){
   const divided=L[i]===L[j]?k*L[i]**(k-1):(L[i]**k-L[j]**k)/(L[i]-L[j]);
   approx(qhat[i][j],divided*ahat[i][j]);if(i===j||i===0||j===0)approx(qhat[i][j],0);
  }
  if(L[1]>L[2])ok(ret<=sq(Z)*L[1]**(2*k-2)/(1-L[2]/L[1])**2/(1-(1-delta)**k)+1e-11);
 }
}
console.log(JSON.stringify({checks}));