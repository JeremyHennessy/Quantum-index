// Exact non-Gaussian check of pair orthogonality for four independent input logs.
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0n);
const A=[[1n,0n,0n],[-1n,0n,0n],[0n,1n,0n],[0n,-1n,0n],[0n,0n,1n],[0n,0n,-1n]];
const scales=[1n,2n,3n,5n], pairs=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]];
const G=Array.from({length:6},()=>Array(6).fill(0n));let n=0n, norm=0n;
const weights=[-2n,5n,3n,1n,-7n,4n];
for(const a of A)for(const b of A)for(const c of A)for(const d of A){
  const Y=[a,b,c,d].map((v,i)=>v.map(x=>x*scales[i]));
  const C=pairs.map(([i,j])=>cross(Y[i],Y[j]));
  const p=[0n,0n,0n];
  for(let i=0;i<6;i++){for(let j=0;j<6;j++)G[i][j]+=dot(C[i],C[j]);
    for(let k=0;k<3;k++)p[k]+=weights[i]*C[i][k];}
  norm+=dot(p,p);n++;
}
let closed=0n;
for(let i=0;i<6;i++)for(let j=0;j<6;j++){
  const [a,b]=pairs[i], rhs=i===j?2n*n*scales[a]**2n*scales[b]**2n:0n;
  if(3n*G[i][j]!==rhs)throw Error("exact Gram mismatch");
  if(i===j)closed+=weights[i]**2n*rhs;
}
if(3n*norm!==closed)throw Error("weighted variance mismatch");
console.log(n.toString()+" samples, 37 exact Gram/variance assertions passed.");
