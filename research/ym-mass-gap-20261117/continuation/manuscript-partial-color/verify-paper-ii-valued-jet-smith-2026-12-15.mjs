import assert from "node:assert/strict";
const p=65521;
const red=x=>((x%p)+p)%p;
const pw=(x,n)=>{let a=1;for(;n;n>>=1,x=red(x*x))if(n&1)a=red(a*x);return a};
const C=(n,k)=>{if(k<0||k>n)return 0;let x=1;for(let j=1;j<=k;j++)x=red(x*(n-k+j)*pw(j,p-2));return x};
function rankModuloT(d,r0,lens,slopes,vals,m){
 const piv=new Map();
 for(let i=0;i<lens.length;i++)for(let k=0;k<lens[i];k++)for(let u=0;u<m;u++){
  const col=new Int32Array((d-r0+1)*m);
  for(let j=r0;j<=d&&vals[i]*(j-k)+u<m;j++)col[(j-r0)*m+vals[i]*(j-k)+u]=red(C(d-k,j-k)*pw(red(-slopes[i]),j-k));
  for(let j=0;j<col.length;j++)if(col[j]){
   const old=piv.get(j);
   if(!old){const inv=pw(col[j],p-2);for(let k=j;k<col.length;k++)col[k]=red(col[k]*inv);piv.set(j,col);break}
   const a=col[j];for(let k=j;k<col.length;k++)if(old[k])col[k]=red(col[k]-a*old[k]);
  }
 }
 return piv.size
}

function exactVal(r,l,v,h){
 const weights=[...new Set(v)].sort((a,b)=>b-a);
 let D=new Map([[0,0]]);
 for(const w of weights){
  const inds=l.flatMap((n,i)=>v[i]!==w?[]:Array.from({length:n},(_,k)=>k)).sort((a,b)=>b-a);
  const N=new Map();
  for(const [s,e] of D){
   let top=0;
   for(let take=0;take<=Math.min(inds.length,h-s);take++){
    if(take)top+=inds[take-1];
    const z=e+w*(take*(r+s)+take*(take-1)/2-top);
    N.set(s+take,Math.min(N.get(s+take)??Infinity,z));
   }
  }
  D=N;
 }
 return D.get(h)
}
const cases=[
 [2,[2,2],[2,1],[2,1]],
 [2,[2,2],[1,1],[2,1]],
 [2,[2,2],[1,1],[1,-1]],
 [2,[2,1],[3,1],[1,1]],
 [2,[2,2,1],[1,1,1],[1,-1,2]],
 [3,[3,2,1],[2,2,1],[1,-1,1]],
 [3,[3,3],[1,2],[1,1]],
 [3,[3,3,2],[1,2,3],[1,1,1]],
 [3,[2,3,3],[2,1,2],[1,1,2]],
 [4,[4,3,2],[1,1,1],[2,-1,1]],
 [4,[2,4,3,1],[1,2,2,1],[-1,3,1,3]],
 [4,[4,4],[3,1],[1,1]]
];
let checks=0;
for(const [r,l,v,u] of cases)for(const slack of [0,2]){
 const M=l.reduce((a,b)=>a+b,0),d=r+M-1+slack;
 const e=Array.from({length:M},(_,i)=>exactVal(r,l,v,i+1)-exactVal(r,l,v,i));
 assert.deepEqual(e,[...e].sort((a,b)=>a-b));
 for(let m=1;m<=e.at(-1)+1;m++){
  assert.equal(rankModuloT(d,r,l,u,v,m),e.reduce((z,k)=>z+Math.max(0,m-k),0),JSON.stringify({r,l,v,u,d,m,e}));checks++;
 }
}
const phi=(x,y)=>x**3*(2*y-x);
assert.equal(phi(2,1),0);assert.notEqual(phi(1,2),0);
assert.deepEqual([1,2,3,4].map(i=>exactVal(2,[2,2],[1,1],i)-exactVal(2,[2,2],[1,1],i-1)),[1,2,4,5]);
console.log(JSON.stringify({checks,layouts:cases.length*2,exactExceptionalTie:true}));
