import assert from "node:assert/strict";
const eps=.01;
assert.ok(3.9*Math.cos(Math.PI/4)-2*Math.sin(eps)>2.7);
assert.ok(3.9*Math.cos(Math.PI/4)-Math.sin(eps)-1>1.7);
assert.ok(Math.asin(2/3.9)<Math.PI/4);
const solve=(diag,j)=>{
 const n=diag.length,b=diag.slice(),y=diag.map((_,i)=>+(i===j));
 for(let i=1;i<n;i++){y[i]+=y[i-1]/b[i-1];b[i]-=1/b[i-1];}
 const z=y.slice();z[n-1]/=b[n-1];for(let i=n-2;i>=0;i--)z[i]=(z[i]+z[i+1])/b[i];
 return z;
};
const r=3-2*Math.SQRT2,C=1/Math.sqrt(32);
let checks=3;
for(let n=10;n<=55;n++)for(let j=3;j<n-3;j+=2){
 const z=solve(Array(n).fill(6),j);
 for(let i=1;i<n-1;i++){
  assert.ok(Math.abs(6*z[i]-z[i-1]-z[i+1]-(i===j?1:0))<1e-14);checks++;
 }
 assert.ok(z[j+1]>=1/36-1e-14);
 if(j>=8&&n-j>=8)assert.ok(Math.abs(z[j+1]-C*r)<1e-9);checks++;
}
console.log(checks+" good-block margin and finite Gaussian precision controls");
