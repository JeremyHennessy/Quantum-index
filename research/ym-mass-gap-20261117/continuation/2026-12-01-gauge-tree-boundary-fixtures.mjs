// Exact tree count/connectivity, scalar overlap extremizer, stable buffer logarithms.
import assert from 'node:assert/strict';
for(const L of [2,3,4,6,8]){
 const V=L**3, seen=new Set([0]), tree=[];
 for(let z=0;z<L;z++)for(let y=0;y<L;y++)for(let x=0;x<L;x++){
  const q=x+L*y+L*L*z;
  if(x>0)tree.push([q-1,q]);else if(y>0)tree.push([q-L,q]);else if(z>0)tree.push([q-L*L,q]);
 }
 for(const [a,b] of tree){assert.ok(seen.has(a));assert.ok(!seen.has(b));seen.add(b);}
 assert.equal(tree.length,V-1);assert.equal(seen.size,V);assert.equal(3*V-tree.length,2*V+1);
}
for(const a of [1,2,3])for(const ratio of [2,8,100]){
 const b=ratio*a,p=b/(a+b),M=p*a+(1-p)*b,S=p*a*a+(1-p)*b*b;
 assert.ok(Math.abs(1-M*M/S-((b-a)/(b+a))**2)<1e-14);
}
const x=2.5*129;
// For x this large log(-log tanh x)=log 2−2x to beyond the shown precision.
const neededLog10=(Math.log(Math.log(x/Math.atanh(.5)))-Math.log(2)+2*x)/Math.log(10);
assert.ok(neededLog10>280&&neededLog10<282);
console.log(JSON.stringify({treeSizes:5,sharpScalarFixtures:9,neededLog10}));
