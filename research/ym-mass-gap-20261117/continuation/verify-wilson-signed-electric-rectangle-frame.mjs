import assert from "node:assert/strict";
const mul=([a,b,c,d],[p,q,r,s])=>[a*p-b*q-c*r-d*s,a*q+b*p+c*s-d*r,a*r-b*s+c*p+d*q,a*s+b*r-c*q+d*p];
const star=([a,b,c,d])=>[a,-b,-c,-d];
const group=[0,1,2,3].flatMap(i=>[-1,1].map(s=>[0,1,2,3].map(j=>i===j?s:0)));
const tr=a=>2*a[0];
let seed=11575;const rand=()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed;};
const sample=()=>group[(rand()>>>8)%8];
let convolutions=0,glues=0,frame=0,blind=0,corner=0,rectangles=0;
for(let i=0;i<1024;i++){
 const A=sample(),B=sample();
 const left=group.reduce((s,U)=>s+tr(mul(U,A))*tr(mul(star(U),B)),0)/8;
 assert.equal(left,tr(mul(A,B))/2);convolutions++;
 const p=sample(),q=sample();
 let v=0;
 for(const w of group)for(const U of group){
   const leftSide=mul(w,p);
   v+=tr(mul(leftSide,q))*tr(mul(U,leftSide))*tr(mul(star(U),q));
 }
 assert.equal(v/64,0.5);glues++;
}
for(const L of [5,6,7,8]){
 const S=[0,1,2],points=[];for(let x=0;x<L;x++)for(let y=0;y<L;y++)for(let z=0;z<L;z++)points.push([x,y,z]);
 const move=(x,i,k)=>x.map((a,j)=>i===j?(a+k+L)%L:a);
 const id=(x,i)=>x.join(",")+"/"+i, key=a=>a.slice().sort().join("|");
 function square(x,i,j){return [id(x,i),id(move(x,j,1),i),id(x,j),id(move(x,i,1),j)];}
 const all=points.flatMap(x=>S.map(i=>id(x,i)));
 const squares=points.flatMap(x=>[[0,1],[0,2],[1,2]].map(([i,j])=>square(x,i,j)));
 const touching=new Map();for(let j=0;j<squares.length;j++)for(const e of squares[j]){
  const a=touching.get(e)??[];a.push(j);touching.set(e,a);
 }
 const xor=(a,b)=>a.filter(x=>!b.includes(x)).concat(b.filter(x=>!a.includes(x)));
 const paired=new Set(),boundaries=new Map();
 for(const a of touching.values())for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++){
   const pid=a[i]+","+a[j];if(paired.has(pid))continue;paired.add(pid);
   const z=xor(squares[a[i]],squares[a[j]]);assert.equal(z.length,6);
   const k=key(z);boundaries.set(k,(boundaries.get(k)??0)+1);
 }
 const fixtures=[all.map(()=>((rand()>>>7)%51)-25)];
 if(L%2===0)fixtures.push(points.flatMap(x=>S.map(()=>x.reduce((s,c)=>s+c,0)%2?1:-1)));
 for(const vec of fixtures){
  const w=new Map(all.map((e,i)=>[e,vec[i]])), sum=names=>names.reduce((s,e)=>s+w.get(e),0);
  let eNorm=0,pNorm=0,rNorm=0;const rec=new Set();
  for(const x of points)for(const i of S){
   const j=(i+1)%3,e=id(x,i),left=square(x,i,j),right=square(move(x,j,-1),i,j),outer=xor(left,right);
   assert.equal(outer.length,6);assert.equal(boundaries.get(key(outer)),1);
   assert.equal(2*w.get(e),sum(left)+sum(right)-sum(outer));corner++;
   eNorm+=w.get(e)**2;pNorm+=sum(left)**2+sum(right)**2;rNorm+=sum(outer)**2;rec.add(key(outer));
  }
  assert.equal(rec.size,all.length);rectangles+=rec.size;
  assert.ok(4*eNorm<=3*(pNorm+rNorm));frame++;
  if(vec.every(v=>Math.abs(v)===1)){
   assert.ok(squares.every(q=>sum(q)===0));assert.ok(rNorm>0);blind++;
  }
 }
}
console.log(JSON.stringify({exact_internal_Haar:convolutions,exact_rectangle_coefficient:glues,exact_edge_identities:corner,unique_rectangle_boundaries:rectangles,signed_frames:frame,plaquette_blind_patterns:blind}));
