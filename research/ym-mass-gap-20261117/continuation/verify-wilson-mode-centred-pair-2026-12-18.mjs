// Exact standard-Gaussian Wick checks for the analytic compact-pair comparison.
import assert from "node:assert/strict";
const memo = new Map();
function W(a,b) { // cov(X,Y)=1/6; scale every pairing by 6
  if (a<0||b<0) return 0n;
  const key=a+","+b;if(memo.has(key))return memo.get(key);
  let r;
  if(a+b===0)r=1n;
  else if((a+b)%2===1)r=0n;
  else if(a===0)r=6n*BigInt(b-1)*W(0,b-2);
  else r=6n*BigInt(a-1)*W(a-2,b)+BigInt(b)*W(a-1,b-1);
  memo.set(key,r); return r;
}
function factorial(k){let z=1n;for(let j=2n;j<=BigInt(k);j++)z*=j;return z;}
function pow(n,k){return n**BigInt(k);}
function H(k){
  const p=[];
  for(let j=0;j<=k/2;j++)p.push([k-2*j,(-1n)**BigInt(j)*factorial(k)/(pow(2n,j)*factorial(j)*factorial(k-2*j))]);
  return p;
}
let ct=0;
for(let a=0;a<=25;a++)for(let b=0;b<=25;b++){
 const N=Math.floor((a+b)/2);
 let s=0n;
 for(const [i,u] of H(a))for(const [j,v] of H(b))
 s+=u*v*pow(6n,N-Math.floor((i+j)/2))*W(i,j);
 assert.equal(s,a===b?factorial(a):0n);ct++;
}
assert.equal(W(2,2)-W(2,0)*W(0,2),2n);ct++; // 2/36
assert.equal(W(4,0)-W(2,0)**2n,72n);ct++; // 2
// Shift both normalized quadratic readouts by d in one tangent direction.
// Their covariance and respective variances have ratio (6+24*d²)/(216+144*d²).
for(let d=0n;d<=1000n;d++){
 const cov=3n*(W(2,2)-W(2,0)**2n)+4n*d*d*6n*W(1,1);
 const vari=3n*(W(4,0)-W(2,0)**2n)+4n*d*d*6n*W(2,0);
 assert.equal(cov,6n+24n*d*d);
 assert.equal(vari,216n+144n*d*d);
 assert(cov*36n>=vari&&cov*6n<vari);ct+=3;
}
console.log(`${ct} exact Gaussian covariance algebra checks passed`);
