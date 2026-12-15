// Run: node verify-wilson-hot-posterior-score-2026-12-15.mjs
import assert from 'node:assert/strict';
let seed=49261;
const u=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32)*2-1;
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
const plus=(a,b,f=1)=>a.map((x,i)=>x+f*b[i]);
const norm=a=>Math.sqrt(dot(a,a));
const from=(n,f)=>Array.from({length:n},(_,i)=>f(i));
for(let trial=0;trial<192;trial++){
 const n=3+trial%6, rows=14+trial%9;
 const cols=[];
 for(let i=0;i<n;i++){
  let v=from(rows,u);
  for(const c of cols)v=plus(v,c,-dot(v,c));
  const l=norm(v); cols.push(v.map(x=>x/l));
 }
 const J=from(rows,()=>from(n,u)), Q=from(n,()=>from(n,u));
 const S=from(n,i=>from(n,j=>(Q[i][j]+Q[j][i])/2));
 const H=from(rows,e=>from(n,i=>cols[i][e]));
 const sc=H.map((h,e)=>2*dot(h,S.map(row=>dot(row,J[e]))));
 const weighted=sc.reduce((s,x,e)=>s+x*x/dot(J[e],J[e]),0);
 const upper=4*S.reduce((s,row)=>s+dot(row,row),0);
 assert(weighted<=upper+1e-9);
 const b=from(rows,u);
 const C=from(n,i=>from(n,j=>dot(cols[i],J.map((r,e)=>b[e]*r[j]))));
 const v=2*C.reduce((s,r,i)=>s+r.reduce((t,x,j)=>t+((x+C[j][i])/2)**2,0),0);
 assert(v<=2*J.reduce((s,r,e)=>s+b[e]**2*dot(r,r),0)+1e-9);
}
// Three adjoint rotations, exact constant Fourier block eigenvalue.
for(let k=4;k<=18;k++){
 const e=2**(-k), c=Math.cos(e), s=Math.sin(e);
 const R=[
 [[1,0,0],[0,c,-s],[0,s,c]],
 [[c,0,s],[0,1,0],[-s,0,c]],
 [[c,-s,0],[s,c,0],[0,0,1]]];
 const a=8*Math.sin(e/2)**2;
 for(let i=0;i<3;i++)for(let j=0;j<3;j++){
  const direct=R.reduce((m,r)=>m+2*(i===j)-r[i][j]-r[j][i],0);
  assert(Math.abs(direct-(i===j?a:0))<2e-15);
 }
}
console.log('PASS: 192 covariance/frame budgets and 15 coherent SU(2) constant-mode blocks');
