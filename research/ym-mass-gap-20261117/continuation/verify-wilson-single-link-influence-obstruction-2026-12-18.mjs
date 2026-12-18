// Exact local Wilson geometry and quaternion arithmetic (sqrt(3) kept formal).
import assert from "node:assert/strict";
let checks=0;
const check=(a,b)=>{assert.deepEqual(a,b);checks++;};
for(const L of [[4,4,4,4],[4,5,6,7],[7,4,5,6]]) for(const i of [0,1,2,3])
for(const x of [[0,0,0,0],L.map(l=>l-1),[1,2,1,2]]){
 const go=(z,d,s)=>z.map((v,k)=>k===d?(v+s+L[k])%L[k]:v);
 const key=(z,d)=>z.join(',')+':'+d;
 const paths=[];
 for(let j=0;j<4;j++) if(j!==i) for(const s of [-1,1]){
  const xj=go(x,j,s), xi=go(x,i,1), xij=go(xj,i,1);
  paths.push([key(s===1?x:xj,j), key(xj,i),key(s===1?xi:xij,j)]);
 }
 check(new Set(paths.flat()).size,18);
 check(paths.flat().includes(key(x,i)),false);
 for(let p=0;p<6;p++) for(let leg=0;leg<3;leg++){
  // x=2 Re q, y=2 Im q/sqrt(3); z,w=0.
  const other=[[2,0],[-1,1],[-1,-1],[2,0],[-2,0]];
  check(other.every(([a,b])=>a*a+3*b*b===4),true);
  check(other.reduce(([a,b],[c,d])=>[a+c,b+d],[0,0]),[0,0]);
  for(const sign of [-1,1]){
   const all=[...other];all.splice(p,0,[2*sign,0]);
   check(all.reduce(([a,b],[c,d])=>[a+c,b+d],[0,0]),[2*sign,0]);
  }
 }
}
console.log(checks+" exact geometry and quaternion checks");
