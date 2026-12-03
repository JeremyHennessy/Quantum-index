import assert from 'node:assert/strict';
let checks=0;
for(let j=1;j<=120;j++)for(let k=0;k<=32;k++){
 const beta=j/10,uv=Math.cos(Math.PI*k/32);
 const left=Math.exp(-2*beta+beta*(2+2*uv)/2),right=Math.exp(-beta*(1-uv));
 assert.ok(Math.abs(left-right)<1e-12);checks++;
 for(const x of [-1,-.75,-.4,0,.2,.9,1.3,2]){
   const v=[uv,Math.sin(Math.PI*k/32)],G=[x,-.8*x];
   const z=[Math.sqrt(beta)*(1+v[0])+G[0],Math.sqrt(beta)*v[1]+G[1]];
   const r=Math.hypot(...z);if(r===0)continue;
   const h=1-z[0]/r;
   assert.ok(beta*h<=2*beta*(1-uv)+G[0]**2+G[1]**2+1e-10);checks++;
 }
}
console.log(checks);
