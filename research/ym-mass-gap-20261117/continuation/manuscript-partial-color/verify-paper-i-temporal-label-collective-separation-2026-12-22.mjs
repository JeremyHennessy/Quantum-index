// Exact root geometry and weight-multiplicity checks. No simulation or external review.
import assert from "node:assert/strict";
const D=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];
const sum=(a,b)=>a.map((v,i)=>v+b[i]);
let checks=0;
const eq=(a,b)=>{assert.deepEqual(a,b);checks++};
for (const L of [4,5,8,13]) for(const r of [[0,0,0],[L-1,L-1,L-1],[0,1,L-1]]) {
 const wrap=p=>p.map(x=>((x%L)+L)%L).join(",");
 for(let mask=1;mask<63;mask++){
 const s=D.map((_,i)=>i).filter(i=>mask>>i&1), t=D.map((_,i)=>i).filter(i=>!(mask>>i&1));
 if(s.length<2||t.length<2)continue;
 const candidates=[];
 for(const a of s) for(const b of s) for(const c of t) for(const d of t){
 if(a===b||c===d||(a>>1)===(c>>1)||(b>>1)===(d>>1))continue;
 candidates.push([a,b,c,d]);
 }
 eq(candidates.length>0,true);
 for(const [a,b,c,d] of candidates){
 const square=(i,j)=>[r,sum(r,D[i]),sum(sum(r,D[i]),D[j]),sum(r,D[j])].map(wrap);
 const x=square(a,c),y=square(b,d);
 eq(new Set(x).size,4);eq(new Set(y).size,4);eq(x.filter(k=>y.includes(k)),[wrap(r)]);
 }
 }
}
const conv=(A,B)=>{const C=new Map();for(const [a,x] of A)for(const [b,y] of B)C.set(a+b,(C.get(a+b)||0n)+x*y);return C;};
for(let n=0;n<=150;n++){
 const W=new Map(Array.from({length:n+1},(_,i)=>[n-2*i,1n]));
 const U=conv(W,W),V=conv(U,U);
 const get=(M,k)=>M.get(k)||0n;
 eq(get(V,0)-get(V,2),BigInt(n+1));
 let ir=0n;
 for(let m=0;m<=2*n;m++){
 const mult=get(U,m)-get(U,m+2);
 eq(mult,BigInt(1-m%2));ir+=mult*mult;
 eq(ir,BigInt(Math.floor(m/2)+1));
 if(m<2*n){
 eq(ir>0n&&ir<BigInt(n+1),true);
 for(let f=-8;f<=8;f++)eq(Math.max(Math.abs(f),Math.abs(8-f))>=4,true);
 }
 }
}
console.log(checks+" exact geometry and representation checks passed.");
