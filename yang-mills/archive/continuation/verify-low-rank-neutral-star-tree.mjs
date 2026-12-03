import assert from 'node:assert/strict';
const vals=[[1,0,0,0],[-1,0,0,0],[0,1,0,0],[0,-1,0,0],[0,0,1,0],[0,0,-1,0],[0,0,0,1],[0,0,0,-1]];
function prod(x,y){
 const [a,b,c,d]=x,[e,f,g,h]=y;
 const z=[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e];
 return vals.findIndex(v=>v.every((t,i)=>t===z[i]));
}
const table=vals.map(x=>vals.map(y=>prod(x,y)));
const inverse=table.map(row=>row.indexOf(0));
const parent=[0,0,1,1,2],child=[2,3,4,5,1]; // (+x,-x,+y,-y,+z,-z)
for(let k=0;k<5;k++)assert.notEqual(parent[k]>>1,child[k]>>1);
let expected=[1];
for(let k=0;k<5;k++){
 const next=Array(expected.length+2).fill(0);
 for(let j=0;j<expected.length;j++){
  next[j]+=expected[j];next[j+1]+=6*expected[j];next[j+2]+=expected[j];
 }
 expected=next;
}
for(const twist of [[0,0,0,0,0],[2,4,6,1,7],[6,3,2,5,4]]){
 const hist=Array(11).fill(0);const seen=new Uint8Array(8**6);
 for(let code=0;code<8**6;code++){
   const U=Array.from({length:6},(_,j)=>(code>>(3*j))&7);
   let rank=U[0],sum=0;
   for(let k=0;k<5;k++){
     const x=table[table[U[parent[k]]][twist[k]]][inverse[U[child[k]]]];
     rank=8*rank+x;sum+=1-vals[x][0];
   }
   assert.equal(seen[rank],0);seen[rank]=1;hist[sum]++;
 }
 assert.deepEqual(hist,expected.map(x=>8*x));
}
for(let L=0;L<=1024;L++){
 const D=BigInt((L+1)*(L+2)/2)**6n;
 if(L>0)assert.ok(D>BigInt(L*(L+1)/2)**6n);
}
console.log(JSON.stringify({groupAssignments:3*8**6,rankChecks:1025}));