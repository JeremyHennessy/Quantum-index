import assert from "node:assert/strict";
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,[a,b]);
let seed=27711;const r=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
const sum=x=>x.reduce((a,b)=>a+b,0), mat=f=>[0,1,2].map(i=>[0,1,2].map(j=>f(i,j)));
for(let k=0;k<384;k++){
 const a=[0,1,2].map(()=>.2+r()),b=[0,1,2].map(()=>.2+r());
 const lambda=.01+.2*r(), c=mat((i,j)=>a[i]*b[j]*Math.exp((2*r()-1)*lambda)),Z=sum(c.flat());
 const p=c.map(row=>row.map(x=>x/Z));
 const E=f=>sum(p.flatMap((row,i)=>row.map((x,j)=>x*f(i,j))));
 const m=p.map(sum),n=p[0].map((_,j)=>sum(p.map(row=>row[j])));
 const l1=a.map(()=>Math.exp(2*r()-1)),l2=a.map(()=>Math.exp(2*r()-1));
 const r1=b.map(()=>Math.exp(2*r()-1)),r2=b.map(()=>Math.exp(2*r()-1));
 const A=l1.map((v,i)=>v+l2[i]-2),B=r1.map((v,i)=>v+r2[i]-2);
 const EAB=E((i,j)=>A[i]*B[j]), ea=E(i=>A[i]),eb=E((_,j)=>B[j]);
 const cov=EAB-ea*eb;
 let diff=0;
 const left=[l1,l2,[1,1,1]],right=[r1,r2,[1,1,1]],co=[1,1,-2];
 for(let i=0;i<3;i++)for(let j=0;j<3;j++)diff+=co[i]*co[j]*E((x,y)=>left[i][x]*right[j][y]);
 close(diff-ea*eb,cov);
 assert.ok(Math.abs(cov)<=(Math.exp(4*lambda)-1)*sum(A.map((v,i)=>Math.abs(v)*m[i]))*sum(B.map((v,i)=>Math.abs(v)*n[i]))+1e-12);
}
console.log("PASS: 384 genuinely shared-cavity finite-variation and likelihood covariance checks.");
