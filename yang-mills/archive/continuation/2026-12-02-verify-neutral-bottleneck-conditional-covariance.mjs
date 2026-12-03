import assert from "node:assert/strict";
let count=0,state=69471;
const rnd=()=>((state=(Math.imul(1664525,state)+1013904223)>>>0)/4294967296);
const ck=x=>{assert.ok(x);count++};
function rows(K,logw){return K.map(row=>{const x=row.map((v,j)=>Math.exp(v+logw[j])),s=x.reduce((a,b)=>a+b,0);return x.map(v=>v/s)});}
const tv=(p,q)=>p.reduce((s,v,j)=>s+Math.abs(v-q[j]),0)/2;
for(let it=0;it<256;it++){
 const B=.03+4*rnd(),d=2+it%4;
 const K=Array.from({length:d},()=>Array.from({length:d},()=>B*(2*rnd()-1)));
 const logw=Array.from({length:d},()=>10*(2*rnd()-1));
 const P=rows(K,logw);
 for(let i=0;i<d;i++)for(let j=i+1;j<d;j++) ck(tv(P[i],P[j])<=Math.tanh(B)+1e-12);
 const exact=rows([[B,-B],[-B,B]],[0,0]);
 ck(Math.abs(tv(exact[0],exact[1])-Math.tanh(B))<1e-12);
}
const step=(x,d)=>x.map((v,i)=>i===d?v+1:v),key=(x,d)=>x.join(",")+"|"+d;
for(let line=4;line<=36;line++){
 const active=new Map(Array.from({length:line},(_,i)=>[key([i,0,0,0],1),i]));
 const pairs=new Map();
 for(let i=-1;i<=line;i++)for(let j=-1;j<=1;j++)for(let k=-1;k<=1;k++)for(let l=-1;l<=1;l++)
 for(let u=0;u<4;u++)for(let v=u+1;v<4;v++){
  const x=[i,j,k,l], f=[key(x,u),key(step(x,u),v),key(step(x,v),u),key(x,v)];
  const z=f.filter(a=>active.has(a)).map(a=>active.get(a));
  ck(z.length<=2);
  if(z.length===2){const [a,b]=z.sort((i,j)=>i-j);ck(b===a+1);pairs.set(a,(pairs.get(a)||0)+1);}
 }
 ck(pairs.size===line-1&&[...pairs.values()].every(x=>x===1));
}
ck(2*11/(3*Math.PI**2)<1&&4*11/(3*Math.PI**2)>1);
console.log(count+" actual-face incidence and conditional kernel checks passed");
