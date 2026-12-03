import assert from "node:assert/strict";
let checks=0; const ok=x=>{assert.ok(x);checks++;};
for(const logM of [0,1,4,10,24])for(const c of [.1,.6,1.4]){
 let upper=0;const h=.003, T=(logM+37)/c;
 for(let t=0;t<T;t+=h)upper+=h*Math.min(1,Math.exp(logM-c*t));
 ok(Math.abs(upper-(1+logM)/c)<.004);
}
for(const z of [30,45,80,140,230])for(const C of [1,2,4,8]){
  const logB=Math.exp(z), logN=C*z*z;
  ok(logN+logB-Math.exp(logB/2)<-2*z);
}
for(const eta of [.01,.08,.5,1,2.7])for(const ls of [12,30,72,120]){
 const logK=(3-eta)*ls, logGain=(-3+eta/2)*ls;
 ok(Math.abs(2*(logK+logGain)+eta*ls)<1e-11);
}
// An actual finite mixture example: the joint-conditioning KL dominates the mixed KL.
for(let j=1;j<71;j++){
 const t=j/72, w=[t,1-t], p=[.18,.71], q=[.36,.58];
 const h=(x,y)=>x*Math.log(x/y)+(1-x)*Math.log((1-x)/(1-y));
 const a=w[0]*p[0]+w[1]*p[1], b=w[0]*q[0]+w[1]*q[1];
 ok(h(a,b)<=w[0]*h(p[0],q[0])+w[1]*h(p[1],q[1])+1e-14);
 ok(h(b,a)<=w[0]*h(q[0],p[0])+w[1]*h(q[1],p[1])+1e-14);
}
console.log(checks+" moment, entropy-convexity, and logarithmic-budget checks");
