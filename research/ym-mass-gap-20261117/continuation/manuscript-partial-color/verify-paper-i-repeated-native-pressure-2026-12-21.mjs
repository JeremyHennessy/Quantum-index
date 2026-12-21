import assert from 'node:assert/strict';
const I=(n)=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>BigInt(i===j)));
const diag=(d)=>I(d.length).map((r,i)=>r.map(x=>x*d[i]));
const mul=(A,B)=>A.map(r=>B[0].map((_,j)=>r.reduce((a,x,k)=>a+x*B[k][j],0n)));
const tr=(A)=>A.reduce((s,r,i)=>s+r[i],0n);
const power=(A,n)=>{let X=I(A.length);for(let i=0;i<n;i++)X=mul(X,A);return X;};
const M0=[[1n,0n,1n,0n],[0n,1n,0n,1n],[1n,0n,1n,0n],[0n,1n,0n,1n]];
const M1=[[1n,1n,0n,0n],[1n,1n,0n,0n],[0n,0n,1n,1n],[0n,0n,1n,1n]];
let tests=0;const eq=(a,b)=>{assert.deepEqual(a,b);tests++;};const ok=(a)=>{assert(a);tests++;};
for(const M of [M0,M1])eq(mul(M,M),M.map(r=>r.map(x=>2n*x)));
for(let q=2n;q<=10n;q++)for(let p=1n;p<q;p++){
 const A=diag([q,q,p,p]);
 for(let n=1;n<=28;n++){
  const N=BigInt(n),u=q**N+p**N;
  eq(tr(mul(M0,power(A,n))),2n*u);eq(tr(mul(M1,power(A,n))),2n*u);
  eq(tr(power(mul(M0,A),n)),2n*(q+p)**N);
  eq(tr(power(mul(M1,A),n)),2n**N*u);
  ok(2n*(q+p)**N<=2n**N*u);
  for(let b=2n;b<=9n;b++)for(let r=1n;r<=9n;r++){
   // a=p/q, d=1/b. Cleared denominators for full A including a separate vacuum.
   const den=b**N*q**(N*r)+(2n*u)**r;
   const single=u**r;
   const powBase=(2n*(q+p)**N)**r;
   // Lower compression divided by upper compression: strictly less if N>1.
   ok(n===1?powBase===2n**(N*r)*single:powBase<2n**(N*r)*single);
   ok(den>2n**r*single);
  }
 }
}
console.log(tests+" exact projector, trace word and gapped tensor checks");
