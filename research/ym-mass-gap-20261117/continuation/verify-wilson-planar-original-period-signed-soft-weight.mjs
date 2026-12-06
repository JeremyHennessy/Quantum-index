import assert from "node:assert/strict";
const n=32;
const add=(a,b)=>a.map((x,i)=>x+b[i]), scale=(a,c)=>a.map(x=>x*c);
const conv=(a,b)=>a.map((_,i)=>a.slice(0,i+1).reduce((z,x,j)=>z+x*b[i-j],0n));
const inv=p=>{const a=[1n];for(let j=1;j<=n;j++)a.push(-p.slice(1,j+1).reduce((z,x,k)=>z+x*a[j-k-1],0n));return a;};
const halfTurn=m=>m%2? -1n:1n, quarterTurn=m=>m%2?0n:halfTurn(m/2);
let coeffs=0, terms=0;
for(const [cos,phase] of [[1n,_=>1n],[0n,quarterTurn],[-1n,halfTurn]]){
 const q=inv([1n,-2n*cos,1n]),p=inv([1n,-1n]), Z=conv(q,p);
 const formula=conv(Z,add(scale(conv(p,p),2n),scale(q,4n)));
 const z=Array(n+1).fill(0n), w=Array(n+1).fill(0n);
 for(let a=0;a<=n;a++)for(let b=0;b<=n-a;b++)for(let c=0;c<=n-a-b;c++){
  const i=a+b+c,t=phase(b-c);
  z[i]+=t;w[i]+=t*BigInt((a+1)*(a+2)+4*(b+1)*(c+1));terms++;
 }
 for(let j=0;j<=n;j++){assert.equal(z[j],Z[j]);assert.equal(w[j],formula[j]);coeffs+=2;}
}
console.log({coeffs,terms});
