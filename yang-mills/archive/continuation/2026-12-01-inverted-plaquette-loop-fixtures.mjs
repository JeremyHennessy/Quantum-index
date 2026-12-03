// Finite geometry and algebra checks for the local loop-equation stencil.
import assert from 'node:assert/strict';
const L=[3,4,3,5];
const edge=(x,i)=>i+':'+x.map((v,j)=>v%L[j]).join(',');
const vtx=(x,i)=>x.map((v,j)=>v+Number(i===j));
const faces=[],inc=new Map();
for(let x=0;x<L[0];x++)for(let y=0;y<L[1];y++)for(let z=0;z<L[2];z++)for(let t=0;t<L[3];t++)
for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){
  const u=[x,y,z,t],f=[edge(u,i),edge(vtx(u,i),j),edge(vtx(u,j),i),edge(u,j)],p=faces.length;faces.push(f);
  for(const e of f){if(!inc.has(e))inc.set(e,[]);inc.get(e).push(p);}
}
for(const es of inc.values())assert.equal(es.length,6);
const N=faces.map((f,p)=>f.flatMap(e=>inc.get(e)).filter(q=>q!==p));
for(let p=0;p<N.length;p++){
  assert.equal(N[p].length,20);
  for(const q of new Set(N[p]))assert.equal(N[p].filter(k=>k===q).length,N[q].filter(k=>k===p).length);
}
const beta=8,d=7+3/beta,step=v=>N.map(ns=>ns.reduce((s,q)=>s+v[q],0)/4);
const source=faces.map((_,i)=>i===0?1:0);
let a=source.slice(),u=source.map(()=>0);
for(let m=0;m<=20;m++){
  u=u.map((x,i)=>x+a[i]/d);
  const nu=step(u),na=step(a).map(x=>-x/d);
  for(let i=0;i<u.length;i++)assert.ok(Math.abs(d*u[i]+nu[i]-source[i]+na[i])<1e-12);
  assert.ok(na.reduce((s,x)=>s+Math.abs(x),0)<=(5/d)**(m+1)*(1+1e-11));
  a=na;
}
const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);
const unit=(a,b,c)=>{const n=1+a*a+b*b+c*c;return [(1-a*a-b*b-c*c)/n,2*a/n,2*b/n,2*c/n];};
for(let i=0;i<256;i++){
  const U=unit(i%9-4,i%7-3,i%5-2),P=unit(1,i%4-1,2),Q=unit(i%3,2,i%8-3);
  const p=dot(U,P),q=dot(U,Q),dp=1-p,dq=1-q,r=1-dot(P,Q);
  assert.ok(Math.abs(dot(P,Q)-p*q-(dp+dq-r-dp*dq))<2e-15);
}
console.log(JSON.stringify({faces:faces.length,links:inc.size,inverseTerms:21,gradientIdentities:256}));
