import assert from "node:assert/strict";
let seed=234566127;
const r=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
const d=4;
const mat=f=>Array.from({length:d},(_,i)=>Array.from({length:d},(_,j)=>f(i,j)));
const tr=A=>A.reduce((s,row,i)=>s+row[i],0);
const mult=(A,B)=>mat((i,j)=>A[i].reduce((s,x,k)=>s+x*B[k][j],0));
const prod=(xs)=>xs.reduce(mult,mat((i,j)=>+(i===j)));
const tol=1e-9;
for(let i=0;i<384;i++){
 const L=mat((x,y)=>r()+.05);
 const coef=Array.from({length:d},r);
 const c=.3+.6*r(), eps=.0001+.075*r();
 const gram=u=>mat((x,y)=>L[x].reduce((s,e,k)=>s+e*L[y][k]*u(k),0));
 const T=gram(()=>1), Tplus=gram(()=>c), D=gram(k=>eps*c*coef[k]);
 const Tp=mat((x,y)=>T[x][y]-D[x][y]);
 const N=8, len=2, count=N-2*len;
 const T2=mult(T,T), Z=tr(prod(Array(N).fill(T)));
 assert.ok(tr(prod(Array(N).fill(Tplus)))<=Z+tol);
 assert.ok(tr(prod(Array(N).fill(D)))<=eps**N*Z+tol);
 const k1=mat((x,y)=>T2[x][y]*(2*r()-1));
 const k2=mat((x,y)=>T2[x][y]*(2*r()-1));
 const seq=(A,B,M)=>[A,M,B,M,M,M];
 for(const [A,B] of [[k1,k2],[k1,T2],[T2,k2],[T2,T2]]){
   const old=tr(prod(seq(A,B,T))), mod=tr(prod(seq(A,B,Tp)));
   assert.ok(Math.abs(old-mod)/Z<=count*eps+tol);
 }
 const m=(A,B,M)=>tr(prod(seq(A,B,M)));
 const z=m(T2,T2,Tp);
 const cv=(M,den)=>m(k1,k2,M)/den-m(k1,T2,M)*m(T2,k2,M)/den**2;
 assert.ok(z/Z>=1-count*eps-tol);
 assert.ok(Math.abs(cv(T,Z)-cv(Tp,z))<=6*count*eps/(1-count*eps)+tol);
 for(let j=0;j<20;j++){
   const v=Array.from({length:d},()=>2*r()-1);
   const q=(A)=>v.reduce((s,x,l)=>s+x*A[l].reduce((t,y,k)=>t+y*v[k],0),0);
   assert.ok(q(D)>=-tol&&q(D)<=eps*q(Tplus)+tol&&q(Tp)>=-tol);
 }
}
console.log("PASS: 384 signed periodic telescopes and 7,680 form checks.");
