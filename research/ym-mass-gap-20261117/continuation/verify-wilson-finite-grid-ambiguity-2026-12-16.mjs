// Node >=18. Exact finite positive quadrature tests, independent reciprocal-transfer check.
import assert from 'node:assert/strict';
const gcd=(a,b)=>b===0n?(a<0n?-a:a):gcd(b,a%b);
const q=(a,b=1n)=>{if(b<0n){a=-a;b=-b} const g=gcd(a,b);return [a/g,b/g]};
const add=([a,b],[c,d])=>q(a*d+b*c,b*d), neg=([a,b])=>[-a,b],sub=(a,b)=>add(a,neg(b)), mul=([a,b],[c,d])=>q(a*c,b*d), div=([a,b],[c,d])=>q(a*d,b*c);
const zero=q(0n),one=q(1n),two=q(2n);
const sum=arr=>arr.reduce(add,zero);
const T=(x,k)=>{let a=one,b=x;for(let i=1;i<k;i++)[a,b]=[b,sub(mul(mul(two,x),b),a)];return k?b:a};
let exact=0, transfers=0;
for(let m=0;m<=9;m++){
 const X=Array.from({length:m+1},(_,i)=>q(BigInt(i+2)));
 const L=(x,i)=>X.reduce((v,y,k)=>k===i?v:mul(v,div(sub(x,y),sub(X[i],y))),one);
 const ell=Array.from({length:24},(_,i)=>{const j=BigInt(i+2),d=2n**j;return [q(d+1n,d),q(1n,d*d*j*j)]});
 let corrections=X.map((_,i)=>sum(ell.map(([x,w])=>mul(w,L(x,i)))));
 const max=corrections.reduce((a,[b,c])=>{if(b<0n)b=-b;return b*a[1]>a[0]*c?q(b,c):a},zero);
 const t=div(one,mul(two,add(one,max)));
 const good=X.map(()=>one), bad=corrections.map(v=>sub(one,mul(t,v)));
 assert.ok(bad.every(([a,b])=>a*2n>=b));
 for(let k=0;k<=m;k++){
  const expect=sum(X.map((x,i)=>mul(good[i],T(x,k))));
  const got=add(sum(X.map((x,i)=>mul(bad[i],T(x,k)))),mul(t,sum(ell.map(([x,w])=>mul(w,T(x,k))))));
  assert.deepEqual(got,expect); exact++;
 }
 // Independent trace with T powers and mark P=sqrt(tau_i*tau_j) M for even N.
 // Rescale all transfer eigenvalues by the same scalar to prevent under/overflow.
 const N=2*(m+1), B=N, loc=[...X.map((x,i)=>[x,bad[i]]),...ell.map(([x,w])=>[x,mul(t,w)])];
 const atoms=loc.map(([[a,b],[c,d]])=>[Math.acosh(Number(a)/Number(b)),Number(c)/Number(d)]);
 const big=Math.max(...atoms.map(([o])=>B*o/2));
 const mass=atoms.reduce((s,[o,w])=>s+w*(Math.exp(B*o/2-big)+Math.exp(-B*o/2-big))/2,0);
 const pairs=atoms.map(([o,w])=>{const z=(Math.log(w)-Math.log(2*mass)-big)/N;return [Math.exp(z+o/2),Math.exp(z-o/2)]});
 const Z=pairs.reduce((s,[a,b])=>s+a**N+b**N,0); assert.ok(Math.abs(Z-1)<1e-12);
 for(let j=1;j<=N/2;j++){
  const u=pairs.reduce((s,[a,b])=>s+Math.exp(big)*mass*a*b*(a**(N-j-1)*b**(j-1)+b**(N-j-1)*a**(j-1)),0)/Z;
  const v=X.reduce((s,[n,d])=>s+Math.cosh((N/2-j)*Math.acosh(Number(n)/Number(d))),0);
  assert.ok(Math.abs(u-v)<5e-12*Math.max(1,v));transfers++;
 }
}
console.log({exact,transfers,low_atoms_per_case:24});
