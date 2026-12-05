import assert from 'node:assert/strict';
let blocks=0,twoLevel=0,collapse=0;
const range=(k)=>Array.from({length:k},(_,i)=>BigInt(i));
let seed=468125;
const rnd=m=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return BigInt(Math.floor(seed/2**32*m));};
for(let trial=0;trial<9000;trial++){
 const n=3n+rnd(8),r=1n+rnd(Number(n-1n)),b=n-r,D=12n;
 const x=range(4).map(()=>1n+rnd(8));
 const m=range(4).map(()=>range(4).map(()=>rnd(7)-3n)),ell=range(4).map(()=>range(4).map(()=>rnd(7)-3n));
 // The row and column 1-norms of M/D, L/D are <=1, hence their operator norms <=1.
 for(const [I,J] of [[[0,1],[0,1]],[[0,1],[2,3]],[[2,3],[0,1]],[[2,3],[2,3]]]){
  const sum=I.reduce((s,i)=>s+J.reduce((z,j)=>z+x[i]**r*x[j]**b*m[i][j]*ell[j][i],0n),0n);
  const w=I.reduce((s,i)=>s+x[i]**n,0n),v=J.reduce((s,j)=>s+x[j]**n,0n);
  assert((sum<0n?-sum:sum)**n <= D**(2n*n)*w**r*v**b);blocks++;
 }
}
for(let A=1n;A<=10n;A++)for(let B=1n;B<=10n;B++)for(let N=2n;N<=12n;N++)for(let r=1n;r<N;r++)for(let s=0n;s<=20n;s++){
 const d=B**N,H=B**r*A**(N-r)+A**r*B**(N-r),bound=d>H?d:H;
 assert(d*s+H*(20n-s)<=20n*bound);twoLevel++;
}
// t=1/2: original loss q=1/(2^N+1), while r=1 swap defect >=1/2.
for(let N=2n;N<=512n;N++) {const p=2n**N;assert(2n*(p/2n+2n)>=(p+1n));collapse++;}
console.log(JSON.stringify({blocks,twoLevel,collapse}));
