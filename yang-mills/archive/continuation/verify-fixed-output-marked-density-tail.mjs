import assert from 'node:assert/strict';
let n=0;
for(const l of [.3,1,2,4,9,20])for(const x of [-1,-.3,.2,.8,1]){
 const z=l*(1+x),K=Math.ceil(6*l)+15;let t=1,s=1;
 for(let j=1;j<=K;j++){t*=z/j;s+=t;}
 const k=K+1,B=z===0?0:Math.exp(k-2*l+k*Math.log(2*l/k));
 assert.ok(Math.abs(1-Math.exp(-z)*s)<=B+2e-13);n++;
 assert.ok(s<=Math.exp(z)*(1+1e-14));n++;
}
console.log(n+" uniform shifted-exponential tail checks passed");
