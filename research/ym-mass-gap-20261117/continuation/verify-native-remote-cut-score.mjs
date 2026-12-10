// node verify-native-remote-cut-score.mjs
// Exact finite reflected conditional expectations; not a Wilson field simulation.
import assert from 'node:assert/strict';
let seed=12100715, checks=0, contrast=0;
const draw=m=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>>13)%m;
const abs=x=>x<0n?-x:x;
const norm=u=>u.reduce((s,v)=>s+v*v,0n);
const sum=(a,f)=>a.reduce((s,x,i)=>s+f(x,i),0n);
for(let k=0;k<220;k++){
 const B=4+draw(8),rows=[];
 for(let b=0;b<B;b++){
  const z=12, weights=[2,3,1,4,2].map(BigInt);
  const marks=weights.map(()=>BigInt(draw(71)-35));
  const vec=weights.map(()=>Array.from({length:3},()=>BigInt(draw(13)-6)));
  const H=sum(marks,(v,i)=>weights[i]*v);
  const D=Array.from({length:3},(_,c)=>sum(weights,(v,i)=>v*vec[i][c]));
  const U=Array.from({length:3},(_,c)=>sum(weights,(v,i)=>v*vec[i][c]*marks[i]));
  const S=U.map((x,c)=>BigInt(z)*x-H*D[c]);
  assert(norm(S)<=2n*(BigInt(z*z)*norm(U)+H*H*norm(D)));checks++;
  const e=sum(weights,(v,i)=>v*norm(vec[i]));
  assert(norm(D)<=BigInt(z)*e);checks++;
  const materialised=Array.from({length:3},(_,c)=>sum(weights,(v,i)=>sum(weights,(w,j)=>v*w*marks[i]*marks[j]*vec[i][c]*vec[j][c])));
  assert.equal(sum(materialised,x=>x),norm(U));checks++;
  rows.push({H,D,U,e,lambda:BigInt(1+draw(18)),upper:marks.reduce((M,x)=>abs(x)>M?abs(x):M,0n)});
 }
 // Orthogonal reflection pairing reduces to exact Cauchy in this comparator
 // with four quadrant variables independent conditional on the common cut.
 const a=sum(rows,o=>o.lambda*o.H**4n), bb=sum(rows,o=>o.lambda*norm(o.D)**2n);
 const ab=sum(rows,o=>o.lambda*o.H**2n*norm(o.D));
 assert(ab*ab<=a*bb);checks++;
 const K=BigInt(240+draw(480)), W=rows.reduce((a,b)=>a>b.upper?a:b.upper,0n);
 const calc=sum(rows,o=>o.lambda*o.H**2n*o.e);
 const low=K*sum(rows,o=>o.lambda*o.H**2n);
 const tail=sum(rows,o=>o.e>K?o.lambda*o.e:0n);
 assert(calc<=low+(12n*W)**2n*tail);checks++;
 if(tail>0n)contrast++;
}
assert(contrast>0);
console.log(JSON.stringify({checks,fixtures:220,nonemptyExceptional:contrast}));
