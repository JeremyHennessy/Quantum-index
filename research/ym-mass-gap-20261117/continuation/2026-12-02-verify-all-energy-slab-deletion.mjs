import assert from 'node:assert/strict';
let k=0;const ok=x=>{assert.ok(x);k++};
const mat=(a,b)=>a.map(row=>b[0].map((_,j)=>row.reduce((s,x,i)=>s+x*b[i][j],0)));
const tr=a=>a.reduce((s,r,i)=>s+r[i],0);
const T=a=>a[0].map((_,i)=>a.map(r=>r[i]));
const pow=(a,n)=>{let r=a.map((row,i)=>row.map((_,j)=>i===j?1:0));for(let j=0;j<n;j++)r=mat(r,a);return r};
for(const t of [.12,.28,.49])for(const N of [6,8,12,16]){
 const A=[[.7,t],[t,.65]],Z=tr(pow(A,N));
 for(let l=1;l<=N/2;l++){
  const B=pow(A,2*l),p=N/l;
  for(const x of [.1,.4,.7]){
   const u=[x,Math.sqrt(1-x*x)],w=u.map(y=>[y]);
   const b=mat(mat(T(w),B),w)[0][0],s=mat(mat(T(w),pow(A,N)),w)[0][0];
   ok(b**(p/2)<=s+1e-12);
  }
  if(Number.isInteger(p)&&p%2===0){
   const B=pow(A,l),K=B.map((r,i)=>r.map((v,j)=>((i+j)%2?-.9:.4)*v));
   ok(tr(pow(mat(K,T(K)),p/2))<=Z+1e-12);
  }
 }
}
console.log(k+' same-period compression and signed cycle checks passed');
