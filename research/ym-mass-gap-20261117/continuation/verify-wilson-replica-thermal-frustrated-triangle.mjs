import assert from 'node:assert/strict';
let exact=0, numeric=0;
const eq=(x,y)=>{assert.equal(x,y);exact++};
const ok=x=>{assert.ok(x);exact++};
const add=(x,d,n,L)=>x.map((z,i)=>(z+(i===d?n:0)+L)%L);
const id=(x,d)=>x.join(':')+'/'+d;
const face=(x,i,j,L)=>[id(x,i),id(add(x,i,1,L),j),id(add(x,j,1,L),i),id(x,j)];
for(const L of [5,6,7,8,9]){
 for(const x of [[0,0,0,0],[L-1,L-1,L-1,L-1],[1,L-1,L-2,0]]){
  const active=[[x,0],[add(x,0,1,L),1],[add(x,1,1,L),0]];
  const A=new Set(active.map(e=>id(...e)));
  const candidates=new Map;
  for(const [y,h] of active) for(let d=0;d<4;d++) if(d!==h) for(const z of [y,add(y,d,-1,L)]){
    const i=Math.min(h,d),j=Math.max(h,d);
    candidates.set(z.join(':')+'/'+i+j,face(z,i,j,L));
  }
  const both=[...candidates.values()].filter(f=>f.filter(e=>A.has(e)).length>=2);
  eq(both.length,1);eq(both[0].filter(e=>A.has(e)).length,3);
  const priv=new Set();
  for(const [y,h] of active){
    const f=face(y,h,2,L), t=id(add(y,2,1,L),h);
    eq(f.filter(e=>A.has(e)).length,1);ok(f.includes(t));ok(!A.has(t));priv.add(t);
  }
  eq(priv.size,3);
  for(const [y,h] of active) eq(face(y,h,2,L).filter(e=>priv.has(e)).length,1);
 }
}
const cube=Array.from({length:8},(_,j)=>[0,1,2].map(i=>j&(1<<i)?1:-1));
for(let w=1n;w<=128n;w++)for(let v=w+1n;v<=w+64n;v++){
 const weight=s=>Math.abs(s.reduce((a,b)=>a+b,0))===3?w:v;
 const denom=cube.reduce((a,s)=>a+weight(s),0n);
 eq(denom,2n*w+6n*v);
 for(let i=0;i<3;i++){
  eq(cube.reduce((a,s)=>a+weight(s)*BigInt(s[i]),0n),0n);
  for(let j=i+1;j<3;j++)
   eq(cube.reduce((a,s)=>a+weight(s)*BigInt(s[i]*s[j]),0n),2n*(w-v));
 }
}
for(const beta of [10,100,1e3,1e4,1e6,1e8]) for(const d of [.1,.3,.6,1]) {
 const h=d/Math.sqrt(beta), gap=8*beta*Math.cos(h)*Math.sin(h)**2;
 assert.ok(Math.abs(gap-2*beta*(Math.cos(h)-Math.cos(3*h)))<1e-6);
 const w=Math.exp(-gap), E=(w-1)/(w+3);
 assert.ok(E<0&&E>=-1/3);
 if(beta===1e8) assert.ok(Math.abs(E-Math.expm1(-8*d*d)/(Math.exp(-8*d*d)+3))<1e-8);
 numeric++;
}
console.log(exact+' exact geometry/weight checks; '+numeric+' numerical scaling probes');
