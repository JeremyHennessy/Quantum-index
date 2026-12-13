// Exact commutator control; no finite matrix is used as a proof of an infinite Wilson domain estimate.
const ok=(b,m)=>{if(!b)throw Error(m);};
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a};
const R=(a,b=1)=>{a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero divisor");if(b<0n){a=-a;b=-b}let q=gcd(a,b);return [a/q,b/q]};
const add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
const mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]);
const neg=a=>[-a[0],a[1]], eq=(a,b)=>a[0]===b[0]&&a[1]===b[1], z=R(0);
const make=(n,f)=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>f(i,j)));
const plus=(A,B)=>make(A.length,(i,j)=>add(A[i][j],B[i][j]));
const sc=(A,a)=>make(A.length,(i,j)=>mul(A[i][j],a));
const sub=(A,B)=>plus(A,sc(B,R(-1)));
const mm=(A,B)=>make(A.length,(i,j)=>A[i].reduce((s,t,k)=>add(s,mul(t,B[k][j])),z));
const br=(A,B)=>sub(mm(A,B),mm(B,A));
const same=(A,B)=>A.every((r,i)=>r.every((v,j)=>eq(v,B[i][j])));
const zero=A=>A.every(row=>row.every(a=>a[0]===0n));
const fold=(...A)=>A.reduce(plus);
const diag=k=>make(k.length,(i,j)=>i===j?R(k[i]):z);
const ave=(k,A)=>make(k.length,(i,j)=>k[i]===k[j]?A[i][j]:z);
const gamma=(k,A)=>make(k.length,(i,j)=>k[i]===k[j]?z:mul(A[i][j],R(1,k[i]-k[j])));
let state=1971;const rand=n=>{state=(1664525*state+1013904223)>>>0;return (state>>>9)%n};
let trials=0,virtual=0,missing=0,normals=0;
function check(k,V,face){
 const K=diag(k),D=ave(k,V),T=sub(V,D),B=gamma(k,V);
 const O=br(B,D),U=sc(ave(k,br(T,B)),R(1,2)),Q2=plus(O,U),J2=br(V,Q2),Q3=sc(gamma(k,J2),R(-1));
 ok(same(br(K,B),T),"clock inverse");
 ok(same(br(K,Q2),br(V,D)),"second degree");
 ok(zero(ave(k,J2))&&same(br(K,Q3),sc(J2,R(-1))),"third degree");
 if(!zero(ave(k,br(V,O))))missing++;
 const direct=make(k.length,(i,j)=>k[i]===k[j]?V[i].reduce((s,t0,h)=>k[h]!==k[i]?add(s,mul(mul(t0,V[h][j]),R(1,k[h]-k[i]))):s,z):z);
 ok(same(U,direct),"independent signed virtual resolvent");
 virtual+=k.length*k.length;
 for(const g of [R(1,13),R(-2,17),R(3,5)]){
  const g2=mul(g,g),g3=mul(g2,g),g4=mul(g2,g2),H=plus(K,sc(V,g));
  const Q=fold(K,sc(T,g),sc(Q2,g2),sc(Q3,g3)),S=sub(K,sc(V,g));
  ok(same(br(H,Q),sc(br(V,Q3),g4)),"exact conserved-polynomial residual");
  const rhs=fold(sc(Q,R(2)),sc(H,R(-1)),sc(br(H,B),mul(R(-2),g)),sc(sub(sub(br(V,B),Q2),U),mul(R(2),g2)),sc(Q3,mul(R(-2),g3)));
  ok(same(sub(S,sc(U,mul(R(2),g2))),rhs),"original source identity");
  normals++;
 }
 if(face)for(let i=0;i<k.length-1;i++){
  const upper=R(1,16*(2*i+3)),lower=i?R(-1,16*(2*i+1)):z;
  ok(eq(U[i][i],add(upper,lower)),"compact one-face signed Wilson virtual diagonal");
 }
 trials++;
}
for(let j=0;j<40;j++){
 const n=4+rand(4),k=Array.from({length:n},()=>rand(5)),raw=make(n,()=>R(rand(11)-5,1+rand(5)));
 const V=make(n,(i,j)=>raw[Math.min(i,j)][Math.max(i,j)]);
 check(k,V,false);
}
// Exact actual character matrix entries before the cutoff; boundaries are excluded from the scalar check.
for(const n of [7,10,13]){
 const k=Array.from({length:n},(_,j)=>4*j*(j+2));
 const V=make(n,(i,j)=>i===j?R(1):Math.abs(i-j)===1?R(-1,2):z);
 check(k,V,true);
}
ok(missing>=27,"the neutral counterterm must matter on repeated grades");
console.log(JSON.stringify({trials,virtualEntries:virtual,exactSourceAndConservationPairs:normals,neutralTermEssentialCases:missing,compactCharacterInterior:27}));
