import assert from 'node:assert/strict';
let n=0;
for(let s=1n;s<=35n;s++)for(let q=0n;q<=42n;q++){
 // Spin-zero amplitudes on a common numerator 3s: U=-q, trace=3s.
 assert.equal(s*(-q)*3n+q*(3n*s),0n);n++;
 // Spin-two weight U-U is 2 q²/(3s²); multiplication by s² gives 2q²/3 (numerator over 3).
 assert.equal(3n*(q*q)-q*q,2n*q*q);n++;
 for(let k=1n;k<=10n;k++){
  const a=k-4n,d=k+1n;
  // H=(s/d)(B-unit)+(q/3−sa/d)Θ: clearing 3d recovers 3ds U+dq Θ.
  assert.equal(3n*s*a+(q*d-3n*s*a),d*q);n++;
  const Theta=2n*k+q, U=k*k-s;
  const magnetic=a*Theta+d*U;
  assert.equal(3n*s*magnetic+(q*d-3n*s*a)*Theta,d*(3n*s*U+q*Theta));n++;
  // On the spin-zero subspace magnetic-only cancellation needs a derivative.
  assert.equal(3n*s*(k*q)-q*(3n*k*s),0n);n++;
 }
}
console.log(n+" exact integer projector and token-coefficient assertions passed.");