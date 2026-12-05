// Independent Gaussian seam and trace-weight diagnostics. Not a simulation.
import assert from "node:assert/strict";
let gaps=0, seams=0, inverse=0, weights=0;
const f=x=>Math.sqrt(x/(x+4));
const N=64;
const nodes=Array.from({length:N},(_,j)=>2+2*Math.cos(Math.PI*(j+0.5)/N));
for(let q=1;q<=64;q++){
 const longitudinal=Array.from({length:q},(_,j)=>4-2*Math.cos(Math.PI*(j+1)/(q+1)));
 for(const u0 of longitudinal)for(const u of [u0-1,u0+1]){
  assert.ok(u>1&&u<7);
  const A=0.5+1/u, B=1/u, rho=B/(A+Math.sqrt(A*A-B*B));
  assert.ok(rho*rho<1/6);gaps++;
 }
 for(let i=1;i<=q;i++){
  const weight=longitudinal.map((v,j)=>Math.sin(Math.PI*(j+1)*i/(q+1))**2/(q+1));
  const c=longitudinal.reduce((a,v,j)=>a+weight[j]*(f(v-1)-f(v+1)),0);
  let c2=0;
  for(const t of nodes){
   const z=longitudinal.reduce((a,v,j)=>a+weight[j]*(1/(v-1+t)-1/(v+1+t)),0);
   assert.ok(z>=1/(4+t)**2-1e-13);
   c2-=t*z/N;inverse++;
  }
  assert.ok(c<=-1/(36*Math.PI*4));
  assert.ok(Math.abs(c-c2)<2e-13);
  seams++;
 }
}
for(let P=1;P<=50;P++)for(let m=0;m<=P;m++)for(const x of [.0001,.031,.1,1/6])for(const y of [.002,.08,1/6]){
 const k=m/P;
 assert.ok(x**(P-m)*y**m<=(1-k)*x**P+k*y**P+1e-14);weights++;
}
console.log(JSON.stringify({gaps,seams,inverse,weights}));
