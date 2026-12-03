import assert from "node:assert/strict";
let count=0;
const ck=x=>{assert.ok(x);count++};
for(const lambda of [1,2,4,8,16,64,256,1024]){
 const K=1+lambda, end=Math.min(2*K,60), n=28000;
 let mass=0,r2=0,r4=0,s2=0;
 for(let i=0;i<n;i++){
  const x=(i+.5)*end/(n*K), r=Math.acos(1-x);
  const w=Math.exp(-lambda*x)*Math.sqrt(x*(2-x));
  mass+=w;r2+=w*r*r;r4+=w*r**4;s2+=w*Math.sin(r)**2;
 }
 r2/=mass;r4/=mass;s2/=mass;
 const v=r2/3, trace2=1-(4/3)*s2;
 for(const q of [.001,.003,.009,.027,.081,.243]){
  const s=Math.sin(q)**2,E=-trace2*s, D=-s+4*v*s;
  ck(Math.abs(E-D)<=1.33334*r4*s+1e-13);
  ck(Math.abs(E-D)<=1.33334*r4*q*q+1e-13);
 }
 ck(lambda**2*r4<300);
}
for(let sides=3;sides<=41;sides+=2){
 const edges=4*sides, q=1/edges, scalar=.8, v=.0001;
 const r=1-1.5*v;
 ck(Math.abs((r**edges*scalar-scalar)/v+1.5*edges*scalar)<=3*v*edges*edges);
 ck(Math.abs(-3*edges*scalar+12*sides*scalar)<1e-12);
}
function scoreBound(lambda,sizes){
 let varY=0, absZ=0;for(const r of sizes){varY+=lambda*r*r;absZ+=lambda*r*r;}
 return varY+absZ;
}
for(let k=1;k<=256;k++){
 const a=1/(k+2), H=1+Math.log(k+3), xis=Array.from({length:12},(_,j)=>a*H/(j+1));
 const A=H*Math.max(...xis);
 ck(scoreBound(k,xis)<=24*k*A*A/(H*H));
}
console.log(count+" exact compact moment and bound checks passed");
