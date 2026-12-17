
import assert from "node:assert/strict";
let haar=0, grad=0, rates=0;
for(let i=0;i<=240;i++){
 const u=i/3;let Z=0,N=0;
 for(let j=0;j<8192;j++){
  const t=(j+0.5)*Math.PI/8192, x=2*Math.sin(t/2)**2, w=Math.sin(t)**2*Math.exp(-u*x);
  Z+=w;N+=w*x;
 }
 assert(u*N/Z<=2+1e-8);if(i===240)assert(Math.abs(u*N/Z-1.5)<0.02);haar++;
}
for(let si=1n;si<=400n;si++)for(let j=-20n;j<=20n;j++){
 // r=si/100, z=j/20 is the normalized alignment, D=r(1-z).
 assert(si*si*(400n-j*j)<=8n*si*(20n-j)*2000n);
 assert(400n-j*j<=(20n-j)*40n);grad++;
}
for(let i=1;i<=250;i++){
 const tau=i/32,C=4+4*576/tau,t=1/Math.sqrt(C),theta=Math.tanh(t*Math.sqrt(C))/Math.sqrt(C);
 const k=Math.pow(2,30), E=Math.tanh(1)*k*tau/4;
 assert(theta*k*tau/2-t*E>=Math.tanh(1)*k*tau/(4*Math.sqrt(C))-1e-7);
 rates++;
}
console.log(JSON.stringify({haar,grad,rates}));
