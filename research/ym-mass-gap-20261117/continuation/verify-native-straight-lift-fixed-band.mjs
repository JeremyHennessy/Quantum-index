import assert from 'node:assert/strict';
const add=(x,y)=>x.map((v,i)=>v+y[i]),sc=(x,c)=>x.map(v=>v*c),step=(j,t)=>[0,1,2,3].map(i=>i===j?t:0);
const id=(x,j)=>x.join(',')+':'+j;
let count=0;
for(let t=1;t<=128;t++){
 const L=Array.from({length:2+t%3},(_,i)=>3+2*((i+t)%3));
 const Z=L.map((n,i)=>[0,1,2,3].map(k=>((t+i*3+k*4)%(3*n))-Math.floor(3*n/2)));
 let D=1,off=[0,0,0,0];for(let i=0;i<L.length;i++){D*=L[i];off=add(sc(off,L[i]),Z[i]);}
 const used=new Set();
 for(const [x,j] of [[[0,0,0,0],0],[[0,0,0,0],1],[[1,0,0,0],1],[[0,1,0,0],0],[[1,1,0,0],2],[[2,1,0,0],3]]){
  let a=[x];
  for(let i=0;i<L.length;i++)a=a.flatMap(y=>Array.from({length:L[i]},(_,s)=>add(add(sc(y,L[i]),Z[i]),step(j,s))));
  for(let k=0;k<a.length;k++){const y=add(add(sc(x,D),off),step(j,k));assert.equal(id(a[k],j),id(y,j));assert.ok(!used.has(id(y,j)));used.add(id(y,j));count+=2;}
 }
}
console.log(count+" mixed-radix fine routes and distinct-link checks passed");
