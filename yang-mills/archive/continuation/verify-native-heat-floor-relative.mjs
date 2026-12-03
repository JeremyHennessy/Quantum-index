import assert from 'node:assert/strict';
let n=0;
for(let i=1;i<=24;i++){
 const lambda=1+i*.33,t=1/lambda,phi=i*Math.PI/25;
 const w=[Math.cos(phi),Math.sin(phi),0,0],v=[1,0,0,0];
 for(let j=0;j<=16;j++){
  const s=j/16,mean=v.map((x,k)=>(1-s)*x+s*w[k]);
  assert.ok(Math.hypot(...mean)<=1+1e-14);n++;
 }
 const g=w.reduce((s,x,k)=>s+(x-v[k])**2,0);
 assert.ok(Math.abs(-g/(2*t)-lambda*(w[0]-1))<1e-12);n++;
}
for(let j=1;j<=128;j++){
 const eps=.24/(j+1),lam=2+j/9,K=eps**-.5-1,q=8*Math.exp(-lam*K*K/2);
 if(q>=.5)continue;
 const p=[.2,.3,.5], b=[q*.15,q*.75,q*.48],Z=p.reduce((s,x,i)=>s+x*(1-b[i]),0);
 const r=b.map(x=>(1-x)/Z),esc=-4*Math.log(1-q);
 for(let k=0;k<81;k++){
  let m=k,R=1;
  for(let i=0;i<4;i++){R*=r[m%3];m=Math.floor(m/3);}
  assert.ok(R>=Math.exp(-esc)-1e-14&&R<=Math.exp(esc)+1e-14);n++;
 }
 const A=[1e-42,0,1e5],base=p.reduce((s,x,i)=>s+x*A[i],0),change=p.reduce((s,x,i)=>s+x*A[i]*r[i],0);
 assert.ok(change/base>=1-q-1e-14&&change/base<=1/(1-q)+1e-14);n++;
}
console.log(n+" bridge identity, product likelihood and rare signed-scale budget checks passed");
