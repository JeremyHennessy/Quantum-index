// Exact rational model of the kinetic-pencil weights; not a Wilson spectrum solver.
let checks=0;const ck=x=>{if(!x)throw Error("wrong bound "+checks);checks++;};
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
const F=(a,b=1n)=>{const d=gcd(a,b)*(b<0n?-1n:1n);return [a/d,b/d];};
const add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>add(a,[-b[0],b[1]]);
const mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]);
const abs=a=>a[0]<0n?[-a[0],a[1]]:a, le=(a,b)=>a[0]*b[1]<=b[0]*a[1];
const eq=(a,b)=>le(a,b)&&le(b,a),one=F(1n);
function pow(a,n){let z=one;for(let j=0;j<n;j++)z=mul(z,a);return z;}
for(let B=8n;B<=48n;B++){
 const b=F(1n,B), bi=add(one,b), bj=sub(one,b);
 for(let dev=0;dev<=24;dev++){
  const g=BigInt(dev);
  const z=dev<12?div(one,pow(b,12-dev)):dev===12?F(2n,3n):pow(b,dev-12);
  const fac=abs(div(mul(F(g+1n),z),mul(sub(z,bi),sub(z,bj))));
  ck(le(fac,F(512n)));
  // Two pencil residual factors of size b, not a direct unscaled leakage estimate.
  const leaki=div(mul(bi,b),sub(z,bi)), leakj=div(mul(bj,b),sub(z,bj));
  ck(le(abs(mul(mul(leaki,leakj),mul(F(g+1n),z))),mul(F(1024n),pow(b,2))));
  ck(eq(mul(mul(leaki,leakj),z),div(mul(mul(mul(bi,bj),pow(b,2)),z),mul(sub(z,bi),sub(z,bj)))));
 }
 // Coefficientwise Bessel recurrence bounds the log-derivative remainder.
 for(let n=0n;n<=12n;n++){
   let power=one, ser=one, num=F(0n);
   for(let k=1n;k<=6n;k++){
      power=mul(power,div(pow(b,2),F(4n*k*(n+1n+k))));
      ser=add(ser,power);num=add(num,mul(F(2n*k),power));
   }
   ck(le(div(num,ser),pow(b,2)));
 }
}
console.log(checks+" exact rational assertions passed");