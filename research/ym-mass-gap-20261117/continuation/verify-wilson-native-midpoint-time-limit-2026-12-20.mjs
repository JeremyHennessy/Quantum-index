import assert from 'node:assert/strict';
let checks=0;
const ok=x=>{assert.ok(x);++checks;};
for(let n=0;n<=6;n++){
 const d=7n, vals=[0n,1n,2n,4n,6n,7n];
 const rec=a=>{
   if(a.length<n){for(const k of vals)rec([...a,k]);return;}
   const p=a.reduce((u,k)=>u*k,1n);
   const one=a.reduce((u,k,i)=>u+(d-k)*a.reduce((w,l,j)=>i===j?w:w*l,1n),0n);
   // Independent counting recurrence: mutually exclusive 0 or 1 failure.
   let z=1n,o=0n;
   for(const k of a){o=o*k+z*(d-k);z=z*k;}
   ok(z===p);ok(o===one);ok(one>=0n&&one<=d**BigInt(n)-p);
 };
 rec([]);
}
// Exact algebra of the vacuum equation, common denominator d².
for(let d=2n;d<30n;d++)for(let l=1n;l<=d;l++)for(let w=1n;w<=d;w++){
 const native=d*d-l*w;
 const usingBottom=(d-l)*d+l*(d-w);
 ok(native===usingBottom);
}
console.log(checks+' exact checks');
