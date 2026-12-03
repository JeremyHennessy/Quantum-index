import assert from 'node:assert/strict';
const sm=.5-Math.SQRT2/4,sp=.5+Math.SQRT2/4;
const comb=(n,k)=>{let y=1;for(let i=1;i<=k;i++)y=y*(n-i+1)/i;return y;};
let checks=0;
for(let s=1;s<=18;s++){
 const w=s/20,z=.4*Math.sqrt(w*(1-w));
 const ep=w,eq=(1+2*z)/2,eta=Math.max(ep,eq);
 const smean=(ep+eq)/2,alpha=(smean-sm)/(sp-sm);
 for(let m=1;m<=14;m++)for(const rho of [.3,.45,.55,.65,.75,.85,1]){
   let q=0;for(let k=0;k<=m;k++)if(k*sp+(m-k)*sm>=rho*m-1e-13)q+=comb(m,k)*alpha**k*(1-alpha)**(m-k);
   for(const t of [.1,.5,1,2,4]){
     const u=Math.exp(-t*rho*m)*(1+Math.expm1(t)*eta)**m;
     assert.ok(q<=u+1e-11);checks++;
   }
   if(rho>eta && rho<1){
     const D=rho*Math.log(rho/eta)+(1-rho)*Math.log((1-rho)/(1-eta));
     assert.ok(q<=Math.exp(-m*D)+1e-11);checks++;
   }
 }
}
console.log(checks);
