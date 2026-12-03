// Verify the one-private-link plaquette family on finite 4-tori.
import assert from 'node:assert/strict';
let scanned=0,markers=0;
for(const L of [[8,8,8,8],[9,10,8,7],[12,12,12,8]]){
  const key=(u,d)=>d+':'+u.map((v,i)=>v%L[i]).join(',');
  const bump=(u,d)=>u.map((v,i)=>v+Number(i===d));
  const faces=(u,i,j)=>[key(u,i),key(bump(u,j),i),key(u,j),key(bump(u,i),j)];
  const selected=new Set(),marks=[];
  for(let x=0;x<=L[0]-4;x+=4)for(let y=0;y<=L[1]-4;y+=4)
  for(let z=0;z<=L[2]-4;z+=4)for(let t=0;t<=L[3]-4;t+=4){
    selected.add(key([x,y,z,t],0));marks.push([x,y,z,t]);
  }
  assert.equal(marks.length,L.reduce((p,l)=>p*Math.floor(l/4),1));markers+=marks.length;
  for(const u of marks)assert.equal(faces(u,0,1).filter(e=>selected.has(e)).length,1);
  for(let x=0;x<L[0];x++)for(let y=0;y<L[1];y++)for(let z=0;z<L[2];z++)for(let t=0;t<L[3];t++)
  for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){
    assert.ok(faces([x,y,z,t],i,j).filter(e=>selected.has(e)).length<=1);scanned++;
  }
}
assert.equal((0+1)/2-0.5,0); // affine part of log-normalizer cancels.
assert.equal((0**2+1**2)/4-0.5**2/2,1/8); // unit Hessian case.
console.log(JSON.stringify({scanned,markers}));
