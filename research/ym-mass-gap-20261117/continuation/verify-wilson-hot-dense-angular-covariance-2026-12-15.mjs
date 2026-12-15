import assert from "node:assert/strict";
const L=8, key=(x,d)=>x.map(i=>(i+L)%L).join(",")+":"+d;
const fs=[], ef=new Map();
for(let x=0;x<L;x++)for(let y=0;y<L;y++)for(let z=0;z<L;z++)for(let a=0;a<3;a++)for(let b=a+1;b<3;b++){
 const v=[x,y,z],u=v.slice(),w=v.slice();u[a]++;w[b]++;
 const f=[key(v,a),key(v,b),key(u,b),key(w,a)].sort();
 const i=fs.length;fs.push(f);
 for(const e of f){if(!ef.has(e))ef.set(e,new Set());ef.get(e).add(i);}
}
let checkedPairs=0,checkedTerms=0;
for(const p of fs){
 const adj=new Set(p.flatMap(e=>[...ef.get(e)].flatMap(i=>fs[i])));const near=new Set([...adj].flatMap(e=>[...ef.get(e)]));
 for(const i of near){
   const q=fs[i], U=new Set([...p,...q]), sym=new Set([...U].filter(e=>p.includes(e)!==q.includes(e)));
   assert(sym.size===0||sym.size>=6);const touching=new Set([...U].flatMap(e=>[...ef.get(e)]));
   for(const j of touching){const restricted=fs[j].filter(e=>U.has(e));assert(restricted.length>0);
       assert(!(sym.size===restricted.length&&restricted.every(e=>sym.has(e))));checkedTerms++;
   }
   checkedPairs++;
 }
}
assert.equal(fs.length,1536);
console.log(JSON.stringify({faces:fs.length,checkedPairs,checkedTerms}));
