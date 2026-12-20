import assert from 'node:assert/strict';
const G=[];
for(let a=0;a<3;a++)for(let b=0;b<3;b++)for(let c=0;c<3;c++)if(new Set([a,b,c]).size===3)G.push([a,b,c]);
const idx=p=>G.findIndex(g=>g.every((x,i)=>p[i]===x));
const mul=(a,b)=>idx(G[b].map(i=>G[a][i]));
const inv=a=>G.findIndex((_,b)=>mul(a,b)===0);
let checks=0;
// Keep all unswapped path rotations and one endpoint of the swapped link fixed.
for(let a=0;a<6;a++)for(let b=0;b<6;b++)for(let fixed=0;fixed<6;fixed++){
 const counts=Array(6).fill(0);
 for(let fresh=0;fresh<6;fresh++) counts[mul(mul(mul(fresh,a),inv(fixed)),b)]++;
 for(const n of counts){assert.equal(n,1);checks++;}
}
// Three disjoint selected endpoints and arbitrary fixed bases give 6^3 independent tuples.
for(let shift=0;shift<6;shift++){
 const seen=new Map();
 for(let i=0;i<6;i++)for(let j=0;j<6;j++)for(let k=0;k<6;k++){
  const key=[mul(i,shift),mul(shift,j),mul(inv(shift),k)].join(',');
  seen.set(key,(seen.get(key)??0)+1);
 }
 assert.equal(seen.size,216);checks++;
 for(const n of seen.values()){assert.equal(n,1);checks++;}
}
// Exact probability numerators for iid cap counts and the union-over-subsets bound.
for(let k=1;k<=20;k++)for(let den=2n;den<=9n;den++)for(let cap=1n;cap<den;cap++){
 const m=Math.ceil(k/2),power=BigInt(k), r=BigInt(m);let choose=1n,p=0n;
 for(let j=0;j<=k;j++){
  if(j>=m)p+=choose*cap**BigInt(j)*(den-cap)**BigInt(k-j);
  if(j<k)choose=choose*BigInt(k-j)/BigInt(j+1);
 }
 assert(p<=2n**power*cap**r*den**(power-r));checks++;
}
console.log(checks+' exact conditional Haar, independent footprint, and majority bounds');
