import assert from 'node:assert/strict';
let k=0;
const ok=x=>{assert.ok(x);k++};
const dot=(a,b)=>a.reduce((t,v,i)=>t+v*b[i],0);
const n2=a=>dot(a,a), subv=(a,b)=>a.map((x,i)=>x-b[i]), scl=(a,x)=>a.map(v=>v*x);
for(const l of [.12,.45,.9,1])for(const d of [.01,.07,.18])for(const e of [.06,.11,.23]){
 const w=[d,e,Math.sqrt(1-d*d-e*e)], eps=Math.hypot(d,e), A=(x,j)=>[x[0],l**j*x[1],(.5*l)**j*x[2]];
 const P=x=>scl(w,dot(w,x)), Q=x=>subv(x,P(x));
 for(let i=0;i<50;i++){
  const th=i*Math.PI/25,v=[Math.cos(th),Math.sin(th),0], y=Q(v);
  ok(dot(y,A(y,1))+1e-13>=(l-2*eps**2)*n2(v));
  let z=v;for(let j=1;j<=9;j++){
   z=Q(A(z,1));
   ok(n2(subv(z,A(v,j)))<=(j*eps)**2+1e-13);
  }
 }
}
console.log(k+' exact finite-band comparison checks passed');
