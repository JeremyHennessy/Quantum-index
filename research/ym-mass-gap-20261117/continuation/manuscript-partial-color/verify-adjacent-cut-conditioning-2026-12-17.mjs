// Exact checks of the balanced collinear Gauss-singlet tail.
import assert from 'node:assert/strict';
const fac=[1n];
function f(n){while(fac.length<=n)fac.push(fac.at(-1)*BigInt(fac.length));return fac[n]}
function c(n,k){return k<0||k>n?0n:f(n)/(f(k)*f(n-k))}
const frac=(p,q=1n)=>{let a=p<0n?-p:p,b=q;while(b)[a,b]=[b,a%b];return [p/a,q/a]}
const mul=([a,b],[c,d])=>frac(a*c,b*d),add=([a,b],[c,d])=>frac(a*d+b*c,b*d),sub=(x,[c,d])=>add(x,[-c,d]);
const eq=(a,b)=>assert.deepEqual(a,b);
const t=(n,k)=>k>n?[0n,1n]:frac(f(n)**2n,f(n-k)*f(n+k));
const pk=(n,k)=>mul(t(n,k),frac(BigInt(2*k+1),BigInt(n+k+1)));
let casimir=0, integrated=0, projected=0;
for(let n=1;n<=36;n++){
 // Independent spectral moments: tridiagonal pair Casimir on the exact M=0 weight basis.
 let v=Array(n+1).fill(0n);v[0]=1n;
 for(let d=0;d<=n;d++){
   let got=frac(0n);for(let k=0;k<=n;k++)got=add(got,mul(pk(n,k),frac(BigInt(k*(k+1))**BigInt(d))));
   eq(got,frac(v[0]));casimir++;
   v=v.map((a,r)=>BigInt(n+2*r*(n-r))*a+(r>0?BigInt((n-r+1)*r)*v[r-1]:0n)+(r<n?BigInt((n-r)*(r+1))*v[r+1]:0n));
 }
 for(const h of [n,2*n,3*n+1]){
  let s=frac(0n);
  for(let k=n;k>=0;k--){
   // Different Haar evaluation: expand shifted Legendre, then integrate monomials on [0,1].
   let L=frac(0n);
   for(let j=0;j<=k;j++)L=add(L,frac((-1n)**BigInt(k-j)*c(k,j)*c(k+j,j),BigInt(h+j+1)));
   eq(L,frac(f(h)**2n,f(h-k)*f(h+k+1)));integrated++;
   const term=mul(frac(BigInt(n+h+1)),mul(pk(n,k),L));
   eq(term,sub(mul(t(n,k),t(h,k)),mul(t(n,k+1),t(h,k+1))));
   s=add(s,term);eq(s,mul(t(n,k),t(h,k)));projected++;
  }
 }
}
console.log(JSON.stringify({casimir,integrated,projected}));
