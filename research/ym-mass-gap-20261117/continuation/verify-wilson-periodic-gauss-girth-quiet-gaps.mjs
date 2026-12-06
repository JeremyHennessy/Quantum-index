import assert from "node:assert/strict";
// Sign-group arithmetic independently checks graph cancellation and cycle normalization.
// SU(2) is handled analytically in the accompanying note.
const M=256n;
const ab=x=>x<0n?-x:x;
const gs=[
 [4,[[0,1],[1,2],[2,3]],0],
 [4,[[0,1],[1,2],[2,3],[3,0]],4],
 [5,[[0,1],[1,2],[2,3],[3,0],[2,4]],4],
 [4,[[0,1],[1,2],[2,3],[3,0],[0,2]],3],
 [7,[[0,1],[1,2],[2,3],[3,0],[3,4],[4,5],[5,6],[6,3]],4],
 [7,[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,4]],3]
];
let fixtures=0, coefficients=0, leaves=0, singleCycles=0;
for(const [v,e,g] of gs)for(let seed=0;seed<18;seed++){
 const d=e.map((_,j)=>BigInt(1+(seed*23+j*7)%11)*(seed>>j%4&1?-1n:1n));
 const one=M**BigInt(e.length), states=1<<v, subsets=1<<e.length;
 const bound=Array(subsets).fill(0n);
 let total=0n;
 for(let mask=0;mask<states;mask++){
  const h=e.map(([a,b],j)=>((mask>>a^mask>>b)&1)?-d[j]:d[j]);
  total+=h.reduce((a,b)=>a*(M+b),1n);
  for(let s=0;s<subsets;s++)bound[s]+=h.reduce((a,b,j)=>a*((s>>j&1)?b:M),1n);
 }
 assert.equal(total,bound.reduce((a,b)=>a+b,0n));
 assert.equal(bound[0],one*BigInt(states));
 for(let s=1;s<subsets;s++){
  let deg=Array(v).fill(0), count=0;
  for(let j=0;j<e.length;j++)if(s>>j&1){deg[e[j][0]]++;deg[e[j][1]]++;count++;}
  if(deg.includes(1)){assert.equal(bound[s],0n);leaves++;}
  if(!g||count<g)assert.equal(bound[s],0n);
  coefficients++;
 }
 if(!g)assert.equal(total,one*BigInt(states));
 if(v===4&&g===4&&e.length===4){assert.equal(total,(one+d.reduce((a,b)=>a*b,1n))*BigInt(states));singleCycles++;}
 fixtures++;
}
console.log({fixtures,coefficients,leaves,singleCycles});
