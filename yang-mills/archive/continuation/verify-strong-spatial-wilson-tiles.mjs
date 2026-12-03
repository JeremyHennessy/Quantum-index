import assert from 'node:assert/strict';

// Exact geometry for the strong checkerboard test: local tiles may share
// vertices but never edges, and every horizontal link is retained.
let checks=0;
for(const L of [4,6,8,10,12,14]){
  const key=(i,j,k,axis)=>[i%L,j%L,k%L,axis].join(',');
  const edges=new Set(), visits=new Map();
  let faces=0;
  for(let k=0;k<L;k++)for(let j=0;j<L;j++)for(let i=0;i<L;i++){
    if((i+j)%2)continue;
    faces++;
    for(const e of [key(i,j,k,0),key(i,j,k,1),key(i+1,j,k,1),key(i,j+1,k,0)]){
      assert.ok(!edges.has(e));
      edges.add(e);
      checks++;
    }
    for(const v of [key(i,j,k,3),key(i+1,j,k,3),key(i,j+1,k,3),key(i+1,j+1,k,3)]){
      visits.set(v,(visits.get(v)||0)+1);
    }
  }
  assert.equal(faces,L**3/2);
  assert.equal(edges.size,2*L**3);
  assert.equal(visits.size,L**3);
  assert.ok([...visits.values()].every(n=>n===2));
  checks+=4;
}
console.log(checks+' exact periodic checkerboard geometry checks passed');
