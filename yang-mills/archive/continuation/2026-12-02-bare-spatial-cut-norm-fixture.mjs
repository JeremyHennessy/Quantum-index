// Positive transfer ring: exact two-cut norm and spatial double difference.
let checked=0;
for(const n of [10,12,14])for(const T of [[[3n,1n],[1n,2n]],[[2n,1n],[1n,4n]],[[5n,2n],[2n,3n]]]){
 for(let r=2;r<n/3;r+=2){
  const r0=r/2, r1=3*r/2, X=Array(4).fill(0n),Y=Array(4).fill(0n);
  let z=0n, corr=0n, c1=0n,c2=0n,c3=0n;
  for(let f=0;f<2**n;f++){
   const s=i=>(f>>((i+n)%n))&1;let p=1n;
   for(let i=0;i<n;i++)p*=T[s(i)][s(i+1)];
   const l=BigInt(s(-r0)-s(-r1)),ri=BigInt(s(r0)-s(r1)),B=2*s(0)+s(n/2);
   z+=p;X[B]+=p*l;Y[B]+=p;corr+=p*l*ri;
   c1+=p*BigInt(s(0)*s(r));c2+=p*BigInt(s(0)*s(2*r));c3+=p*BigInt(s(0)*s(3*r));
  }
  const den=Y.reduce((a,b)=>a*b,1n);
  if(corr*den!==X.reduce((s,x,i)=>s+x*x*(den/Y[i]),0n))throw Error("two cuts");
  if(corr!==c1-2n*c2+c3||corr<0n)throw Error("spatial double difference");
  checked+=2;
 }
}
console.log(checked+" exact finite spatial cut identities passed.");
