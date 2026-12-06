import assert from "node:assert/strict";
// Support and weighted trace inequalities on rational test spectra.
// Used only as an algebraic fixture; compact convergence is proved separately.
const scales=[1000n,600n,300n,100n,90n,89n,87n,43n];
let fixtures=0, windows=0, excited=0, vacuum=0;
for(let seed=0;seed<90;seed++){
 const d=scales.map((v,i)=>v-(i>0?BigInt(seed%3):0n)), dim=d.length;
 const S=Array.from({length:dim},(_,i)=>Array.from({length:dim},(_,j)=>BigInt(((i+j)*31+i*j*17+seed*13)%63-31)**2n));
 S[0][0]=0n;
 const totalS2=S.reduce((x,row)=>x+row.reduce((a,f,j)=>a+f*d[j]**2n,0n),0n);
 const F0=S[0].reduce((a,b)=>a+b,0n);
 for(let k=2;k<=5;k++)for(let l=2;l<=5;l++){
  const K=BigInt(k),L=BigInt(l),N=K+L;
  let score=0n, mixed=0n, soft=0n;
  for(let i=0;i<dim;i++)for(let j=0;j<dim;j++){
   const w=d[i]**K*d[j]**L*S[i][j];score+=w;
   if(i>0&&j>0)mixed+=w;
   if(d[i]!==d[j] && 5n*(d[i]<d[j]?d[i]:d[j])>4n*(d[i]>d[j]?d[i]:d[j])){
    assert(i>=3&&j>=3);soft+=w;
   }
  }
  const lead=S[0][1]*(d[0]**K*d[1]**L+d[1]**K*d[0]**L);
  assert(0n<=mixed&&mixed<=d[1]**(N-2n)*totalS2);excited++;
  assert(soft<=d[3]**(N-2n)*totalS2);if(soft>0n)windows++;
  assert(0n<=score-lead-mixed&&score-lead-mixed<=F0*(d[0]**K*d[2]**L+d[2]**K*d[0]**L));vacuum++;
 }
 fixtures++;
}
console.log({fixtures,windows,excited,vacuum});
