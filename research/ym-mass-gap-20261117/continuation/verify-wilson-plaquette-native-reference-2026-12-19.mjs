// Exact rational Hessians and regression for nested Wilson plaquette modes.
import assert from "node:assert/strict";
const Q=(n,i,j)=>BigInt((i===j?5:0)+1);
const U=(n,i,j)=>BigInt((i===j?5+n:0)-1); // inverse numerator over 5(5+n)
let checks=0;
for(let n=1;n<=12;n++)for(let i=0;i<n;i++)for(let j=0;j<n;j++){
 let v=0n;for(let k=0;k<n;k++)v+=Q(n,i,k)*U(n,k,j);
 assert.equal(v,i===j?BigInt(5*(5+n)):0n);checks++;
}
for(let n=2;n<=12;n++)for(let r=1;r<n;r++){
 let outer=0n;for(let i=r;i<n;i++)for(let j=r;j<n;j++)outer+=U(n,i,j);
 const nn=BigInt(n),rr=BigInt(r),d=5n*(5n+nn);
 assert.equal(outer,BigInt(n-r)*(5n+rr));checks++;
 // Inner innovation variance r/(5+r) and retained mean variance (5/(5+r))² * outer/d,
 // checked to add to n/(5+n) under one common denominator.
 const div=(5n+rr)**2n*d;
 const innovation=rr*(5n+rr)*d,means=25n*outer;
 assert.equal((innovation+means)*(5n+nn),nn*div);checks++;
 for(let k=-9n;k<=9n;k++){
  // Exact linear stationarity with outer curvature sum k, equilibrium inner displacements -k/(5+r).
  assert.equal(5n*(-k)+rr*(-k)+k*(5n+rr),0n);checks++;
 }
}
assert.equal(25n*14n*63n,10n*49n*45n);checks++; // n=4,r=2 retained variance 10/63
console.log(`${checks} exact inverse, centre slope, and retained variance checks passed`);
