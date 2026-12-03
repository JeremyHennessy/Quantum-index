import assert from 'node:assert/strict';
let k=0;const ok=x=>{assert.ok(x);k++};
for(let q=1;q<=32;q++){
 const w=Array.from({length:q+1},(_,i)=>q-2*i);
 ok(w.reduce((s,x)=>s+x*x,0)*3===(q+1)*q*(q+2));
 for(let i=0;i<=70;i++){
  const theta=i*Math.PI/70;
  const lhs=w.reduce((s,x)=>s+1-Math.cos(x*theta),0)/(q+1);
  ok(lhs<=q*(q+2)/3*(1-Math.cos(theta))+1e-12);
 }
}
console.log(k+' raw charge and character checks passed');
