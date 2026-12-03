import assert from 'node:assert/strict';
const I=Array.from({length:4},(_,i)=>i);
const mat=f=>I.map(i=>I.map(j=>f(i,j)));
const tr=A=>I.reduce((s,i)=>s+A[i][i],0);
const adj=A=>mat((i,j)=>A[j][i]);
const mul=(A,B)=>mat((i,j)=>I.reduce((s,k)=>s+A[i][k]*B[k][j],0));
const eye=mat((i,j)=>+(i===j));
const pow=(A,p)=>{let r=eye;for(let k=0;k<p;k++)r=mul(r,A);return r;};
const l=[1,.91,.67,.47];
const D=x=>mat((i,j)=>i===j?l[i]**x:0);
const almost=(x,y)=>x<=y+3e-11*Math.max(1,Math.abs(y));
let checks=0;
for(const t of [.1,.9,1.8]){
  const B=mat((i,j)=>Math.sin(t*(1+i+3*j))*.5), C=mul(adj(B),B), E=mul(B,adj(B));
  for(const p of [2,3,4,5,6])for(const N of [60,83])for(const d of [2,3]){
    const L=N/(2*p)-d,Z=l.reduce((s,x)=>s+x**N,0);
    const q1=(tr(mul(pow(C,p),D(2*p*L)))/Z)**(1/(2*p));
    const q2=(tr(mul(pow(E,p),D(2*p*L)))/Z)**(1/(2*p));
    const score=x=>{
      const W=mul(mul(D(x),B),D(L-x));
      return (tr(pow(mul(adj(W),W),p))/Z)**(1/(2*p));
    };
    for(const w of [0,.25,.5,.75,1]){
      assert.ok(almost(score(w*L),q2**w*q1**(1-w)));
      checks++;
    }
    for(const g of [2,9,19,40]){
      const h=N-2*d-g;if(h<=0)continue;
      for(const [P,Q] of [[[2,3],[2,3]],[[2,3],I],[I,[2,3]],[[0],[1,2]]]){
        const x=Math.max(0,L-h/2),u=g-2*x,v=h-2*(L-x);
        assert.ok(u>=-1e-12&&v>=-1e-12);
        assert.ok(Math.abs(u-Math.min(g,N*(1-1/p)))<1e-12);
        let actual=0;
        for(const i of P)for(const j of Q)actual+=B[i][j]**2*l[i]**g*l[j]**h/Z;
        const pi=K=>K.reduce((s,j)=>s+l[j]**N,0)/Z;
        const bound=score(x)**2*pi(P)**(u/N)*pi(Q)**(v/N);
        assert.ok(almost(actual,bound));
        checks+=3;
      }
    }
  }
}
console.log(checks+' same-period and split-padding checks passed');
