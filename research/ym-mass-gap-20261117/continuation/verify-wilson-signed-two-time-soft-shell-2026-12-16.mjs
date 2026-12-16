// Synthetic exact-placement and Parseval checks; not a simulation.
import assert from 'node:assert/strict';
let n=0;
for(const N of [32,64,128]){
 const a=1/N,B=N*a;
 for(const E of [0,2,21,150])for(const d of [0,0.0001,0.1,0.3,1,3,10,60]){
   for(const j of [2,4,N/4]){
     const s=j*a,p=Math.exp(-B*E);
     const place=(x)=>p*(Math.exp(-x*d)+Math.exp(-(B-x)*d));
     function native(x){return (place(x-a)+2*place(x)+place(x+a))/4;}
     const c=Math.cosh(a*d/2), t=B/2;
     assert.ok(Math.abs(native(s)-place(s)*c*c)<=3e-15*p);
     const exact=p*Math.exp(-s*d)*(-Math.expm1(-(t-s)*d))**2*c*c;
     assert.ok(Math.abs(native(s)-native(t)-exact)<=4e-15*p);
     if(d===0)assert.equal(exact,0);
     n+=2;
   }
 }
}
for(const V of [3,7,16,37])for(const d of [0.01,0.4,1,2]){
 const z=Array.from({length:V},(_,j)=>[Math.sin(1.7*j+1),Math.cos(2.2*j)]);
 let lhs=0;const q=-Math.expm1(-d);
 for(let k=0;k<V;k++){
  let re=0,im=0;
  for(let j=0;j<V;j++){
   const t=2*Math.PI*j*k/V;
   re+=z[j][0]*Math.cos(t)-z[j][1]*Math.sin(t);
   im+=z[j][1]*Math.cos(t)+z[j][0]*Math.sin(t);
  }
  lhs+=q*(re*re+im*im)/V**2;
 }
 const rhs=q*z.reduce((s,[x,y])=>s+x*x+y*y,0)/V;
 assert.ok(Math.abs(lhs-rhs)<5e-14);
 n++;
}
for(const x of [0.00003,0.004,0.03,0.2,0.6,1,2,8,50]){
 for(let j=0;j<=64;j++){
  const ω=1+j/64,s=Math.min(x/4,1),b=x;
  const w=Math.exp(-s*ω)*(-Math.expm1(-(b/2-s)*ω))**2;
  assert.ok(w>=0.004*Math.min(1,x*x));
  assert.ok(w>=0.002*Math.min(1,x)*(-Math.expm1(-x*ω)));
  n+=2;
 }
}
console.log({checks:n});
