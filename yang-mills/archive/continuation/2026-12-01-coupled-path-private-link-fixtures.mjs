// Combinatorial fixtures for the Wilson private-link Fourier bound.
import assert from 'node:assert/strict';
let faces=0, cases=0, weights=0, coupledFaces=0, maxDegree=0;
const go=(L, include, parallel=false)=>{
  const vertices=[];
  for(let x=0;x<L[0];x++)for(let y=0;y<L[1];y++)
  for(let z=0;z<L[2];z++)for(let t=0;t<L[3];t++)vertices.push([x,y,z,t]);
  const key=(v,d)=>d+':'+v.map((n,i)=>n%L[i]).join(',');
  const shift=(v,d)=>v.map((n,i)=>n+(i===d));
  const graph=new Map(), path=new Map();
  for(const v of vertices)for(let d=0;d<4;d++){
    const p=include(v,d);if(p<0)continue;
    const k=key(v,d);graph.set(k,new Set());path.set(k,p);
  }
  for(const v of vertices)for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){
    const f=[key(v,i),key(shift(v,i),j),key(shift(v,j),i),key(v,j)].filter(k=>graph.has(k));
    if(parallel&&f.length===2)coupledFaces++;
    for(const k of f)for(const l of f)if(k!==l)graph.get(k).add(l);
    faces++;
  }
  const colors=new Map(), cap=parallel?7:19;
  for(const [k,nb] of graph){
    assert.ok(nb.size<cap);maxDegree=Math.max(maxDegree,nb.size);
    const taken=new Set([...nb].filter(l=>colors.has(l)).map(l=>colors.get(l)));
    let c=0;while(taken.has(c))c++;
    assert.ok(c<cap);colors.set(k,c);
  }
  for(const [k,nb] of graph)for(const l of nb)assert.notEqual(colors.get(k),colors.get(l));
  const m=1+Math.max(...path.values());
  for(let seed=1;seed<=64;seed++){
    const scores=Array(cap).fill(0);let total=0;
    for(const [k,c] of colors){const j=((path.get(k)+1)*17+seed*13+path.get(k)*seed*29)%31;scores[c]+=j;total+=j;}
    assert.ok(cap*Math.max(...scores)>=total);
    if(parallel){
      let sum=0;for(let i=0;i<m;i++)sum+=((i+1)*17+seed*13+i*seed*29)%31;
      assert.equal(total,(L[0]-4)*sum); // x from 1 to b-2, b=L[0]-2
    }
    weights++;
  }
  cases++;
};
for(const L of [[3,3,3,3],[4,5,3,4],[5,4,6,3]])go(L,(v,d)=>d);
for(const L of [[5,3,3,3],[8,5,4,3],[11,7,3,4]])
  go(L,([x,y,z,t],d)=>d===0&&x>=1&&x<=L[0]-4?y+L[1]*(z+L[2]*t):-1,true);
assert.ok(coupledFaces>0);
console.log(JSON.stringify({cases,faces,weights,coupledFaces,maxDegree}));
