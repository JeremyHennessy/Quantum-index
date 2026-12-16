import assert from "node:assert/strict";
let n=0;const ok=x=>{assert.ok(x);n++};
const choose=(N,k)=>{let r=1n;for(let j=1n;j<=BigInt(k);j++)r=r*(BigInt(N)-j+1n)/j;return r;};
for (const [M, tenth] of [[12,30],[24,50],[42,55],[186,59]]) {
 ok(60*M-(M-6)*tenth >= 540); // rate multiplied by 60
 for(let k2=0;k2<2*M;k2++){
  const denom=16*M;
  // comparison margin: 1/2 - (2k+1/2)/(16M)
  ok(denom-(2*k2+1)>=3*denom/4);
 }
 const lam=tenth/10;
 ok(Math.abs(M-(M/6-1)*lam-9)<1e-12);
 ok(Math.abs(M-(M/6-1)*6-6)<1e-12);
}
for(let V=1;V<=12;V++)for(let M=9;M<=30;M++){
 const b=3.1,t=Math.max(.1,Math.log(V)/6);
 const direct=Array.from({length:V+1},(_,i)=>i).flatMap(k=>Array.from({length:V-k+1},(_,h)=>[6*k+9*h,Number(choose(V,k)*choose(V-k,h))]));
 const trace=direct.filter(([e])=>e>=M).reduce((a,[e,c])=>a+c*Math.exp(-b*e),0);
 const zt=direct.reduce((a,[e,c])=>a+c*Math.exp(-t*e),0);
 ok(trace<=zt*Math.exp(-(b-t)*M)*(1+1e-12));
}
console.log(JSON.stringify({checks:n}));