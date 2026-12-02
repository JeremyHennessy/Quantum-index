import assert from 'node:assert/strict';
let k=0;const ok=v=>{assert.ok(v);k++};
for(const r of [.05,.08,.1])for(const m of [10,20,100])for(const beta of [2,20,200]){
 ok((5-2/(1-r*r))*beta*m>=2*beta*m);
 for(const a of [-.8,-.1,0,.4,1]){
  const x=.0001;
  const w=(s,t)=>a*Math.cos(t-s)+Math.sqrt(1-a*a)*Math.sin(t-s);
  const mixed=(w(x,x)-w(x,-x)-w(-x,x)+w(-x,-x))/(4*x*x);
  ok(Math.abs(mixed-a)<1e-7);
 }
}
console.log(k+' retained Hessian and orientation checks passed');
