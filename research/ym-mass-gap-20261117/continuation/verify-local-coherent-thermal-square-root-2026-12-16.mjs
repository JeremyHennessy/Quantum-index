import assert from 'node:assert/strict';
const prime=10007, mod=x=>((x%prime)+prime)%prime;
function rank(A,n){
 let k=0;
 for(let j=0;j<n;j++){
  let i=A.findIndex((r,i)=>i>=k&&mod(r[j]));if(i<0)continue;
  [A[i],A[k]]=[A[k],A[i]];const c=A[k][j];
  for(i=k+1;i<A.length;i++)if(A[i][j]){const a=A[i][j];for(let l=j;l<n;l++)A[i][l]=mod(c*A[i][l]-a*A[k][l]);}
  k++;
 }
 return k;
}
let modules=0, localPairs=0;
for(let L=3;L<=7;L++)for(let m=2;m<=8;m++){
 // Normalize u to ((m²−1)/(m²+1), 2m/(m²+1)); the constraints can use integer multiples.
 const a=m*m-1,b=2*m,n=1<<L,A=[];
 for(let j=0;j<L;j++){
  const x=1<<j,y=1<<((j+1)%L);
  for(let s=0;s<n;s++)if(!(s&(x|y))){
   let q=Array(n).fill(0),r=Array(n).fill(0);
   q[s|y]=1;q[s|x]=-1;r[s|y]=b;r[s|x|y]=-a;A.push(q,r);localPairs++;
  }
 }
 assert.equal(rank(A,n),n-2);modules++;
}
let thermalChecks=0;
for(let m=3;m<=25;m++){
 const a=(m*m-1)/(m*m+1),b=2*m/(m*m+1);
 const L=2*Math.ceil(-4*Math.log(b)/(-Math.log(a)));
 assert(a**L<=b**4);
 for(const k of [1,2,Math.ceil(1/b),Math.floor(1/(b*b))]){
  if(k>L)continue;
  const target=Math.sqrt(1-a**(2*k));const p=1-a**(2*k);
  assert(Math.abs(target*target-p)<1e-12);
  const overlapEnv=a**(L-k), s=a**L;
  // P/2 is [uu*+00*-s(u0*+0u*)]/[2(1-s²)].
  // Restrict to the basis (local 0, normalized local part of u orthogonal to 0).
  const t=a**k,c=target,off=(t*c-s*overlapEnv*c)/(2*(1-s*s));
  const q=c*c/(2*(1-s*s));
  const actual=2*Math.hypot(q,off);
  assert(Math.abs(actual-target)<=s+1e-10);
  assert(Math.abs(q-p/2)<=s+1e-10);
  thermalChecks++;
 }
}
console.log(JSON.stringify({parentRanks:modules,localConstraintPairs:localPairs,reducedProjectorChecks:thermalChecks}));
