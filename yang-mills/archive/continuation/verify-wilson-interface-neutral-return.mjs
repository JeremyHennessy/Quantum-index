import assert from 'node:assert/strict';
let schur=0, geometric=0, tails=0;
for(const beta of [1,2,4,11,35,51,200,1000]){
 const k=1/(1+1.5/beta),r=k*k;
 for(const λ of [k+(1-k)/4,k+(1-k)/2,1]){
  for(let j=0;j<=40;j++){
   const x=r*j/40,direct=beta*beta*(λ+x)/16,cross=beta*beta*(λ+x)**2/(16*(λ-x));
   const formula=beta*beta*λ*(λ+x)/(8*(λ-x));
   assert(Math.abs(direct+cross-formula)<1e-11*formula);
   schur++;
  }
  const q=r/λ;
  for(const z of [.3,.67,.95,1]){
   const y=q*z;
   const val=1+2*y/(1-y);
   assert(Math.abs(val-(1+y)/(1-y))<1e-11*val);
   geometric++;
  }
 }
 for(const a of [Math.exp(-beta-12),Math.exp(-beta-5)])for(const E of [0,1,3]){
  const logq=2*Math.log(k)+a*E;
  assert(logq<-0.5/beta);
  assert(1/(-Math.expm1(logq))<3*beta);
  tails++;
 }
}
console.log({schurIdentityChecks:schur,factorSeriesChecks:geometric,physicalTailMargins:tails});
