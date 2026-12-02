import assert from 'node:assert/strict';
let k=0;const ok=x=>{assert.ok(x);k++};
for(const a of [.0001,.001,.02,.5])for(const eps of [1e-12,1e-6,.04])for(const E of [0,.001,.04,1,10,1000]){
 const l=Math.exp(-a*E),den=-Math.expm1(-a*E)+eps;
 ok(1/(E+eps/a)<=a/den*(1+1e-13));
 for(let m=1;m<=10;m++)ok(-Math.expm1(-a*E*m)<=m*(-Math.expm1(-a*E))+1e-12);
 const b=Math.sqrt(den)*.7;
 ok(b*b/den<=.49+1e-14);
}
console.log(k+' stationary energy and inverse-weight checks passed');
