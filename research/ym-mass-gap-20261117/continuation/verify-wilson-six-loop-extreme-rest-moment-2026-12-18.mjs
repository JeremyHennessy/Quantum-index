import assert from "node:assert/strict";
let checks=0;
for(const L of [8,10]){
 const P=L**3, X=(a,b,c)=>(a*L+b)*L+c, xyz=v=>[Math.floor(v/L/L),Math.floor(v/L)%L,v%L];
 const step=(v,i,k)=>{const q=xyz(v);q[i]=(q[i]+k+L)%L;return X(...q);};
 const eid=(a,b)=>Math.min(a,b)*P+Math.max(a,b), tag=z=>[...z].sort((a,b)=>a-b).join(",");
 const faces=new Map();
 for(let v=0;v<P;v++)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
 const a=step(v,i,1),b=step(v,j,1),c=step(a,j,1),f=[eid(v,a),eid(v,b),eid(a,c),eid(b,c)];
 for(const e of f)faces.set(e,[...(faces.get(e)||[]),f]);
 }
 const ls=new Map();
 function dfs(v,vs,es){
  for(let i=0;i<3;i++)for(const k of [-1,1]){
    const w=step(v,i,k),e=eid(v,w);
    if(es.length===5){if(w===vs[0]&&vs[1]<v){const z=[...es,e];ls.set(tag(z),z);}continue;}
    if(w<vs[0]||vs.includes(w))continue;
    dfs(w,[...vs,w],[...es,e]);
  }
 }
 for(let v=0;v<P;v++)dfs(v,[v],[]);
 assert.equal(ls.size,22*P);checks++;
 const adj=new Map();
 for(const [k,z] of ls){const nz=new Set(),zs=new Set(z);
  for(const e of z)for(const f of faces.get(e))if(f.filter(t=>zs.has(t)).length===2){
   const zz=z.filter(t=>!f.includes(t)).concat(f.filter(t=>!zs.has(t))),l=tag(zz);if(ls.has(l))nz.add(l);
  }
  adj.set(k,[...nz]);assert([0,2,6].includes(nz.size));checks++;
 }
 let zero=0,blocks=0;const done=new Set();
 for(const [k,z] of adj){
  if(!z.length){zero++;continue;} if(done.has(k))continue;
  const work=[k],comp=[];done.add(k);while(work.length){const v=work.pop();comp.push(v);for(const w of adj.get(v))if(!done.has(w)){done.add(w);work.push(w);}}
  assert.equal(comp.length,16);const hi=comp.filter(v=>adj.get(v).length===6),lo=comp.filter(v=>adj.get(v).length===2);
  assert.equal(hi.length,4);assert.equal(lo.length,12);checks+=3;
  for(const v of hi)for(const w of hi){assert.equal(adj.get(v).filter(x=>adj.get(w).includes(x)).length,v===w?6:2);checks++;}
  blocks++;
 }
 assert.equal(zero,6*P);assert.equal(blocks,P);checks+=2;
}
console.log(JSON.stringify({checks,scope:"exact periodic cycle geometry, separation, cube incidence and extremal ranks"}));
