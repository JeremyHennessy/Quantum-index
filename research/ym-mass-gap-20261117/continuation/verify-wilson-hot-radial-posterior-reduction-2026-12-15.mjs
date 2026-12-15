import assert from "node:assert/strict";
const k=(m,l)=>{if(l===0)return 1;const x=Math.asin(Math.sqrt(l/12));return (Math.sin(m*x)/(m*Math.sin(x)))**4;};
let checked=0;
for(const m of [1,2,4,8,16,32,64,128])for(let j=0;j<1000;j++){
 const l=12*2**(-j/28),b=m*m*l;
 const d=Math.abs(k(2*m,l)-k(m,l));
 assert(d<=200*Math.min(b,b**-2)+1e-12);
 checked++;
}
assert(5*.99*1.1<6 && 10*.01*11<2);
assert(Math.abs(1-3/10-1/5-.5)<1e-12); // 1/2 = 1/(10/3)+1/5
assert(Math.abs((1+2/(10/3))-1.6)<1e-12);
assert(Math.abs(1.5-1.6+.1)<1e-12);
assert(Math.abs(1-4*2/9-1/9)<1e-12);
// Toy singular-value control: the normalized edge gradient of a near-null
// vertex singular mode can be exactly concentrated on one edge.
for(const eps of [.1,.001,1e-8]){
 const Dphi=[eps,0,0],l=eps*eps;
 assert.equal(Dphi[0]**2/l,1);
 assert(Math.abs(k(64,l)-k(32,l))<=200*32*32*l);
}
console.log(checked+" mask increments, conditional moment exponents, and normalized soft-mode controls passed");
