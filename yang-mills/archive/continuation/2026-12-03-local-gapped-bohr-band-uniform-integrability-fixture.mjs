import assert from "node:assert/strict";
const m=3, t=1, P=1.4;
function modes(L) {
  return Array.from({length:L},(_,j)=>{
    const k=Math.PI*(j+1)/(L+1);
    return [m-2*t*Math.cos(k),2*Math.sin(k)**2/(L+1)];
  });
}
function positive(L,enumerate=false) {
  const spec=modes(L), map=new Map();
  const Z=spec.reduce((s,[e])=>s*(1+Math.exp(-P*e)),1);
  const E=enumerate && Array.from({length:2**L},(_,a)=>spec.reduce((s,[e],j)=>s+((a>>j)&1)*e,0));
  for(let i=0;i<L;i++) for(let j=i+1;j<L;j++){
    const [e,u]=spec[i], [f,v]=spec[j];
    const pair=u*v/(4*Math.cosh(P*e/2)*Math.cosh(P*f/2));
    if(enumerate) {
      let sum=0;
      for(let a=0;a<E.length;a++) if((a&(1<<i))&&!(a&(1<<j))){
        const b=a^(1<<i)^(1<<j);
        sum+=u*v*Math.exp(-P*(E[a]+E[b])/2)/Z;
      }
      assert.ok(Math.abs(sum-pair)<1e-14);
    }
    const z=f-e;
    map.set(z,(map.get(z)||0)+pair);
  }
  return map;
}
for(let L=2;L<=8;L++) positive(L,true);
const vals=[];
for(const L of [128,256,512]){
  const map=positive(L);
  const inv=[...map].reduce((acc,[z,v])=>acc+v/z**2,0);
  vals.push(inv/L);
}
assert.ok(vals.every(x=>x>0));
assert.ok(Math.max(...vals)/Math.min(...vals)<1.12);
console.log("Occupation-basis cross-check passed for L=2..8; inverse-square sums / L:", vals);
