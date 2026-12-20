import assert from 'node:assert/strict';
let checks=0;
function ck(b){assert(b);checks++}
function br(a,b){
 const N=BigInt((a*a+b*b)*10000);
 let q=0n; while((q+1n)**2n<=N)q++;
 ck(q*q<=N&&N<(q+1n)**2n);
 return [q,q+1n];
}
function S(a,b){return br(a,b).map(q=>BigInt(100*a)+q)}
const [l42]=S(4,2),[,u12]=S(1,2),[,u102]=S(10,2);
ck(l42*l42>u12*u102);
const [,u43]=S(4,3),[l13]=S(1,3),[l103]=S(10,3);
ck(u43*u43<l13*l103);
const [r1]=br(1,2),[r10]=br(10,2);
ck(5n*(100n*r10+1000n*r1)<8n*r1*r10);
for(let k=1n;k<=2048n;k++){
 const n=[k,10n*k,4n*k,4n*k],m=[k+1n,10n*k+1n,4n*k-1n,4n*k-1n];
 const prod=x=>x.reduce((z,j)=>z*(j+1n),1n);
 ck(25n*prod(m)>=16n*prod(n));
 ck(n.every((j,i)=>m[i]-j===(i<2?1n:-1n)));
}
console.log(`${checks} integer assertions passed`);
