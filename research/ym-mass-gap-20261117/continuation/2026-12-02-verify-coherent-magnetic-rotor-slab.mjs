import assert from 'node:assert/strict';
let k=0;const ok=x=>{assert.ok(x);k++};
for(const eta of [1e-6,1e-5,1e-4])for(const r of [.06,.08,.1]){
 const d=eta+Math.sqrt(2*eta);
 const l=4-eta+2*(1-d-2*r);
 const logH=1/(1-r*r)+2*r*r/(1-r*r)**2;
 ok(l>5.5);ok(l-logH/3>5);ok(1/(5*(1-r*r))<.25);
}
for(const N of [8,16,32])for(const i of [0,1,2]){
 let b=Array(N).fill(0);b[i]=1;
 for(let j=0;j<80;j++){
  const a=b;
  b=a.map((v,s)=>s===i?1:(a[(s+1)%N]+a[(s+N-1)%N])/4);
 }
 for(let z=0;z<N;z++){
  const d=Math.min((z-i+N)%N,(i-z+N)%N);
  ok(b[z]<=.5**d+1e-12);
 }
}
console.log(k+' collective cap and cyclic influence checks passed');
