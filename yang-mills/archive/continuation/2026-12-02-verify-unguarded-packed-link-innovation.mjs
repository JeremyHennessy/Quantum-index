import assert from "node:assert/strict";
function ratio(u) {let a=1,b=.5,t=1;for(let j=1;j<300;j++){t*=u*u/(4*j*(j+1));a+=t;b+=t/(j+2);if(t<1e-16*a)break;}return .5*b/a;}
let checks=0;
for(const beta of [.2,1,2,8,30,80]){
 let prev=1/4;
 for(let i=1;i<=256;i++){const x=6*beta*i/256,y=ratio(x);assert.ok(y<=prev+1e-14 && y>0);prev=y;checks++;}
}
for(const delta of [.3,.12,.03,.005,.0005]){
 const lambda=1-delta;
 const prim=t=>t===0?0:t*Math.log(t);
 for(let i=0;i<=100;i++){
  const s=i/100,t=Math.min(1,s/lambda);
  const w=1-s,v=1-t;
  const z=(prim(w+delta)-prim(v+delta))-(prim(w)-prim(v));
  assert.ok(z>=-1e-14&&z<=3.5*delta+1e-14);checks++;
 }
}
console.log(checks+" Bessel ratio monotonicity and radial integration bounds");
