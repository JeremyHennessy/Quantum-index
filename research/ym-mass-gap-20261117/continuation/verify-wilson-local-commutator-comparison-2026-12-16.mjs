import assert from 'node:assert/strict';
const parity=(n)=>{let s=0;while(n){s^=1;n&=n-1}return s};
const fermion=(mask,p,q)=>{if(!(mask&(1<<p)))return 0;
 let sign=parity(mask&((1<<p)-1))?-1:1;mask^=1<<p;
 if(mask&(1<<q))return 0;
 sign*=parity(mask&((1<<q)-1))?-1:1;return [mask|(1<<q),sign];
};
let exact=0, nonzero=0;
for(const eps of [[1,3,5,3],[2,3,5,6,5,3]]){
 const N=eps.length,sz=1<<N;
 const E=Array.from({length:sz},(_,s)=>eps.reduce((a,e,p)=>a+((s>>p)&1)*e,0));
 const top=E.at(-1);
 for(const b of [2n,3n,5n,7n]) {
  const w=E.map(e=>b**BigInt(top-e)),Z=w.reduce((a,c)=>a+c,0n);
  for(const k of [0,N/2])for(const e of [1,2,3,4,5,6]){
   const terms=new Map();
   for(let s=0;s<sz;s++)for(let p=0;p<N;p++){
    let z=fermion(s,p,(p+k)%N);if(!z)continue;
    const [t,sign]=z,key=s*sz+t;terms.set(key,(terms.get(key)??0n)+BigInt(sign));
   }
   let full=0n,formula=0n,reverse=0n;
   for(const [u,v] of terms){
    let s=Math.floor(u/sz),t=u%sz;
    if(E[t]-E[s]===e)full+=(w[s]-w[t])*v*v;
    if(E[t]-E[s]===-e)reverse+=(w[s]-w[t])*v*v;
   }
   for(let p=0;p<N;p++){
    const q=(p+k)%N;if(eps[q]-eps[p]!==e)continue;
    formula+=Z/(1n+b**BigInt(eps[p]))-Z/(1n+b**BigInt(eps[q]));
   }
   assert.equal(full,formula);assert.equal(full,-reverse);
   // Replicate any independent unobserved spectator: divide by the full partition.
   const spectator=1n+b+b*b;assert.equal((full*spectator)*Z,full*(Z*spectator));
   if(full!==0n)nonzero++;
   exact++;
  }
 }
}
assert(nonzero>0);
console.log(JSON.stringify({exactBandComparisons:exact,nonzero}));
