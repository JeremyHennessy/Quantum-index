import assert from 'node:assert/strict';
// The 24-cell angular rule in S³, coordinates multiplied by 2.
const nodes=[];
for(let i=0;i<4;i++)for(const x of [-2,2])nodes.push(Array.from({length:4},(_,j)=>i===j?x:0));
for(let m=0;m<16;m++)nodes.push(Array.from({length:4},(_,j)=>(m>>j)&1?1:-1));
const df=n=>n<=0?1n:BigInt(n)*df(n-2);
let checks=0;
for(let a=0;a<=4;a++)for(let b=0;a+b<=4;b++)for(let c=0;a+b+c<=4;c++)for(let d=0;a+b+c+d<=4;d++){
 const v=[a,b,c,d],k=a+b+c+d;
 const t=nodes.reduce((s,x)=>s+x.reduce((y,z,i)=>y*BigInt(z)**BigInt(v[i]),1n),0n);
 if(v.some(x=>x%2))assert.equal(t,0n);
 else{
  let den=1n;for(let i=0;i<k/2;i++)den*=BigInt(4+2*i);
  assert.equal(t*den,24n*(2n**BigInt(k))*v.reduce((q,x)=>q*df(x-1),1n));
 }
 checks++;
}
console.log(JSON.stringify({positiveNodes:nodes.length,exactSphericalMonomials:checks}));