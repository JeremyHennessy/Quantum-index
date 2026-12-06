import assert from 'node:assert/strict';
// Fixed-width Schur-complement spectrum and exact odd-invariant/wedge census.
const S=[[15/4,-1,0],[-1,4,-1],[0,-1,15/4]], mul=(a,b)=>a.map((r,i)=>r.reduce((s,x,j)=>s+x*b[j],0));
const approx=[(31-Math.sqrt(129))/8,15/4,(31+Math.sqrt(129))/8];
for(const [i,x] of approx.entries()){
 const v=i===1?[1,0,-1]:[1,15/4-x,1],w=mul(S,v);
 assert.ok(w.every((a,j)=>Math.abs(a-x*v[j])<1e-14));
}
function roots(z){ // independent dense Jacobi rotation solver
 const n=z.length,A=z.map((v,i)=>z.map((_,j)=>i===j?v:Math.abs(i-j)===1?-dd[Math.min(i,j)]:0));
 for(let it=0;it<80*n*n;it++){
   let p=0,q=1;
   for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(Math.abs(A[i][j])>Math.abs(A[p][q])){p=i;q=j}
   if(Math.abs(A[p][q])<1e-14)break;
   const θ=.5*Math.atan2(2*A[p][q],A[q][q]-A[p][p]),c=Math.cos(θ),s=Math.sin(θ);
   const x=A[p][p],y=A[q][q],z=A[p][q];
   for(let k=0;k<n;k++)if(k!==p&&k!==q){const a=A[k][p],b=A[k][q];A[k][p]=A[p][k]=c*a-s*b;A[k][q]=A[q][k]=s*a+c*b;}
   A[p][p]=c*c*x+s*s*y-2*c*s*z;A[q][q]=s*s*x+c*c*y+2*c*s*z;A[p][q]=A[q][p]=0;
 }
 return A.map((r,i)=>r[i]).sort((a,b)=>a-b);
}
let dd,checks=0;
for(const r of [2,3,4,5,8,12]){
 dd=Array.from({length:r+1},()=>1);const limiting=roots(Array.from({length:r},(_,i)=>i===0||i===r-1?15/4:4));
 for(const l of [.01,.001,.0001,.00001]){
  dd[0]=dd[dd.length-1]=Math.sqrt(l);for(let i=1;i<dd.length-1;i++)dd[i]=l;
  const z=roots([4,...Array(r).fill(4*l),4]);
  for(let i=0;i<r;i++){
   assert.ok(Math.abs(z[i]/l-limiting[i])<3*l);checks++;
  }
 }
}
const a=approx.map(Math.sqrt), det2=6*a.reduce((t,v)=>t*v/2,1);
assert.ok(det2>5);
const perm=[[0,1,2,1],[1,2,0,1],[2,0,1,1],[0,2,1,-1],[2,1,0,-1],[1,0,2,-1]];
let terms=0;
for(const [i,j,k] of perm)for(const [u,v,w]of perm)
 terms+=(i===u&&j===v&&k===w)?1:0;
assert.equal(terms,6);
console.log({checks,oddEnergy:a.reduce((u,v)=>u+v,0),limitMatrixElementSquared:det2,orthogonalTerms:terms});
