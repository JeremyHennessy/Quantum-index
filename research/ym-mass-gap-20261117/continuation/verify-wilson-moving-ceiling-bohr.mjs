// Exact ratio windows and a moving-tail enclosure with positive rational measures.
const ck=(x,m)=>{if(!x)throw Error(m);};let ratios=0,measure=0,enclosures=0;
const gcd=(a,b)=>b===0n?(a<0n?-a:a):gcd(b,a%b);
const Q=(a,b=1n)=>{const d=gcd(a,b);return [a/d,b/d];};
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
const sub=(a,b)=>add(a,[-b[0],b[1]]);
const mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]);
const le=(a,b)=>a[0]*b[1]<=b[0]*a[1],eq=(a,b)=>le(a,b)&&le(b,a);
const zero=Q(0n),one=Q(1n), sq=x=>mul(x,x), abs=x=>x[0]<0n?[-x[0],x[1]]:x;
const div=(a,b)=>mul(a,[b[1],b[0]]),pow=(a,n)=>Q(a[0]**BigInt(n),a[1]**BigInt(n));
const sums=a=>a.reduce(add,zero);
for(let n=20n;n<=200n;n++){
 const s=Q(1n,n), u=s,v=mul(s,Q(7n,8n)),low=mul(s,Q(1n,2n)),hi=mul(s,Q(3n,2n));
 const inband=(x,y)=>le(Q(4n,5n),div(x,y))&&le(div(x,y),Q(19n,20n));
 ck(inband(v,u)&&!inband(v,hi)&&!inband(v,low),"positive shell counterexample, no diagonal atom");ratios++;
 for(let N=2;N<=10;N++){
  const Z=sums([one,pow(v,N),pow(low,N),pow(hi,N)]),ZT=sums([one,pow(v,N),pow(u,N)]),d2=mul(Q(5n,4n),sq(s));
  ck(le(zero,sub(Z,ZT))&&le(div(sub(Z,ZT),Z),mul(Q(BigInt(N)),d2)),"cut deficit remains small");
  ck(le(Q(2n,3n),div(one,ZT)),"order-one uncut band discrepancy");measure++;
 }
}
let st=711;const rng=n=>((st=(Math.imul(st,1664525)+1013904223)>>>0)%n);
for(let j=0;j<1800;j++){
 const pairs=Array.from({length:9},()=>({u:Q(BigInt(rng(17)),17n),v:Q(BigInt(rng(19)),19n),g:Q(BigInt(rng(7)),7n),f:Q(BigInt(rng(13)),13n)}));
 const read=key=>pairs.map(z=>[z[key],z.g,z.f]);
 function r(key){const p=read(key);return [sums(p.map(([u,g,f])=>mul(mul(u,g),f))),sums(p.map(([u,g])=>mul(u,sub(one,g)))),sums(p.map(([u,g,f])=>mul(u,f)))];}
 const [a,b,c]=r("u"),[d,e]=r("v"),ea=abs(sub(a,d)),eb=abs(sub(b,e));
 ck(le(sub(d,ea),c)&&le(c,sums([d,ea,e,eb])),"certified bounds with an independently charged tail");enclosures++;
}
console.log(JSON.stringify({ratios,measure,enclosures}));

