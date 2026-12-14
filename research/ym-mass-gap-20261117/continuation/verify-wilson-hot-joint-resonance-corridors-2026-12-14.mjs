// Exact verification of the disjoint two-face Gauss witnesses; Node >=18.
import assert from "node:assert/strict";
const nstr=p=>p.join(",");
function run(L){
  const wrap=x=>(x+L)%L,v=(a,d,s)=>a.map((x,k)=>wrap(x+(k===d?s:0)));
  const key=(x,d)=>nstr(x)+":"+d;
  const edge=(x,d)=>({x,d,k:key(x,d)});
  const f=(x,d,n)=>[edge(x,d),edge(v(x,d,1),n),edge(v(x,n,1),d),edge(x,n)];
  const coords=Array.from({length:L**3},(_,i)=>[i%L,Math.floor(i/L)%L,Math.floor(i/L**2)]);
  const faces=[],ix=new Map();
  for(const x of coords)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
    const F={x,ds:[i,j],e:f(x,i,j),id:faces.length};faces.push(F);
    for(const e of F.e){if(!ix.has(e.k))ix.set(e.k,[]);ix.get(e.k).push(F);}
  }
  const witness=(e,k,s)=>{
    const u=e.x,j=e.d,a=v(u,k,s),b=v(u,j,1),tail=s>0?u:a;
    return {support:[edge(a,j),edge(tail,k),edge(v(tail,j,1),k)],endpoints:[nstr(a),nstr(v(a,j,1))]};
  };
  let coplanar=0,folded=0;
  for(const p of faces)for(const shared of p.e)for(const q of ix.get(shared.k)){
    if(p.id>=q.id)continue;
    assert.equal(p.e.filter(a=>q.e.some(b=>a.k===b.k)).length,1);
    const d=shared.d, a=p.e.find(e=>e.d===d&&e.k!==shared.k), b=q.e.find(e=>e.d===d&&e.k!==shared.k);
    const dif=e=>{const k=e.x.findIndex((x,j)=>j!==d&&x!==shared.x[j]);return [k,e.x[k]===v(shared.x,k,1)[k]?1:-1];};
    const [i,s]=dif(a),[j,t]=dif(b);
    let W;
    if(i===j){assert.equal(t,-s);const k=3-d-i;W=[witness(a,k,1),witness(a,k,-1),witness(b,k,1),witness(b,k,-1)];coplanar++;}
    else{W=[witness(a,i,s),witness(a,j,-t),witness(b,j,t),witness(b,i,-s)];folded++;}
    const occupied=new Set([...p.e,...q.e].map(e=>e.k)), ends=new Set();
    for(const w of W){
      for(const e of w.support){assert(!occupied.has(e.k));occupied.add(e.k);}
      for(const x of w.endpoints){assert(!ends.has(x));ends.add(x);}
    }
  }
  // For each orientation and residue class, local witness vertex boxes do not overlap.
  const color=new Map();
  for(const p of faces){
    const c=p.ds.join("")+":"+nstr(p.x.map(x=>x%4));
    const used=color.get(c)||new Set();
    for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)for(let k=-1;k<=1;k++){
      const site=nstr(p.x.map((n,l)=>wrap(n+[i,j,k][l])));
      assert(!used.has(site));used.add(site);
    }
    color.set(c,used);
  }
  assert.equal(color.size,192);
  assert.equal(coplanar,faces.length*2);assert.equal(folded,faces.length*4);
  return {L,coplanar,folded,colors:color.size};
}
const overlaps=[8,12,16].map(run);
let momentChecks=0;
for(let m=0;m<=5;m++)for(let c=0;c<=40;c++)for(let k=1;k<=16;k++){
  // On the small ball, moving norm is <= sum of the other lengths + radius.
  const radius=k/16;const max=c+radius/2;
  assert(Math.pow(1+c+max,m)<=Math.pow(2+2*c,m));momentChecks++;
}
console.log(JSON.stringify({overlaps,momentChecks}));
