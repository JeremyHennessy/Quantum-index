const E=[[0,2],[0,3],[0,4],[0,5],[1,2],[1,3],[1,4],[1,5],[2,3],[2,4],[0,1]];
const pop=m=>m.toString(2).replaceAll("0","").length;
const has=(m,i,j)=>(m>>E.findIndex(([x,y])=>x===i&&y===j)&1)!==0;
let checked=0, maxTriangleFree=0,maxWithoutAllEdges=0;
for(let m=0;m<(1<<E.length);m++){
 let tf=true;for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)for(let k=j+1;k<6;k++)
  if(hasEdge(m,i,j)&&hasEdge(m,i,k)&&hasEdge(m,j,k))tf=false;
 if(tf)maxTriangleFree=Math.max(maxTriangleFree,pop(m));
 if(![1,2,3].every((i,j)=>[0,1,2].slice(0,j+1).every(k=>hasEdge(m,k,i))))
  maxWithoutAllEdges=Math.max(maxWithoutAllEdges,pop(m));
 checked++;
}
function hasEdge(m,i,j){let s=E.findIndex(([x,y])=>x===i&&y===j);return s>=0&&has(m,i,j);}
if(maxTriangleFree!==8||maxWithoutAllEdges!==10)throw Error("mask combinatorics");
const trine=[2,2,0,1,1,0],binary=[0,0,0,1,1,1];
for(const [a,n,k] of [[trine,3,10],[binary,2,8]]){
 if(E.filter(([u,v])=>a[u]!==a[v]).length!==k||a[0]!==a[1]||a[3]!==a[4]||
    Array.from({length:n},(_,i)=>a.filter(x=>x===i).length).some(x=>x!==6/n))throw Error("balanced witnesses");
 checked++;
}
for(let n=8;n<=120;n++)for(let J=1;J<=n;J++){
 const q0=Math.max(0,Math.ceil(J-0.125*n));
 const f=(J-q0+1)/(2*J+1);
 if(f<1/24)throw Error("rotation average coefficient");
 checked++;
}
console.log(checked+" graph, witness and rotation-average checks");
