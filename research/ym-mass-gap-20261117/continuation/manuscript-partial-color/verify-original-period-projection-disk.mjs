import assert from 'node:assert/strict';
const tr=a=>a[0]+a[3], mul=(a,b)=>[a[0]*b[0]+a[1]*b[2],a[0]*b[1]+a[1]*b[3],a[2]*b[0]+a[3]*b[2],a[2]*b[1]+a[3]*b[3]];
const diag=(a,b)=>[a,0n,0n,b], I=diag(1n,1n);
let seed=910131;
const rand=n=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>>12)%n;
let checks=0;
for(let i=0;i<15000;i++){
 const m=1+rand(9), a=BigInt(1+rand(7)),b=BigInt(1+rand(7));
 const r=Array.from({length:m},()=>BigInt(rand(6)));
 if (!r.some(Boolean)) r[0]=1n;
 const N=r.reduce((j,k)=>j+k,0n),G=diag(a**N,b**N),z=tr(G);
 let s=0n,d=1n,F=I;
 for(let j=0;j<m;j++){
  const x=BigInt(rand(13)-6),y=BigInt(1+rand(6));
  const den=x*x+y*y+BigInt(rand(2)),p=[x*x,x*y,x*y,y*y]; // projectors and strictly contracting compressions
  s=s*den+d*(z*den-tr(mul(G,p))); d*=den;
  F=mul(mul(F,diag(a**r[j],b**r[j])),p);
 }
 const L=z*d,u=L-tr(F);
 assert((L+s)*u*u<=2n*s*u*L); checks++;
}
for(let N=5n;N<=33n;N++) for(let r=2n;2n*r<N;r++) for(let h=1n;h<r;h++){
 // A = diag(1,1/2); factor 2^N out of each product.
 const X=[0n,1n,1n,0n], P=diag(1n,0n), A=k=>diag(2n**k,1n);
 const F=mul(mul(mul(A(N-r),X),A(r)),X);
 const Fc=mul(mul(mul(mul(mul(A(N-r),X),A(r-h)),P),A(h)),X);
 assert(tr(F)-tr(Fc)===2n**(N-r));
 assert((tr(F)-tr(Fc))**2n>2n**N+1n); checks++;
}
console.log(checks+" exact original-period disk and marked counterexample checks");
