import assert from "node:assert/strict";
const cuts=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]];
let checked=0;
for(const [n,k] of [[8,2],[12,2],[16,4],[24,6],[27,7],[32,8],[36,8],[40,10],[64,16]]){
 const b=(n-k)/2;if(!Number.isInteger(b)||3*b<=n||n<=3*k+2)continue;
 const target=new Set();let total=0;
 for(let i=0;i<=n;i++)for(let j=0;j<=n;j++)for(let q=0;q<=n;q++){
  const z=2*n-i-j-q;if(z<0||z>n)continue;const e=[i,j,q,z];
  const belong=cuts.map(([x,y],h)=>e[x]+e[y]<=n-b?h:-1).filter(h=>h>=0);
  assert.ok(belong.length<=2);
  if(!belong.includes(0)||belong.length!==2)continue;
  const survives=j>k&&(z<b||z>n-b);
  assert.equal(survives,belong.includes(1));
  if(survives){
   const a=[i,k-i-(j-b),k-i-(q-b)];assert.ok(a.every(x=>x>=0)&&a.reduce((s,x)=>s+x,0)<=k);
   target.add(a.join(","));total++;
  }
 }
 assert.equal(total,(k+1)*(k+2)*(k+3)/6);assert.equal(target.size,total);checked++;
}
console.log("Exact support partition and simplex cardinality verified for",checked,"finite parameter cases.");
