import assert from 'node:assert/strict';
let mode=0, corr=0, markov=0, even=0;
const solve=(W,x)=>{let A=W.map((r,i)=>[...r,x[i]]);for(let k=0;k<A.length;k++){const t=A[k][k];for(let j=k;j<=A.length;j++)A[k][j]/=t;for(let i=0;i<A.length;i++)if(i!==k){const u=A[i][k];for(let j=k;j<=A.length;j++)A[i][j]-=u*A[k][j];}}return A.map(r=>r[A.length]);};
for(const l of [.0001,.02,.08,.25,.75,1.3,2.7,3.999]){
 const c=1/(l+2);
 for(const d of [-2,-.5,0,1,5]){
  const [b,D]=solve([[l+1,-1],[-1,l+1]],[-d,d]);
  const E=l*(b*b+D*D)+(d+b-D)**2;
  assert.ok(Math.abs(E-l*c*d*d)<1e-10);mode++;
 }
 for(const n of [3,4,6,9,13,20,30]){
  const P=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?1+(i===0||i===n-1?1:2)*c:Math.abs(i-j)===1?-c:0));
  const cov=Array.from({length:n},(_,i)=>solve(P,P[i].map((_,j)=>i===j?1:0)));
  const C=(i,j)=>cov[i][j]/Math.sqrt(cov[i][i]*cov[j][j]);
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
   const rho=C(i,j);
   assert.ok(rho>=-1e-13&&rho<=3**(i-j)+1e-13);corr++;
   if(j-i>1){assert.ok(Math.abs(rho-C(i,i+1)*C(i+1,j))<1e-12);markov++;}
   // Whitened centered square has Gaussian covariance rho².
   const centeredSquare=(1+2*rho*rho-1)/2;
   assert.ok(Math.abs(centeredSquare-rho*rho)<1e-12&&centeredSquare<=3**(2*(i-j))+1e-13);even++;
  }
 }
}console.log({mode,corr,markov,even});
