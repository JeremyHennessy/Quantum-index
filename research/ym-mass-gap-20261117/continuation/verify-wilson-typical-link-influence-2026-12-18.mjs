import assert from "node:assert/strict";
let checked=0;
const check=(b)=>{assert.ok(b);checked++};
for(let x=-6n;x<=6n;x++) for(let y=-6n;y<=6n;y++){
 const q=6n*x*x-2n*x*y+6n*y*y;
 check(6n*q===(6n*x-y)**2n+35n*y*y);
 check(q>=5n*(x*x+y*y));
 check(q<=7n*(x*x+y*y));
}
check(6n*6n-1n===35n);
check(12n===2n*6n);       // difference variance = 12/35
check(12n*70n===35n*24n); // divide by (2 sqrt(6))^2
// arctan(1/sqrt(70)) > 1/9 - 1/(3*9^3) = 242/2187.
// pi < 22/7, hence the 18-neighbor lower bound exceeds 1.
check(9n*9n>70n);
check(3n*9n**2n-1n===242n);
check(36n*7n*242n>22n*2187n);
console.log(checked+' exact checks');
