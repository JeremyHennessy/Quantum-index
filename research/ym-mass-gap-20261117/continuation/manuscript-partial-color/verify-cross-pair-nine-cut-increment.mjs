// Exact degree-one-in-each-variable jets at four spinors, independent of the symbolic derivative calculation.
import assert from "node:assert/strict";
const base=[1n,0n,1n,0n,1n,1n,1n,1n];
function jet(n,J,vars){
 const size=1<<vars.length, zero=()=>Array(size).fill(0n);
 function c(k){const a=zero();a[0]=k;return a;}
 function add(a,b,s=1n){return a.map((x,i)=>x+s*b[i]);}
 function mul(a,b){const out=zero();for(let i=0;i<size;i++)if(a[i])for(let j=0;j<size;j++)if(b[j]&&!(i&j))out[i|j]+=a[i]*b[j];return out;}
 function pow(a,e){let b=c(1n);for(;e;e>>=1,a=mul(a,a))if(e&1)b=mul(b,a);return b;}
 function v(i){const a=c(base[i]);const j=vars.indexOf(i);if(j!==-1)a[1<<j]=1n;return a;}
 function bracket(i,j){return add(mul(v(2*i),v(2*j+1)),mul(v(2*i+1),v(2*j)),-1n);}
 const a=mul(pow(bracket(0,2),n),pow(bracket(1,3),n-J));
 const b=mul(pow(v(2),J),pow(v(6),J));
 return mul(a,b)[size-1];
}
const terms=[
 [[1,[]]],[[1,[0,3]],[-1,[1,2]]],[[1,[4,7]],[-1,[5,6]]],
 [[1,[0,3,4,7]],[-1,[0,3,5,6]],[-1,[1,2,4,7]],[1,[1,2,5,6]]],
];
function vals(n,J){return terms.map(t=>t.reduce((s,[e,v])=>s+BigInt(e)*jet(n,J,v),0n));}
function rank(A){A=A.map(x=>x.slice());let h=0;for(let i=0;i<A[0].length;i++){const j=A.findIndex((r,k)=>k>=h&&r[i]!==0n);if(j<0)continue;[A[j],A[h]]=[A[h],A[j]];for(let k=h+1;k<A.length;k++){const x=A[k][i],p=A[h][i];A[k]=A[k].map((y,l)=>p*y-x*A[h][l]);}h++;}return h;}
let jets=0, parity=0, cutoffs=0, resonance=0, disjointRows=0;
for(let n of [29,30,31,32,36,45,55,58,60,66,78,91,120]){
 const cached=new Map();
 for(let J=1;J<=n;J++){
  const N=BigInt(n),j=BigInt(J), actual=vals(n,J);
  assert.deepEqual(actual,[1n,N*j,-N*j,N*N*(2n*N-j*(j+1n))]);jets+=4;
  const A=actual.map((a,k)=>Array.from({length:4},(_,l)=> ((k&l).toString(2).split("1").length%2===0?-a:a)));
  const r=rank(A);assert.equal(r,J*(J+1)===2*n?3:4);parity++;
  cached.set(J,r);
 }
 for(let K=0;K<=Math.floor(9*n/29);K++){
  let k=K-((K^n)&1);if(k<0)continue;const q=K>>1,L=(n-k)>>1,U=(n+k)>>1;
  assert(n-1>U&&L>q+1);
  let nRows=0,loss=0;for(let J=q+1;J<=n;J++)if(J<L||J>U){
   assert(Math.abs(n-(n-1))<=J&&J<=2*(n-1));nRows+=cached.get(J);loss+=cached.get(J)===3?1:0;
  }
  assert.equal(nRows,4*(n-k-q-1)-loss);assert(loss<=1);resonance+=loss;cutoffs++;
  const used=new Set(), high=new Set([n,n-1]);const Jw=[];
  for(let i=0;i<3;i++)for(let J=q+1;J<=n;J++)if((J<L||J>U)&&(i===0||!high.has(J)))Jw.push([i,J]);
  for(const [i,J] of Jw)for(const x of high)for(const y of high){
   const row=[x,y];row.splice(i,0,J);const r=row.join("/");
   assert(!used.has(r));used.add(r);
   for(let l=1;l<3;l++)if(l!==i) assert(high.has(row[l])); // zero overlap with every selected non-top spectator at l
   disjointRows++;
  }
  assert.equal(Jw.reduce((m,[,J])=>m+cached.get(J),0),3*(4*(n-k-q-3)-loss)+8);
 }
}
assert.equal(rank([[1n,1n],[1n,1n]]),1); // duplicated parity is not independent
console.log(JSON.stringify({jets,parity,cutoffs,resonance,disjointRows,example:[[29,9,164],[32,9,212],[58,18,344]]}));
