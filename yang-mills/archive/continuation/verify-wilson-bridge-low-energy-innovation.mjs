import assert from 'node:assert/strict';
let checks=0;
for(const d of [2,3,5,8])for(const q of [.04,.2,.51,.83,.96])for(const r of [1,2,4,11]){
  const u=q**r;
  const P=(x,y)=>(1-u)/d+(x===y?u:0);
  const raw=Array.from({length:d},(_,i)=>Math.sin(.9*i)+.2*Math.cos(.17*i*i));
  const mean=raw.reduce((a,b)=>a+b,0)/d, f=raw.map(x=>x-mean);
  const norm=f.reduce((a,b)=>a+b*b,0)/d;
  let full=0,linear=0;
  const h=f.map(x=>x*u/(1+u*u));
  for(let x=0;x<d;x++)for(let z=0;z<d;z++){
    const bridge=Array.from({length:d},(_,y)=>P(x,y)*P(y,z));
    const total=bridge.reduce((a,b)=>a+b,0);
    const pred=bridge.reduce((a,w,y)=>a+w*f[y],0)/total;
    for(let y=0;y<d;y++){
      full+=bridge[y]*(f[y]-pred)**2/d;
      linear+=bridge[y]*(f[y]-h[x]-h[z])**2/d;
    }
  }
  const bound=norm*(1-u*u)/(1+u*u);
  assert.ok(Math.abs(linear-bound)<2e-13);
  assert.ok(full<=bound+2e-13);
  const E=-Math.log(q);
  assert.ok(bound/E<=r*norm+2e-13);
  checks+=3;
}
console.log(checks+' finite reversible bridge and inverse-energy checks passed');
