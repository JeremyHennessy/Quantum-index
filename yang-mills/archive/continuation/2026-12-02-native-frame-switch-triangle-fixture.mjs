// Exhaust sampled embedded coordinate triangles; exact singleton and forest checks.
let seed=28,k=0,trivial=0,multiple=0;
const rnd=n=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return Math.floor(seed/4294967296*n);};
const order=()=>{const a=[0,1,2,3];for(let i=3;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;};
function route(x,y,d,edges,planes){
 const p=[...x];
 for(const i of d)while(p[i]!==y[i]){
  const sign=p[i]<y[i]?1:-1,cur=[...p];p[i]+=sign;
  const low=(sign>0?cur:p).slice(),key=i+":"+low.join(",");
  edges.set(key,(edges.get(key)||0)+1);
  const plane=i+":"+low[i], side=planes.get(plane)||[0,0];side[sign>0?0:1]++;planes.set(plane,side);
 }
}
for(let n=0;n<4096;n++){
 const x=Array.from({length:4},()=>rnd(7)-3),y=Array.from({length:4},()=>rnd(7)-3),o=[0,0,0,0];
 const edge=new Map(), cut=new Map(), l=order();
 route(o,x,l,edge,cut);route(x,y,order(),edge,cut);route(y,o,[...l].reverse(),edge,cut);
 for(const v of cut.values())if(v[0]!==1||v[1]!==1)throw Error("coordinate hyperplane");
 const unique=[...edge.values()].filter(x=>x===1).length;
 if(unique===1||unique%2)throw Error("singleton pairs");
 if(unique)multiple++;else{
  trivial++;
  const parent=new Map(),root=v=>{if(!parent.has(v))parent.set(v,v);return parent.get(v)===v?v:root(parent.get(v));};
  for(const e of edge.keys()){
   const [i,u]=e.split(":"),b=u.split(",").map(Number);b[Number(i)]++;
   const a0=root(u),a1=root(b.join(","));
   if(a0===a1)throw Error("forest test"); parent.set(a0,a1);
  }
 }
 k++;
}
console.log(k+" native route geometry checks, "+trivial+" forests and "+multiple+" singleton pairs.");
