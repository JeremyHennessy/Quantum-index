import assert from 'node:assert/strict';
let n=0;const ok=x=>{assert.ok(x);n++};
for(const r of [.04,.06,.1])for(const b of [30,100,1000]){
 const diagonal=(3-2*r)*b-1/(1-r*r)-2*r*r/(1-r*r)**2;
 ok(diagonal>2.5*b);
 ok(diagonal-b/(1-r*r)>b);
}
for(const rho of [.25,.53,.86])for(let k=1;k<=13;k++){
 for(let mask=1;mask<2**k;mask++){
  let x=mask,l=0;while(x){l+=x&1;x>>=1;}
  ok(rho**l<=rho+1e-14);
 }
}
console.log(n+' fixed-cap and tensor contraction checks passed');
