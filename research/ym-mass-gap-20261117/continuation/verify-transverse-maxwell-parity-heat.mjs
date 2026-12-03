import assert from 'node:assert/strict';
function compute(L,rho){
 let logZ=0,logR=0;
 for(let i=-L/2;i<L/2;i++)for(let j=-L/2;j<L/2;j++)for(let k=-L/2;k<L/2;k++){
  if(!i&&!j&&!k)continue;
  const lam=4*[i,j,k].reduce((s,x)=>s+Math.sin(Math.PI*x/L)**2,0);
  const q=Math.exp(-rho*L*Math.acosh(1+lam/2));
  logZ-=2*Math.log1p(-q);
  if((i+j+k)&1)logR+=2*(Math.log1p(-q)-Math.log1p(q));
 }
 return {logZ,odd:-Math.expm1(logR)/2};
}
let points=0; const table=[];
for(const L of [8,16,32,64])for(const rho of [.5,1,2]){
 const x=compute(L,rho);
 const one=Math.exp(-rho*L*Math.acosh(1+2*Math.sin(Math.PI/L)**2)-x.logZ);
 assert.ok(x.odd>=one&&x.odd<.5);
 table.push([L,rho,x.odd]);points++;
}
console.log(JSON.stringify({points,table}));