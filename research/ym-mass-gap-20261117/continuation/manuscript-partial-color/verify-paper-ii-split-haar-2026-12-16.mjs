import assert from 'node:assert/strict';
let checks=0;
const abs=x=>x<0n?-x:x, gcd=(a,b)=>b?gcd(b,a%b):abs(a);
const Q=(a,b=1n)=>{const d=gcd(a,b)*(b<0n?-1n:1n);return [a/d,b/d]};
const add=([a,b],[c,d])=>Q(a*d+b*c,b*d);
const mul=([a,b],[c,d])=>Q(a*c,b*d);
const q=(a,b=1)=>Q(BigInt(a),BigInt(b));
const fac=n=>{let z=1n;for(let i=2;i<=n;i++)z*=BigInt(i);return z;};
const choose=(n,k)=>fac(n)/fac(k)/fac(n-k);
// Independent construction: 4 J_total^2 acts on polynomial monomials
// x^(2n-j)y^j ⊗ x^(n-k+j)y^(k-j). No CG coefficients used.
function casimir(n,k,v){
  const out=v.map(()=>0n), m=3*n-2*k;
  for(let j=0;j<=k;j++){
    const l=k-j;
    out[j]+=BigInt(m*(m+2)+4*(j*(2*n-j+1)+l*(n-l+1)))*v[j];
    if(j<k)out[j+1]+=4n*BigInt((2*n-j)*l)*v[j];
    if(j>0)out[j-1]+=4n*BigInt(j*(n-l))*v[j];
  }
  return out;
}
function independent(n,k,r){
  const ev=i=>BigInt((3*n-2*i)*(3*n-2*i+2));
  let v=Array.from({length:k+1},(_,i)=>i===0?1n:0n),den=1n;
  for(let i=0;i<=k;i++)if(i!==r){
    v=casimir(n,k,v).map((u,j)=>u-ev(i)*v[j]);den*=ev(r)-ev(i);
  }
  return Q(v[0],den);
}
function predicted(n,k,r){
  let u=q(1), sum=u;
  for(let j=0;j<r;j++){u=mul(u,q((r-j)*(n-r+j+1),(j+1)*(2*n-j)));sum=add(sum,u);}
  return mul(Q(sum[1],sum[0]),Q(fac(n-r)*fac(k)*fac(3*n-k-r),fac(n-k)*fac(r)*fac(k-r)*fac(3*n-2*r)));
}
for(let n=1;n<=32;n++)for(let k=0;k<=n;k++){
  let sum=q(0);
  for(let r=0;r<=k;r++){const val=independent(n,k,r);assert.deepEqual(val,predicted(n,k,r));assert.ok(val[0]>0n);sum=add(sum,val);checks+=2;}
  assert.deepEqual(sum,q(1));checks++;
}
const num=([a,b])=>Number(a)/Number(b);
for(const z of [-2,-1,0,1,2])for(let r=0;r<=8;r++){
  let finite=0;
  const n=1024;
  for(let k=r;k<32;k++)finite+=Number(choose(n,k))*(z/n)**k*num(predicted(n,k,r))*Math.sqrt((3*n+1)/(3*n-2*r+1));
  const limit=Math.exp(z/3)*(2*z/3)**r/Number(fac(r));
  assert.ok(Math.abs(finite-limit)<.005);
  checks++;
}
console.log(checks+' exact Casimir/normalization and numerical limit checks');
