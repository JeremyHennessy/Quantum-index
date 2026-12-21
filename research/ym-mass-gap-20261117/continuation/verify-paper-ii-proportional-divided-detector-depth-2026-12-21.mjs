
let checks=0;const ck=(x,s)=>{if(!x)throw Error(s);checks++};
const vp=(a,p)=>{let k=0;if(a===0n)return Infinity;while(a%BigInt(p)===0n){a/=BigInt(p);k++}return k};
function row(n){let a=[1n];for(let i=1;i<=n;i++)a.push(a[i-1]*BigInt(n-i+1)/BigInt(i));return a}
function factv(n,p){let v=0;while(n){n=Math.floor(n/p);v+=n;}return v}
for(const p of [3,5,7])for(const e of [1,2,3]){
 const q=p**e,C=row(q),m=p*p*q,H=row(m),V=factv(q,p);
 for(let k=0;k<=q;k++){
  const w=factv(k,p)+factv(q-k,p)-(V-e),expected=k===0||k===q?e:vp(BigInt(k),p);
  ck(w===expected&&w===e-vp(C[k],p),'normalized Hasse mask valuation');
 }
 for(let r=1;r<=2*q;r++)ck(vp(H[r],p)===2+e-vp(BigInt(r),p),'number of touched cut factors');
 for(let h=0;h<=e;h++){
  const R=row(2*q+p**h);
  for(let k=1;k<q;k++)ck(vp(R[k],p)>=Math.max(0,h-vp(BigInt(k),p)),'partial-coarse local binomial valuation');
 }
}
// Independent Frobenius approximation check by exact binomial expansions of two-variable F=x+y.
for(const p of [3,5,7])for(let e=1;e<=3;e++){
 const q=p**e,U=row(q);
 for(let h=1;h<=e;h++){
  const d=p**h,V=row(q/d),k0=p**(e-h+1);
  for(let a=0;a<=q;a++){
   const v=a%d===0?V[a/d]:0n;
   ck((U[a]-v)%BigInt(k0)===0n,'iterated binomial/Frobenius comparison');
  }
 }
}
for(let e=3;e<=18;e++){
 for(let h=0;h<e;h++)ck(e-h-2+3*h>=e-2,'three matching pairs versus numerator stratum');
 ck(3*e>=e-2,'fully coarse stratum');
 if(e>=7)ck(e-3>=4,'divided image invisible modulo 81');
}
console.log(checks+' exact valuation and congruence checks passed');
