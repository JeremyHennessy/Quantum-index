import assert from 'node:assert/strict';
const abs=([a,b])=>Math.hypot(a,b),add=([a,b],[c,d])=>[a+c,b+d],sc=(x,y)=>y.map(t=>x*t);
const exp=([x,y])=>[Math.exp(x)*Math.cos(y),Math.exp(x)*Math.sin(y)];
let tests=0,alloc=0,zeros=0;
for(let N=4;N<=100;N+=2)for(let d=1;d<=N/4;d++){
 const L=N/4-d;
 for(let g=1;g<=(N-2*d)/2;g++){
  const h=N-2*d-g;
  assert(h-2*L>0);
  assert.equal(1/4+1/4+g/N+(h-2*L)/N,1);
  alloc++;
 }
}
for(const S of [.01,.3,1,3,10,158])for(let i=0;i<200;i++){
 const z=[.025*Math.cos(i)/S,.025*Math.sin(i)/S];
 const points=Array.from({length:8},(_,j)=>S*((j*79+i*13)%101)/50);
 const R=points.reduce((s,y)=>add(s,sc(1/8,exp(sc(y,z)))),[0,0]);
 const e=abs(add(R,[-1,0]));
 const bound=points.reduce((s,y)=>s+abs(z)*y*Math.exp(abs(z)*y)/8,0);
 assert(e<=bound+1e-13&&e<1);
 tests++;
}
for(let m=1;m<=50;m++){
 const z=[0,Math.PI/m],R=sc(.5,add([1,0],exp(sc(m,z))));
 assert(abs(R)<1e-15);zeros++;
}
console.log({allocations:alloc,partitionBounds:tests,coherenceZeros:zeros});
