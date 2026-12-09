// Diagnostic, not an interval or continuum computation. Run: node this-file.mjs
import assert from 'node:assert/strict';
const close=(a,b,err=2e-11)=>assert.ok(Math.abs(a-b)<=err*Math.max(1,Math.abs(a),Math.abs(b)),String([a,b]));
const cells=(n,f)=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>f(i,j)));
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
const mul=(A,B)=>cells(A.length,(i,j)=>dot(A[i],B.map(row=>row[j])));
const sum=A=>A.flat().reduce((s,x)=>s+x,0);
function pow(A,k) {
  let out=cells(A.length,(i,j)=>+(i===j));
  while(k--) out=mul(out,A);
  return out;
}
let checks=0;
for(let n=2;n<=6;n++)for(let m=1;m<=4;m++)for(let r=1;r<=4;r++)for(const u of [0,0.0005,0.005,0.05,0.2]){
  const g=Array.from({length:n},(_,i)=>Math.cos(i+m));
  const f=Array.from({length:n},(_,i)=>Math.sin(i/2+m)/4);
  const A=cells(n,(i,j)=>(i===j?1:0)+0.15/(1+Math.abs(i-j)) + 0.05*m/n);
  const D=cells(n,(i,j)=>A[i][j]*Math.exp(u*(g[i]+g[j])/2));
  const M=cells(n,(i,j)=>+(i===j)*g[i]);
  const b=2*r,N=2*b;
  const check=T=>{
    const R=pow(T,r),B=pow(T,b),G=mul(mul(R,M),R);
    const Z=sum(B.map(row=>row.map(x=>x*x)));
    const P=B.map(row=>row.map(x=>x*x/Z));
    const res=cells(n,(i,j)=>G[i][j]/B[i][j]-f[i]-f[j]);
    close(sum(cells(n,(i,j)=>res[i][j]**2*P[i][j])),
          sum(cells(n,(i,j)=>(G[i][j]-B[i][j]*(f[i]+f[j]))**2))/Z);
    return {P,M:cells(n,(i,j)=>G[i][j]/B[i][j])};
  };
  const x=check(A),y=check(D);
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){
    const ratio=y.P[i][j]/x.P[i][j];
    assert.ok(ratio>=Math.exp(-2*N*u)-1e-12&&ratio<=Math.exp(2*N*u)+1e-12);
    assert.ok(Math.abs(y.M[i][j]-x.M[i][j])<=Math.expm1(2*b*u)+1e-12);
    checks+=2;
  }
}
function smallSet(a,b,Z){
  const c=(i,j)=>2*Math.cosh(b*(a[i]-a[j])/2);
  const w=(i,j)=>Math.exp(-b*(a[i]+a[j]));
  const p=c(1,2)/c(0,1),q=c(1,2)/c(0,3);
  const d=(p-1)/2;
  const lb=Math.sqrt(2/Z)*d/Math.sqrt(1/w(1,2)+p*p/w(0,1)+q*q/w(0,3));
  return {p,q,d,lb};
}
function exactKineticNumerical(beta){
  const r=Math.floor(beta/16),n=4*r;
  const log=[0];
  // Finite backwards recurrence for I_(k+1)/I_k, start well outside thermal occupation.
  let ratio=0;
  const rs=new Array(101);
  for(let k=Math.ceil(beta)+600;k>=1;k--){
    ratio=1/(2*(k+1)/beta+ratio);
    if(k<rs.length)rs[k]=ratio;
  }
  for(let k=1;k<rs.length;k++)log[k]=log[k-1]-4*Math.log(rs[k]);
  const Z=log.reduce((s,x)=>s+Math.exp(-n*x),0);
  return smallSet(log,2*r,Z);
}
const E=Array.from({length:101},(_,n)=>2*n*(n+2));
const Z=E.reduce((s,e)=>s+Math.exp(-e/4),0);
const limit=smallSet(E,1/8,Z);
assert.ok(limit.lb>0.009&&limit.lb<0.03);
const alpha=0.01;
assert.ok(Math.exp(-alpha/4)*(limit.lb-Math.expm1(alpha/4))>0);
let prev;
for(const beta of [128,256,512,1024,2048,4096]){
  const test=exactKineticNumerical(beta);
  assert.ok(test.lb>0&&Math.abs(test.lb-limit.lb)<0.006);
  if(prev!==undefined)assert.ok(Math.abs(test.lb-limit.lb)<Math.abs(prev-limit.lb));
  prev=test.lb;
  console.log('kinetic beta',beta,'lower bound',test.lb);
}
console.log(JSON.stringify({finite_law_checks:checks,limit_partition:Z,limit_certificate:limit,
 illustrative_alpha:alpha,tilted_lim_inf_bound:Math.exp(-alpha/4)*(limit.lb-Math.expm1(alpha/4))}));
