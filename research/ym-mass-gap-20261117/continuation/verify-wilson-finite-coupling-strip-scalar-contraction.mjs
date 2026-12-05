// Gaussian algebra and rank-one covariance diagnostics, not a proof or Wilson simulation.
import assert from "node:assert/strict";
const near=(a,b)=>assert.ok(Math.abs(a-b)<2e-12*(1+Math.abs(b)));
let oscillators=0, ground=0, covariances=0, scalar=0;
for(let T=1;T<=160;T++)for(let j=1;j<=T;j++){
 const lam=2-2*Math.cos(Math.PI*j/(T+1)),c=1/(lam+2),s=(Math.sqrt(1+4*c)-1)/2;
 const a=1+c+s,r=c/a,L=1/Math.sqrt(a);
 near(s,c-c*c/a);
 near(r,2*c/(1+2*c+Math.sqrt(1+4*c)));
 near(1/(a*(1-r*r)),1/(1+2*s));
 assert.ok(r<=2-Math.sqrt(3)&&r*r<1/8);
 oscillators++;
 for(const x of [-2,-0.2,0,0.3,1.9]){
   near(Math.exp(-(c-c*c/a)*x*x/2)/Math.sqrt(a),L*Math.exp(-s*x*x/2));
   ground++;
 }
 const m=0.33;
 // Conditional centered second moment in the stationary ground-transform process.
 near(r*r*m*m+1/a-1/(1+2*s),r*r*(m*m-1/(1+2*s)));
 scalar++;
}
const dot=(x,y)=>x.reduce((s,v,i)=>s+v*y[i],0);
const mul=(x,y)=>x.map((v,i)=>v*y[i]);
const one=[1,1,1];
for(let seed=1;seed<=30;seed++){
 const v=[1+seed%5,2+seed%3,3+seed%7], vn=Math.sqrt(dot(v,v)),phi=v.map(x=>x/vn),ov=dot(one,phi)**2;
 for(const rho of [0.001,0.07,0.267,0.499]){
  const power=(d,x)=>x.map((y,i)=>phi[i]*dot(phi,x)+rho**d*(y-phi[i]*dot(phi,x)));
  for(let q=1;q<=10;q++)for(let left=0;left<q;left++)for(let right=left+1;right<=q;right++){
    const x=power(left,one),y=power(q-right,one),d=right-left,Z=dot(one,power(q,one));
    assert.ok(Z>=ov-1e-14);
    const f=[0.1,-1,0.3],g=[-0.2,0.6,-0.99];
    const ef=dot(mul(x,f),power(d,y))/Z;
    const eg=dot(x,power(d,mul(y,g)))/Z;
    const efg=dot(mul(x,f),power(d,mul(y,g)))/Z;
    assert.ok(Math.abs(efg-ef*eg)<=6*dot(one,one)*rho**d/ov+1e-14);
    covariances++;
  }
 }
}
console.log(JSON.stringify({oscillators,ground,scalar,covariances}));
