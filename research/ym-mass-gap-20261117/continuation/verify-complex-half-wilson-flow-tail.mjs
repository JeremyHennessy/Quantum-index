// Algebra and analytic-envelope fixtures for the positive-half-kernel estimate.
import assert from "node:assert/strict";
let radius=0,comparison=0,models=0;
for(const beta of [1,2,5,30,1000,100000]) for(const W of [0.125,1,9,512]) for(const p of [1,2,4,8,32,128,512,2048]){
 const t=Math.acosh(1+p/beta),r=Math.sqrt(beta)*t/(8*Math.sqrt(W));
 assert(Math.abs(beta*(Math.cosh(8*r*Math.sqrt(W/beta))-1)-p)<1e-7*Math.max(1,p));
 const d=beta*t*t;
 assert(d>=Math.log(1+p)**2*(1-1e-8)); comparison++;
 if(p<=beta){assert(d>=4*p/3*(1-1e-8));comparison++;}
 radius++;
 for(const x of [0,.3,1,-1,2.3]) for(const y of [-r,-r/2,0,r/2,r]){
  // Toy positive half path: exp[-β(1−cos(√(W/β)x))]. Real shift is part of the reference argument.
  const omega=Math.sqrt(W/beta),actual=beta*Math.cos(omega*x)*(Math.cosh(omega*y)-1);
  const majorant=beta*(Math.cosh(8*omega*y)-1);
  assert(actual<=majorant+1e-8*Math.max(1,majorant));
  models++;
 }
}
console.log({radius,comparison,models});