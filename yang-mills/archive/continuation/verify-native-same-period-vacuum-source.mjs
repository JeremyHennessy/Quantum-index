import assert from 'node:assert/strict';
const ids=[0,1,2,3];
const l=[1,.89,.59,.22];
const mat=f=>ids.map(i=>ids.map(j=>f(i,j)));
const mul=(A,B)=>mat((i,j)=>ids.reduce((s,k)=>s+A[i][k]*B[k][j],0));
const adj=A=>mat((i,j)=>A[j][i]);
const tr=A=>ids.reduce((s,i)=>s+A[i][i],0);
const D=x=>mat((i,j)=>i===j?l[i]**x:0);
const pow=(A,p)=>{let C=D(0);for(let i=0;i<p;i++)C=mul(C,A);return C;};
const almost=(x,y)=>x<=y+3e-12*Math.max(1,Math.abs(y));
let checks=0;
for(const k of [.1,1,3])for(const p of [2,3,5])for(const N of [30,41,72]){
  const d=2,L=N/(2*p)-d,z=tr(D(N)),pi=1-1/z;
  const B=mat((i,j)=>Math.sin(k*(i+2*j+1))+.2*Math.cos(i*j));
  const q=B=>Math.max(...[mul(D(L),B),mul(B,D(L))].map(W=>
    (tr(pow(mul(adj(W),W),p))/z)**(1/(2*p))));
  const mean=tr(mul(B,D(N-d)))/z;
  const X=mat((i,j)=>B[i][j]-(i===j?mean*l[i]**d:0));
  assert.ok(almost(Math.abs(mean),q(B)));
  assert.ok(almost(Math.abs(X[0][0]),q(X)*z*pi**(1-1/(2*p))));
  checks+=2;
  for(const g of [3,7,10]){
    const h=N-2*d-g;if(h<g)continue;
    const bohr=(i,j)=>i!==j&&Math.abs(Math.log(l[i]/l[j]))<.75?1:0;
    for(const [W,f] of [[X,()=>1],[B,bohr]]){
      let pair=0,vac=0;
      for(const i of ids)for(const j of ids){
        const x=W[i][j]**2*l[i]**g*l[j]**h*f(i,j);
        pair+=x;if(j===0&&i>0)vac+=x;
      }
      const v=(W===X?z*pi**(2-1/p):0)+pi**Math.min(h/N,1-1/p)+pi**(1-1/p);
      assert.ok(almost(vac,pair));
      assert.ok(almost(pair-vac,z*q(W)**2*v));
      checks+=2;
    }
  }
}
console.log(checks+' finite centered and frequency-filtered vacuum comparisons passed');
