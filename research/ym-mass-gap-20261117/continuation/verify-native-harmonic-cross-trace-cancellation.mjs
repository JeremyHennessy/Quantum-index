import assert from 'node:assert/strict';
const perm=a=>a.length?a.flatMap((v,i)=>perm(a.filter((_,j)=>j!==i)).map(y=>[v,...y])):[[]];
const I=[0,1,2,3],F=I.flatMap(i=>I.filter(j=>j>i).map(j=>[i,j]));
const ind=(i,j)=>F.findIndex(([a,b])=>a===Math.min(i,j)&&b===Math.max(i,j));
let averaged=0,kernels=0;
for(let n=1;n<=64;n++){
 const v=F.map((_,i)=>((n*(i+3)+7*i*i)%17)-8);
 const A=F.map(()=>F.map(()=>0));
 for(const p of perm(I))for(let mask=0;mask<16;mask++){
   const w=Array(6).fill(0);
   const s=i=>1-2*((mask>>i)&1);
   for(let i=0;i<6;i++){const [a,b]=F[i];w[ind(p[a],p[b])]=v[i]*s(a)*s(b)*Math.sign(p[b]-p[a]);}
   for(let i=0;i<6;i++)for(let j=0;j<6;j++)A[i][j]+=w[i]*w[j];
   averaged++;
 }
 assert(A.every((r,i)=>r.every((x,j)=>x===(i===j?64*v.reduce((a,b)=>a+b*b,0):0))));
 for(const r of [[n,0,0,0],[n,n+2,1,-3],[-n,2,-n,3]]){
   const rr=r.reduce((a,b)=>a+b*b,0);
   const H=(i,j)=>-2*rr*(i===j)+8*r[i]*r[j];
   const P=F.map(([i,j])=>F.map(([k,l])=>-(j===l)*H(i,k)+(j===k)*H(i,l)+(i===l)*H(j,k)-(i===k)*H(j,l)));
   assert(P.reduce((a,row,i)=>a+row[i],0)===0);
   assert(A.reduce((z,row,i)=>z+row.reduce((a,x,j)=>a+x*P[i][j],0),0)===0);
   if(r[1]===0) assert(P[0][0]!==0);
   kernels++;
 }
}
console.log({averaged,kernels});

