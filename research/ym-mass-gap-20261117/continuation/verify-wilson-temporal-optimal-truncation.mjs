import assert from 'node:assert/strict';
const G=[[3n,-1n]];
function mul(p,q,z){for(let i=0;i<p.length;i++)for(let j=0;j<q.length;j++)z[i+j]+=p[i]*q[j];}
for(let j=0;j<32;j++){
 const p=Array(j+3).fill(0n);
 for(let i=0;i<=j;i++)mul(G[i],G[j-i],p);
 for(let k=0;k<G[j].length;k++)p[k]+=2n*BigInt(j-2+k)*G[j][k];
 G.push(p);
}
assert.deepEqual(G[1],[-3n,-4n,1n]);
const fac=[1n];for(let i=1;i<=34;i++)fac.push(BigInt(i)*fac.at(-1));
for(let j=0;j<=32;j++){
 assert.equal(G[j].length,j+2);
 assert.ok(G[j].at(-1)!==0n);
 assert.ok(G[j].reduce((s,v)=>s+(v<0n?-v:v),0n) <= (2n**BigInt(2*j+1))*16n**BigInt(j+1)*fac[j]);
 let n=0n;for(let i=0;i<=j;i++)n+=fac[i]*fac[j-i];assert.ok(n<=3n*fac[j]);
}
console.log(JSON.stringify({exactOrders:G.length}));