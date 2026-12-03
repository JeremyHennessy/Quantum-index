import assert from 'node:assert/strict';
let checks=0;
for(const d of [2,3,5,8])for(const t of [.02,.2,.65])for(const N of [8,11,16]){
  const J=f=>Array.from({length:d},(_,i)=>Array.from({length:d},(_,j)=>f(i,j)));
  const v=Array.from({length:d},(_,i)=>.15+Math.sin((i+1)*.51)**2);
  const T=J((i,j)=>t*v[i]*v[j]+(i===j?.2+i/(d+6):0));
  const mul=(A,B)=>J((i,j)=>A[i].reduce((s,x,k)=>s+x*B[k][j],0));
  const P=[J((i,j)=>+(i===j))];for(let k=1;k<=N;k++)P.push(mul(P[k-1],T));
  const Z=P[N].reduce((v,r,i)=>v+r[i],0),mu=P[N].map((r,i)=>r[i]/Z);
  for(const q of [2,3,4,5]){
    let prev=Infinity;
    for(let m=1;m<=Math.floor(N/2);m++){
      let val=0;
      for(let i=0;i<d;i++)for(let j=0;j<d;j++){
        const w=P[m][i][j]*P[N-m][i][j]/Z;
        val+=w**q/(mu[i]*mu[j])**(q-1);
      }
      assert.ok(val<=prev*(1+1e-11));prev=val;checks++;
    }
  }
}
console.log(checks+' finite integer-Renyi monotonicity checks passed');
