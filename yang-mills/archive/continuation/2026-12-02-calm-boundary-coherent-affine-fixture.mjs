// Interior incidence test: a constant (0,1) curvature is orthogonal
// to every free-edge variation when all boundary-boundary edges are fixed.
const step=(x,i)=>x.map((v,k)=>v+(k===i)), key=(x,i)=>[...x,i].join(",");
for(let H of [2,3,4,5]) {
 const B=x=>x.some(v=>v===0||v===H);
 const verts=[];for(let i=0;i<=H;i++)for(let j=0;j<=H;j++)for(let k=0;k<=H;k++)for(let l=0;l<=H;l++)verts.push([i,j,k,l]);
 const div=new Map();
 const add=(x,i,s)=>{const a=key(x,i);div.set(a,(div.get(a)??0)+s);};
 for(const x of verts)if(x[0]<H&&x[1]<H){
   add(x,0,1);add(step(x,0),1,1);add(step(x,1),0,-1);add(x,1,-1);
 }
 let free=0,shell=0,residual=0;
 for(const x of verts)for(let i=0;i<4;i++)if(x[i]<H){
  if(B(x)&&B(step(x,i))){shell++;continue;}
  free++;residual=Math.max(residual,Math.abs(div.get(key(x,i))??0));
 }
 if(residual)throw Error("coherent field is not stationary");
 console.log({H,free,shell,residual});
}
