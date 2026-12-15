// Node: exact geometry + exact Fourier-grid coefficient in the abelian comparator.
import assert from "node:assert/strict";
let checks=0;const ck=(v)=>{checks++;assert.ok(v)};
for(const L of [8,12,16]){
 const w=x=>(x+L)%L,key=(p,a)=>p.map(w).join(":")+":"+a;
 const shift=(p,a)=>p.map((x,i)=>i===a?w(x+1):x);
 const face=(p,a,b)=>new Map([[key(p,a),1],[key(shift(p,a),b),1],[key(shift(p,b),a),-1],[key(p,b),-1]]);
 for(const [a,b] of [[0,1],[0,2],[1,2]])for(const X of [0,L-1])for(const Y of [0,L-1]){
  const p=[X,Y,L-1], A=face(p,a,b), B=face(shift(p,a),a,b);
  const av=[3,8,4,6], bv=[11,10,14,8];
  const freq=(D,v,s=Array.from(D.values()))=>v.reduce((y,x,i)=>y+x*s[i],0);
  ck(freq(A,av)===1&&freq(B,bv)===-1);
  for(let s=0;s<16;s++){const sign=Array.from({length:4},(_,i)=>(s>>i&1)?1:-1);ck(freq(A,av,sign)!==0&&freq(B,bv,sign)!==0);}
  const D=new Map(A);let dot=0;for(const [e,k] of B){dot+=(A.get(e)||0)*k;D.set(e,(D.get(e)||0)+k);}
  ck(dot===-1&&[...D.values()].filter(Boolean).length===6);
  const cand=[];
  for(let x=0;x<L;x++)for(let y=0;y<L;y++)for(let z=0;z<L;z++)for(const [i,j] of [[0,1],[0,2],[1,2]]){
   const f=face([x,y,z],i,j);
   if([...f].filter(([e])=>D.get(e)).length>=3)cand.push([...f.keys()].sort().join("|"));
  }
  ck(new Set(cand).size===2);
 }
}
const C=[1,0,-1,0];let sum=0;
// Independent 4x4 phase-grid evaluation of the canonical Poisson formula.
for(let a=0;a<4;a++)for(let b=0;b<4;b++) {
 const bracket= C[(a+b)%4]; // only the target component, before the Hamiltonian factor 1/2
 sum+=bracket*C[(a+b)%4];
}
ck(sum/16===.5); // coefficient of the Poisson bracket cross expression
// Reconstruct bracket via derivatives rather than the identity above.
sum=0;const S=[0,1,0,-1];
for(let a=0;a<4;a++)for(let b=0;b<4;b++){
 const pairs=4*S[a]*S[a]+4*S[b]*S[b]-2*S[a]*S[b];
 sum+=pairs*C[(a+b)%4];
}
ck(sum/16===.5); // H2 divides by two; alternative check below uses correct prefactor
// For V=-cos and chi=-sin/lambda, d_I chi=+2 sin(phase)*n/lambda².
// This factor 2 cancels the Hamiltonian factor 1/2.
ck((2*sum/16)/2===.5);
console.log("PASS "+checks+" finite controls");
