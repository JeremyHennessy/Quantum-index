
import assert from 'node:assert/strict';
let rational=0, optimum=0, links=0;
for(let n=1n;n<=110n;n++) for(let d=1n;d<=110n;d++){
 // phi(t)=t/(1+4t) with t=n/d.
 const den=d+4n*n;
 assert(d*d+16n*n*n<=den*den);
 rational++;
}
for(let E=1n;E<=70n;E++)for(let u=E+1n;u<=120n;u++){
 const delta=u-E, n=delta,d=8n*u, den=d+4n*n;
 // (n*u/den - n*E/d) >= delta^2/(16u)
 assert(16n*u*n*(u*d-E*den)>=delta*delta*d*den);
 rational++;
 const v=Number(u),e=Number(E), s=Math.sqrt(1-e/v);
 const t=Math.atanh(s)/4, val=v*Math.tanh(4*t)/4-t*e;
 const expected=(v*s-e*Math.atanh(s))/4;
 assert(Math.abs(val-expected)<1e-11);
 assert(val>=Number(delta*delta)/(16*v)-1e-12);
 assert(val>=v*Math.tanh(4*(t+0.025))/4-(t+0.025)*e-1e-11);
 optimum++;
}
for(let h=0n;h<=180n;h++) {
 const d=90n;
 assert(2n*h*d-h*h<=2n*h*d && 2n*h*d-h*h>=0n);
 links++;
}
console.log(JSON.stringify({rational,optimum,links}));
