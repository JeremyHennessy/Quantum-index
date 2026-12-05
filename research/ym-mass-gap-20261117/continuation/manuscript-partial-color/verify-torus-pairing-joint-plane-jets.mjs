// Exact BigInt coefficient diagnostic; no FFT or floating-point rank claims.
import assert from "node:assert/strict";
const W=Array.from({length:5},(_,i)=>128**i);
const add=(m,k,c)=>{const v=(m.get(k)||0n)+c;if(v)m.set(k,v);else m.delete(k);};
const timesDelta=m=>{
 for(let i=0;i<5;i++)for(let j=i+1;j<5;j++){
   const z=new Map();for(const [k,c] of m){add(z,k+W[j],c);add(z,k+W[i],-c);}m=z;
 }return m;
};
const decode=k=>W.map(x=>Math.floor(k/x)%128);
const dot=(a,b)=>{let n=0n;for(const [k,c] of a)n+=c*(b.get(k)||0n);return n;};
const low=(a,q,s)=>a.some(v=>v<=q)||a.some((v,i)=>a.slice(i+1).some(w=>v+w<=s));
let positive=0,shifts=0,exactQuarter=0;
for(let seed=1;seed<=30;seed++){
 const m=new Map();for(let i=0;i<6;i++){
   const a=W.map((_,j)=>(seed*(j+3)+i*i*(j+5)+7*i+2*j)%9);
   add(m,a.reduce((u,v,j)=>u+v*W[j],0),BigInt(i%2?-i-1:i+1));
 }
 assert.ok(m.size>0);
 const powers=[m];for(let r=1;r<=4;r++)powers.push(timesDelta(powers[r-1]));
 for(let r=0;r<=4;r++){
   const e=2*Math.floor(r/2), shift=2*e*W.reduce((x,y)=>x+y,0);
   const u=new Map([...powers[r-e]].map(([k,c])=>[k+shift,c]));
   const expected=dot(powers[r-e/2],powers[r-e/2]);
   assert.equal(dot(powers[r],u),expected);
   assert.ok(expected>0n);
   positive++;
   for(const k of powers[r-e].keys()){
     const a=decode(k),b=decode(k+shift);
     assert.ok(b.every((v,i)=>v===a[i]+2*e));
     const q=seed%8,s=seed%15;
     assert.equal(low(b,q,s),low(a,q-2*e,s-4*e));
     shifts++;
   }
 }
}
for(let n=4;n<=4000;n++){
 const K=Math.floor(n/4),q=Math.floor(K/2),k=K-((K-n)%2+2)%2,s=(n+k)/2;
 const a=2*Math.ceil((q+1)/4),b=2*Math.ceil((s+1)/8);
 assert.ok(2*a>q&&2*(a-2)<=q);
 assert.ok(4*b>s&&4*(b-2)<=s);
 if(k>=0)assert.ok(2*b>q);
 exactQuarter++;
}
console.log(JSON.stringify({positive,shifts,exactQuarter}));
