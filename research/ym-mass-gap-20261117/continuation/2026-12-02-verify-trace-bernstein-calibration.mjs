import assert from 'node:assert/strict';
let n=0;const ck=x=>{assert.ok(x);n++;};
const c=(k,j)=>{let p=1;for(let i=1;i<=j;i++)p*= (k-i+1)/i;return p;};
for(let K=1;K<=12;K++){
 const v=Array.from({length:K+1},(_,j)=>Math.sin(1+3*j/K));
 const a=Array(K+1).fill(0);
 for(let j=0;j<=K;j++)for(let h=0;h<=K-j;h++)a[j+h]+=v[j]*c(K,j)*c(K-j,h)*(-1)**h;
 const s=Math.max(...v.map(Math.abs));
 ck(a.reduce((u,w)=>u+Math.abs(w),0)<=3**K*s+1e-8);
 const B=z=>v.reduce((u,w,j)=>u+w*c(K,j)*z**j*(1-z)**(K-j),0);
 for(const z of [.1,.4,.7,.999,1.01,1.1,1.3]){
  const by=a.reduce((u,w,j)=>u+w*z**j,0);
  ck(Math.abs(B(z)-by)<=2e-8*Math.max(1,Math.abs(B(z))));
  if(z>1)ck(Math.abs(B(z))<=s*(2*z-1)**K+1e-10);
  else ck(Math.abs(B(z)-Math.sin(1+3*z))<=3/(2*Math.sqrt(K)));
 }
 const P=32*K+60,Delta=2,r0=4;
 for(const d of [.0001,.002,.016,.04,.2,.7]){
  const z=Math.exp(-Delta*d);
  const base=(1-z)*B(z);
  const wrap=Math.exp(-(P-2*r0)*d)*Math.expm1(Delta*d)*B(1/z);
  const ds=a.reduce((u,w,k)=>u+w*((1-z)*z**k-
     Math.exp(-(P-2*r0)*d)*Math.expm1(Delta*d)/z**k),0);
  ck(Math.abs(ds-(base-wrap))<=1e-9);
  ck(Math.abs(wrap)<=4*s*Delta/P);
 }
}
for(const d of [.01,.001,.0001]){
 const z=Math.exp(-d),mass=d**6*(-Math.expm1(-d));
 ck(mass<d**7);ck(mass/(1-z)**8>.9/d);
}
console.log(n+" finite spectral calibration checks passed");
