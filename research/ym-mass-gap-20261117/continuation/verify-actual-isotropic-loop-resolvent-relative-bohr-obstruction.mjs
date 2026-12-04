// Exact check of the strong-coupling grade separation and scaled pencil algebra.
// No floating-point spectral inference; all rational identities by cross multiplication.
let checks=0;function ck(c){if(!c)throw Error("assertion "+checks);checks++;}
function part(n,m=n){return n===0?[[]]:Array.from({length:Math.min(m,n)},(_,i)=>i+1).flatMap(i=>part(n-i,i).map(x=>[i,...x]));}
function fac(j){let z=1n;for(let i=2;i<=j;i++)z*=BigInt(i);return z;}
for(const a of part(6)){const d=a.reduce((z,i)=>z*fac(i+1),1n); ck(d>=64n); ck((d===64n)===a.every(x=>x===1));}
const gcd=(a,b)=>b===0n?(a<0n?-a:a):gcd(b,a%b);
const F=(a,b=1n)=>{if(b===0n)throw Error("zero denominator");const q=gcd(a,b)*(b<0n?-1n:1n);return [a/q,b/q];};
const add=(a,b)=>F(a[0]*b[1]+a[1]*b[0],a[1]*b[1]), mult=(a,b)=>F(a[0]*b[0],a[1]*b[1]);
const neg=a=>[-a[0],a[1]], sub=(a,b)=>add(a,neg(b)), div=(a,b)=>F(a[0]*b[1],a[1]*b[0]);
const eq=(a,b)=>a[0]*b[1]===a[1]*b[0], le=(a,b)=>a[0]*b[1]<=a[1]*b[0], abs=a=>a[0]<0n?neg(a):a;
const one=F(1n);function pow(a,k){let z=one;for(let i=0;i<k;i++)z=mult(z,a);return z;}
// Two-level explicit example: lower grade at 1, target at k=b^6.
// Spatial multiplier offdiagonal c=b/2. Bare target matrix element spuriously gains c^2;
// the exact Schur pencil at the target cancels it to O(b^2 k).
for(let j=3n;j<=32n;j++)for(let v=1n;v<=4n;v++){
 const b=F(1n,j*v), k=pow(b,6), c=F(1n,2n*j*v), c2=pow(c,2);
 const a=add(one,mult(c2,k)), h=mult(c,add(one,k)), d=add(k,c2);
 const den=sub(a,k);
 const exact=sub(sub(d,div(pow(h,2),den)),k);
 const formula=div(mult(mult(c2,k),sub(sub(c2,F(3n)),k)),den);
 ck(eq(exact,formula));
 ck(le(abs(exact),mult(F(4n),mult(c2,k))));
 ck(eq(sub(d,k),c2));
 ck(le(k,c2));
}
console.log(checks+" exact grade and pencil assertions passed");