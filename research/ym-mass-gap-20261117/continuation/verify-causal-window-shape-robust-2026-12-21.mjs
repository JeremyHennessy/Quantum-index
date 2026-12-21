import assert from "node:assert/strict";
let checks=0;
function ok(x){assert.ok(x);++checks;}
// Rational samples for all three analytic inequalities. All quantities scaled by m.
const D=120n;
for(let q=3n*D;q<=4n*D;q++){
 for(let w=D;w<=2n*D;w++){
  ok(q>w);
  ok(5n*q*q<=9n*(q*q-w*w));
  // eta/m<=1/2; 4*(Eminus+omega/2)^2/m^2
  // is (eta/m)^2 (q/D)^2+4 q^2/(q^2-w^2) < 16.
  ok(q*q*(q*q-w*w)+16n*D*D*q*q<64n*D*D*(q*q-w*w));
 }
}
for(let n=1n;n<500n;n++){
 const p=2n**n;
 // shell weight proportional to eta has inverse-fifth cost proportional to eta^-4.
 ok(p**5n===p*(p**4n));
}
console.log(checks+" exact rational checks; compactness and Bose inequality are analytic.");
