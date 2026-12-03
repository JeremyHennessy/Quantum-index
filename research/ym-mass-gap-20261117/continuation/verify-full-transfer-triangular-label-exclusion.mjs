import assert from 'node:assert/strict';
let checks=0;
for(let L=3;L<=12;L++){
  const enc=(p,d)=>p.map(x=>(x+L)%L).join(',')+':'+d;
  const add=(p,d)=>p.map((x,j)=>x+ +(j===d));
  const face=(p,i,j)=>[enc(p,i),enc(p,j),enc(add(p,i),j),enc(add(p,j),i)];
  const seq=[];
  for(let d=2*L-2;d>=1;d--)for(let x=0;x<L;x++){
    const y=d-x;if(y<0||y>=L)continue;
    const p=x?[x-1,y,L-1]:[x,y-1,L-1],i=x?0:1;
    seq.push([face(p,i,2),enc([x,y,L-1],2)]);
  }
  for(let z=L-2;z>=0;z--)for(let x=0;x<L;x++)for(let y=0;y<L;y++)
    for(let i=0;i<2;i++)seq.push([face([x,y,z],i,2),enc([x,y,z+1],i)]);
  for(let y=L-2;y>=0;y--)seq.push([face([L-1,y,0],0,1),enc([L-1,y+1,0],0)]);
  for(let x=L-2;x>=0;x--)for(let y=0;y<L;y++)seq.push([face([x,y,0],0,1),enc([x+1,y,0],1)]);
  const incidence=new Map,used=new Set,faces=new Set;
  for(const [e,k] of seq){
    assert.equal(e.length,new Set(e).size);
    const id=e.slice().sort().join('|');assert.ok(!faces.has(id));faces.add(id);
    assert.ok(e.includes(k)&&!used.has(k));used.add(k);
    for(const a of e)incidence.set(a,(incidence.get(a)||0)+1);
    checks+=3;
  }
  for(const [e,k] of seq){
    assert.equal(incidence.get(k),1);
    for(const a of e)incidence.set(a,incidence.get(a)-1);
    checks++;
  }
  assert.equal(used.size,2*L**3-2);checks++;
}
for(const N of [4,8,20,75])
for(let l=1;l<=Math.floor(N/2);l++)
for(const d of [2,4,6]){
  const a=Array.from({length:d},(_,i)=>Math.exp(-.17*i*i));
  const Z=s=>a.reduce((v,x)=>v+x**s,0);
  assert.ok((Z(N-N/(2*l))/Z(N))**(l/N) <= Z(1)**(1/(2*(N-1)))+2e-13);
  checks++;
}
console.log(checks+' exact elimination-geometry and finite trace-convexity checks passed');
