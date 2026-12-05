import assert from 'node:assert/strict';
let equal=0;
const U=[[0n,1n],[1n,0n]];
const mul=(a,b)=>a.map(r=>b[0].map((_,j)=>r.reduce((s,v,i)=>s+v*b[i][j],0n)));
const tr=a=>a.reduce((s,r,i)=>s+r[i],0n), pow=(a,n)=>{let b=[[1n,0n],[0n,1n]];for(let i=0;i<n;i++)b=mul(b,a);return b;};
for(let p=1n;p<=12n;p++)for(let q=1n;q<=12n;q++){
 const M=[[p,0n],[0n,q]], R0=[[4n,1n],[1n,4n]], K=mul(R0,R0);
 const T=mul(mul(M,K),M), signed=mul(mul(U,T),U);
 const Mflip=mul(mul(U,M),U), MM=mul(M,Mflip);
 const L=mul(mul(R0,MM),R0), R=mul(R0,M);
 const Rstar=R[0].map((_,i)=>R.map(a=>a[i]));
 const a=mul(mul(R,U),Rstar), b=mul(L,U);
 assert(a.flat().every((x,i)=>x===b.flat()[i]));equal++;
 for(let n=1;n<=6;n++){
  assert(tr(pow(T,n))===tr(pow(signed,n)));equal++;
  assert(tr(pow(L,n))===tr(pow(mul(K,MM),n)));equal++;
 }
}
// Convex interpolation algebra for rational delta = p/q, normalized logs.
let convex=0;
for(let q=2n;q<=100n;q++)for(let p=1n;p<q;p++){
 const den=2n*q-p;
 assert(q*p+2n*q*(q-p)===q*den);
 assert(2n*(q-p)-den===-p);
 convex+=2;
}
console.log({equal,convex});
