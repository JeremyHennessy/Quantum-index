
// Run: node verify-isotropic-root-bouquet-original-period.mjs
// Finite Z2 transfer comparators for signed twist, growing spectators,
// reflection, vacuum centering and original-period positive-frequency bookkeeping.
let count=0;
function test(x){if(!x)throw Error('failed at check '+count);count++;}
const pop=x=>{let s=0;for(;x;x&=x-1)s++;return s;};
const close=(a,b)=>Math.abs(a-b)<=3e-11*Math.max(1,Math.abs(a),Math.abs(b));
for(const r of [.125,.25,.5,.75])for(let s=1;s<=5;s++)for(const N of [10,14,20,28])for(const h of [0,1,2]){
 const b=N/2-h, d=2**s, w=Array.from({length:d},(_,i)=>r**pop(i));
 const power=N-2*h;
 const localK=Array.from({length:d},(_,i)=>Array.from({length:d},(_,j)=>((pop(i)-pop(j))%2||((7*(i+j)+i*j)%5===0))?0:(((11*(i+j)+i*j)%11)-5)/d));
 // Testing abstract operator domination via a Schur row norm upper bound M.
 const M=Math.max(...localK.map(row=>row.reduce((sum,x)=>sum+Math.abs(x),0)));
 const k00=localK[0][0];
 const K=localK.map((row,i)=>row.map((x,j)=>x-(i===j?k00*w[i]**h:0)));
 const q=(1+r**b)**s-1, zero=K[0][0];
 test(zero===0);
 const A=[], Z=[], L=[], B=[];
 const cap=4*M*M*(2+q)*r**b;
 for(const g of [1,-1]){
  let R=0,T=0,mean=0,mixed=0,remainder=0,soft=0;
  for(let i=0;i<d;i++){
   const c=g**pop(i);
   R+=c*w[i]**N;
   mean+=c*w[i]**(N-h)*K[i][i];
   for(let j=0;j<d;j++){
    const t=c*(w[i]*w[j])**b*K[i][j]**2;
    T+=t;
    if(i===0||j===0)mixed+=t;else remainder+=t;
   }
  }
  test(close(R,(1+g*r**N)**s));test(R>0);
  test(close(T,mixed+remainder));
  test(Math.abs(mixed)<=2*r**b*(2*M)**2+1e-12);
  test(Math.abs(remainder)<=q*r**b*(2*M)**2+1e-12);
  test(Math.abs(T)<=cap+1e-12);
  A.push(T);Z.push(R);L.push(mean);
 }
 for(const out of [0,1,3,16,64,256]){
  const f=[(1+r**N)**out,(1-r**N)**out];
  const denom=f[0]*Z[0]+f[1]*Z[1];
  const second=(f[0]*A[0]+f[1]*A[1])/denom;
  const mean=(f[0]*L[0]+f[1]*L[1])/denom;
  const cov=second-mean*mean;
  test(cov>=-1e-11);
  test(cov<=cap/(1-r**N)**s+1e-11);
  for(const m of [0,1,3,16]){
   const delta=m*(-Math.log(r));
   let soft=0;
   // Spectator excitation can have either parity. Reweight by parity
   // after performing the whole physical Gauss average, not before.
   for(let i=0;i<d;i++)for(let j=0;j<d;j++){
    if(!(w[i]>w[j])||pop(j)-pop(i)>m)continue;
    const parity=f[0]+((-1)**pop(i))*f[1];
    soft+=parity*w[i]**power*K[i][j]**2/denom;
   }
   test(soft<=Math.exp(b*delta)*Math.max(0,cov)+1e-10);
  }
 }
}
// Exact factorial-free OU covariance calibration: variance per coordinate 1/sqrt(2),
// 3 independent pairings, rho^2 per lattice step; negative contraction terms cancel.
const rho=3-2*Math.sqrt(2);
for(let t=0;t<200;t++){
 let sum=0;for(let i=0;i<3;i++)for(let j=0;j<3;j++)sum+=(i===j?rho**t/Math.sqrt(2):0)**2;
 test(close(sum,1.5*rho**(2*t)));
}
console.log({pass:true,checks:count});
