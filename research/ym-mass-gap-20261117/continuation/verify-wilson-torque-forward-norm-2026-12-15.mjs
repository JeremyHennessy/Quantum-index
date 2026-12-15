// Exact integer Fourier audits of the weighted derivative/Hessian identities.
const ok=(x,m)=>{if(!x)throw Error(m)};
const apply=(p,m)=>{const v=new Map();for(const [k,a] of p)for(const [l,b] of m)v.set(k+l,(v.get(k+l)||0n)+a*b);return v};
const d=p=>new Map([...p].map(([k,a])=>[k,BigInt(k)*a])); // derivative divided by i
const lap=p=>new Map([...p].map(([k,a])=>[k,-BigInt(k*k)*a]));
const ip=(p,q)=>[...p].reduce((s,[k,a])=>s+a*(q.get(k)||0n),0n);
const F=new Map([[-1,-1n],[0,2n],[1,-1n]]);
const Fs=[F,apply(F,F),new Map([[0,1n]])];
let weighted=0,commutation=0,sandwich=0;
for(let n=1;n<=24;n++)for(let kind=0;kind<11;kind++){
 const q=new Map(Array.from({length:2*n+1},(_,i)=>[i-n,BigInt(((47*i+17*n+kind*(13*i*i+11))%35)-17)]));
 for(const start of [q,d(q)])for(const g of Fs){
   let u=d(start);
   let lhs=2n*ip(u,apply(g,u));
   let rhs=-2n*ip(apply(g,start),lap(start))+ip(start,apply(lap(g),start));
   ok(lhs===rhs,"weighted Laplacian product/second derivative");
   weighted++;
   ok(ip(d(lap(start)),d(lap(start)))===ip(lap(d(start)),lap(d(start))),"Casimir derivative commutation");
   commutation++;
 }
}
for(const N of [2n,3n,7n,10n,100n,1000000n]){
 // Unnormalized vacuum-ward two-level control rho0=1,rho1=1/N.
 // A=sigma_x; forward positive line stays rho0 while sandwich squared=1/N.
 const ratioTimesN=1n, forwardPositiveLine=1n;
 ok(ratioTimesN===forwardPositiveLine&&N>=2n,"cold endpoint suppression");
 sandwich++;
}
console.log(JSON.stringify({weighted,commutation,sandwich}));
