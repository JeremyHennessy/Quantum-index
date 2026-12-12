// node verify-wilson-opposite-bohr-excursion-budget.mjs
import assert from 'node:assert/strict';
let seed=712211;
const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
const close=(x,y)=>assert(Math.abs(x-y)<1e-9*(1+Math.abs(y)),x+' != '+y);
const eta=z=>Math.abs(z)<=1?1:Math.abs(z)>=2?0:(1+Math.cos(Math.PI*(Math.abs(z)-1)))/2;
let triples=0,pairs=0,hot=0,updates=0;
for(let c=0;c<40;c++)for(const L of [4,7,16,40]){
 const E=Array.from({length:16},(_,i)=>45*c*c+L*(4*rand()+i/4));
 for(const a of E)for(const b of E)if(Math.abs(a-b)<=L/4)
 for(const e of E){
  const x=(a-e)/L,y=(e-b)/L, fx=eta(x),fy=eta(y), gx=eta(4*x),gy=eta(4*y);
  close(1-fx*fy,(1-fx)*(1-gy)+fx*(1-gx)*(1-fy));
  assert((1-fx)*gy===0 && fx*gx*(1-fy)===0);triples++;
  if(Math.min(a,b,e)>1000)hot++;
 }
}
for(let j=1;j<100;j++)for(const s of [-1,0,1]){
 const e=j=>j*(j+2);const delta=e(j+s)-e(j);assert(Math.abs(delta)<=2*j+3);
 for(let n=1;n<=4;n++){assert(Math.abs(delta)**n<= (3*(j+1))**n);updates++;}
}
for(let j=6;j<500;j++){
 const e=n=>2*n*(n+2), x=e(j+1)-e(j),y=e(j-1)-e(j);close(x+y,4);
 // Both long relative transfers survive the exact opposite-leg complement.
 const L=16; if(j>=9)assert(eta(x/L)===0&&eta(y/L)===0);
 close((1-eta(x/L))*(1-eta(4*y/L))+eta(x/L)*(1-eta(4*x/L))*(1-eta(y/L)),1-eta(x/L)*eta(y/L));pairs++;
}
console.log(JSON.stringify({triples,hot,updates,pairs}));
