import assert from 'node:assert/strict';
let k=0;const ok=x=>{assert.ok(x);k++};
for(const eta of [1e-10,1e-12,1e-14]){
 const delta=eta+Math.sqrt(2*eta), r=.1;
 for(let j=0;j<=200;j++){
  const w=j/100;
  const a=4-eta-w,b=4-eta+(1-delta)*w;
  ok(w/Math.sqrt(a*b)<.65);
  ok(2*Math.sqrt(2*delta)*w/b<r/10);
  ok(w/(3.8*(1-r*r))<2/3);
 }
}
console.log(k+' weakened-bond cap and influence checks passed');
