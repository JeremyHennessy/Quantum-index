import assert from 'node:assert/strict';
const edges=[[0,1],[1,2],[3,4],[4,5],[0,3],[1,4],[2,5]];
const masks=edges.map(([a,b])=>(1<<a)|(1<<b));
const bits=x=>x.toString(2).replace(/0/g,'').length;
const degree=new Array(7).fill(0);let walks=0,hessian=0;
function pass(depth,mask){
 if(mask===0){assert.equal(depth%2,0);degree[depth]++;}
 if(depth===6)return;
 for(const v of masks){const m=mask^v;assert.equal(bits(m)%2,0);walks++;pass(depth+1,m);}
}
pass(0,0);assert.equal(degree[1],0);assert.equal(degree[2],edges.length);assert.equal(degree[3],0);
for(const β of [1,1.1,2,3,5,11,35,61,100,512]){
 const κ=1/(1+1.5/β),cap=(1+κ*κ)/(1-κ*κ);
 assert(cap<=3*β);
 for(let j=0;j<20;j++){
  const λ=(j/20)*κ*κ,t=.0002/β,s=β*t;
  const tr=(1+λ)*Math.cosh(s),top=(tr+Math.sqrt(tr*tr-4*λ))/2;
  const approx=2*Math.log(top)/t**2,actual=β*β*(1+λ)/(1-λ);
  assert(Math.abs(approx/actual-1)<1e-4);hessian++;
 }
}
console.log({interfaceParityWalks:walks,finiteHessianChecks:hessian,evenCloseCounts:degree});
