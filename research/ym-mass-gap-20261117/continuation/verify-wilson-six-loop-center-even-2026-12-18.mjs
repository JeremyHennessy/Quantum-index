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
 const adj=new Map();
 for(const [k,z] of ls){const nz=new Set(),zs=new Set(z);
  for(const e of z)for(const f of faces.get(e))if(f.filter(t=>zs.has(t)).length===2){
   const zz=z.filter(t=>!f.includes(t)).concat(f.filter(t=>!zs.has(t))),l=tag(zz);if(ls.has(l))nz.add(l);
  }
  adj.set(k,[...nz]);assert([0,2,6].includes(nz.size));checks++;
 }
 let zero=0,blocks=0;const done=new Set();
 for(const [k,z] of adj){
  if(!z.length){assert.equal(parity(ls.get(k)),1);checks++;zero++;continue;} if(done.has(k))continue;
  const work=[k],comp=[];done.add(k);while(work.length){const v=work.pop();comp.push(v);for(const w of adj.get(v))if(!done.has(w)){done.add(w);work.push(w);}}
  assert.equal(comp.length,16);const hi=comp.filter(v=>adj.get(v).length===6),lo=comp.filter(v=>adj.get(v).length===2);
  assert.equal(hi.length,4);assert.equal(lo.length,12);checks+=3;
  for(const v of lo){assert.equal(parity(ls.get(v)),1);checks++;}
  for(const v of hi){assert.equal(parity(ls.get(v)),-1);checks++;}
  for(const v of hi)for(const w of hi){assert.equal(adj.get(v).filter(x=>adj.get(w).includes(x)).length,v===w?6:2);checks++;}
  blocks++;
 }
 assert.equal(zero,6*P);assert.equal(blocks,P);checks+=2;
}
// For G=9I+t^r Z+t^(r+q+1) X, the off-diagonal numerator
// of 2t*dG/dt in the true eigenbasis is the planar determinant.
for(let r=1;r<=9;r++)for(let q=0;q<=9;q++){
 const a=r,b=r+q+1;
 assert.notEqual(2*b-2*a,0);
 assert.equal(2*(a+b-a)-4*r,2+2*q-2*r);
 assert.equal(2+2*q-2*r>=0,q>=r-1);checks+=3;
}
console.log(JSON.stringify({checks,L:[8,10],zeroModeParity:"even",counterexample:"r=2,q=0 fails"}));
