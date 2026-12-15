import assert from "node:assert/strict";
const orders=[2,5,8,13,10,2].map(x=>x/14);
assert.deepEqual(orders,[
  1/7, (7-2)/14,(14-6)/14,(21-8)/14,(14-4)/14,(14-12)/14
]);
for(const T of [1,2,5,9])for(const l of [0,.04,.33,1.7,5.4]){
 let y=0,dy=0,ay=0,M=65536;
 for(let i=0;i<M;i++){
  const t=(i+.5)*T/M;
  y-=(1-t/T)*Math.sin(l*t)*T/M;
  dy-=(1-t/T)*t*Math.cos(l*t)*T/M;
  ay+=Math.cos(l*t)/M;
 }
 assert(Math.abs(-l*y+ay-1)<2e-7);
 const exact=l===0?1:Math.sin(l*T)/(l*T);
 assert(Math.abs(ay-exact)<3e-8);
 assert(Math.abs(dy)<=Math.min(T*T/6,l===0?Infinity:4/(l*l))+1e-6);
 assert(Math.abs(y)<=Math.min(T/2,l===0?Infinity:2/Math.abs(l))+1e-6);
}
for(const z of [.1,.02,1e-5,1e-12]){
 const T=z**(-2/7),ell=Math.sqrt(z),p=z**(1/7);
 for(const v of [T**(-.5),ell*Math.sqrt(T),z*T**1.5,ell*z*T*T,z*T,z*T**3])
  assert(v<=p*(1+1e-12));
}
console.log("20 symmetric time-window identities and all six exact band-budget powers passed");
