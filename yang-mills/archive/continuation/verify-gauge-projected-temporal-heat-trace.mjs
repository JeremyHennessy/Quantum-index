import assert from 'node:assert/strict';

function countRooted(L,k){
  const nn=id=>{
    const p=[id%L,Math.floor(id/L)%L,Math.floor(id/(L*L))];
    const out=[];
    for(let i=0;i<3;i++)for(const s of [-1,1]){
      const v=p.slice();v[i]=(v[i]+s+L)%L;
      out.push(v[0]+L*(v[1]+L*v[2]));
    }
    return out;
  };
  const adj=Array.from({length:L**3},(_,i)=>nn(i));
  const seen=new Set([0]); let count=0;
  function visit(v,n){
    if(n===k){if(adj[v].includes(0))count++;return;}
    for(const w of adj[v])if(!seen.has(w)){
      seen.add(w);visit(w,n+1);seen.delete(w);
    }
  }
  visit(0,1);
  let maxCommon=0;
  for(let i=1;i<adj.length;i++)maxCommon=Math.max(maxCommon,adj[0].filter(v=>adj[i].includes(v)).length);
  return [count,maxCommon];
}
let fixtures=0;
for(const L of [8,9,10,11,12]){
  for(const [k,rooted] of [[4,24],[5,0],[6,264],[7,0]]){
    const [actual,maxCommon]=countRooted(L,k);
    assert.equal(actual,rooted);
    assert.equal(maxCommon,2);
    fixtures+=2;
  }
}
console.log(fixtures+' exact rooted loop and common-neighbor checks passed');
