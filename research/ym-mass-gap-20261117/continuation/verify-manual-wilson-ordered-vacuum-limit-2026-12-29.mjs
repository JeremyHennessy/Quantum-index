import assert from 'node:assert/strict';
let checks=0;
const ok=x=>{assert.ok(x);checks++};
const eq=(a,b)=>{assert.equal(a,b);checks++};
const abs=x=>x<0n?-x:x;
function binom(n,k){if(k<0n||k>n)return 0n;let r=1n;for(let j=1n;j<=k;j++)r=r*(n-j+1n)/j;return r;}
// F(x)=|2x-1|, Lipschitz 2, on [0,1]. B_m F is exact rational.
// Polynomial coefficients expressed over denominator m.
for(let m=1n;m<=32n;m++){
 const co=Array(Number(m)+1).fill(0n);
 for(let k=0n;k<=m;k++){
  const s=abs(2n*k-m);
  for(let j=0n;j<=m-k;j++){
   co[Number(k+j)]+=s*binom(m,k)*binom(m-k,j)*((-1n)**j);
  }
 }
 ok(co.reduce((a,b)=>a+abs(b),0n)<=m*3n**m);
 for(let d=2n;d<=19n;d++)for(let p=0n;p<=d;p++){
  let direct=0n;
  for(let k=0n;k<=m;k++)direct+=abs(2n*k-m)*binom(m,k)*p**k*(d-p)**(m-k);
  const expanded=co.reduce((a,c,k)=>a+c*p**BigInt(k)*d**(m-BigInt(k)),0n);
  eq(direct,expanded);
  const den=m*d**m;
  const fNumer=abs(2n*p-d)*m*d**(m-1n);
  // Uniform error <= 1/sqrt(m) for L=2.
  ok(m*(direct-fNumer)**2n<=den**2n);
 }
}
// Exact spectral toy rows for the compact-chamber algebra (not actual Wilson eigenvalues):
// scaled soft weights 1/(2d²), energies n/d, inverse fifth d^3 times unscaled/2.
const E=[1n,2n,4n,7n],w=[3n,5n,2n,11n];
const common=E.reduce((p,e)=>p*e**5n,1n);
const inverse=w.reduce((s,x,i)=>s+x*(common/E[i]**5n),0n);
for(let d=2n;d<=128n;d++){
 const numerator=w.reduce((s,x,i)=>s+x*d**5n*(common/E[i]**5n),0n);
 eq(numerator,d**5n*inverse);
 eq(numerator/(d*d),d**3n*inverse);
 if(d>=7n)ok(E.every(e=>e<=d));
 // At cutoff >=1/2, all soft lines eventually disappear.
 if(d>14n)ok(E.every(e=>2n*e<d));
}
// Positive diagonal-plus-collective spatial kernel at a fixed time;
// choose two arbitrary exact positive spectral amplitudes A and B.
for(let V=2n;V<=60n;V++)for(let A=1n;A<=4n;A++)for(let B=1n;B<=4n;B++){
 const diagonalNumerator=V*A+B, offDiagonalNumerator=B;
 const restNumerator=V*diagonalNumerator+(V*V-V)*offDiagonalNumerator;
 eq(restNumerator,V*V*(A+B));
 ok(diagonalNumerator>V*A);
}
// Dyadic interval integral: 5 ∫_[u,2u] t^4 dt = 31u^5.
for(let j=0n;j<=35n;j++)for(let T=1n;T<=8n;T++){
 const u=T*2n**j;
 eq((2n*u)**5n-u**5n,31n*u**5n);
}
// Γ(5,z) recurrence at integer z without floating exponential:
// P(z)=z^4+4z³+12z²+24z+24; P-P'=z^4.
for(let z=0n;z<=100n;z++){
 const P=z**4n+4n*z**3n+12n*z*z+24n*z+24n;
 const derivative=4n*z**3n+12n*z*z+24n*z+24n;
 eq(P-derivative,z**4n);
}
console.log(`PASS: ${checks.toLocaleString('en-US')} exact finite structural assertions`);
