import assert from 'node:assert/strict';
let variants=0,failures=[],shapeCounts=[];
for(const L of [8,12]){
 const v=(x,y,z)=>((x+L)%L)+L*((y+L)%L)+L*L*((z+L)%L);
 const point=i=>[i%L,Math.floor(i/L)%L,Math.floor(i/(L*L))];
 const sh=(i,d,a)=>{const p=point(i);p[d]+=a;return v(...p);};
 const E=(i,d)=>3*i+d;
 const F=[],inc=Array.from({length:3*L**3},()=>[]);
 for(let i=0;i<L**3;i++)for(let a=0;a<3;a++)for(let b=a+1;b<3;b++){
   const edges=[E(i,a),E(sh(i,a,1),b),E(sh(i,b,1),a),E(i,b)],j=F.length;
   edges.forEach(e=>inc[e].push(j));F.push(edges);
 }
 const strip=[...Array.from({length:3},(_,i)=>E(v(i,0,0),0)),...Array.from({length:3},(_,i)=>E(v(i,1,0),0)),E(v(0,0,0),1),E(v(3,0,0),1)];
 const sg=new Set(strip),F0=new Set(strip.flatMap(e=>inc[e])),F1=new Set([...F0].flatMap(i=>F[i].flatMap(e=>inc[e])));
 const shapes=new Map();
 const add=a=>{let s=[...new Set(a)].sort((x,y)=>x-y);if(s.length)shapes.set(s.join(','),s);};
 for(const p of F1)add(F[p]);
 for(const p of F0){
   for(let mask=1;mask<16;mask++)add(F[p].filter((e,i)=>(mask>>i)&1));
   for(const q of new Set(F[p].flatMap(e=>inc[e]).filter(q=>q!==p))){
     add([...F[p],...F[q]]);
     add([...F[p],...F[q]].filter(e=>F[p].includes(e)!==F[q].includes(e)));
   }
 }
 const choices=(pivot,U)=>{
  const n=Math.floor(pivot/3),dir=pivot%3,b=sh(n,dir,1), single=[],out=[];
  for(let j=0;j<3;j++)if(j!==dir)for(const s of [-1,1]){
   const a=sh(n,j,s),c=sh(b,j,s);
   const outside=E(a,dir), aides=[outside,E(s<0?a:n,j),E(s<0?c:b,j)];
   if(aides.some(x=>U.has(x)))continue;
   single.push({edges:aides,outer:outside,verts:[a,c]});
  }
  for(let i=0;i<single.length;i++)for(let j=i+1;j<single.length;j++){
   const a=single[i],b=single[j];
   if(a.edges.some(p=>b.edges.includes(p)))continue;
   out.push({edges:[pivot,...a.edges,...b.edges],outer:[a.outer,b.outer],verts:[...a.verts,...b.verts]});
  }
  return out;
 };
 for(const a of shapes.values()){
   const U=new Set([...strip,...a]);let hit=false;
   for(const e of strip)if(!a.includes(e))for(const f of a){
     for(const w of choices(e,U))for(const b of choices(f,U)){
       if(w.outer.some(p=>b.edges.includes(p))||b.outer.some(p=>w.edges.includes(p)))continue;
       const deg=Math.max(...[...new Set([...w.verts,...b.verts])].map(k=>w.verts.filter(t=>t===k).length+b.verts.filter(t=>t===k).length));
       if(deg>2)continue;
       hit=true;
     }
   }
   if(!hit)failures.push([L,a.map(e=>[point(Math.floor(e/3)),e%3])]);
   variants++;
 }
 shapeCounts.push([L,F0.size,F1.size,shapes.size]);
}
console.log(JSON.stringify({variants,shapeCounts,failureCount:failures.length,first:failures.slice(0,5)}));
assert.equal(failures.length,0);
