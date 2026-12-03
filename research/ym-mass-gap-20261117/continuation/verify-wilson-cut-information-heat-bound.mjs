import assert from 'node:assert/strict';
let checks=0;
const add=x=>x.reduce((s,v)=>s+v,0);
for(const d of [2,3,5,8])for(const t of [.0001,.03,.21,.63,.91])
for(const m of [1,2,5,9])for(const n of [1,3,6]){
  const raw=Array.from({length:d},(_,i)=>1+.3*Math.sin(.7*i+t));
  const w=raw.map(x=>x/add(raw)),u=w.map(Math.sqrt);
  const p=r=>(i,j)=>((1-t)**r)*(+(i===j))+(1-(1-t)**r)*u[i]*u[j];
  const M=p(m),N=p(n),K=p(m+n),Z=(r)=>1+(d-1)*(1-t)**r;
  const z=Z(m+n),mu=w.map((_,i)=>K(i,i)/z);
  let H=0,I=0;
  const R=add(w.map((_,i)=>Math.sqrt(M(i,i)*N(i,i))));
  for(let i=0;i<d;i++)for(let j=0;j<d;j++){
    const J=M(i,j)*N(i,j)/z,Q=mu[i]*mu[j];
    H+=Math.sqrt(J*Q);I+=J*Math.log(J/Q);
  }
  assert.ok(Math.log(z)<=-2*Math.log(H)+3e-12);
  assert.ok(-2*Math.log(H)<=I+3e-12);
  assert.ok(I<=2*Math.log(R)-Math.log(z)+3e-12);
  assert.ok(2*Math.log(R)<=Math.log(Z(m)*Z(n))+3e-12);
  checks+=4;
}
const ent=p=>-add(p.map(x=>x?x*Math.log(x):0));
const H2=x=>ent([x,1-x]);
for(const d of [2,4,12,128])for(let s=1;s<=30;s++){
  const p=Array.from({length:d},(_,i)=>(.0001+Math.cos((i+1)*s*.7)**8));
  const q=Array.from({length:d},(_,i)=>(.0001+Math.sin((i+1)*s*.91)**6));
  const P=p.map(x=>x/add(p)),Q=q.map(x=>x/add(q));
  const delta=.5*add(P.map((x,i)=>Math.abs(x-Q[i])));
  const M=d*Math.max(...P,...Q);
  assert.ok(Math.abs(ent(P)-ent(Q))<=delta*Math.log(M/delta)+H2(delta)+3e-12);
  checks++;
}
console.log(checks+' finite heat-information and entropy continuity checks passed');
