import assert from "node:assert/strict";
let checks=0;
const eq=(a,b)=>{assert.equal(a,b);checks++};
const ok=x=>{assert.ok(x);checks++};
// Three two-edge paths between the two terminal vertices (K_{2,3}).
// Binary fundamental labels: valence 2 has one invariant, valence 1 or 3 none.
const es=[[0,2],[2,1],[0,3],[3,1],[0,4],[4,1]];
for(let weight=1n;weight<15n;weight++)for(let den=weight+1n;den<=20n;den++){
 const part=new Map();
 let z=0n;
 for(let mask=0;mask<64;mask++){
  let d=Array(5).fill(0), k=0;
  for(let j=0;j<6;j++)if(mask>>j&1){d[es[j][0]]++;d[es[j][1]]++;k++}
  if(d.some(v=>v!==0&&v!==2))continue;
  const w=weight**BigInt(k)*den**BigInt(6-k);
  part.set(mask,w);z+=w;
 }
 eq(z,den**6n+3n*weight**4n*den**2n);
 const hit=[...part].filter(([mask])=>mask&1).reduce((p,[,w])=>p+w,0n);
 eq(hit,2n*weight**4n*den**2n);
 ok(hit*den**4n<=2n*weight**4n*z);
}
// Periodic unit plaquette incidence and absence of short winding in the tested boxes.
for(let L=6;L<=24;L+=2){
 const count=new Map(), enc=(x,y,z,i)=>[x%L,y%L,z%L,i].join(","), es=new Set();
 for(let x=0;x<L;x++)for(let y=0;y<L;y++)for(let z=0;z<L;z++)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
  const u=[x,y,z], v=u.slice(), w=u.slice();v[i]++;w[j]++;
  const face=[enc(...u,i),enc(...u,j),enc(...v,j),enc(...w,i)].sort();
  eq(new Set(face).size,4);
  ok(!es.has(face.join(";")));es.add(face.join(";"));
  for(const e of face)count.set(e,1+(count.get(e)||0));
 }
 eq(count.size,3*L**3);for(const k of count.values())eq(k,4);
}
console.log(checks+" exact Gauss toy-trace and periodic plaquette incidence assertions");
