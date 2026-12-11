import assert from 'node:assert/strict';

const z=(r=0n,i=0n)=>[r,i], add=([a,b],[c,d])=>z(a+c,b+d);
const mul=([a,b],[c,d])=>z(a*c-b*d,a*d+b*c);
const conjugate=([a,b])=>z(a,-b);
const id=(k)=>Array.from({length:3},(_,i)=>Array.from({length:3},(_,j)=>z(i===j?k:0n)));
const adj=(a)=>a.map((row,i)=>row.map((_,j)=>conjugate(a[j][i])));
const plus=(a,b)=>a.map((row,i)=>row.map((x,j)=>add(x,b[i][j])));
const mult=(a,b)=>a.map(row=>b[0].map((_,j)=>row.map((x,k)=>mul(x,b[k][j])).reduce(add,z())));
const scale=(a,k)=>a.map(row=>row.map(([r,i])=>z(k*r,k*i)));
const rt=a=>a.reduce((s,row,i)=>s+row[i][0],0n);
const D=5n, N=2n*D;
function su3(i,j,a,b) {
  const out=id(D);
  out[i][i]=a; out[i][j]=b;
  out[j][i]=conjugate(mul(z(-1n),b)); out[j][j]=conjugate(a);
  return out;
}
const us=[];
for(const [i,j] of [[0,1],[1,2],[0,2]]) {
  for(const [a,b] of [[z(3n,4n),z()],[z(3n),z(4n)],[z(3n),z(0n,4n)],[z(0n,3n),z(4n)]])
    us.push(su3(i,j,a,b));
}
let nonscalar=0, noncommute=0, sign=0;
for(const U of us) {
  assert.deepEqual(mult(adj(U),U),id(D*D));
  const mean=plus(U,adj(U)); // denominator 2D
  const delta=plus(id(N),scale(mean,-1n));
  const v=plus(U,id(-D));
  assert.deepEqual(scale(delta,D),mult(adj(v),v));
  nonscalar+=!mean.every((r,i)=>r.every(([x,y],j)=>x===(i===j?mean[0][0][0]:0n)&&y===0n));
  for(const V of us) {
    if(JSON.stringify(mult(U,V),(_,v)=>typeof v==='bigint'?String(v):v)!==
       JSON.stringify(mult(V,U),(_,v)=>typeof v==='bigint'?String(v):v)) noncommute++;
    for(const W of us) for(const X of [us[2],us[4],us[8]]) {
      let sum=0n;
      for(const u of [U,adj(U)]) for(const v of [V,adj(V)])
        sum+=rt(mult(mult(mult(W,u),X),v));
      const soft=rt(mult(mult(mult(W,mean),X),plus(V,adj(V))));
      assert.equal(soft,sum);
      const base=N*N*rt(mult(W,X));
      // Frobenius norm squared gives an exact upper bound on the squared
      // operator norm of U-I.  Use exact numerators for the additive budget.
      const def=u=>rt(mult(adj(plus(u,id(-D))),plus(u,id(-D))));
      assert.ok(base-soft<=6n*D*D*(def(U)+def(V)));
      sign++;
    }
  }
}
assert.ok(nonscalar>0&&noncommute>0);

const dim=(p,q)=>BigInt(p+1)*BigInt(q+1)*BigInt(p+q+2)/2n;
const cas=(p,q)=>p*p+q*q+p*q+3*(p+q); // a fixed common scaling of SU(3) Casimir
const rank=R=>{
  let d=0n;
  for(let p=0;p<=R;p++) for(let q=0;q<=R;q++) if(cas(p,q)<=R*R) d+=dim(p,q)**2n;
  return d;
};
let ranks=0;
for(const R of [0,1,2,3,4,6,9,12,16,20,28,36,48,64,80,96,112,128]) {
  const d=rank(R), h=rank(Math.floor(R/2));
  assert.equal(d>=h,true);
  assert.ok(d<=BigInt(R+1)**8n);
  if(R>=16) assert.ok(d*16n**2n*8n**6n>=BigInt(R)**8n);
  ranks++;
}
assert.equal(rank(0),1n);
assert.equal(rank(2),19n);
assert.equal(rank(3),83n);
assert.equal(rank(64),781711129718n);
assert.equal(rank(128),201326286614711n);
assert.ok(rank(128)<265n*rank(64)&&rank(128)>245n*rank(64));
console.log({sign,nonscalar,noncommute,ranks});
