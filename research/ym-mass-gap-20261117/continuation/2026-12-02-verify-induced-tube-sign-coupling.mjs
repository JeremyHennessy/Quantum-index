import assert from "node:assert/strict";
let k=0;
for(const n of [2,3,4,5,6,7])for(const beta of [.2,1,4,8]){
 const cs=Array.from({length:n-1},(_,i)=>beta*(i+1)/(n+1));
 let Z=0,S=Array(n-1).fill(0),M=Array(n).fill(0);
 for(let word=0;word<(1<<n);word++){
  const z=Array.from({length:n},(_,i)=>(word>>i)&1?1:-1);
  const w=Math.exp(cs.reduce((a,J,i)=>a+J*z[i]*z[i+1],0));Z+=w;
  for(let i=0;i<n;i++){M[i]+=w*z[i];if(i+1<n)S[i]+=w*z[i]*z[i+1];}
 }
 for(let i=0;i<n-1;i++){assert.ok(Math.abs(S[i]/Z-Math.tanh(cs[i]))<2e-13);k++;}
 for(const m of M){assert.ok(Math.abs(m/Z)<2e-13);k++;}
}
console.log(k+" exact-sign-model sum controls; no real Wilson simulation");
