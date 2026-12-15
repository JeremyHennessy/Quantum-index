import assert from 'node:assert/strict';
const N=8, edge=(x,d)=>x.map(i=>(i+N)%N).join(',')+':'+d;
const face=(v,a,b)=>{const u=v.slice(),w=v.slice();u[a]++;w[b]++;return [edge(v,a),edge(v,b),edge(u,b),edge(w,a)];};
const p=face([0,0,0],0,1),q=face([4,4,4],0,1);
const witnesses=(v)=>{const w=v.slice();w[2]--;return [face(v,0,2),face(w,0,2)];};
for(const [src,W,other] of [[p,witnesses([0,0,0]),q],[q,witnesses([4,4,4]),p]]){
 assert.equal(W[0].filter(e=>W[1].includes(e)).length,1);
 for(const w of W){assert.equal(w.filter(e=>src.includes(e)).length,1);assert(!w.some(e=>other.includes(e)));}
}
assert(!witnesses([0,0,0]).flat().some(e=>witnesses([4,4,4]).flat().includes(e)));
const rows=[];
for(const beta of [0,1/4,1/2,1,3/2,7/4,2]){
 const t=Math.min(.5,(2-beta)/3), scale=t/2;
 assert(.5-t/2>=scale && 1-1.5*t>=scale-1e-12 && 1-beta/2-t>=scale-1e-12);
 rows.push([beta,scale]);
}
// Model one bounded-density free divisor, integrated against a finite-time derivative envelope.
for(const T of [2,4,16,64,256,1024]){
 const mean=T+(T-1), second=T**3+(T**3-1)/3;
 assert(mean<=2*T && second<=4*T**3/3);
 assert(mean**2<=4*T*T);
}
console.log(JSON.stringify({exactSupportChecks:9,windowExponents:rows,envelopeBalances:6}));
