import assert from "node:assert/strict";
let checks=0;
for(const L of [8,10]){
 const P=L**3, X=(a,b,c)=>(a*L+b)*L+c, xyz=v=>[Math.floor(v/L/L),Math.floor(v/L)%L,v%L];
 const step=(v,i,k)=>{const q=xyz(v);q[i]=(q[i]+k+L)%L;return X(...q);};
 const eid=(a,b)=>Math.min(a,b)*P+Math.max(a,b), tag=z=>[...z].sort((a,b)=>a-b).join(",");
 const sgn=e=>{const a=Math.floor(e/P),b=e%P,ax=xyz(a),bx=xyz(b),i=ax.findIndex((x,j)=>x!==bx[j]);return ax.slice(0,i).reduce((s,x)=>s+x,0)%2?-1:1;};
 const parity=es=>es.reduce((s,e)=>s*sgn(e),1);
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
 const seen=new Map();
 for(const [k,z] of ls){
  const zs=new Set(z), lookup=new Map();
  for(const e of z)for(const f of faces.get(e))lookup.set(tag(f),f);
  const mult=[3*P-lookup.size,0,0,0];
  for(const f of lookup.values()){
   const common=f.filter(e=>zs.has(e)); assert(common.length>0&&common.length<4);
   if(common.length===2){
    const vertices=e=>[Math.floor(e/P),e%P];
    assert(vertices(common[0]).some(v=>vertices(common[1]).includes(v)));
   }
   mult[common.length]++;checks++;
  }
  // Cube and planar support classes can be detected by the ranges of the lifted edges.
  const key=mult.slice(1).join(",");
  seen.set(key,(seen.get(key)||0)+1);
 }
 assert.equal(seen.size,3);assert.equal(seen.get("18,0,2"),6*P);assert.equal(seen.get("14,2,2"),12*P);assert.equal(seen.get("12,6,0"),4*P);checks+=4;
}
// Rational direct arithmetic with a common denominator 8064 for all local terms.
const den=8064,total=(a,b,c)=>a*(-48)+b*147+c*336;
assert.equal(total(18,0,2)*42,-den);
assert.equal(total(14,2,2)*192,7*den);
assert.equal(total(12,6,0)*448,17*den);checks+=3;
console.log(JSON.stringify({checks,relativeDiagonal:["-1/42","7/192","17/448"]}));
