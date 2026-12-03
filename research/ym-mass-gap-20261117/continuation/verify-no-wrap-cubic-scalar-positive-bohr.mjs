// Reproduce the momentum/cubic scalar algebra, not the cited Wilson graph expansion.
import assert from 'node:assert/strict';
const close=(x,y)=>assert(Math.abs(x-y)<3e-13,`${x} != ${y}`);
let count=0;
for(const L of [178,180,192,202,256,1024]){
 for(const m of [1,2,5,19,Math.floor(L/4),L/2-1]){
  const k=2*Math.PI*m/L, V=L**3, d=2*Math.cos(k/2);
  const Amat=Array.from({length:3},(_,i)=>Array.from({length:3},(_,j)=>d*d-(i===j?3*d*d:0)));
  for(const row of Amat)close(row.reduce((a,x)=>a+x,0),0);
  const gapsq=Array.from({length:3},()=>4*Math.sin(k/2)**2).reduce((a,x)=>a+x,0);
  close(gapsq,12*Math.sin(k/2)**2); assert(gapsq>0);
  let re=0,im=0;
  for(const [a,b] of [[0,1],[0,2],[1,2]])for(const v of [-1,1])for(const w of [-1,1]){
   const psi=(v+w)*k/2;
   re+=Math.cos(psi)/36;
   im+=Math.sin(psi)/36;
  }
  close(re,Math.cos(k/2)**2/3); close(im,0);
  close((re*re+im*im)/16,Math.cos(k/2)**4/144);
  assert(1/(144*V*V)>0);
  count++;
 }
}
console.log(`${count} momentum and local scalar leading-coefficient checks passed`);
