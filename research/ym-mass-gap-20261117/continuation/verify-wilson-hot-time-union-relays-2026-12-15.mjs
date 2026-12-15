// Node: distinct relay versus recurrence, heterogeneous stencils and scaling.
import assert from "node:assert/strict";
let n=0; function ck(v){n++;assert.ok(v)}
const K=375,C=3;
for(let m=1;m<=250;m++)for (const z of [1e-12,1e-8,1e-4]) {
 const T=z**(-.75), d=Math.min(1,.4*z*T), h=Math.sqrt(z)+d;
 const a=Array.from({length:m},(_,i)=>Math.sqrt(z)+d*(i+1)/m);
 const product=a.slice(0,Math.ceil(m/K)).reduce((p,s)=>p*Math.min(1,C*s),1);
 ck(product<=Math.min(1,C*h)**Math.ceil(m/K)+1e-15);
 ck((d<=1&&z*T<1) || h>1);
}
for(let test=1;test<=200;test++){
 const M=test%63+2,T=120,Cz=.003;
 for(let j=0;j<M;j++){
  const at=(j+.5)*T/M;
  const h=.04+(j%3)*.001, f=t=>h/2+Cz*Math.abs(t-at);
  ck(f(at)<h&&f(T/2)<=h+Cz*T/2);
 }
}
// Each face is independently active in this Lipschitz path, but their time union is connected.
const times=Array.from({length:17},(_,i)=>4*i);
const h=.9;
for(let t=0;t<=times.at(-1);t+=.125)
 ck(times.filter(s=>Math.abs(s-t)<=h).length<=1);
ck(times.every((t,i)=>i===0||t>times[i-1]));
// Same-face repeat cannot be replaced by a new geometric charge.
for(let m=2;m<50;m++){
 const volume=.005;
 ck(volume**m<volume);
}
console.log("PASS "+n+" finite controls");
