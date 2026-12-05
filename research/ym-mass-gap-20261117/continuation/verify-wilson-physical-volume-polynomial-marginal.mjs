import assert from 'node:assert/strict';
const fact=k=>k<2?1:k*fact(k-1);
function cheb(t,B,lam,D,k){
 const x=2*t/B-1,rho=(Math.sqrt(lam+B)-Math.sqrt(lam))/(Math.sqrt(lam+B)+Math.sqrt(lam));
 let prev=Array(k+1).fill(0),curr=prev.slice(),ans=prev.slice();
 prev[0]=1;curr[0]=x;if(k)curr[1]=1;
 const norm=Math.sqrt(lam*(lam+B));
 ans[0]=1/norm;
 for(let n=1;n<=D;n++){
  for(let j=0;j<=k;j++)ans[j]+=2*(-rho)**n*curr[j]*(2/B)**j/norm;
  const next=curr.map((v,j)=>2*x*v+(j?2*j*curr[j-1]:0)-prev[j]);
  prev=curr;curr=next;
 }
 return [ans,rho];
}
let num=0,law=0,moment=0;
for(const B of [1,36,360,3600])for(const l of [14,49,123])for(const D of [5,12,40,100])for(let s=0;s<=16;s++){
 const t=B*s/16,[p,u]=cheb(t,B,l,D,3);
 for(let k=0;k<=3;k++){
  const f=(-1)**k*fact(k)/(l+t)**(k+1), gamma=-Math.log(u);
  // This follows from sup n^(2k) exp(-gamma*n/4), ignoring
  // the harmless iterated Markov constants in this looser bound.
  const d=k===0?1:(8*k/(Math.E*gamma))**(2*k);
  const bd=2*(2/B)**k*d*Math.exp(-gamma*D/4)/l;
  assert(Math.abs(p[k]-f)<=bd+1e-13);
  ++num;
 }
}
for(let s=1;s<=100;s++){
 const w=[s+1,2,s+4,17], f=[.2,s+3,-5,7],g=[3,-10,6,5-s], e=.001+s/1000;
 const wt=w.map((x,i)=>x*Math.exp(e*Math.sin(s+i)));
 const avg=(w,f)=>w.reduce((s,x,i)=>s+x*f[i],0)/w.reduce((a,b)=>a+b,0);
 const cov=(w,f,g)=>avg(w,f.map((x,i)=>x*g[i]))-avg(w,f)*avg(w,g);
 const F=f.map(x=>x-avg(w,f)),G=g.map(x=>x-avg(w,g)),tau=Math.expm1(2*e);
 assert(Math.abs(cov(w,f,g)-cov(wt,f,g))<=(tau+tau*tau)*Math.sqrt(avg(w,F.map(x=>x*x))*avg(w,G.map(x=>x*x)))+1e-12);
 ++law;
}
const B=360,l=14,D=48,dr=.0002;
for(let j=1;j<=24;j++){
 const x=j/25,z=Math.sqrt(B*x),a=cheb(z*z,B,l,D,2)[0],z2=z+dr,z1=z-dr;
 const cumulant1=u=>2*u*cheb(u*u,B,l,D,0)[0][0];
 const second=(cumulant1(z2)-cumulant1(z1))/(2*dr);
 assert(Math.abs(second-(2*a[0]+4*z*z*a[1]))<1e-8);
 ++moment;
}
console.log({num,law,moment});
