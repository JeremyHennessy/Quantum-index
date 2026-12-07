// Exact Clebsch--Gordan tables and the fixed-cutoff polynomial coefficient defect.
let nchecks=0;
const ok=x=>{if(!x)throw Error("assert "+nchecks);nchecks++};
const cg=(a,n)=>{let b=Array(a.length+n+1).fill(0);a.forEach((v,j)=>{for(let k=Math.abs(j-n);k<=j+n;k+=2)b[k]+=v});return b};
const D=n=>((n+1)**3+(n+1))/2;
const p=(n,k)=>{let o=0;for(let j=0;j<=Math.floor(k/2);j++)o+=(n+1)*(2*j+1)-3*j*(j+1)/2;return o};
const t=(n,k)=>{let s=0;for(let j=n%2;j<=k;j+=2)s+=(j+1)**2;return s};
for(let n=1;n<=280;n++){
 const v2=cg(cg([1],n),n),v3=cg(v2,n),v4=cg(v3,n);
 ok(v3.reduce((s,x)=>s+x*x,0)===D(n));
 for(let k=0;k<n;k++){
  ok(p(n,k)===v2.slice(0,k+1).reduce((s,x,j)=>s+x*v4[j],0));
  ok(t(n,k)===v3.slice(0,k+1).reduce((s,x)=>s+x*x,0));
 }
}
const choose4=x=>x*(x-1n)*(x-2n)*(x-3n)/24n;
for(let q=2n;q<=70n;q++){
 let z=0n;
 for(let x=0n;x<q;x++)for(let y=0n;y<q;y++){
  const d=2n*q-x-y;
  // Last three coordinates with permitted exponents, by entirely separate 3-var count.
  for(let w=0n;w<q;w++){
   const r=d-w;
   const lo=r>q-1n?r-q+1n:0n,hi=r<q-1n?r:q-1n;
   if(hi>=lo)z+=hi-lo+1n;
  }
 }
 ok(z===choose4(2n*q+4n)-5n*choose4(q+4n)+10n);
}
console.log(nchecks+" exact counting assertions passed");
