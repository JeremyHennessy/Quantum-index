import assert from "node:assert/strict";
let n=0;
const id=(L,x,y,z,i)=>((((z%L)*L+y%L)*L+x%L)*3+i);
for(const L of [8,16,24,32]){
 const selected=new Set();
 for(let z=0;z<L;z++)for(let y=0;y<L;y+=2)for(let x=0;x<L;x++)selected.add(id(L,x,y,z,0));
 assert.equal(selected.size,L**3/2);
 for(let z=0;z<L;z++)for(let y=0;y<L;y+=2)for(let x=0;x<L;x++){
  const p=[id(L,x,y,z,0),id(L,x+1,y,z,1),id(L,x,y+1,z,0),id(L,x,y,z,1)];
  assert.equal(p.filter(e=>selected.has(e)).length,1);
  assert(selected.has(p[0]));
  ++n;
 }
}
const abs=x=>x<0n?-x:x, I=n=>[...Array(n).keys()];
for(let k=1;k<=8;k++){
 const N=2**k, once=I(N);
 for(const [a,b] of [[11n,2n],[5n,1n],[3n,2n]]){
  const omega=once.map(x=>Array.from({length:k},(_,j)=>x>>j&1?b:a).reduce((p,v)=>p*v,1n));
  const z=omega.reduce((s,x)=>s+x*x,0n), s=omega.reduce((s,x)=>s+x,0n);
  assert.equal(s*s,(a+b)**BigInt(2*k));
  assert.equal(z,(a*a+b*b)**BigInt(k));
  const cap=(2n*a*b), denom=a*a+b*b;
  for(const g of once){
   const m=Array.from({length:k},(_,j)=>g>>j&1).reduce((s,v)=>s+v,0);
   const expected=z*cap**BigInt(m)/denom**BigInt(m);
   const sum=once.reduce((z,x)=>z+omega[x]*omega[x^g],0n);
   assert.equal(sum,expected);
   // Conditional sign-pattern pairing for a genuinely signed, endpoint-dependent mark.
   const sig=(x,y)=>(x+2*y+3*(x^y))%5-2;
   const K=(x,y)=>omega[x]*omega[y];
   const M=(x,y)=>BigInt(sig(x,y))*K(x,y);
   let d=0n;for(const x of once)for(const y of once)d+=M(x,y)*M(x^g,y);
   assert(abs(d)<=4n*z*sum);
   ++n;
  }
  // Whole projected HS norm and quadrant discard with bounded marked envelope.
  let total=0n, left=0n,right=0n,both=0n;
  const Mf=(x,y)=>BigInt((x+2*y+3*(x^y))%5-2)*omega[x]*omega[y];
  for(const x of once)for(const y of once){const e=Mf(x,y);total+=e*e;both+=e;}
  for(const y of once){const w=once.reduce((s,x)=>s+Mf(x,y),0n);left+=w*w}
  for(const x of once){const w=once.reduce((s,y)=>s+Mf(x,y),0n);right+=w*w}
  assert(left<=4n*z*s*s&&right<=4n*z*s*s);
  assert((left+right)*BigInt(N)-both*both>=0n);
  assert((left+right)*BigInt(N)-both*both<=total*BigInt(N*N));
  ++n;
 }
}
console.log(JSON.stringify({checks:n}));
