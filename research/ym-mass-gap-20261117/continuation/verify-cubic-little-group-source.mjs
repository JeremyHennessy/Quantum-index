import assert from "node:assert/strict";
const perms=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
function cdim(k,L){
 const edges=Array.from({length:9},()=>[]);
 for(const p of perms)for(let mask=0;mask<8;mask++){
  const m=Array(3).fill(0);
  for(let i=0;i<3;i++)m[p[i]]=(((mask>>i)&1)?-k[i]:k[i])-k[p[i]];
  if(m.some(x=>x%L))continue;
  const sg=p.map(i=>(m.reduce((s,x,j)=>s+(j===i?0:x/L),0)%2)?-1:1);
  for(let i=0;i<3;i++)for(let j=0;j<3;j++)edges[3*i+j].push([3*p[i]+p[j],sg[i]*sg[j]]);
 }
 const val=Array(9).fill(0);let d=0;
 for(let j=0;j<9;j++)if(!val[j]){let good=true,stack=[j];val[j]=1;while(stack.length){
  const u=stack.pop();for(const [v,s] of edges[u]){if(val[v]===0){val[v]=val[u]*s;stack.push(v);}else if(val[v]!==val[u]*s)good=false;}
 }if(good)d++;}
 return d;
}
let count=0;
for(let L=5;L<=12;L++){
 let zeros=0;
 for(let x=0;x<L;x++)for(let y=0;y<L;y++)for(let z=0;z<L;z++){
  const k=[x,y,z],u=k.map(a=>Math.min(a,L-a)),p=u.filter(a=>2*a===L).length,t=new Set(u).size;
  const allowed=!p?(t===1?2:t===2?5:9):p>=2?4-p:(t===2?3:5);
  assert.equal(cdim(k,L),allowed);count++;
  if(allowed<=3)zeros++;
 }
 assert.equal(zeros,L%2?4*L-3:13*L-18);
}
console.log("Computed signed little-group commutants at",count,"momenta.");
