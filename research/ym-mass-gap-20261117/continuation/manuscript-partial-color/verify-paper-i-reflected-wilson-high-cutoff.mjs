import assert from 'node:assert/strict';
// The Schatten estimate is checked on exact integer traces. The finite cyclic
// checks test the original-period normalization only; they are not SU(2).
let seed=20261212;
const rand=n=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>>12)%n;
const tr=A=>A.reduce((z,r,i)=>z+r[i],0n);
const trans=A=>A[0].map((_,j)=>A.map(r=>r[j]));
const mul=(A,B)=>A.map(r=>B[0].map((_,j)=>r.reduce((z,a,i)=>z+a*B[i][j],0n)));
const power=(A,k)=>{let X=A.map((r,i)=>r.map((_,j)=>i===j?1n:0n));for(let i=0;i<k;i++)X=mul(X,A);return X;};
let exactTraces=0,nonzero=0,edgeCases=0;
for(let i=0;i<400;i++){
 const n=2+rand(6),m=2+rand(6),A=Array.from({length:n},()=>Array.from({length:m},()=>BigInt(rand(11)-5)));
 const P=A.map(()=>rand(3)>0),Q=A[0].map(()=>rand(3)>0);
 if(i%4===0)P.fill(true);if(i%5===0)Q.fill(true);if(i%11===0)P.fill(false);
 for(let k=1;k<=5;k++){
  const B=power(mul(A,trans(A)),k),C=power(mul(trans(A),A),k),Z=tr(B);
  assert.equal(Z,tr(C));if(Z===0n)continue;
  const X=A.map((r,ii)=>r.map((a,j)=>P[ii]&&Q[j]?a:0n));
  const hard=tr(power(mul(X,trans(X)),k)),p1=B.reduce((z,r,i)=>z+(P[i]?0n:r[i]),0n),p2=C.reduce((z,r,i)=>z+(Q[i]?0n:r[i]),0n),p=2n*BigInt(k);
  assert.ok(0n<=hard&&hard<=Z);const t=Z-hard-p*(p1+p2);
  if(t>0n)assert.ok(t*t<=p*p*p1*p2);
  if(!p1||!p2){const loss=Z-hard;assert.ok(loss<=BigInt(k)*(p1+p2));edgeCases++;}
  if(p1&&p2)nonzero++;
  exactTraces++;
 }
}
// Numerical continued fractions, independent of the Riccati barrier proof.
// Both final tails enclose the exact I_(n+1)(x)/I_n(x).
function cf(x,max){
 let l=0,h=1;
 const stop=Math.ceil(4*x)+max+80;
 const lo=[],hi=[];
 for(let n=stop;n>=1;n--){
  const a=x/(2*(n+1)+x*h),b=x/(2*(n+1)+x*l);l=a;h=b;
  if(n<=max){lo[n]=l;hi[n]=h;}
 }
 return [lo,hi];
}
let barriers=0, kineticRatios=0, improved=Infinity, worstWidth=0;
for(const b of [1,1.25,2,4.25,8,15,32,63,125,256,610]){
 const [lo,hi]=cf(b,1024);
 for(const j of [1,2,4,9,17,35,71,141,279,561,1024]){
  const d=4*(b+j), [a,c]=cf(d,j);
  let logRatio=0;
  for(let n=1;n<=j;n++){
   const lb=Math.exp(-Math.asinh((n+1)/b)),ub=Math.exp(-Math.asinh((n+.5)/b));
   assert.ok(lo[n]>=lb-3e-15&&hi[n]<=ub+3e-15);
   assert.ok(a[n]>=Math.exp(-Math.asinh((n+1)/d))-3e-15&&c[n]<=Math.exp(-Math.asinh((n+.5)/d))+3e-15);
   logRatio+=Math.log(hi[n]/a[n]);worstWidth=Math.max(worstWidth,hi[n]-lo[n],c[n]-a[n]);barriers+=2;
  }
  const phi=j*Math.log1p(j/b);improved=Math.min(improved,-logRatio/phi);
  assert.ok(logRatio<-.02*phi,'uniform core coefficient comparison');kineticRatios++;
 }
}
const mf=(A,B)=>A.map(r=>B[0].map((_,j)=>r.reduce((t,a,i)=>t+a*B[i][j],0)));
const af=(A,B)=>A.map((r,i)=>r.map((x,j)=>x+B[i][j]));
const sf=(A,s)=>A.map(r=>r.map(a=>s*a));
const tf=A=>A.reduce((z,r,i)=>z+r[i],0);
const rf=(A,k)=>{let X=A.map((r,i)=>r.map((_,j)=>i===j?1:0));for(let i=0;i<k;i++)X=mf(X,A);return X;};
const fourier=(eig)=>eig.map((_,i)=>eig.map((__,j)=>eig.reduce((s,x,l)=>s+x*Math.cos(2*Math.PI*(i-j)*l/eig.length),0)/eig.length));
function kernel(b,n){
 const w=Array.from({length:n},(_,i)=>Math.exp(-b*(1-Math.cos(2*Math.PI*i/n)))),z=w.reduce((a,b)=>a+b,0)/n;
 return {z,d:w.map((_,j)=>w.reduce((s,x,i)=>s+x*Math.cos(2*Math.PI*j*i/n),0)/(n*z))};
}
let periods=0, signedControl=false;
for(const n of [7,9,11])for(const b of [1,2,7,14])for(let r=1;r<=4;r++){
 const B=kernel(b,n),C=kernel(4*b,n),K=fourier(B.d),Kp=fourier(C.d),S=fourier(B.d.map(x=>Math.sqrt(Math.max(0,x))));
 const sel=Array.from({length:n},(_,i)=>(Math.min(i,n-i)>=1+r%3)?1:0),Q=fourier(sel);
 const factor=Math.max(...B.d.map((v,i)=>sel[i]?v/C.d[i]:0));
 const diag=()=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?(1+rand(16))/10:0));
 let W=diag();for(let j=1;j<r;j++)W=mf(mf(W,K),diag());
 const L=mf(mf(S,W),S),G=mf(L,trans(L)),D=mf(mf(W,K),trans(W));
 for(let k=1;k<=5;k++){
  const Z=tf(rf(G,k)),q=tf(mf(Q,rf(G,k)))/Z;
  const E=mf(D,rf(mf(K,D),k-1));
  const cp=tf(mf(Kp,E))/Z;
  assert.ok(q<=factor*cp+5e-10 && cp<=B.z/C.z+5e-10);
  periods++;
 }
}
const signed=[[1,0],[0,-1]],k0=[[1,.8],[.8,1]],k1=[[1,.1],[.1,1]];
assert.ok(tf(rf(mf(signed,k1),2))>tf(rf(mf(signed,k0),2)));signedControl=true;
console.log(JSON.stringify({exactTraces,bothEndpointNonzero:nonzero,edgeCases,besselBarriers:barriers,kineticRatios,minimumLogRatioScale:improved,worstContinuedFractionWidth:worstWidth,cyclicOriginalPeriods:periods,signedControl}));
