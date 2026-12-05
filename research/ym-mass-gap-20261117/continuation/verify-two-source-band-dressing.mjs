import assert from 'node:assert/strict';
let n=0;
for(let t=2n;t<=34n;t+=2n) for(let i=0n;i<12n;i++) for(let j=0n;j<12n;j++) {
  // A_i=2^-i, H_ij proportional to m; clear powers of two on both sides.
  const ti=i*t/2n, tj=j*t/2n, d=ti>tj?ti:tj, shift=ti-tj;
  const m=(i+j)%7n+1n;
  const numerator=2n**(shift<0n?0n:shift), denominator=2n**(shift<0n?-shift:0n);
  assert.equal(m*(2n**(d-tj))*denominator,m*(2n**(d-ti))*numerator);
  n++;
}
console.log(n+" exact dressing identities");
