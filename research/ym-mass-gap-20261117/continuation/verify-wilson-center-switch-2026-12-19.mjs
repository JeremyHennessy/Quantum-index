// Node 20+. Exact finite cubical-subcomplex checks of center-cycle identities.
import assert from 'node:assert/strict';
let checks=0;const check=x=>{assert(x);checks++};
const L=4,axes=[0,1,2,3],pairs=axes.flatMap(i=>axes.filter(j=>j>i).map(j=>[i,j]));
const plus=(v,i)=>v.map((x,k)=>k===i?(x+1)%L:x);
const vertices=[], faces=[], byFace=new Map(), edgeIndex=new Map();
for(let a=0;a<L;a++)for(let b=0;b<L;b++)for(let c=0;c<L;c++)for(let d=0;d<L;d++)vertices.push([a,b,c,d]);
for(const v of vertices)for(const i of axes)edgeIndex.set(v.join("")+i,edgeIndex.size);
const ekey=(v,i)=>edgeIndex.get(v.join("")+i);
function face(v,i,j){
 if(i>j)[i,j]=[j,i];
 const k=v.join("")+i+j;
 if(!byFace.has(k)){byFace.set(k,faces.length);faces.push({v,i,j,edges:[ekey(v,i),ekey(v,j),ekey(plus(v,i),j),ekey(plus(v,j),i)]});}
 return byFace.get(k);
}
function cube(v,i,j,k){for(const [a,b,c] of [[i,j,k],[i,k,j],[j,k,i]]){face(v,a,b);face(plus(v,c),a,b);}}
cube([0,0,0,0],0,1,2);cube([0,0,0,1],0,1,3);cube([1,1,0,0],0,2,3);
for(const v of vertices){
 if(v[2]===0&&v[3]===0)face(v,0,1);
 if(v[0]===0&&v[1]===0)face(v,2,3);
}
const bit=i=>1n<<BigInt(i),has=(s,i)=>(s&bit(i))!==0n;
const domain=faces.reduce((a,_,i)=>a|bit(i),0n);
const constraints=new Map();
for(let i=0;i<faces.length;i++)for(const e of faces[i].edges)constraints.set(e,(constraints.get(e)||0n)|bit(i));
const rows=[...constraints.values()], pivots=[];let r=0;
for(let i=0;i<faces.length;i++){
 const j=rows.findIndex((v,k)=>k>=r&&has(v,i));if(j<0)continue;
 [rows[r],rows[j]]=[rows[j],rows[r]];
 for(let k=0;k<rows.length;k++)if(k!==r&&has(rows[k],i))rows[k]^=rows[r];
 pivots.push(i);r++;
}
let cycles=[0n];
for(let i=0;i<faces.length;i++)if(!pivots.includes(i)){
 let f=bit(i);for(let j=0;j<pivots.length;j++)if(has(rows[j],i))f|=bit(pivots[j]);
 cycles.push(...cycles.map(c=>c^f));
}
check(cycles.length>4);
const parity=x=>{let b=0;while(x){x&=x-1n;b^=1;}return b;};
function degree(s){
 let result=0;
 for(let k=0;k<pairs.length;k++){
  const [u,v]=pairs[k], counts=Array(L*L).fill(0);
  for(let i=0;i<faces.length;i++){const f=faces[i];if(f.i===u&&f.j===v&&has(s,i))counts[f.v[u]*L+f.v[v]]^=1;}
  check(counts.every(x=>x===counts[0]));result|=counts[0]<<k;
 }
 return result;
}
const N=faces.length, adj=faces.map((f,i)=>faces.flatMap((g,j)=>i!==j&&g.edges.some(e=>f.edges.includes(e))?[j]:[]));
function comp(s,i) {
 let m=bit(i), queue=[i];for(let k=0;k<queue.length;k++)for(const j of adj[queue[k]])if(has(s,j)&&!has(m,j)){m|=bit(j);queue.push(j);}
 return m;
}
function weight(s){return faces.reduce((w,_,i)=>has(s,i)?w:w*BigInt(2+(i%5)),1n);}
const data=cycles.map(s=>{check(rows.every(v=>parity(v&s)===0));return {s,h:degree(s),w:weight(s)};});
const byMask=new Map(data.map(x=>[x.s,x]));
const total=data.reduce((a,b)=>a+b.w,0n),z=data.filter(x=>x.h===0),z0=z.reduce((a,b)=>a+b.w,0n);
check(64n*z0>=total);
for(let chi=0;chi<64;chi++){
 const coeff=data.reduce((a,b)=>a+(parity(BigInt(chi&b.h))?-b.w:b.w),0n);check(coeff>=0n);
}
let pairsChecked=0;
const eligible=faces.map((_,i)=>i).filter(i=>z.some(x=>has(x.s,i))).slice(0,10);
for(const p of eligible)for(const q of eligible){
 const ep=z.reduce((a,b)=>a+(has(b.s,p)?b.w:0n),0n);
 const eq=z.reduce((a,b)=>a+(has(b.s,q)?b.w:0n),0n);
 const epq=z.reduce((a,b)=>a+(has(b.s,p)&&has(b.s,q)?b.w:0n),0n);
 let kept=0n;
 for(const a of z)for(const b of z){
  const ds=a.s^b.s;if(!has(ds,p)||!has(ds,q))continue;
  const C=comp(ds,p),sign=(has(a.s,p)===has(a.s,q))?1n:-1n;
  if(!has(C,q)&&degree(C)===0){
   const x=byMask.get(a.s^C),y=byMask.get(b.s^C);
   check(x?.h===0&&y?.h===0&&x.w*y.w===a.w*b.w&&has(x.s,p)!==has(a.s,p)&&has(x.s,q)===has(a.s,q));
  }else kept+=sign*a.w*b.w;
 }
 check(kept===2n*(epq*z0-ep*eq));pairsChecked++;
}
for(const [i,a] of data.entries())for(const b of data.slice(i)){
 const U=(a.s|b.s)&domain;if(!U)continue;
 const p=faces.findIndex((_,j)=>has(U,j));
 const C=comp(U,p),x=byMask.get(a.s^ (C&a.s)),y=byMask.get(b.s^(C&b.s));
 check(!!x&&!!y);
}
console.log(JSON.stringify({checks,faces:N,closedCycles:cycles.length,boundaries:z.length,markedPairs:pairsChecked}));
