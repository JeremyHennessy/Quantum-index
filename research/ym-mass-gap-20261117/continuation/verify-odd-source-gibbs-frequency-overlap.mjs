import assert from 'node:assert/strict';
const N=8;
const star=k=>[(k&3),k>>2]; // momentum bin, parity
const F4=A=>{let q=0;for(let i=0;i<N;i++)for(let j=0;j<N;j++){let c=0;for(let k=0;k<N;k++)c+=A[k][i]*A[k][j];q+=c*c;}return q;};
let checks=0;
for(let t=1;t<=96;t++){
 const W=Array.from({length:N},(_,i)=>Array.from({length:N},(_,j)=>(star(i)[1]===star(j)[1])?0:((i*5+j*7+t*3)%23-11)/13));
 const p=Array.from({length:N},(_,i)=>((3*i+t*7)%19+1)); const z=p.reduce((a,b)=>a+b);for(let i=0;i<N;i++)p[i]/=z;
 for(const a of [.13,.25,.46])for(const d of [-1,0,1]){
   const keep=(i,j)=>(star(i)[1]!==star(j)[1]&&star(i)[0]===star(j)[0]+d);
   const R=W.map((row,i)=>row.map((v,j)=>keep(i,j)?v:0));
   assert.ok(F4(R)<=F4(W)+1e-10);
   // For rank-one blocks the Schatten bound is just weighted scalar Cauchy.
   let weight=0,overlap=0;for(let i=0;i<N;i++)for(let j=0;j<N;j++)if(keep(i,j)){
     const h=p[j]**a*p[i]**(.5-a);weight+=W[i][j]**2*h;overlap+=h*h;
   }
   assert.ok(weight<=Math.sqrt(F4(W)*overlap)+1e-10);checks++;
 }
}
const parity=v=>v.reduce((s,x)=>s+x,0)&1;
let parityChecks=0;
for(let i=0;i<6;i++)for(let j=0;j<6;j++)for(let k=0;k<6;k++)
 for(let q=0;q<8;q++){
   const r=[j,k,i].map((n,d)=>(q>>d)&1?(6-n)%6:n);
   assert.equal(parity(r),parity([i,j,k]));parityChecks++;
 }
console.log(JSON.stringify({checks,parityChecks}));