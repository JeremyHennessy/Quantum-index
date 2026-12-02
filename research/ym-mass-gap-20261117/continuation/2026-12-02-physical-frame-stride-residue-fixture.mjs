// Exact integer roll-residue uniformity; numerical endpoint route residue counts.
const conv=(a,b)=>{const c=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return c;};
const mod=(x,L)=>((x%L)+L)%L;
let tests=0;
for(const L of [3,5,9])for(const J of [4,7,12]){
 let a=[1n];for(let j=0;j<J;j++)a=conv(a,Array(L).fill(1n));
 const shift=(a.length-1)/2, residues=Array(L).fill(0n);
 a.forEach((v,i)=>residues[mod(i-shift,L)]+=v);
 for(const s of residues){if(s!==BigInt(L)**BigInt(J-1))throw Error("lattice residue");tests++;}
 const R=(J+3)*L,H=2*R+1;
 const mass=Number(BigInt(L)**BigInt(J)), x=Array(H).fill(0);
 a.forEach((v,i)=>x[R-shift+i]=Number(v)/mass);
 for(const X of [x,Array(H).fill(1/H)]){
  const col=Array(L).fill(0);
  for(let i=0;i<H;i++)if(X[i])for(let j=0;j<H;j++)
   for(let e=Math.min(i,j);e<Math.max(i,j);e++)col[mod(e-R,L)]+=X[i]/H;
  for(const v of col){if(v>H/L+1+2e-10)throw Error("longitudinal residue count");tests++;}
 }
}
console.log(tests+" stride residue and route count checks passed.");
