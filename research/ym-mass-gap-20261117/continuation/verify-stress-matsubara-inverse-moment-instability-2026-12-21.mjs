
import assert from 'node:assert/strict';
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}
function Q(a,b=1n){if(b===0n)throw Error("denominator");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}
const add=([a,b],[c,d])=>Q(a*d+b*c,b*d),mul=([a,b],[c,d])=>Q(a*c,b*d),div=([a,b],[c,d])=>Q(a*d,b*c),neg=([a,b])=>[-a,b],sub=(a,b)=>add(a,neg(b));
const one=Q(1n),zero=Q(0n),sum=a=>a.reduce(add,zero),prod=a=>a.reduce(mul,one);
let checks=0;
for(let m=0;m<=7;m++)for(let i=3;i<=13;i++)for(let k=0;k<12;k++){
 const d=Q(1n,2n**BigInt(i)), coeff=mul(Q(m%2===0?-1n:1n,BigInt(k+1)),d);
 const z=Array.from({length:m},(_,j)=>Q(BigInt((j+1)**2)));const a=[d,...Array.from({length:m+2},(_,j)=>Q(BigInt(j+1+k%3)))];
 const residue=a.map((x,j)=>div(prod([coeff,neg(x),...z.map(s=>sub(neg(x),s))]),prod(a.filter((_,l)=>l!==j).map(y=>sub(y,x)))));
 assert(residue[0][0]>0n);assert.deepEqual(sum(residue),zero);checks+=2;
 for(const v of [zero,...z,Q(1n,3n),Q(79n,11n),Q(100n)]){
  const exact=div(prod([coeff,v,...z.map(s=>sub(v,s))]),prod(a.map(x=>add(v,x))));
  const reconstructed=sum(residue.map((r,j)=>div(r,add(v,a[j]))));assert.deepEqual(exact,reconstructed);checks++;
 }
 const first=div(residue[0],prod([d,d,d]));assert(first[0]>0n);checks++;
}
console.log(checks);
