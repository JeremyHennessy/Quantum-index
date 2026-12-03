import assert from "node:assert/strict";
const close=(x,y)=>assert.ok(Math.abs(x-y)<3e-10,[x,y]);
const pts=[-Math.sqrt(3),0,Math.sqrt(3)], w=[1/6,2/3,1/6], avg=f=>pts.reduce((s,x,i)=>s+w[i]*f(x),0);
const r=3-Math.sqrt(8),v=1/Math.sqrt(32),gamma=(1-r)**2/(2*(1+r*r));
close(gamma,1/3);
const V=x=>Math.sqrt(v)*x, K=Math.sqrt(v*(1-r*r));
for(let i=0;i<289;i++){
 const d=(i-144)/20, M=v*(1-r)+d*d/2;
 const f=x=>gamma*(x*x-v)+d*x,g=x=>gamma*(x*x-v)-d*x;
 const F=(x,y)=>(x-y+d)**2/2;
 for(const p of pts){
   const x=V(p);
   close(avg(z=>F(x,r*x+K*z)-M-f(x)-g(r*x+K*z)),0);
   close(avg(z=>F(r*x+K*z,x)-M-f(r*x+K*z)-g(x)),0);
 }
}
for(let i=1;i<=360;i++){
 const t=i*Math.PI/180, l=2-2*Math.cos(t), a=4/(4+l), B=1.2;
 const mu=[a*B,0], next=[a*B*Math.cos(t),a*B*Math.sin(t)];
 const E=mu.reduce((s,x,i)=>s+(x-next[i])**2/2,0);
 const S=(a-1)**2*B*B/2;
 close(E,a*a*l*B*B/2);
 close(S,a*a*l*l*B*B/32);
 close(E-4*gamma*S,a*a*B*B*(l/2-l*l/24));
 assert.ok(E-4*gamma*S>=-1e-12);
}
console.log("PASS: 1734 conditional Hermite cancellations and 360 coherent frequency controls.");
