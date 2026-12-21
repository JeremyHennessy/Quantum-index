import assert from 'node:assert/strict';
let checks=0;
function eq(a,b){assert.equal(a,b);checks++}
function ok(a){assert.ok(a);checks++}
const a=871n,b=1536n, upper=53n*24n;
eq(upper,1272n);
eq(upper*(b-upper),583n*24n*24n);
ok(a*(b-a)>upper*(b-upper));
for(let d=2n;d<=55n;d++)for(let k=1n;k<d;k++){
 // Mean-square error when scalar output is itself a rational grid value x/d.
 for(const x of [0n,1n,k,d-1n,d]){
  const e=k*(d-x)**2n+(d-k)*x*x;
  eq(e,d*k*(d-k)+d*(x-k)**2n);
 }
 for(let m=1;m<=7;m++){
  let total=0n,max=0n;
  for(let mask=0;mask<(1<<m);mask++){
   let w=1n;for(let j=0;j<m;j++)w*=mask>>j&1?k:d-k;
   total+=w;if(w>max)max=w;
  }
  eq(total,d**BigInt(m));eq(max,(k>d-k?k:d-k)**BigInt(m));
 }
 // Scaled positive transfers with eigenvalues d and k, P selects coordinate zero.
 const u=[d,k,k],v=[k,d,k];
 eq(u.reduce((a,b)=>a+b),v.reduce((a,b)=>a+b));eq(u.reduce((a,b)=>a*b),v.reduce((a,b)=>a*b));
 eq(u[0],d);eq(v[0],k);ok(u[0]>v[0]);
}
console.log({checks});
