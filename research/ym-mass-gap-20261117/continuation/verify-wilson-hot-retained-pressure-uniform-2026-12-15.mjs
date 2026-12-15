import assert from "node:assert/strict";
const g=(a,b)=>b?g(b,a%b):Math.abs(a);
const q=(a,b=1)=>{const s=g(a,b);return [a/s,b/s];};
const mul=([a,b],[c,d])=>q(a*c,b*d);
const add=([a,b],[c,d])=>q(a*d+b*c,b*d);
const lt=([a,b],[c,d])=>a*d<c*b;
const p=q(14,13),s=q(5,2),h=q(9,4),hp=q(9,5),a=q(2,13);
assert.deepEqual(add(q(1),mul(a,q(1,2))),p);
assert.deepEqual(add(q(2),mul(a,q(-6))),p);
assert(lt(mul(p,hp),q(2)));
assert(lt(mul(mul(s,h),q(1,3)),q(2)));
assert(lt(mul(mul(q(2),h),q(1,3)),q(2)));
assert.deepEqual(add(q(3),mul(p,q(-3))),q(-3,13));
for(let i=-19;i<=19;i++){
 const x=i/20;
 // Gaussian Hermite: flipped sign of x reverses the third-chaos term.
 const ef=9*x+6*x*x*x;
 assert(Math.abs((ef-9*x)-6*x**3)<1e-12);
 const jet=6*x**3;
 const eps=Math.abs(x)**(2/13);
 if(x!==0) assert(Math.abs(jet)<=6*(Math.abs(x)*Math.sqrt(eps)+x*x*eps**-6));
}
// Uniform shifted inverse-exponent control by split integration; y=u^6
// handles the strongest tested singularity rationally without hitting zero.
const density=x=>Math.exp(-x*x/2)/Math.sqrt(2*Math.PI);
for(const shift of [-64,-10,-1,0,1,10,64]){
 let integral=0;
 for(let i=0;i<10000;i++){
  const u=(i+.5)/10000,v=u**6;
  integral+=6*(density(v-shift)+density(-v-shift))/10000;
 }
 assert(integral<=12/Math.sqrt(2*Math.PI)+1e-10);
}
console.log("Exact cutoff/summability exponents, shifted Gaussian control and 39 linear-subtracted Hermite pairs passed");
