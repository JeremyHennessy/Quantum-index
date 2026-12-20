// Sanity controls for the analytic support/positivity result.
const Q=(n,d=1n)=>{if(d<0n){n=-n;d=-d;}return [n,d];};
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]), neg=a=>Q(-a[0],a[1]);
const sub=(a,b)=>add(a,neg(b)), mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]);
const sq=a=>mul(a,a),sm=a=>a.reduce(add,Q(0n)),pow=(a,n)=>{let v=Q(1n);for(let i=0;i<n;i++)v=mul(v,a);return v;};
let count=0;
const ck=p=>{if(!p)throw Error("check "+count);count++;};
// A positive momentum measure: equal atoms at ±π/3. C(r)=cos(rπ/3).
// Far nonnegative diagonal can still fail a two-point determinant, unless
// r≡2 mod 6 where it already fails. Test using only exact half-integers.
const C=r=>Q([2n,1n,-1n,-2n,-1n,1n][r%6],2n);
let direct=0,minor=0;
for(let R=1; R<=1024; R++){
 const a=C(2*R),b=C(2*R+1),d=C(2*R+2),det=sub(mul(a,d),sq(b));
 if(a[0]<0n||d[0]<0n){direct++;ck(true);}else{minor++;ck(det[0]<0n);}
 ck(det[0]<0n);
}
// True signed real exponential moments with a negative λ need not fail
// Hankel positivity; this validates permitting the entire interval [-1,1].
const sites=[[Q(-2n,3n),Q(3n,5n)],[Q(0n),Q(1n,17n)],[Q(4n,7n),Q(2n,9n)]];
const mu=n=>sm(sites.map(([x,w])=>mul(w,pow(x,n))));
for(let R=0;R<20;R++)for(let k=1;k<9;k++){
 const coeff=Array.from({length:4},(_,i)=>Q(BigInt(((i+1)*k)%7-3)));
 const quadratic=sm(coeff.flatMap((x,i)=>coeff.map((y,j)=>mul(mul(x,y),mu(2*R+i+j)))));
 const explicit=sm(sites.map(([x,w])=>mul(mul(w,pow(x,2*R)),sq(sm(coeff.map((v,i)=>mul(v,pow(x,i))))))));
 ck(sub(quadratic,explicit)[0]===0n);ck(quadratic[0]>=0n);
}
console.log(JSON.stringify({checks:count,arbitraryDistances:1024,direct,minor}));