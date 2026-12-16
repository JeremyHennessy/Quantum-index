// Independent exact spin-selection check in the total m=0 polynomial basis.
// Analytic proof uses SU(2) equivariance for every axis; this fixture uses J_b^z.
const assert=(x,m)=>{ if(!x) throw Error(m); checks++; };
let checks=0;
const fact=n=>Array.from({length:n},(_,i)=>BigInt(i+1)).reduce((a,b)=>a*b,1n);
for(let n=1;n<=13;n++){
 const N=n+1, C=Array.from({length:N},()=>Array(N).fill(0n));
 for(let i=0;i<N;i++){
  C[i][i]=BigInt(i*(n-i+1)+(n-i)*(i+1));
  if(i) C[i-1][i]=BigInt(i*i);
  if(i<n) C[i+1][i]=BigInt((n-i)*(n-i));
 }
 const I=Array.from({length:N},(_,i)=>Array.from({length:N},(_,j)=>BigInt(i===j)));
 const mul=(a,b)=>a.map(r=>r.map((_,j)=>r.reduce((s,v,k)=>s+v*b[k][j],0n)));
 const P=[],den=[];
 for(let j=0;j<N;j++){
  let m=I,d=1n;
  for(let k=0;k<N;k++) if(k!==j){
   m=mul(m,C.map((r,i)=>r.map((v,l)=>i===l?v-BigInt(k*(k+1)):v)));
   d*=BigInt(j*(j+1)-k*(k+1));
  }
  P.push(m);den.push(d);
  const f=fact(n)**2n;
  const F=fact(n-j)*fact(n+j);
  // f_j-f_{j+1} = f_j*(2j+1)/(n+j+1), including j=n.
  assert(m[0][0]*F*BigInt(n+j+1)===d*f*BigInt(2*j+1),'exact antipodal weight');
 }
 const Z=I.map((r,i)=>r.map(v=>v*BigInt(2*i-n)));
 for(let j=0;j<N;j++) for(let k=0;k<N;k++){
  const v=mul(mul(P[j],Z),P[k]);
  if(Math.abs(j-k)>1) assert(v.every(r=>r.every(x=>x===0n)),'selection width');
  if(Math.abs(j-k)===1) assert(v.some(r=>r.some(x=>x!==0n)),'adjacent block nonzero');
 }
}
const Phi=x=>(1-x)*Math.log(1-x)+(1+x)*Math.log(1+x);
const r=1/8,t=Math.atanh(r),p=Phi(r);
for(let j=0;j<2000;j++){
 const x=j/2000;
 assert(Phi(x)>=p+2*t*(x-r)-1e-12,'convex tangent');
}
for(const n of [32,64,256,2048,8192]){
 let logF=0, logW=-Infinity;
 const q=Math.floor(n/8), add=(x,y)=>{const m=Math.max(x,y);return m+Math.log1p(Math.exp(Math.min(x,y)-m));};
 for(let j=0;j<=n;j++){
  const logProb=logF+Math.log((2*j+1)/(n+j+1));
  logW=add(logW,logProb+2*t*j);
  if(j<n) logF+=Math.log((n-j)/(n+j+1));
 }
 assert(logW-2*t*(q+1)<=-n*p+3*Math.log(n+1),'weighted tail and rounding');
}
console.log({checks,interpretation:'Exact integer Casimir projector tests; floating-point tangent and Chernoff fixtures.'});
