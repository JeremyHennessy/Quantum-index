// Exact binomial-tail + positive measurement-weight fixtures.
import assert from 'node:assert/strict';
const C=(n,k)=>{let v=1n;for(let j=1;j<=k;j++)v=v*BigInt(n-j+1)/BigInt(j);return v;};
let checks=0;
for(let k=1;k<=8;k++)for(let N=0;N<=24;N++){
 // q=2/3, 1-q=1/3. Put both finite sums over denominator 3^(N+k).
 let c=0n;
 for(let n=0;n<=N;n++)c+=C(n+k-1,k-1)*2n**BigInt(n)*3n**BigInt(N-n);
 let tail=0n;
 for(let j=0;j<k;j++)tail+=C(N+k,j)*2n**BigInt(N+k-j);
 assert.equal(c+tail,3n**BigInt(N+k));checks++;
}
for(const a of [.01,.001,.0001]){
 const s=2,k=3,M=5,q=Math.exp(-s*a);
 const t=(1-q)/(1-q*Math.exp(-a*M));
 const v=[0,1,3,8,15],m=[.07,.4,.2,.18,.15];
 const R=v.reduce((z,E,i)=>z+m[i]*((1-q)/(1-q*Math.exp(-a*E)))**k,0);
 const low=m.slice(0,3).reduce((x,y)=>x+y);
 assert.ok(R<=t**k+(1-t**k)*low+1e-14);
}
console.log(JSON.stringify({integerTailChecks:checks}));
