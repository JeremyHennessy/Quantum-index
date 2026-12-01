// Exact integer geometry and density fixtures; no Wilson sampling.
import assert from 'node:assert/strict';
let faces=0, variants=0;
for (const b of [3,4,7,11]) for (const n of [1,2,4]) {
  const L=[b+3,2*n+2,3,3], S=new Set();
  const edge=(x,i)=>i+':'+x.map((u,j)=>(u+L[j])%L[j]).join(',');
  const shift=(x,i)=>x.map((u,j)=>u+(i===j));
  for(let j=0;j<n;j++) for(let x=1;x<b-1;x++) S.add(edge([x,2*j,0,0],0));
  assert.equal(S.size,n*(b-2));
  for(let x=0;x<L[0];x++) for(let y=0;y<L[1];y++) for(let z=0;z<L[2];z++) for(let t=0;t<L[3];t++) {
    const v=[x,y,z,t];
    for(let i=0;i<4;i++) for(let j=i+1;j<4;j++){
      assert.ok([edge(v,i),edge(shift(v,j),i),edge(v,j),edge(shift(v,i),j)].filter(e=>S.has(e)).length<=1);
      faces++;
    }
  }
  variants++;
}
for(const d of [3,8,32,121]){
  const integerMasses=[[d+1,d-1],[d-1,d+1]];
  const covNumerator=integerMasses[0][0]-integerMasses[0][1]-integerMasses[1][0]+integerMasses[1][1];
  assert.equal(covNumerator,4); // normalized correlation 1/d, exactly
  assert.equal(integerMasses[0][0]+integerMasses[1][0],2*d);
}
console.log(JSON.stringify({variants,faces,exactDensityFixtures:4}));
