import {strict as A} from 'node:assert';
let checks=0,seed=279n;
function ck(x){A.ok(x);checks++}
function rnd(n){seed=48271n*seed%2147483647n;return Number(seed%BigInt(n))}
const abs=a=>a<0n?-a:a, gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a};
const Q=(a,b=1)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}const d=gcd(a,b);return [a/d,b/d]};
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
const sub=(a,b)=>add(a,[-b[0],b[1]]);
const mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]);
const div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]);
const sum=xs=>xs.reduce(add,Q(0));
const eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const ge=(a,b)=>a[0]*b[1]>=a[1]*b[0];
const mulm=(a,b)=>a.map(row=>b[0].map((_,j)=>sum(row.map((z,k)=>mul(z,b[k][j])))));
const comm=(a,b)=>{const x=mulm(a,b),y=mulm(b,a);return x.map((r,i)=>r.map((v,j)=>sub(v,y[i][j])))};
for(let it=0;it<120;it++){
 const n=3+rnd(6), E=Array.from({length:n},()=>rnd(4)), W=Array.from({length:n},()=>Array(n).fill(null));
 for(let i=0;i<n;i++)for(let j=i;j<n;j++)W[i][j]=W[j][i]=Q(rnd(21)-10);
 const J=W.map((r,i)=>r.map((v,j)=>E[i]===E[j]?Q(0):div(v,Q(E[i]-E[j]))));
 const B=comm(J,W),P=W.map((r,i)=>r.map((v,j)=>E[i]===E[j]?v:Q(0)));
 const C=B.map((r,i)=>r.map((v,j)=>E[i]===E[j]?div(v,Q(2)):Q(0)));
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){
  const direct=E[i]===E[j]?sum(W[i].map((v,k)=>E[k]===E[i]?Q(0):div(mul(v,W[k][j]),Q(E[i]-E[k])))):Q(0);
  ck(eq(direct,C[i][j]));ck(eq(C[i][j],C[j][i]));
 }
 const D=comm(P,C),F=comm(P,D);
 ck(eq(sum(F.map((x,i)=>mul(Q(2**(4-E[i])),x[i]))),Q(0)));
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)ck(eq(D[i][j],mul(Q(-1),D[j][i])));
}
for(let n=2;n<=25;n++)for(let it=0;it<30;it++){
 const edges=Array.from({length:2*(n-1)},()=>rnd(17)===0?1:0);
 const R=4;let miss=0;
 for(let i=0;i<n;i++)if(edges.some((x,j)=>x&&Math.floor(j/2)>=i-R-1&&Math.floor(j/2)<=i+R))miss++;
 ck(miss<=(2*R+2)*edges.reduce((a,b)=>a+b,0));
}
for(let it=0;it<160;it++){
 const a=Array.from({length:4+rnd(18)},()=>[Q(1+rnd(8)),Q(1+rnd(390))]);
 const chi=sum(a.map(([g,w])=>w)),m2=sum(a.map(([g,w])=>mul(w,mul(g,g))));
 const R2=div(mul(Q(2),m2),chi);
 const low=a.filter(([g,w])=>ge(R2,mul(g,g)));
 ck(ge(sum(low.map(([g,w])=>w)),div(chi,Q(2))));
 const i6=sum(low.map(([g,w])=>div(w,mul(mul(g,g),mul(mul(g,g),mul(g,g))))));
 ck(ge(i6,div(chi,mul(Q(2),mul(R2,mul(R2,R2))))));
}
console.log(checks+' exact assertions');
