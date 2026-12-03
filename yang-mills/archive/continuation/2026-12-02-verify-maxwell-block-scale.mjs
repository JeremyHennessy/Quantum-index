import assert from "node:assert/strict";
function solveDir(f){const n=f.length,d=Array(n).fill(2),r=f.slice();for(let i=1;i<n;i++){r[i]+=r[i-1]/d[i-1];d[i]-=1/d[i-1];}const x=r.slice();x[n-1]/=d[n-1];for(let i=n-2;i>=0;i--)x[i]=(x[i]+x[i+1])/d[i];return x;}
let checks=0;
for(const b of [4,8,16,32,64,128,256]){
 const L=8*b, f=Array.from({length:b},(_,i)=>Math.cos(2*Math.PI*(i-(b-1)/2)/L));
 const ps=f.reduce((a,x)=>a+x*x,0),u=solveDir(f);
 const bound=f.reduce((s,x,i)=>s+x*u[i],0)/(ps*b*b);
 assert.ok(bound>.078 && bound<.18);checks++;
 const nf=Array(b).fill(1),v=solveDir(nf);
 assert.ok(Math.abs(v.reduce((a,x)=>a+x,0)-b*(b+1)*(b+2)/12)<1e-7);checks++;
}
console.log(checks+" finite Dirichlet inverse and scale controls (one-dimensional scalar slice)");
