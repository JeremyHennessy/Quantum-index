import assert from 'node:assert/strict';
let n=0;const ok=v=>{assert.ok(v);n++};
for(const k of [0,1,10,100,1000,100000])for(let i=0;i<=80;i++)for(let j=0;j<=80;j++){
 const u=i*Math.PI/80,x=Math.cos(u),r=Math.sin(u),v=j*Math.PI/80,b=Math.cos(v),A=Math.sin(v);
 const loss=Math.max(0,1-b*x-A*r);
 const rat=Math.sqrt(1+k)*r*Math.exp(-k*loss)/(1+k*A*r);
 ok(rat<3);
 if(A<r/2)ok(loss+1e-12>=r*r/8);
}
for(const d of [.01,.1,.5,1])ok((.25+.75*Math.exp(-d))<=Math.exp(-.4*d));
console.log(n+' scalar-density regime and penalty checks passed');
