import assert from "node:assert/strict";
let state=3125, checks=0;
const rnd=()=>((state=(Math.imul(1664525,state)+1013904223)>>>0)/4294967296);
const len=a=>Math.hypot(...a), delta=(a,b)=>a.map((x,k)=>x-b[k]);
function q(){const a=Array.from({length:4},()=>2*rnd()-1),r=len(a);return a.map(x=>x/r);}
function ck(x){assert.ok(x);checks++;}
const one=[1,0,0,0];
for(let i=0;i<600;i++){
  const u=q(),v=q(),a=q(),b=q();
  v[0]=u[0]; const ratio=Math.sqrt((1-u[0]**2)/v.slice(1).reduce((s,x)=>s+x*x,0));
  for(let j=1;j<4;j++)v[j]*=ratio;
  const r=len(delta(u,one)), A=len(delta(u,a)), B=len(delta(v,b));
  ck(Math.abs(u[0]-a[0])<=r*A+A*A/2+1e-12);
  ck(Math.abs(a[0]-b[0])<=r*(A+B)+(A*A+B*B)/2+1e-12);
  const variance=Math.exp(8*rnd()-7), x=A/Math.sqrt(variance), y=B/Math.sqrt(variance);
  ck(Math.abs(a[0]-b[0])/(variance+r*Math.sqrt(variance))<=1+x*x+y*y+1e-12);
  const n=i%40+1, c=t=>{let out=0;for(let m=-n;m<=n;m+=2)out+=Math.cos(m*Math.acos(t));return out/(n+1);};
  ck(Math.abs(c(a[0])-c(b[0]))<=n*(n+2)/3*Math.abs(a[0]-b[0])+1e-12);
}
console.log(checks+" deterministic checks passed");
