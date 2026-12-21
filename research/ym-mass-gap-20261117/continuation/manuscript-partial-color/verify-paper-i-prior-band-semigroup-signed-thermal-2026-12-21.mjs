import assert from "node:assert/strict";
let checks=0;
function ok(v){assert.ok(v);++checks;}
function binRows(n,A,B){let c=1n,arr=[];for(let j=0;j<=n;j++){arr.push(c*A**BigInt(j)*B**BigInt(n-j));if(j<n)c=c*BigInt(n-j)/BigInt(j+1)}return arr;}
const sum=x=>x.reduce((a,b)=>a+b,0n);
for(let nn=16;nn<=400;nn++){
 const n=BigInt(nn),k=Math.floor(nn/16),A=2n*n-1n,B=2n*n,D=A+B;
 const full=binRows(nn,A,B),others=binRows(nn-1,A,B), keep=full.slice(0,k+1);
 ok(sum(full)===D**n);ok(sum(others)===D**(n-1n));
 const P=sum(others.slice(0,k)),Z=sum(keep),E=sum(keep.map((v,j)=>BigInt(j)*v));
 ok(E===n*A*P);ok(E<=BigInt(k)*Z);
 // Original versus edited (common denominator and edited denominator).
 ok(P<=D**(n-1n));ok(16n*A*P<=Z);
 // Exact exponential upper bound on the original thermal fraction retained.
 ok(P*2n**(n-1n)<=2n**BigInt(k-1)*(2n*B+A)**(n-1n));
 // k*log(n/(n-1)) <= k/(n-1) < 1/2 <= log(2).
 ok(2n*BigInt(k)<n-1n);
 for(let j=1;j<=k;j++)ok(BigInt(j)*full[j]===n*A*others[j-1]);
}
console.log(checks+" exact checks");
