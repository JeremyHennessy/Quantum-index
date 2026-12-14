// Exact fixtures for fixed-torus, full-profile signed Wilson shell. Node >=18.
import assert from "node:assert/strict";
const run=(L)=>{
  const r=x=>(x%L+L)%L, id=v=>v[0]+L*(v[1]+L*v[2]);
  const E=(v,d)=>3*id(v)+d, V=(x,y,z)=>[x,y,z];
  const shift=(v,d,s)=>v.map((x,i)=>r(x+(d===i?s:0)));
  const origin=e=>{const i=Math.floor(e/3);return V(i%L,Math.floor(i/L)%L,Math.floor(i/(L*L)));};
  const face=(v,d,k)=>[E(v,d),E(shift(v,d,1),k),E(shift(v,k,1),d),E(v,k)];
  const p=face(V(0,0,0),0,1), defects=[E(V(5,0,0),1),E(V(10,0,0),1)];
  const banned=new Set([...p,...defects]);
  const outside=(e,k,s)=>{const d=e%3,v=origin(e);const w=shift(v,k,s), b=shift(v,d,1);return [e,E(w,d),E(s>0?v:w,k),E(s>0?b:shift(b,k,-1),k)];};
  const divergence=(terms)=>{const div=new Map();for(const [e,c] of terms){const v=origin(e);for(const [u,d] of [[id(v),c],[id(shift(v,e%3,1)),-c]])div.set(u,(div.get(u)||0)+d);}return [...div.values()].every(x=>x===0);};
  let checks=0, dim;
  // A target edge can be prescribed by an ordinary vertical circulation.
  for(const e of p){const [a,b,c,d]=outside(e,2,1);assert.equal([b,c,d].filter(j=>banned.has(j)).length,0);assert(divergence([[a,1],[b,-1],[c,-1],[d,1]]));}
  const par=v=>v.reduce((a,b)=>a+b,0)%2;
  const edgeAverageTest=(v,d,k)=>{
    const u=[v,shift(v,d,1),shift(shift(v,d,1),k,1),shift(v,k,1)];
    
    const root=(i)=>{while(parent[i]!==i)i=parent[i];return i;};
    for(let j=0;j<2;j++){ assert.equal(par(u[j]),par(u[j+2]));parent[root(id(u[j]))]=root(id(u[j+2]));}
  };
  const parent=Array.from({length:L**3},(_,i)=>i);
  for(let x=0;x<L;x++)for(let y=0;y<L;y++)for(let z=0;z<L;z++)for(let d=0;d<3;d++)for(let k=d+1;k<3;k++){
    const v=V(x,y,z),q=face(v,d,k);edgeAverageTest(v,d,k);
    if(q.every((e,i)=>e===p[i]))continue;
    const n=3-d-k;
    let found=false;
    for(const e of q.filter(e=>!banned.has(e)))for(const s of [-1,1]){
      const [a,b,c,h]=outside(e,n,s);
      if(![b,c,h].some(j=>banned.has(j)||q.includes(j))){
        assert(divergence([[a,1],[b,-1],[c,-s],[h,s]]));found=true;
      }
    }
    assert(found, "missing single-edge witness");checks++;
  }
  const root=i=>parent[i]===i?i:root(parent[i]);
  dim=new Set(parent.map((_,i)=>root(i))).size;
  assert.equal(dim,2);
  return checks;
};
const rows=[[100,400,200,300],[101,400,201,300],[100,401,201,300]];
const signs=[1,1,-1,-1];
for(const row of rows){
  const zeros=[];
  for(let bits=0;bits<16;bits++){
    const mask=row.map((_,i)=>bits>>i&1?1:-1);
    if(row.reduce((a,b,i)=>a+b*mask[i],0)===0)zeros.push(mask.join(","));
  }
  assert.deepEqual(zeros.sort(),[signs.join(","),signs.map(x=>-x).join(",")].sort());
}
const det=(a,b,c)=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]);
assert.notEqual(det(...rows.map(v=>v.slice(0,3))),0);
// Pendulum: phi'=y, y'=-8sin(phi); at (phi,y)=(0,1).
// Taylor recursion phi=s-8*s^3/6+72*s^5/120+... ; y=phi'.
const y2=-8,y4=8+64,cos2=-1,cos4=1-4*y2;
assert.equal(y2*cos4-y4*cos2,-192);
let filterChecks=0;
for(let j=1;j<=30;j++){
  const v=2**(-j), g=2*Math.cos(v)-2; // symmetric second difference, double zero.
  assert(Math.abs(g)<=v*v*(1+2e-10)+Number.EPSILON);
  assert(v*v*(1+v)>0);filterChecks++;
}
console.log(JSON.stringify({faceWitnesses:[16,20].map(run),adjacencyNullity:2,resonantRows:rows.length,jetDeterminant:-192,filterChecks}));
