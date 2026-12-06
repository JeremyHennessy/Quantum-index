import assert from "node:assert/strict";
// Positive exact two-channel minimization after both coefficients share a denominator.
let cases=0;
for(let d=5n;d<=14n;d++)for(let a=2n;a<d;a++)for(let b=1n;b<a;b++){
 const aa=2n*a*b*d*d*(2n*a*a), bb=(d**4n+a*a*b*b)*(2n*a*a);
 const cc=2n*a*b*(2n*d**4n), dd=(a*a+b*b)*(2n*d**4n);
 for(let J=-3n;J<=3n;J++)for(let S=-4n;S<=4n;S++){
   const A=aa*J-bb*S, B=-cc*J-dd*S;
   assert.equal((A*A+B*B)*(bb*bb+dd*dd)-(aa*dd+cc*bb)**2n*J*J,(bb*A+dd*B)**2n);
   cases++;
 }
}
const vacuumPairNormSquared=3n, lowerSingletNormSquared=6n;
// sum_c a_(n,c)^dagger a_(m,c) on sum_c (a_(m,c)^dagger)^2 |0> gives 2 sum_c a_(n,c)^dagger a_(m,c)^dagger |0>.
assert.equal(4n*vacuumPairNormSquared,2n*lowerSingletNormSquared);
console.log({cases});
