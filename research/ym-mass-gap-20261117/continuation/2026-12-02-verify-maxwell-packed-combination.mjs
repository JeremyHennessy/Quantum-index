import assert from "node:assert/strict";
let checks=0;
for(const n of [16,24,32,48,64,96,128,192]){
 const a=1/n,k=2*Math.PI/n,l=2-2*Math.cos(k);
 const weights=Array(4).fill(0);
 for(let x=0;x<n;x++) weights[x%4]+=2/n*Math.cos(k*x)**2;
 assert.ok(Math.abs(weights.reduce((a,b)=>a+b,0)-1)<1e-12);checks++;
 for(const m of [0,1,3]){
  const p=l+(a*m)**2;
  const vs=weights.map(w=>p*w/4);
  const D=vs.reduce((s,v)=>s+2*v-v*v,0);
  assert.ok(D<=p/2 && D>=p/4);checks++;
  if(n>64)assert.ok(Math.abs(D/(a*a)-(4*Math.PI*Math.PI+m*m)/2)<.03);checks++;
 }
}
console.log(checks+" Fourier normalization and neutral innovation scale checks");
