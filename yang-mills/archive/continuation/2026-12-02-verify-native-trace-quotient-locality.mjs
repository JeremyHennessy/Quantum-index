import assert from 'node:assert/strict';
let checks=0;const ck=x=>{assert.ok(x);checks++;};
const edge=(i,j)=>[Math.min(i,j),Math.max(i,j)].join(',');
for(let n=1;n<=512;n++){
 const t=[0,1,2,3,4,5,6,7].map(i=>((n*(i+3)*2654435761)>>>19)&1);
 const c=new Map();
 for(let i=0;i<8;i++)for(const k of [1,2,4])if((i&k)===0)c.set(edge(i,i+k),t[i]^t[i+k]);
 for(const [i,j,k,l] of [[0,1,2,3],[4,5,6,7],[0,1,4,5],[2,3,6,7],[0,2,4,6],[1,3,5,7]])
  ck((c.get(edge(i,j))^c.get(edge(j,l))^c.get(edge(l,k))^c.get(edge(k,i)))===0);
 const v=[0];
 for(let i=1;i<8;i++){const bit=i&-i,j=i^bit;v[i]=v[j]^c.get(edge(i,j));}
 for(const [k,b] of c){const [i,j]=k.split(',').map(Number);ck((v[i]^v[j])===b);}
}
for(let n=1;n<=64;n++){
 const x=Array.from({length:8},(_,i)=>((n>>i)&1)), y=x.map((b,i)=>i<=2?b^1:b);
 const C=[0,1,2], a=[0,1], b=[5,6];
 const f=(z,I)=>I.reduce((s,i)=>s+2**i*z[i],0);
 const xx=x.map((v,i)=>C.includes(i)?y[i]:v),yy=y.map((v,i)=>C.includes(i)?x[i]:v);
 ck(f(xx,a)-f(yy,a)===f(y,a)-f(x,a));ck(f(xx,b)-f(yy,b)===f(x,b)-f(y,b));
}
console.log(checks+" local quotient and component-swap checks passed");
