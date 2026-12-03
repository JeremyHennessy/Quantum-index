import assert from 'node:assert/strict';
let checks=0;
for(let L=8;L<=32;L++)for(let b=2;b<=Math.min(8,Math.floor(L/2));b++){
  const k=Math.floor(L/b), width=Array(k).fill(b);
  width[k-1]+=L-k*b;
  assert.ok(width.every(w=>b<=w&&w<2*b));
  const tile=width.flatMap((w,i)=>Array(w).fill(i));
  let kept=0;const counts=[0,0,0];
  for(let x=0;x<L;x++)for(let y=0;y<L;y++)for(let z=0;z<L;z++){
    const p=[x,y,z],same=p.map(i=>tile[i]===tile[(i+1)%L]);
    for(let d=0;d<3;d++)if(!same[d])counts[d]++;
    for(let d=0;d<3;d++)for(let e=d+1;e<3;e++)if(same[d]&&same[e])kept++;
  }
  assert.ok(counts.every(n=>n===k*L*L));
  assert.equal(kept,3*L*(L-k)**2);
  assert.ok((3*L**3-kept)*b<=6*L**3);
  checks+=4;
}
console.log(checks+' exact geometric and dilution checks passed');
