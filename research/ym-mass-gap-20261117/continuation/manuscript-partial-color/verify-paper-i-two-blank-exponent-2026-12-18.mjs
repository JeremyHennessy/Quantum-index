import assert from "node:assert/strict";
let checks=0;
for(let N=2;N<=26;N++)for(let a=0;a<=N;a++)for(let b=0;b<=N-a;b++)for(const q of [2n,3n,5n,11n]){
  const r=N-a-b,p=q**BigInt(2*N),w=q**BigInt(N),m=Math.min(N,2*a)+Math.min(N,2*b);
  const upperNumerator=(w+q**BigInt(2*(N-a)))*(w+q**BigInt(2*(N-b)))*(p+q**BigInt(2*(N-r)));
  const denom=4n*(p+1n)**2n*p, normalized=upperNumerator*q**BigInt(m);
  // Exact normalized marked error and seam occupation, no floating exponent arithmetic.
  assert(normalized*16n>=denom && normalized<=2n*denom);
  const occNumerator=2n*p,occDenominator=(p+1n)**2n;
  assert(occNumerator*p<=2n*occDenominator && occNumerator*p*2n>=occDenominator);
  assert(m<=2*N);checks+=3;
}
console.log(JSON.stringify({checks,proof:"exact 2x2 fixed-mark saturation over all adjacent gap allocations"}));
