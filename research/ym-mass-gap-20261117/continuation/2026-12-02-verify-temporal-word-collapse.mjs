import assert from 'node:assert/strict';
let n=0;const ok=x=>{assert.ok(x);n++};
for(const x of [-3,-1,0,.2,2,9])for(const y of [-4,-1,0,.3,4])ok(x*x<=2*Math.abs(x*y)+(x-y)**2+1e-14);
for(const b of [1,3,10,1000])for(const c of [.02,.4,2]){
 const u=-Math.expm1(-2*c*b)/(c*b);
 ok(u<=1/(c*b)+1e-14);
}
for(let p=1;p<=20;p++){
 const z=Array.from({length:p},(_,i)=>Math.sin(i+1));
 ok(z.reduce((s,x)=>s+x,0)**2<=p*z.reduce((s,x)=>s+x*x,0)+1e-14);
}
console.log(n+' path and endpoint energy checks passed');
