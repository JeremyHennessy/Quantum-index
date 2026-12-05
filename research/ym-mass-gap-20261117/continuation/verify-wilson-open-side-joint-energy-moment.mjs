// Run: node verify-wilson-open-side-joint-energy-moment.mjs
// Exact finite cyclic convolution proxy: integer common denominator per step
// cancels in the comparison. It tests multiply-then-trace, not SU(2) limits.
const mul=(A,B)=>A.map(r=>B[0].map((_,j)=>r.reduce((acc,a,k)=>acc+a*B[k][j],0n)));
const tr=A=>A.reduce((s,r,i)=>s+r[i],0n);
const I=Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>i===j?1n:0n));
const kernel=(b,d)=> {
 const x=[b*b,b,1n,b];
 return d.map((v,i)=>d.map((u,j)=>v*x[(j-i+4)%4]*u));
};
const ratio=(s,b)=>{
 const f=k=>[(k+1n)**2n,k*k-1n,(k-1n)**2n];
 const x=f(s),y=f(b);
 let n=x[0],d=y[0];
 for(let i=1;i<3;i++) if(x[i]*d>y[i]*n){n=x[i];d=y[i];}
 return [n,d];
};
let cases=0, noncommuting=0, seed=33;
for(let p=2;p<=15;p++){
 for(let m=0;m<90;m++){
  const randint=k=>(seed=(Math.imul(seed,1664525)+1013904223)>>>0)%k;
  const b=BigInt(2+randint(7)), d=Array.from({length:4},()=>BigInt(1+randint(8)));
  const ops=Array.from({length:p},()=>BigInt(1+randint(Number(b))));
  const T=kernel(b,d);
  let mod=I, base=I, num=1n,den=1n;
  for(const s of ops){
   const U=kernel(s,d), [n,e]=ratio(s,b);
   if(JSON.stringify(mul(T,U),(_,v)=>typeof v==="bigint"?v.toString():v)!==JSON.stringify(mul(U,T),(_,v)=>typeof v==="bigint"?v.toString():v)) noncommuting++;
   mod=mul(mod,U);base=mul(base,T);num*=n;den*=e;
  }
  if(tr(mod)*den>tr(base)*num || tr(mod)<=0n) throw Error("exact trace product comparison");
  cases++;
 }
}
console.log(JSON.stringify({exactTraceProductChecks:cases,noncommutingFactorPairs:noncommuting}));
