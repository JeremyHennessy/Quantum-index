import assert from "node:assert/strict";
let n=0;const ok=x=>{assert.ok(x);n++;};
for(const a of [.0001,.01,.05,.13,.4,1])
for(const h of [1,2,4,9])
for(const d of [-100,-30,-5,-.01,0,.001,.03,1.3,10,70,102]){
 const q=Math.expm1(a*d/2);
 const deficit=q*q*Math.exp(-2*h*Math.abs(d));
 ok(deficit <= (a/h)**2+1e-14);
}
for(const a of [.001,.02,.13,.35])for(const i of [0,.4,1,12,100])for(const j of [0,.8,4,18,270]){
 const l=Math.exp(-a*i),r=Math.exp(-a*j);
 ok(Math.abs(Math.sqrt(l*r)-l-l*Math.expm1(a*(i-j)/2))<4e-15);
}
console.log(n+" fixed-period anchor and half-power checks");
