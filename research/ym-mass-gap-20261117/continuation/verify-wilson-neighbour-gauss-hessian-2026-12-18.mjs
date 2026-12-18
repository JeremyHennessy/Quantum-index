import assert from 'node:assert/strict';
const F=A=>A.flat().reduce((s,x)=>s+x*x,0n), z=()=>Array.from({length:3},()=>Array(3).fill(0n)), add=(A,B)=>A.map((r,i)=>r.map((x,j)=>x+B[i][j]));
let checks=0;
for(let seed=1n;seed<=12010n;seed++){
 const c=[(seed*7n)%31n-15n,(seed*13n)%29n-14n,(seed*17n)%23n-11n];
 const H=Array.from({length:3},(_,i)=>Array.from({length:3},(_,j)=>(seed*BigInt(3+i+j)+BigInt(i*j))%93n-46n));
 const [x,y,w]=c;
 const S=[[0n,w,-y],[-w,0n,x],[y,-x,0n]];
 assert.equal(F(S),2n*c.reduce((a,v)=>a+v*v,0n));checks++;
 for(const sign of [-1n,1n]){
   const A=add(H,S.map(row=>row.map(v=>sign*v)));
   assert.equal(F(A),F(H)+F(S));checks++;
   const siblings=Array.from({length:4},(_,k)=>A.map((row,i)=>row.map((_,j)=>(seed*BigInt(13+i+k)+BigInt(j*j+k*i))%29n-14n)));
   const sum=siblings.reduce(add,z());
   siblings.push(A.map((row,i)=>row.map((v,j)=>-v-sum[i][j])));
   assert.equal(F(siblings.reduce(add,z())),F(A));checks++;
   assert.ok(5n*siblings.reduce((t,M)=>t+F(M),0n)>=F(A));checks++;
 }
 const tr=H.reduce((s,row,i)=>s+row[i],0n);
 assert.ok(3n*F(H)>=tr*tr);checks++;
}
console.log("Exact Gauss–Hessian checks:",checks);
