
import assert from 'node:assert/strict';
let checks=0;
for(const L of [4,6,8,12])for(const N of [4,6,8,12])for(let k=2;k<=L-2;k++){
 const d=[L,L,L,N], mod=(x,i)=>(x+d[i])%d[i], shift=(x,i)=>x.map((a,j)=>i===j?mod(a+1,j):a);
 const key=(x,i)=>[i,...x].join(',');
 const S=(x,i)=>i===0&&x[1]<k;
 const selected=new Set(Array.from({length:N/2},(_,j)=>key([0,0,0,2*j],0)));
 const walls=Array(N).fill(0),inc=new Map([...selected].map(e=>[e,0]));
 for(let t=0;t<N;t++)for(let x=0;x<L;x++)for(let y=0;y<L;y++)for(let z=0;z<L;z++)
 for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){
 const u=[x,y,z,t], links=[[u,i],[shift(u,i),j],[shift(u,j),i],[u,j]];
 const chosen=links.map(([a,b])=>key(a,b)).filter(e=>selected.has(e));assert(chosen.length<=1);checks++;
 if(j<3&&links.filter(([a,b])=>S(a,b)).length%2){
 walls[t]++;for(const e of chosen)inc.set(e,inc.get(e)+1);
 }
 }
 for(const n of walls){assert.equal(n,2*L**2);checks++;}
 for(const n of inc.values()){assert.equal(n,1);checks++;}
}
for(let k=1;k<=32;k++)for(let j=1;j<=50;j++){
 const q=2n**BigInt(j);
 const paid=q**BigInt(k),inverse=q*q;
 assert.equal(paid>=inverse,k>=2);checks++;
 if(k>=3){assert(paid>=inverse*q);checks++;}
}
console.log(checks);
