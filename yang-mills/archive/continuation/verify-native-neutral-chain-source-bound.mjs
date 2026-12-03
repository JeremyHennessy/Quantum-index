import assert from 'node:assert/strict';
let n=0;
for(let j=1;j<=256;j++){
 const f=[1+.03*j,-1.7,.4],g=[-2,.3+.02*j,1.22],mu=[.19,.47,.34];
 const u=(p,x)=>x.reduce((s,v,i)=>s+p[i]*v,0),a=u(mu,f),b=u(mu,g),k=1+j%7;
 const eps=.48*Math.exp(-k/2),K=f.map((_,i)=>[1+eps*Math.sin(i+j),1-eps*Math.sin(i+j)]);
 let ds=0,mix=0;
 for(let t=0;t<2;t++){
  const v=mu.map((x,i)=>x*K[i][t]),z=v.reduce((r,x)=>r+x,0),p=v.map(x=>x/z);
  const A=u(p,f),B=u(p,g);
  assert.ok(Math.abs(A-a)<=eps/(1-eps)*u(mu,f.map(x=>Math.abs(x-a)))+1e-13);n++;
  const c=u(p,f.map((x,i)=>x*g[i]))-A*B;
  ds+=z*(A-a)*(B-b)/2;mix+=z*c/2;
 }
 assert.ok(Math.abs((mix-u(mu,f.map((x,i)=>x*g[i]))+a*b)+ds)<1e-12);n++;
}
console.log(n+" conditional-source likelihood and total-covariance checks passed");
