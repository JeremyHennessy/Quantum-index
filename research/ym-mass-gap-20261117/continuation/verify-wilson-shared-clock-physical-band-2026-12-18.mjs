// Exact checks of integer band isolation, occupied-edge graph and box count.
import assert from 'node:assert/strict';
let checks=0;
function eq(a,b){assert.deepEqual(a,b);++checks;}
const possible=new Set([0]);
for(let w=1;w<=30;w++)if([3,8,15,24].some(x=>possible.has(w-x)))possible.add(w);
eq([...possible].filter(k=>k<=14),[0,3,6,8,9,11,12,14]);
for(let k=0;k<=10000;k++){
  // delta=1/26: compare endpoints with half-integer separators after clearing denominators
  eq(k*54<23*26,k<=11);
  eq(k*50>25*26,k>=14);
  eq(k*50>23*26,k>=12);
}
eq(13*50>25*26,false); // strict delta<1/26 is needed at the worst integer neighbour
eq(12*54<25*26,true);
function graph(n){
  const id=(i,j,k)=>(i*n+j)*n+k;
  const adj=Array.from({length:n**3},()=>[]);
  for(let i=0;i<n;i++)for(let j=0;j<n;j++)for(let k=0;k<n;k++){
    const a=id(i,j,k);
    for(const [di,dj,dk] of [[1,0,0],[0,1,0],[0,0,1]])if(i+di<n&&j+dj<n&&k+dk<n){
      const b=id(i+di,j+dj,k+dk);adj[a].push(b);adj[b].push(a);
    }
  }return adj;
}
for(let n=2;n<=10;n++){
  const a=graph(n), cycles=new Set();
  for(let x=0;x<a.length;x++)for(const y of a[x])for(const z of a[y]){
    if(z===x)continue;
    eq(a[z].includes(x),false);
    for(const w of a[z])if(w!==y&&a[w].includes(x))cycles.add([x,y,z,w].sort((a,b)=>a-b).join(','));
  }
  eq(cycles.size,3*n*(n-1)**2);
}
console.log(checks+" exact checks");
