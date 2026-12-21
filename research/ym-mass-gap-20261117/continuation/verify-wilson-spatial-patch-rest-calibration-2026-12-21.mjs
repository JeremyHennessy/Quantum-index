
import assert from 'node:assert/strict';
let checks=0;
for(let n=2;n<=35;n++)for(let m=1;m<=n;m++)for(let q=1;q<=16;q++){
 const w=Array.from({length:n},(_,i)=>i<m?BigInt((i*q*7+m)%19-9):0n);
 const c=w.reduce((a,b)=>a+b,0n),norm=w.reduce((a,b)=>a+b*b,0n);
 assert(c*c<=BigInt(m)*norm);
 const shiftSums=w.map((_,j)=>w.reduce((a,b,i)=>a+w[(i+j)%n],0n));
 assert(shiftSums.every(s=>s===c));checks+=2;
 for(let i=0;i<n;i++){
  let u=0n;
  for(let s=0;s<n;s++)u+=w[(i+s)%n];
  assert.equal(u,c);checks++;
 }
 // Circulant positive covariance K=D*D with a finite-range convolution D.
 const d=Array.from({length:n},(_,j)=>j<3?BigInt((q+3*j)%7-3):0n);
 const dw=w.map((_,i)=>d.reduce((r,a,j)=>r+a*w[(i+j)%n],0n));
 const dn=d.reduce((a,b)=>a+b,0n),sam=dw.reduce((a,b)=>a+b*b,0n);
 assert(BigInt(n)*sam>=c*c*dn*dn);checks++;
}
console.log(checks);
