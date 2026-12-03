import assert from 'node:assert/strict';

const mat=(n,f)=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>f(i,j)));
const mul=(A,B)=>mat(A.length,(i,j)=>A[i].reduce((v,a,k)=>v+a*B[k][j],0));
const trace=A=>A.reduce((v,row,i)=>v+row[i],0);
const dot=(a,b)=>a.reduce((v,x,i)=>v+x*b[i],0);
let checks=0;
for(const p of [.08,.2,.45])for(const q of [.15,.55,.85])
for(const r of [10,24,52])for(const concentration of [1,20,500]){
  const v=[Math.sqrt(p),Math.sqrt((1-p)/3),Math.sqrt((1-p)/3),Math.sqrt((1-p)/3)];
  const n=v.length,P=mat(n,(i,j)=>v[i]*v[j]),Q=q**r;
  const blank=mat(n,(i,j)=>P[i][j]+Q*((i===j?1:0)-P[i][j]));
  const eps=Math.max(...blank.flatMap((row,i)=>row.map((x,j)=>Math.abs(Math.log(x/P[i][j])))));
  const strong=[concentration,1,1,1];
  const S=mat(n,(i,j)=>strong[i]*strong[j]+(i===j?.2:0));
  const C=mul(mul(blank,S),blank);
  const s0=dot(v,S.map(row=>dot(row,v)));
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){
    const ratio=C[i][j]/(s0*P[i][j]);
    assert.ok(ratio>=Math.exp(-2*eps)*(1-2e-12));
    assert.ok(ratio<=Math.exp(2*eps)*(1+2e-12));
    checks+=2;
  }
  const d=C.map(row=>row.map(x=>x/s0));
  const hs=trace(mul(d,d))-2*dot(v,d.map(row=>dot(row,v)))+1;
  assert.ok(hs<=(Math.exp(2*eps)-1)**2+2e-12);
  checks++;
}
for(const eta of [.001,.05,.3])for(const s of [1,30,1000]){
  const b=[s,2,1],u=[2,1,s],f=[-2,4,.5],g=[1,-5,2];
  const j=mat(3,(x,y)=>b[x]*u[y]*Math.exp(eta*(Math.sin(3*x+y)+Math.cos(x-2*y))));
  const z=j.flat().reduce((a,b)=>a+b,0);
  const px=b.map((_,x)=>j[x].reduce((a,b)=>a+b,0)/z);
  const py=u.map((_,y)=>j.reduce((a,row)=>a+row[y],0)/z);
  const mx=dot(f,px),my=dot(g,py);
  const vf=dot(f.map(x=>(x-mx)**2),px),vg=dot(g.map(y=>(y-my)**2),py);
  let cov=0;
  for(let x=0;x<3;x++)for(let y=0;y<3;y++){
    const ratio=j[x][y]/(z*px[x]*py[y]);
    assert.ok(Math.abs(Math.log(ratio))<=12*eta+2e-12);
    cov+=j[x][y]*(f[x]-mx)*(g[y]-my)/z;
    checks++;
  }
  assert.ok(Math.abs(cov)<=(Math.exp(12*eta)-1)*Math.sqrt(vf*vg)+2e-12);
  checks++;
}
console.log(checks+' finite relative-kernel and signed covariance checks passed');
