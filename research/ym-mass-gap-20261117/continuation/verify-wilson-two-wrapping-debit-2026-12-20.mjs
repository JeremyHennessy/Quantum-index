// Exact finite GF(2) tests for the component-character upper certificate.
// Run: node verify-wilson-two-wrapping-debit-2026-12-20.mjs
let checks=0;const ok=(x)=>{if(!x)throw Error("identity failed");checks++};
function test(h){
 const k=h.length,N=2**k;let ker=[];const v=Array(N).fill(0);
 for(let s=1;s<N;s++){const l=s&-s;v[s]=v[s^l]^h[Math.log2(l)]}
 for(let s=0;s<N;s++)if(v[s]===0)ker.push(s);
 ok(ker.at(-1)===N-1);const rank=k-Math.log2(ker.length);
 const g=new Map();for(let i=0;i<k;i++){const c=ker.map(s=>(s>>i)&1).join("");g.set(c,[...(g.get(c)??[]),i])}
 ok(k-g.size<=rank);ok([...g.values()].filter(x=>x.length>1).flat().length<=2*rank);
 for(const c of g.values())for(const i of c)for(let j=0;j<k;j++)if(i!==j){
  const tied=c.includes(j);const mask=(N-1)^((1<<i)|(1<<j));let span=false;
  for(let s=mask;;s=(s-1)&mask){if(v[s]===h[i])span=true;if(!s)break}
  ok(tied===!span);
  if(tied){ok(h[i]!==0&&h[j]!==0);const parity=(x)=>{let z=0;while(x){z^=1;x&=x-1}return z};
   ok(Array.from({length:64},(_,u)=>u).some(u=>h.every((x,l)=>parity(u&x)===(l===i||l===j?1:0))));
  }
 }
}
for(let k=2;k<=6;k++)for(let n=0;n<8**(k-1);n++){let a=[],x=0;for(let i=0;i<k-1;i++){const j=(n>>(3*i))&7;a.push(j);x^=j}test([...a,x])}
test([1,1]);test([1,1,1,1]);test([1,2,4,8,16,32,63]);
console.log(checks+" exact checks");
