import assert from "node:assert/strict";
const Sq=x=>x*x;
let checks=0;
for(let b=-3;b<=3;b++)for(let d=-3;d<=3;d++){
 for(const k of [[1,2,3,4],[-3,2,0,1],[1,1,-1,2],[4,-2,-1,0]]){
  const r=k.map(Sq),sum=r.reduce((s,x)=>s+x,0);
  const H=k.map((v,i)=>k.map((w,j)=>{
    if(i!==j)return v*w*(-b*(r[i]+r[j])-d/2*(sum-r[i]-r[j]));
    const other=r.filter((_,j)=>i!==j);
    return b*r[i]*(sum-r[i])+b*other.map(Sq).reduce((s,x)=>s+x,0)+d*(other[0]*other[1]+other[0]*other[2]+other[1]*other[2]);
  }));
  for(let i=0;i<4;i++){
   assert.equal(H[i].reduce((s,v,j)=>s+v*k[j],0),0);
   if(d===2*b){for(let j=0;j<4;j++){assert.equal(H[i][j]+0,b*sum*((i===j?sum:0)-k[i]*k[j])+0);checks++;}}
   checks++;
  }
 }
}
const z=3+2*Math.sqrt(2),L0=4,L1=2-z-1/z;
assert.ok(Math.abs(L0+L1)<1e-14);
assert.ok(Math.abs(-(L0*L0+L1*L1)+32)<1e-12);checks+=2;
console.log(checks+" homogeneous gauge constraint, drift and lattice-null checks");
