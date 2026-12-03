// Pure integer verification: both full thermal curves coincide at tested periods.
import assert from 'node:assert/strict';
let count=0,periods=0;
const cases=[[12,24],[3],[4,10,17],[2,3,11,19],Array.from({length:12},(_,i)=>2+2*i)];
for(const P of cases){
 let q=[1n];
 for(const p of P){const t=Array(q.length+1).fill(0n),R=2n**BigInt(p);
  for(let i=0;i<q.length;i++){t[i]-=q[i];t[i+1]+=R*q[i];}q=t;
 }
 const even=q.map(x=>x>0n?x:0n),odd=q.map(x=>x<0n?-x:0n);
 assert.notEqual(even[0],odd[0]);
 for(const p of P){
  function numerator(a,d){return a.reduce((v,x,i)=>v+x*2n**BigInt(p*(q.length-1-i)),0n)*(2n**BigInt(d)+2n**BigInt(p-d));}
  for(let d=0;d<=p;d++){assert.equal(numerator(even,d),numerator(odd,d));count++;}
  periods++;
 }
}
console.log(JSON.stringify({cases:cases.length,periods,allLags:count}));
