import assert from 'node:assert/strict';
let tests=0;const eq=(x,y)=>{assert.equal(x,y);tests++};
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n);
for(let step=1;step<=256;step++){
 const n=[BigInt(step),BigInt((step*7)%83-41),BigInt((step*13)%37-18),BigInt((step*19)%47-23)];
 const r2=dot(n,n), a=r2-2n*n[0]**2n,x=n.slice(1);
 const C=x.map((u,i)=>x.map((v,j)=>(i===j?a:0n)-2n*u*v));
 const sq=C.reduce((s,row)=>s+dot(row,row),0n);
 eq(sq,r2**2n+2n*a**2n);
 const off=x.flatMap((u,i)=>[u,-u]);eq(off.reduce((s,u)=>s+u,0n),0n);
 const mismatch=off.reduce((z,u,i)=>z+off.slice(i+1).reduce((s,v)=>s+(u-v)**2n,0n),0n);eq(mismatch,12n*dot(x,x));
 const W=(D,Z)=>off.map(u=>(D+u+Z)**2n);
 const W0=W(0n,0n), W1=W(0n,1n);
 for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)eq((W1[i]-W1[j])-(W0[i]-W0[j]),2n*(off[i]-off[j]));
}
const gcd=(a,b)=>b?gcd(b,a%b):a;
const mk=(a,b)=>{const g=gcd(a<0n?-a:a,b);return [a/g,b/g];};
const add=([a,b],[c,d])=>mk(a*d+b*c,b*d),mul=([a,b],[c,d])=>mk(a*c,b*d),factor=n=>{let p=1n;for(let i=2n;i<=n;i++)p*=i;return p;};
// Divided by pi^2, integral x_1^(2k)/(1+|x|^2)^(4+k).
const I=k=>mk(3n*factor(2n*k),4n*4n**k*factor(k)*factor(k+3n));
assert.deepEqual(I(0n),[1n,8n]);assert.deepEqual(I(1n),[1n,64n]);assert.deepEqual(I(2n),[3n,640n]);tests+=3;
const total=mul([8n,1n],add(add(mul([3n,1n],I(0n)),mul([-8n,1n],I(1n))),mul([8n,1n],I(2n))));
assert.deepEqual(total,[23n,10n]);assert.deepEqual(mul(total,[1n,24n]),[23n,240n]);tests+=2;
console.log(JSON.stringify({exactChecks:tests}));
