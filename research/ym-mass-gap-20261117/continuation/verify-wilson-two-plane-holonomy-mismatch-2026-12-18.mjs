import assert from 'node:assert/strict';
// Signed coordinate quaternions; the four coordinates are checks in exact integer arithmetic.
const one=[1,0,0,0], i=[0,1,0,0], j=[0,0,1,0], k=[0,0,0,1];
const inv=([a,b,c,d])=>[a,-b,-c,-d];
const mat=([a,b,c,d])=>[[a,-b,-c,-d],[b,a,-d,c],[c,d,a,-b],[d,-c,b,a]];
const mul=(s,q)=>mat(s).map(row=>row.reduce((v,t,l)=>v+t*q[l],0));
const neg=q=>q.map(v=>-v);
const Q=[one,i,j,k,...[one,i,j,k].map(neg)];let checks=0;
const R=(a,b,q)=>mul(mul(a,q),inv(b));
for(const a of Q)for(const b of Q)for(const c of Q)for(const d of Q)for(const q of Q){
 assert.deepEqual(R(a,b,R(c,d,q)),R(mul(a,c),mul(b,d),q));checks++;
}
// Independently check exact geometry through the scalar three-term quaternion trace formula.
for(const a of Q)for(const b of Q)for(const f of Q)for(const q of Q){
 const t=mul(mul(mul(a,f),inv(b)),inv(q))[0];const y=R(a,b,f);
 assert.equal(2-2*t,q.reduce((s,v,l)=>s+(v-y[l])**2,0));checks++;
}
assert.deepEqual(mul(i,j),k);assert.deepEqual(mul(i,i),neg(one));checks+=2;
// q=(1+i+j+k)/2 cycles i -> j -> k -> i, so its inverse sends j to i.
const qi=inv([1,1,1,1]);
assert.deepEqual(mul(mul(qi,j),inv(qi)),[0,4,0,0]);checks++;
// Mixed product boundary distance is exactly pi/2 for every conjugating q;
// doubling the orthogonality algebra also checks integer test vectors not restricted to Q.
for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++)for(let c=-3;c<=3;c++)for(let d=-3;d<=3;d++){
 const q=[a,b,c,d];assert.equal(mul(mul(k,q),inv(q))[0],0);checks++;
}
console.log(checks+' exact quaternion assertions passed');
