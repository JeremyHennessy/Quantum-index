import assert from 'node:assert/strict';
let seed=42297,norms=0,sharp=0,spectators=0;
const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)%103)/103;
const dot=(x,y)=>x.reduce((s,w,i)=>s+w*y[i],0);
for(let i=0;i<300;i++){
 const size=2+(i%7), A=Array.from({length:size},(_,j)=>j===0?1:0.5+rand()*0.48);
 const B=A.map(()=>A.map(()=>2*rand()-1));
 const N=4+i%9,d=1,N4=N/4,L=N4-d, Z=A.reduce((s,x)=>s+x**N,0);
 const mask=A.map((x,j)=>j&&x<0.83);
 const pi=A.reduce((s,x,j)=>s+(mask[j]?x**N:0),0)/Z;
 for(let g=1;g<=Math.floor((N-2*d)/2);g++){
  const h=N-2*d-g;
  assert(h-2*L>0);
  const W=B.map(row=>row.map((b,j)=>b*A[j]**L));
  const fourth=W.reduce((s,x)=>s+W.reduce((t,y)=>t+dot(x,y)**2,0),0)/Z;
  const left=B.reduce((s,row,k)=>s+row.reduce((t,b,j)=>t+(mask[k]&&mask[j]?b*b*A[k]**g*A[j]**h:0),0),0)/Z;
  assert(left>=0&&left<=Math.sqrt(fourth*pi)+1e-12);
  if(pi>0){
    const scale=pi**(-0.25);
    const q4=Array.from(A,(x,j)=>mask[j]?scale**4*x**N:0).reduce((s,x)=>s+x,0)/Z;
    const ratio=Array.from(A,(x,j)=>mask[j]?scale**2*x**N:0).reduce((s,x)=>s+x,0)/Z;
    assert(Math.abs(q4-1)<1e-12&&Math.abs(ratio-Math.sqrt(pi))<1e-12);sharp++;
  }
  norms++;
 }
}
for(const p of [.02,.1,.3,.7])for(const n of [5,10,20,30,60]){
 let mass=0,mean=0,cn=1;
 for(let k=0;k<=n;k++){
   const m=cn*p**k*(1-p)**(n-k);
   mass+=m;mean+=k*m;cn*=((n-k)/(k+1));
 }
 assert(Math.abs(mass-1)<1e-12&&Math.abs(mean-n*p)<1e-10);spectators++;
}
console.log({allocationAndBoundChecks:norms,sharpnessChecks:sharp,spectatorChecks:spectators});
