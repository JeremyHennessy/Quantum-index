import assert from "node:assert/strict";
let count=0;
const ck=x=>{assert.ok(x);count++};
const L=12, add=(x,j,d=1)=>x.map((v,k)=>k===j?(v+d+L)%L:v), layer=x=>+(4<=x[0]&&x[0]<8);
const edge=(x,j)=>1+j+4*x.reduce((a,b)=>a*L+b,0);
const rev=a=>a.slice().reverse().map(q=>-q);
function path(x,j,shifted){
 if(!shifted)return[edge(x,j)];
 const y=add(x,1,layer(x));
 if(j!==0)return[edge(y,j)];
 const delta=layer(add(x,0))-layer(x), top=add(y,0);
 return [edge(y,0),...(delta>0?[edge(top,1)]:delta<0?[-edge(add(top,1,-1),1)]:[])];
}
function reduce(a){
 const b=[];
 for(const q of a){if(b.at(-1)===-q)b.pop();else b.push(q);}
 while(b.length>1&&b[0]===-b.at(-1)){b.shift();b.pop();}
 return b;
}
const face=(x,j,k,s)=>reduce([...path(x,j,s),...path(add(x,j),k,s),...rev(path(add(x,k),j,s)),...rev(path(x,k,s))]);
for(let y=0;y<L;y++)for(let t=0;t<L;t+=2){
 const x=[3,y,t,(y+t)%L], U=edge(x,0), V=edge(add(add(x,0),1),2);
 function hits(s){
  let out=[];
  for(let n=2;n<=4;n++)for(let dy=-2;dy<=2;dy++)for(let dt=-1;dt<=1;dt++)for(let dw=-1;dw<=1;dw++){
   const p=[n,(y+dy+L)%L,(t+dt+L)%L,(x[3]+dw+L)%L];
   for(let j=0;j<4;j++)for(let k=j+1;k<4;k++){
    const a=face(p,j,k,s);
    if(a.some(q=>Math.abs(q)===U)&&a.some(q=>Math.abs(q)===V))out.push({p,j,k,a});
   }
  }
  return out;
 }
 ck(hits(false).length===0);
 const g=hits(true);ck(g.length===1);ck(g[0].j===0&&g[0].k===2);
 ck(g[0].a.length===6&&g[0].a.includes(U)&&g[0].a.includes(V));
 ck(face(x,0,1,true).length===4);
}
console.log(count+" exact ribbon geometry checks passed");
