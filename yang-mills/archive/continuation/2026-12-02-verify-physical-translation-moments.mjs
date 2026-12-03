import assert from 'node:assert/strict';
let k=0;const ok=x=>{assert.ok(x);k++};
const c=[1,-6,15,-20,15,-6,1];
for(let d=0;d<6;d++)ok(c.reduce((s,x,i)=>s+x*(i-3)**d,0)===0);
ok(c.reduce((s,x,i)=>s+x*(i-3)**6,0)===720);
for(const a of [.01,.025,.05,.1])for(const x of [-2,-1,0,1,2]){
 const h=c.reduce((s,c,i)=>s+c*Math.cos(x+a*(i-3)),0);
 ok(Math.abs(h)<=a**6+1e-13);
}
console.log(k+' fixed stencil translation and normalization checks passed');
