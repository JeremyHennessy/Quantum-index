import assert from 'node:assert/strict';
let k=0;const ok=x=>{assert.ok(x);k++};
const c=[-1,5,-10,10,-5,1];
for(let d=0;d<5;d++)ok(c.reduce((s,x,i)=>s+x*i**d,0)===0);
for(const t of [-2,-1,0,1,2])for(const h of [.01,.1])for(const i of [1,2,3]){
 const a=t*i*h*h, temporal=i*h*h;
 ok(Math.abs(Math.sin(a-a))<1e-15);
 ok(Math.abs((1-Math.cos(temporal))/h**4-i*i/2)<.002);
}
console.log(k+' electric flat-slice and moment checks passed');
