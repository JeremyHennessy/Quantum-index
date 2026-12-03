/* Sparse radial packing and actual center-sheet collective repair fixtures. */
const assert=(ok,msg)=>{if(!ok)throw Error(msg);};
const pos=(v,j,p=1)=>v.map((a,i)=>a+(i===j?p:0));
function* sites(n){for(let a=0;a<n;a++)for(let b=0;b<n;b++)for(let c=0;c<n;c++)for(let d=0;d<n;d++)yield [a,b,c,d];}
const sign=(x,j)=>j===0&&x[0]===2&&x[2]>=4&&x[2]<=9?-1:1;
const g=x=>x===4?1:x===5?.5:0;
const h=(x,y,n)=>x>=2&&x<2+n&&y>=2&&y<2+n?1:0;
const v=(x,j,n)=>j===0&&x[0]===2?g(x[2])*h(x[1],x[3],n):0;
let centre=0;
for(const n of [7,8,12,16]){
 let q=0,u=0,gain=0,moves=0;
 for(const x of sites(n+6))for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){
  const a=pos(x,i),b=pos(x,j);
  const sig=sign(x,i)*sign(a,j)*sign(b,i)*sign(x,j);
  const d=v(x,i,n)+v(a,j,n)-v(b,i,n)-v(x,j,n);
  if(d===0)continue;
  q+=sig*d*d;u+=d*d;gain+=sig*(1-Math.cos(d/4));moves++;
 }
 assert(q===-.5*n*n+5*n&&u===1.5*n*n+5*n,"signed and unsigned curl energy");
 if(n===12)assert(gain<-.33&&moves===528,"strict improvement at exact central template");
 centre++;
}
const n=14;
const mod=t=>(t+n)%n, step=(x,j,d)=>pos(x,j,d).map(mod);
let active=0, max=0, negative=0;
const s=(x,i,j)=>sign(x,i)*sign(step(x,i,1),j)*sign(step(x,j,1),i)*sign(x,j);
for(const x of sites(n)){
 for(let i=0;i<4;i++){
  let k=0;
  for(let j=0;j<4;j++)if(i!==j){
   const lo=Math.min(i,j),hi=Math.max(i,j);
   if(s(x,lo,hi)<0)k++;
   if(s(step(x,j,-1),lo,hi)<0)k++;
  }
  if(k>0)active++;
  max=Math.max(max,k);
 }
 for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)if(s(x,i,j)<0)negative++;
}
assert(max===1&&negative===2*n*n&&active===8*n*n,"all links individually maximize conditional weight");
for(let L=1;L<=1024;L++){
 const graph=Array.from({length:L},(_,i)=>Array.from({length:18},(_,d)=>d%2?i-(d+1)/2:i+(d+2)/2).filter(j=>0<=j&&j<L));
 const marked=new Set(Array.from({length:L},(_,i)=>i).filter(i=>i%4!==0));
 const starting=marked.size, chosen=[];
 for(const i of marked){chosen.push(i);marked.delete(i);for(const j of graph[i])marked.delete(j);}
 assert(chosen.length>=starting/19&&chosen.every((x,j)=>chosen.slice(j+1).every(y=>!graph[x].includes(y))),"deterministic conflict-free packing");
}
console.log(centre+" collective rotation geometries, full 14⁴ center field and 1,024 sparse packing cases passed");
