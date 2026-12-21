import assert from 'node:assert/strict';
let n=0;const eq=(a,b)=>{assert.equal(a,b);n++};const ok=x=>{assert(x);n++};
// Exactly integrate the square of the primitive in rational unit blocks.
// For slope u during d: 3 * integral = d*(3*g*g+3*g*u*d+(u*d)**2).
const int3=(g,u,d)=>d*(3n*g*g+3n*g*u*d+(u*d)**2n);
for(let A=1n;A<=28n;A++)for(let d=1n;d<=28n;d++)for(let k=1n;k<=18n;k++){
 const p=A*d;
 eq(int3(0n,A,d)+int3(p,-A,d),2n*A*A*d**3n);
 eq(k*(int3(0n,A,d)+int3(p,-A,d)),2n*k*d*(A*d)**2n);
 eq(4n*k*(int3(0n,A,d)+int3(p,-A,d)),k*(int3(0n,2n*A,d)+int3(2n*p,-2n*A,d)));
 eq(k*((A*d)+(-A*d)),0n);
}
// Check two-period scalar Hölder on deliberately misaligned comparison levels.
for(let a=1n;a<=11n;a++) for(let b=1n;b<=11n;b++)
 for(let c=1n;c<=11n;c++) for(let d=1n;d<=11n;d++){
  const left=(a*c+b*d)**2n,right=(a*a+b*b)*(c*c+d*d);
  ok(left<=right);eq(right-left,(a*d-b*c)**2n);
 }
// Quantifier guard at |z| max |primitive|/tstar <= 1/16.
for(let z=1n;z<=40n;z++)for(let p=1n;p<=40n;p++){
 const T=16n*z*p;
 eq(2n*8n*16n*z*z*p*p,T*T);
}
console.log(n+" exact primitive, scalar trace Hölder, and coupling-guard assertions");
