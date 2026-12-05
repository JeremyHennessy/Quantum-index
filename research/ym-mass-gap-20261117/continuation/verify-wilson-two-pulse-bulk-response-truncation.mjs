import assert from 'node:assert/strict';

// Exact ratio checks for the optimized tail prefactor.  e² < 8.
for(let m=1n;m<=256n;m++) {
 const u=3n*(m+1n), v=3n*m+1n;
 assert(u**(2n*m)<=8n*v**(2n*m));
 assert(4n*(m+1n)**2n<=v**2n);
}
// Centered covariance from arbitrary signed probes and an integer Gram kernel.
// No claim that these finite discrete laws approximate a Wilson side.
let count=0, zeros=0;
for(let m=1;m<=6;m++)for(let seed=0;seed<120;seed++){
 const n=2+seed%5, range=Array.from({length:n},(_,j)=>j);
 const k=Array.from({length:m},(_,i)=>i);
 const f=range.map(j=>BigInt((j*(7+seed)+seed)%17-8));
 const g=range.map(j=>BigInt((j*(5+seed)+3*seed)%19-9));
 const w=range.map(j=>BigInt(1+(j+seed)%7));
 const p=k.map(i=>range.map(j=>BigInt(1+(j*(i+1)+i*seed)%7)**BigInt(i)));
 const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n);
 const row=h=>p.map(a=>dot(a,h.map((x,i)=>x*w[i])));
 const v=row(range.map(()=>1n)), a=row(f), b=row(g), z=dot(v,v);
 let t=0n, l=0n, r=0n, d=0n;
 for(const i of range)for(const j of range){
  const q=w[i]*w[j]*p.reduce((sum,row)=>sum+row[i]*row[j],0n);
  t+=q; l+=q*f[i]; r+=q*g[j]; d+=q*f[i]*g[j];
 }
 const s=z*dot(a,b)-dot(v,a)*dot(v,b);
 assert(t===z && s===t*d-l*r);
 if(m===1){assert(s===0n);zeros++;}
 count++;
}
console.log({exactTailRatio:512, signedCovariance:count, rankOneZeros:zeros});
