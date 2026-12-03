import assert from "node:assert/strict";
const L=10000;
const integrate=(f,lo,hi)=>{let v=0;for(let j=0;j<L;j++)v+=f(lo+(hi-lo)*(j+.5)/L);return (hi-lo)*v/L;};
let checks=0,least=1;
for(const beta of [160,290,1000,2900,10000])for(const coeff of [3,4.8,6])for(const off of [0,1,3]){
 const b=Math.sqrt(beta),r=off/b,k=coeff*beta;
 const denom=integrate(t=>Math.sin(t)**2*Math.exp(k*(Math.cos(t)-1)),0,Math.PI);
 for(const [a,z] of [[1,2],[6,8]]){
  const lower=integrate(t=>Math.sin(t)**2*Math.exp(k*(Math.cos(t+r)-1)),a/b,z/b)/denom;
  assert.ok(lower>0&&lower<=1&&Number.isFinite(lower));least=Math.min(least,lower);checks++;
 }
 assert.ok(Math.log(Math.tan(3/b)/Math.tan(1/b))>=Math.log(3));checks++;
}
console.log(checks+" finite vMF annulus and log-radius separation checks; not a Wilson simulation");
