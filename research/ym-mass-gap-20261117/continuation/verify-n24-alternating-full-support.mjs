import assert from 'node:assert/strict';
const edges=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)edges.push([i,j]);
const matches=[];
for(let i=0;i<edges.length;i++)for(let j=i+1;j<edges.length;j++)for(let k=j+1;k<edges.length;k++){
 const pack=[edges[i],edges[j],edges[k]];
 if(new Set(pack.flat()).size===6)matches.push(pack);
}
const parity=p=>p.reduce((s,x,i)=>s+p.slice(i+1).filter(y=>y<x).length,0)%2;
const list=(n)=>Array.from({length:n+1},(_,j)=>j);
let checks=0;
assert.equal(matches.length,15);
for(const pack of matches){
 for(let i=0;i<3;i++){
   let perm=[0,1,2,3,4,5];const [a,b]=pack[i];[perm[a],perm[b]]=[perm[b],perm[a]];
   assert.equal(parity(perm),1);checks++;
 }
 for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
   let perm=[0,1,2,3,4,5];const [a,b]=pack[i],[c,d]=pack[j];[perm[a],perm[b],perm[c],perm[d]]=[c,d,a,b];
   assert.equal(parity(perm),0);checks++;
 }
}
for(let n=2;n<=48;n+=2)for(let K=0;K<=9;K++)for(let a of list(Math.min(n,Math.floor(K/2))))for(let b of list(Math.min(n,Math.floor(K/2)))){
 for(const c of list(n)){
   // Independent SU(2) tensor-product highest-weight multiplicity:
   // number of weight c (physical spin projection) minus weight c+1.
   const w=(k)=>list(2*a).filter(h=>Math.abs(k-(h-a))<=b).length;
   const tri=w(c)-w(c+1);
   assert.equal(tri,Number(Math.abs(a-b)<=c&&c<=a+b));checks++;
   if((a%2)*(b%2)*(c%2)*tri){
      assert(new Set([a,b,c]).size<3);
      assert.equal((a+b+c)%2,1);checks+=2;
   }
 }
}
assert(3+5>=7&&Math.abs(3-5)<=7&&new Set([3,5,7]).size===3);checks++;
console.log({checks});
