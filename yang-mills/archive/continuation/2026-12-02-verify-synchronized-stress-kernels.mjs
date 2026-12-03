import assert from "node:assert/strict";
let count=0;
const ck=x=>{assert.ok(x);count++};
function kernel(y,type){
 const n=5800,X=12,d=X/n;
 let v=0;
 for(let i=0;i<n;i++){
  const q=(i+.5)*d,E=Math.hypot(q,y);
  const g2=q**4*Math.exp(-q*q);
  const time=(.37*Math.exp(-E)+.63*Math.exp(-2*E))**2;
  const h=type===0?q**4:y*y*q*q/3;
  v+=g2*time*q*q*h/(2*E)*d;
 }
 return v;
}
for(const y of [1e-4,.001,.01,.1,.2,.4,.8,1.6,3.2,6.4]){
 const F=kernel(y,0),D=F-kernel(2*y,0),M=kernel(y,1);
 ck(F>0&&D>0&&M>0);
 ck(M/y**2<=kernel(.0001,1)/1e-8+1e-10);
}
for(let j=0;j<96;j++){
 const s=Math.exp(-j/8),R=Math.exp((j%30)/7),q=.04+(j%13)/8;
 const E1=Math.hypot(q,R*Math.sqrt(s)), E2=Math.hypot(q/R,Math.sqrt(s));
 const jac=R**6/(R**3);
 ck(Math.abs(jac*(q/R)**4/E2-q**4/E1)<1e-9);
 ck(Math.abs(jac*(q/R)**2*s/E2-R*R*s*q*q/E1)<1e-9);
 const k=[q,q*.7,q*.3],K=k.reduce((a,b)=>a+b*b,0);
 let S=0;
 for(let i=0;i<3;i++)for(let l=0;l<3;l++)for(let j=0;j<3;j++)for(let m=0;m<3;m++){
  const p=.5*((i===j&&l===m)+(i===m&&l===j))-(i===l&&j===m?1/3:0);
  S+=k[i]*k[l]*p*k[j]*k[m];
 }
 ck(Math.abs(S-2*K*K/3)<1e-9);
}
console.log(count+" synchronized shell and spin-projector checks passed");
