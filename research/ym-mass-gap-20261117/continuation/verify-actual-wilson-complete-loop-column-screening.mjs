import assert from "node:assert/strict";
const X=[1,0,0],Y=[0,1,0],Z=[0,0,1],O=[0,0,0];
const a=(u,v)=>u.map((x,i)=>x+v[i]);const m=(u,k)=>u.map(x=>x*k);
const E=(u,v)=>JSON.stringify([u,v].sort((x,y)=>x.join(",").localeCompare(y.join(","))));
const face=(o,u,v)=>[E(o,a(o,u)),E(o,a(o,v)),E(a(o,u),a(a(o,u),v)),E(a(o,v),a(a(o,v),u))];
let total=0;
for(const o of [[0,0,0],[2,5,-4],[-3,-4,6]]){
 const active=new Set(),ref=[];
 for(const e of [Y,m(Y,-1),Z,m(Z,-1)]){
  const r=a(o,e),r1=a(r,X),p1=a(o,X);
  for(const l of [E(o,r),E(r,r1),E(r1,p1)])active.add(l);
  ref.push(face(r,X,e),face(o,e,m(X,-1)),face(p1,e,X));
 }
 assert.equal(active.size,12);total++;
 const single=new Set(),distinct=new Set();
 for(const edges of ref){
  assert.equal(edges.filter(x=>active.has(x)).length,1);total++;
  single.add(edges.find(x=>active.has(x)));distinct.add(edges.toSorted().join("|"));
 }
 assert.equal(single.size,12);assert.equal(distinct.size,12);total+=2;
 for(const e of [Y,m(Y,-1),Z,m(Z,-1)])for(const f of [Y,m(Y,-1),Z,m(Z,-1)]){
  if(e===f||JSON.stringify(e)===JSON.stringify(f))continue;
  const loop=[o,a(o,e),a(a(o,e),X),a(o,X),a(a(o,f),X),a(o,f),o];
  assert(loop.slice(1).every((v,i)=>active.has(E(loop[i],v))));total++;
 }
}
console.log(total+" exact assertions");
