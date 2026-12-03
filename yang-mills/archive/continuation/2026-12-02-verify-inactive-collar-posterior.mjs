import assert from "node:assert/strict";
const mul=(a,M)=>M[0].map((_,j)=>a.reduce((s,x,i)=>s+x*M[i][j],0));
const delta=M=>{let out=0;for(const a of M)for(const b of M)for(let j=0;j<a.length;j++)for(let k=0;k<a.length;k++)out=Math.max(out,Math.log(a[j]*b[k]/(a[k]*b[j])));return out;};
let seed=14214;function r(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;}
let checks=0;
for(let trial=0;trial<65;trial++){
 let f=[1,0,0,0],g=[0,1,0,0],u=0;
 for(let step=0;step<20;step++){
  const M=Array.from({length:4},()=>Array.from({length:4},()=>Math.exp((step%3===0?.08:11)*(2*r()-1))));
  const d=delta(M),k=1-Math.exp(-d);
  f=mul(f,M);g=mul(g,M);
  if(step===0){const m=Math.min(...f.map((x,i)=>x/g[i]));f=f.map(x=>x/m);u=Math.exp(d)-1;}
  else u*=k;
  const ratios=f.map((x,i)=>x/g[i]),osc=Math.max(...ratios)-Math.min(...ratios);
  assert.ok(osc<=u+1e-10);
  const w=f.map(()=>Math.exp(20*r())),sf=f.reduce((a,x,i)=>a+x*w[i],0),sg=g.reduce((a,x,i)=>a+x*w[i],0);
  for(let i=0;i<f.length;i++)assert.ok(Math.abs(Math.log(f[i]*sg/(g[i]*sf)))<=u+1e-10);
  checks+=5;
 }
}
console.log(checks+" conditional ratio-oscillation checks with arbitrary terminal weights");
