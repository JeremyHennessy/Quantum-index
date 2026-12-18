import assert from 'node:assert/strict';
// Unnormalized polynomial basis x^(n-i)y^i, exact crossed pair Casimir,
// decomposed only by m=i+j. Compare spectral interpolation trace to the cup law.
let checks=0;
const mul=(A,B)=>A.map((row,i)=>row.map((_,j)=>row.reduce((s,x,k)=>s+x*B[k][j],0n)));
for(let n=1;n<=17;n++){
 const eigen=Array.from({length:n+1},(_,r)=>BigInt(4*r*(r+1)));
 const I=d=>Array.from({length:d},(_,i)=>Array.from({length:d},(_,j)=>i===j?1n:0n));
 const builder=m=>{
  const a=Array.from({length:Math.min(n,m)-Math.max(0,m-n)+1},(_,t)=>t+Math.max(0,m-n));
  const b=a.map(()=>a.map(()=>0n));
  const H=BigInt(2*(n-m));
  for(let z=0;z<a.length;z++){
   const i=a[z],j=m-i;
   b[z][z]=H*H+2n*BigInt((n-i)*(i+1)+i*(n-i+1)+(n-j)*(j+1)+j*(n-j+1));
   if(z>0)b[z-1][z]=4n*BigInt(i*(n-j));
   if(z+1<a.length)b[z+1][z]=4n*BigInt((n-i)*j);
  }
  return b;
 };
 let total=0n;
 for(let r=0;r<=n;r++){
  let numer=0n,denom=eigen.reduce((d,z,s)=>s===r?d:d*(eigen[r]-z),1n);
  for(let m=0;m<=2*n;m++){
   const C=builder(m),d=C.length;
   let P=I(d);
   for(let s=0;s<=n;s++)if(s!==r){
    const A=C.map((row,i)=>row.map((z,j)=>i===j?z-eigen[s]:z));
    P=mul(P,A);
   }
   numer+=P.reduce((z,row,i)=>z+row[i],0n);
  }
  assert.equal(numer,BigInt(2*r+1)*denom);checks++;
  assert.equal(numer%denom,0n);checks++;
  total+=numer/denom;
  assert.equal(total,BigInt((r+1)**2));checks++;
 }
 assert.equal(total,BigInt((n+1)**2));checks++;
}
for(let n=1n;n<=10000n;n++){
 const r=n/8n,N=(n+1n)**2n,T=(r+1n)**2n;
 assert.ok(0n<T&&T<N);checks++;
 // At finite n compare p to 1/64 with explicit O(1/n) drift.
 assert.ok(64n*T>=N && (64n*T-N)*n<=256n*N);checks++;
}
console.log('Exact mixed-sector and asymptotic checks:',checks);
