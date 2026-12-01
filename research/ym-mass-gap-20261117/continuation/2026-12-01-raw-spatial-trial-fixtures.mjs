// Exact selected-link counting; analytic free UV coefficient.
import assert from 'node:assert/strict';
let faces=0,pairs=0;
for(const L of [4,6,8,10]){
 const active=(x,y,z)=>(y+z)%2===0, id=(x,y,z)=>[x,(y+L)%L,z].join(',');
 const weights=new Map();
 for(let x=0;x<L;x++)for(let y=0;y<L;y++)for(let z=0;z<L;z++){
  const u=(y+1)%L;assert.notEqual(active(x,y,z),active(x,u,z));
  const k=id(x,y,z),q=((x+7*y+11*z)%15)-7;weights.set(k,q);faces++;
 }
 let S=0,P=0,D=0;
 for(let x=0;x<L;x++)for(let y=0;y<L;y++)for(let z=0;z<L;z++)if(active(x,y,z)){
  const a=weights.get(id(x,y,z)),b=weights.get(id(x,y-1,z));S+=a*a+b*b;P+=(a+b)**2;D+=(a-b)**2;pairs++;
 }
 assert.equal(P,2*S-D);
}
const radial=1/5-3/4*(1-7*Math.exp(-2)), coefficient=2*radial/(15*Math.PI*Math.PI);
assert.ok(coefficient>0.002&&coefficient<0.003);
console.log(JSON.stringify({faces,pairs,freeCoefficientPerL2:coefficient}));
