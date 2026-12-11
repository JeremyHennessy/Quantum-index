import assert from 'node:assert/strict';
const gcd=(n,d)=>d?gcd(d,n%d):(n<0n?-n:n);
const Q=(n,d=1)=>{n=BigInt(n);d=BigInt(d);if(!d)throw Error('zero');if(d<0){n=-n;d=-d;}const g=gcd(n,d);return[n/g,d/g];};
const add=([a,b],[c,d])=>Q(a*d+b*c,b*d), neg=([a,b])=>[-a,b], sub=(a,b)=>add(a,neg(b)), mul=([a,b],[c,d])=>Q(a*c,b*d),div=(a,[n,d])=>mul(a,Q(d,n)), S=(...xs)=>xs.reduce(add,Q(0));
function bessel(v,k){let q=Q(1);for(let m=1;m<=k;m++)q=mul(q,Q(-(4*v*v-(2*m-1)**2),8*m));return q;}
function product(x,y){return Array.from({length:4},(_,k)=>S(...Array.from({length:k+1},(_,i)=>mul(x[i],y[k-i]))));}
function log3(x){const y=[Q(0),...x.slice(1)],y2=product(y,y),y3=product(y2,y);return y.map((t,i)=>S(t,mul(Q(-1,2),y2[i]),mul(Q(1,3),y3[i])));}
const base=log3(Array.from({length:4},(_,k)=>bessel(1,k))),energy=j=>Q(j*(j+2),2);
const kinetic=j=>log3(Array.from({length:4},(_,k)=>bessel(j+1,k))).map((t,i)=>sub(base[i],t));
const tau=kinetic(1).map(t=>mul(Q(2,3),t));
assert.deepEqual(tau,[Q(0),Q(1),Q(1,2),Q(1,8)]);
for(let j=0;j<=48;j++){const k=kinetic(j),e=energy(j);assert.deepEqual(k.slice(1,3),[e,mul(Q(1,2),e)]);
assert.deepEqual(sub(k[3],mul(e,tau[3])),mul(Q(1,12),mul(e,sub(Q(3),mul(Q(2),e)))));}
const h=[[[0,Q(1)]],[[0,Q(1,4)],[1,Q(3,4)]],[[0,Q(1,16)],[1,Q(6,16)],[2,Q(9,16)]],[[0,Q(1,4)],[3,Q(3,4)]],[[0,Q(1)],[4,Q(1)]]];
let paths=0;const w=h.map((rows,t)=>rows.reduce((acc,[raised,sq])=>{
const d=6-3*t+4*raised;if(!d)return acc;
const x=kinetic(1).map((val,i)=>S(mul(Q(4-2*t),val),mul(Q(raised),kinetic(2)[i])));
assert.deepEqual(x[1],Q(d));assert.deepEqual(x[2],Q(d,2));
assert.deepEqual(sub(x[3],mul(Q(d),tau[3])),Q(-5*raised,3));
const raw=S(Q(d,12),div(Q(1,4),x[1]),neg(div(x[3],mul(x[1],x[1]))));
const inTau=sub(raw,div(sub(mul(tau[2],tau[2]),tau[3]),x[1]));
assert.deepEqual(inTau,add(Q(d,12),Q(5*raised,3*d*d)));paths++;
return acc.map((v,i)=>add(v,mul(div(sq,Q(4)),i===0?Q(1,d):inTau)));},[Q(0),Q(0)]));
assert.deepEqual(w.map(v=>v[1]),[Q(1,8),Q(103,784),Q(291,2048),Q(59,432),Q(1,10)]);
const stripCounts=[2,-2,0,-2,2],contrast=index=>S(...w.map((v,t)=>mul(Q(stripCounts[t]),v[index])));
assert.deepEqual(contrast(0),Q(-19,420));
assert.deepEqual(mul(Q(-1,4),contrast(0)),Q(19,1680));
assert.deepEqual(contrast(1),Q(-2273,26460));
for(const d of [3,6])for(const v of [Q(1,d),Q(d,12)])assert.deepEqual(add(v,neg(v)),Q(0));
console.log({bessel_labels:49,virtual_channels:paths,ordinary_coefficient:'19/1680',calibrated_coefficient:'-2273/26460'});
