import assert from 'node:assert/strict';
const cell=(eps,y)=>100*eps+y;
function add(p,e,y,c){if(!c)return;const k=cell(e,y);const z=(p.get(k)??0n)+c;if(z)p.set(k,z);else p.delete(k);}
function terms(p){return [...p].map(([k,c])=>[Math.floor(k/100),k%100,c]);}
function act(p,base=false){
 const z=new Map;
 for(const [e,k,c] of terms(p)){
  const d=BigInt(k);
  if(k>0)add(z,e,k-1,c*d*(2n*d+1n));
  add(z,e,k,c*(-4n*d-3n));add(z,e,k+1,2n*c);
  if(!base){
    add(z,e+1,k,-c*d*(d+2n));add(z,e+1,k+1,c*(2n*d+3n));add(z,e+1,k+2,-c);
  }
 }
 return z;
}
const unit=new Map([[0,1n]]), a=act(unit),b=act(a);
const err=new Map([[1,8n]]);
for (const [p,e0,c0] of [[a,0,-4n],[unit,0,-12n],[b,1,-1n],[a,1,-4n],[unit,1,3n]])
 for(const [e,y,c] of terms(p))add(err,e+e0,y,c0*c);
assert.ok(terms(err).every(([e])=>e>=2));
assert.ok(terms(err).some(([e])=>e===2));
let p=unit;
for(let j=0;j<=36;j++){
 assert.equal(p.get(j),2n**BigInt(j));
 assert.ok(terms(p).every(([e,k])=>e===0&&k<=j));
 p=act(p,true);
}
console.log(JSON.stringify({secondOrderResidualTerms:err.size,triangularOrders:37}));