import assert from "node:assert/strict";
let checks=0; const eq=(a,b)=>{assert.equal(a,b);checks++};
const diff=f=>f.slice(1).map((a,i)=>a*BigInt(i+1));
const dx=(f,x,n=0)=>{for(let j=0;j<n;j++)f=diff(f);return f.reduceRight((a,b)=>x*a+b,0n)};
const mul=(a,b)=>{let r=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)r[i+j]+=a[i]*b[j];return r};
for(let i=1n;i<=9n;i++)for(let j=1n;j<=8n;j++)for(let k=1n;k<=6n;k++)for(let x=-3n;x<=3n;x++){
 const u=[j,-i,k,i*j], c=[k,j,i,-k*j], p=[i*j,j*k,-i,i*k], a=k+1n;
 const Lu=v=>-a*(dx(v,x,2)+dx(p,x,1)*dx(v,x,1));
 const direct=Lu(mul(c,u))-dx(c,x)*Lu(u);
 const div=-a*(dx(u,x,1)*dx(c,x,1)+dx(u,x)*dx(c,x,2)+dx(p,x,1)*dx(u,x)*dx(c,x,1));
 const residual=-a*dx(u,x,1)*dx(c,x,1);
 eq(direct,div+residual);
}
// Scale generator by 2qL, and vectors D,T,[A,chi]u by 2d.
for(let q=2n;q<22n;q++)for(let L=2n;L<37n;L++)for(const k of [1n,3n,7n]){
 const w=[q,q-1n,1n],B=[[0n,0n,0n],[0n,1n,-1n],[0n,1n-q,q-1n]];
 const A=w.map((_,i)=>w.map((w_,j)=>2n*k*L*B[i][j]+(i===j?2n*q:0n)-w_));
 const chi=[0n,0n,1n], h=[-1n,1n,1n], d=A[2][2];
 const inner=(a,b)=>a.reduce((s,t,i)=>s+w[i]*t*b[i],0n);
 let div=[],drift=[],direct=[];
 for(let i=0;i<3;i++){
  div[i]=drift[i]=0n;
  for(let j=0;j<3;j++)if(i!==j){
   const g=-A[i][j]*(chi[i]-chi[j]);
   div[i]+=g*(chi[i]+chi[j]);
   drift[i]+=g*(chi[j]-chi[i]);
  }
  direct[i]=2n*(A[i][2]-d*chi[i]);
  eq(div[i]+drift[i],direct[i]);
 }
 eq(inner(h,div),2n*q);
 eq(inner(h,drift),2n*q-2n*d);
 eq(inner([1n,1n,1n],div),0n);
}
console.log(`${checks} exact differential and reversible-edge assertions`);
