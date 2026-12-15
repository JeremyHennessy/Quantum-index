import assert from "node:assert/strict";
const p=65521;
const red=x=>((x%p)+p)%p;
const pw=(x,n)=>{let a=1;for(;n;n>>=1,x=red(x*x))if(n&1)a=red(a*x);return a};
const C=(n,k)=>{if(k<0||k>n)return 0;let x=1;for(let j=1;j<=k;j++)x=red(x*(n-k+j)*pw(j,p-2));return x};
function rankModuloT(d,r0,lens,slopes,m){
 const piv=new Map();
 for(let i=0;i<lens.length;i++)for(let k=0;k<lens[i];k++)for(let u=0;u<m;u++){
  const col=new Int32Array((d-r0+1)*m);
  for(let j=r0;j<=d&&j-k+u<m;j++)col[(j-r0)*m+j-k+u]=red(C(d-k,j-k)*pw(red(-slopes[i]),j-k));
  for(let j=0;j<col.length;j++)if(col[j]){
   const old=piv.get(j);
   if(!old){const inv=pw(col[j],p-2);for(let k=j;k<col.length;k++)col[k]=red(col[k]*inv);piv.set(j,col);break}
   const a=col[j];for(let k=j;k<col.length;k++)if(old[k])col[k]=red(col[k]-a*old[k]);
  }
 }
 return piv.size
}
const factors=(r,lens)=>lens.flatMap(a=>Array.from({length:a},(_,j)=>j)).sort((a,b)=>b-a).map((a,j)=>r+j-a);
let tested=0;
const cases=[[1,[1]],[2,[2]],[2,[2,1]],[2,[2,2]],[3,[1,1,2]],[3,[3,3]],[3,[3,2]],[3,[3,2,1]],[4,[3,2,1]],[4,[4,4]],[4,[4,3,2]],[5,[5,2,2]],[5,[3,2,1,1]],[6,[6,4,3]]];
for(const [r,l] of cases)for(const plus of [0,3]){
 const d=r+l.reduce((a,b)=>a+b,0)-1+plus,e=factors(r,l), slopes=[2,11,37,137];
 for(let m=1;m<=e.at(-1)+2;m++){
  const expected=e.reduce((a,v)=>a+Math.max(0,m-v),0);
  assert.equal(rankModuloT(d,r,l,slopes,m),expected,JSON.stringify({r,l,d,m,e}));tested++;
 }
}
for(let s=2;s<=22;s++)for(let delta=0;delta<s;delta++){
 const A=s-delta,expected=Array.from({length:delta},(_,j)=>2*j+1).concat(Array.from({length:A},(_,j)=>[2*delta+3*j+1,2*delta+3*j+2]).flat());
 assert.deepEqual(factors(s,[s,A]),expected);
}
assert.deepEqual(factors(2,[2,1]),[1,3,4]); assert.deepEqual(factors(2,[2,2]),[1,2,4,5]);
console.log(JSON.stringify({tested,quarterFamilies:252,firstUnequal:factors(2,[2,1]),firstEqual:factors(2,[2,2])}));
