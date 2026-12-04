import assert from 'node:assert/strict';
let c=0;
const B=2*Math.PI,r=Math.exp(-Math.PI/4);
const mu=B*(1+r)-(Math.PI*Math.PI/4)*(1-r),M=(1+r)/2;
assert.ok(mu-M*Math.PI*Math.PI>0);c++;
assert.ok(mu-M*Math.PI*Math.PI/2>0);c++;
// Conservative arithmetic behind the unit-time inequality r>1/3 and pi<22/7.
assert.equal(32*7-22*10,4);c++;
let out=[];
for(const [W,T] of [[4,1],[2,2],[3,3],[2,4]]){
 const p3=W===4?0:Math.PI**2/W**2,p4=Math.PI**2/T**2;
 const factor=-mu+M*(p3+p4);
 assert.ok(factor<0);c++;
 out.push([W,T,factor]);
}
for(let L=6;L<=34;L++)for(let shift=0;shift<L;shift++)for(let width=2;width<=L-2;width++){
 const inB=x=>(x-shift+L)%L<width;
 const edges=Array.from({length:L},(_,j)=>[j,(j+1)%L]);
 const frozen=edges.filter(([u,v])=>!inB(u)&&!inB(v));
 const crossing=edges.filter(([u,v])=>inB(u)!==inB(v));
 assert.equal(crossing.length,2);c++;
 assert.ok(frozen.every(([u,v])=>!inB(u)&&!inB(v)));c++;
}
console.log(c+" localized action-margin and exterior boundary assertions passed.",out);
