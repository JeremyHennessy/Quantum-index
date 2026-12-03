import assert from "node:assert/strict";
let seed=10788;const r=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
const S=a=>a.reduce((x,y)=>x+y,0);
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,[a,b]);
for(let k=0;k<512;k++){
 const v=[0,1,2,3],raw=v.map(i=>v.map(j=>.2+r())),Z=S(raw.flat());
 const w=raw.map(row=>row.map(x=>x/Z));
 const X=w.map(S),Y=v.map(j=>S(w.map(row=>row[j])));
 const B=v.map(i=>!!((k+2)>>i&1)),C=v.map(i=>!!((3*k+6)>>i&1));
 const ex=Math.max(0,...v.filter(i=>B[i]).map(i=>S(w[i].filter((_,j)=>!C[j]))/X[i]));
 let f=v.map(()=>2*r()-1),g=v.map(()=>2*r()-1);
 const fn=Math.sqrt(S(f.map((x,i)=>x*x*X[i]))),gn=Math.sqrt(S(g.map((x,j)=>x*x*Y[j])));
 const a=S(v.flatMap(i=>v.map(j=>B[i]&&!C[j]?w[i][j]*f[i]*g[j]:0)));
 assert.ok(Math.abs(a)<=Math.sqrt(ex)*fn*gn+1e-12);
 const rho=.82*(2*r()-1),m=2*(k%5)+1;
 const Q=[[1+rho,1-rho],[1-rho,1+rho]].map(z=>z.map(x=>x/2));
 let z=[-1,1];for(let j=0;j<m;j++)z=Q.map(row=>S(row.map((a,i)=>a*z[i])));
 close(z[0],-(rho**m));close(z[1],rho**m);
 const mean=S(f.map((x,i)=>x*X[i]));f=f.map(x=>x-mean);
 const norm=Math.sqrt(S(f.map((x,i)=>x*x*X[i])));
 const off=S(X.filter((_,i)=>!B[i])),on=S(f.map((x,i)=>B[i]?x*X[i]:0));
 assert.ok(Math.abs(on)<=Math.sqrt(off)*norm+1e-12);
}
console.log("PASS: 512 Schur leakage, odd-power and core-centering controls.");
