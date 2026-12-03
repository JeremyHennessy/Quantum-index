import assert from 'node:assert/strict';
const id=(x,j)=>x.join(',')+':'+j,xp=(x,j)=>x.map((v,i)=>v+(i===j?1:0));
let checks=0;
for(const R of [5,7,11])for(const D of [2,3,4]){
 const A=new Set(),n=2*R+1,box=Array.from({length:n**D},(_,k)=>Array.from({length:D},(_,i)=>Math.floor(k/n**i)%n));
 for(const x of box)for(let j=0;j<D;j++)if(x.every(z=>z%R===0)&&x[j]<2*R)for(let t=2;t<R-2;t++){const y=x.map((v,k)=>v+(j===k?t:0));assert.ok(!A.has(id(y,j)));A.add(id(y,j));checks++;}
 for(const x of box)for(let i=0;i<D;i++)for(let j=i+1;j<D;j++){
  if(x[i]===2*R||x[j]===2*R)continue;
  assert.ok([id(x,i),id(x,j),id(xp(x,j),i),id(xp(x,i),j)].filter(k=>A.has(k)).length<=1);checks++;
 }
}
const m=(b,n)=>{let a=0,c=0;for(let k=0;k<4096;k++){const x=(k+.5)*Math.PI/4096,e=Math.exp(b*(Math.cos(x)-1))*Math.sin(x);a+=e*Math.sin((n+1)*x);c+=e*Math.sin(x);}return a/(c*(n+1));};
for(const b of [1,2,5,10,20,50])for(let n=2;n<=18;n++){assert.ok(Math.abs(m(b,n))<=m(b,1)+1e-12);checks++;}
console.log(checks+" trimmed-grid face incidence and compact character checks passed");
