// Exact checks of the finite-tilt floor and established monomial normal forms.
import {strict as assert} from 'node:assert';
let checks=0;
const check=(b)=>{assert.ok(b);checks++};
for(let L=1n;L<=14n;L++) for(let eta=1n;eta<=L;eta++)
for(let b=0n;b<=20n;b++) for(let w=1n;w<=L;w++) {
  // 1/(w+b) >= w/(L(L+b)); (eta+b)/(L+b) >= eta/L.
  check(L*(L+b)>=w*(w+b));
  check(L*(eta+b)>=eta*(L+b));
}
function paths(r,k,s){ // length r, entries 0..k, adjacent sums <=k, specified degree
  const m=new Map();
  function f(n,last,d) {
    if(d<0 || d>n*k)return 0n;
    if(!n)return BigInt(d===0);
    const key=[n,last,d].join(',');
    if(m.has(key))return m.get(key);
    let v=0n;for(let j=0;j<=k-last;j++)v+=f(n-1,j,d-j);
    m.set(key,v);return v;
  }
  return f(r,0,s);
}
const binom=(n,k)=>{let v=1n;for(let j=1n;j<=BigInt(k);j++)v=v*BigInt(n+1-Number(j))/j;return v;};
for(let r=1;r<=36;r++){
 check(paths(7,r,4*r+1)===0n);
 check(paths(7,r,4*r)===1n);
 check(paths(7,r,4*r-1)===10n);
 const numerator=[1n,57n,302n,302n,57n,1n];
 function segre(d) {return numerator.reduce((acc,h,i)=>acc+h*paths(7,r,d-i),0n);}
 check(segre(4*r+5)===1n);
 check(segre(4*r+4)===67n);
}
// Independent symmetric coefficient ring count by multiset and Hilbert polynomial.
for(let d=0;d<=25;d++){let q=Array(7).fill(0n);q[0]=1n;for(let i=0;i<=d;i++)for(let s=1;s<=6;s++)q[s]+=q[s-1];check(q[6]===binom(d+6,6));}
console.log(checks+' exact checks passed');
