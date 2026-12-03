import assert from 'node:assert/strict';
const fact=Array.from({length:28},(_,i)=>i).reduce((a,i)=>(a.push(i?BigInt(i)*a[i-1]:1n),a),[]);
const choose=(n,k)=>fact[n]/(fact[k]*fact[n-k]);
function types(k,d,pre=[]){if(d===1)return [[...pre,k]];return Array.from({length:k+1},(_,i)=>types(k-i,d-1,[...pre,i])).flat();}
let checks=0;
for(let k=1;k<=10;k++)for(let d=1;d<=6;d++){
  const T=types(k,d);assert.equal(BigInt(T.length),choose(k+d-1,d-1));checks++;
  let n=0n;
  for(const t of T){
    const mult=fact[k]/t.reduce((v,x)=>v*fact[x],1n);n+=mult;
    const H=t.reduce((v,j)=>v-(j?j/k*Math.log(j/k):0),0);
    assert.ok(Math.log(Number(mult))<=k*H+2e-12);
    checks++;
  }
  assert.equal(n,BigInt(d)**BigInt(k));checks++;
}
console.log(checks+' exact type counts and entropy checks passed');
