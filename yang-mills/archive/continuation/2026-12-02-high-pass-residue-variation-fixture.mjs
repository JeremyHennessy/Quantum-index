// Exact embedded radix residue masses and cell-average variation bounds.
const conv=(a,b)=>{const c=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return c;};
const abs=x=>x<0n?-x:x;
let checks=0;
for(const L of [3,5,9,15])for(const J of [4,7,12,23]){
 let a=[1n];for(let j=0;j<J;j++)a=conv(a,Array(L).fill(1n));
 for(const k of [a,conv(a,Array(L).fill(1n))])for(let phase=0;phase<L;phase++){
  const f=[...Array(L+phase).fill(0n),...k,...Array(L).fill(0n)];
  while(f.length%L)f.push(0n);
  const z=BigInt(L),res=Array(L).fill(0n),vary=Array(L).fill(0n);
  let tv=0n,bulk=0n,total=0n;
  for(let i=0;i<f.length;i++){total+=f[i];if(i)tv+=abs(f[i]-f[i-1]);}
  for(let i=0;i<f.length;i+=L){
   const sum=f.slice(i,i+L).reduce((a,b)=>a+b,0n);
   for(let j=0;j<L;j++){
    res[j]+=f[i+j];const d=abs(z*f[i+j]-sum);vary[j]+=d;bulk+=d;
   }
  }
  if(res.some(x=>x*z!==total)||bulk>z*z*tv||vary.some(x=>x>z*tv))throw Error("variation");
  checks+=3;
 }
}
console.log(checks+" exact high-pass variation and residue checks passed.");
