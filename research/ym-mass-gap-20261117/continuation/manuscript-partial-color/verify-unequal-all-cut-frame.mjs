import assert from 'node:assert/strict';
const comb=(xs,k)=>k===0?[[]]:xs.flatMap((x,j)=>comb(xs.slice(j+1),k-1).map(t=>[x,...t]));
const V=[0,1,2,3,4,5],edges=comb(V,2),trip=comb(V,3).filter(t=>t.includes(0));
const mask=x=>x.reduce((m,i)=>m|(1<<i),0),em=edges.map(mask),tm=trip.map(mask);
const ix=xs=>em.indexOf(mask(xs));
function pm(xs){if(!xs.length)return [[]];return xs.slice(1).flatMap(y=>pm(xs.filter(z=>z!==xs[0]&&z!==y)).map(m=>[ix([xs[0],y]),...m]));}
const match=pm(V);
assert.deepEqual([em.length,tm.length,match.length],[15,10,15]);
const ne=(a,b)=>(em[a]&em[b])!==0&&a!==b;
for(const [i,m] of match.entries()){
 assert.equal(edges.filter((_,j)=>m.includes(j)).length,3);
 for(const [j,n] of match.entries())if(i!==j)for(const a of comb(m,2))for(const b of comb(n,2))assert(a.some(e=>b.some(f=>ne(e,f))));
}
for(let e=0;e<15;e++){
 assert.equal(match.filter(m=>m.includes(e)).length,3);
 assert.equal(em.filter((_,f)=>ne(e,f)).length,8);
 for(const m of match.filter(m=>!m.includes(e)))assert(comb(m,2).every(p=>p.some(f=>ne(e,f))));
}
for(const [i,a] of tm.entries())for(const b of tm.slice(i+1)){
 const intersection=(a&b).toString(2).replaceAll("0","").length;
 assert([1,2].includes(intersection));
}
let masks=0;
for(let b=0;b<(1<<15);b++){
 const twice=Array(15).fill(0);
 for(const m of match){
  const s=m.filter(e=>b&(1<<e));
  if(s.length<2)continue;
  assert(s.length>=2);
  for(const e of s)twice[e]++;
 }
 assert(twice.every((v,e)=>v<=((b&(1<<e))?3:0)));
 masks++;
}
function cg(a,b){return Array.from({length:Math.min(a,b)+1},(_,i)=>Math.abs(a-b)+2*i)}
function counts(ls){let m=new Map([[0,1]]);for(const n of ls){const p=new Map();for(const [j,v] of m)for(const k of cg(j,n))p.set(k,(p.get(k)??0)+v);m=p;}return m;}
function wCount(ls){let m=new Map([[0,1]]);for(const n of ls){const p=new Map();for(const [j,v] of m)for(let k=-n;k<=n;k+=2)p.set(j+k,(p.get(j+k)??0)+v);m=p;}return m;}
let traces=0;
for(let seed=0;seed<512;seed++){
 const ls=V.map(j=>(37*seed*(j+1)+((seed>>(j%5))^j)*7+j*j+seed*seed)%12);
 for(const set of [...edges,...trip]){
  const inc=set.map(j=>ls[j]),out=V.filter(j=>!set.includes(j)).map(j=>ls[j]);
  const m1=counts(inc),m2=counts(out),w1=wCount(inc),w2=wCount(out);
  for(let K=0;K<=6;K++){
   const rank=[...m1].reduce((s,[j,c])=>s+(j<=K?c*(m2.get(j)??0):0),0);
   let ref=0;for(let j=0;j<=K;j++)ref+=((w1.get(j)??0)-(w1.get(j+2)??0))*((w2.get(j)??0)-(w2.get(j+2)??0));
   assert.equal(rank,ref);traces++;
  }
 }
}
let tables=0;
for(let K=0;K<=64;K++)for(let offset=-K-3;offset<=K+3;offset++){
 const l=50*(K+2)**2+K-1,n=Math.max(l+offset,l),q=(K+2)**2;
 for(const parity of [0,1]){
  let e=0;for(let j=parity;j<=K;j+=2)e+=j+1;
  assert(4*e<=q);
 }
 assert(100*q<=2*(n+1-K));tables++;
}
console.log({projector_occupancy_patterns:masks,independent_dimension_checks:traces,cutoff_checks:tables});
