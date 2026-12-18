import assert from "node:assert/strict";
const ps=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]],sg=v=>Array.from({length:3},(_,i)=>v&(1<<i)?-1:1);
const groups=ps.flatMap(p=>Array.from({length:8},(_,i)=>({p,s:sg(i)})));
const axes=[[0,1],[0,2],[1,2]], idx=(i,j)=>axes.findIndex(x=>x.includes(i)&&x.includes(j));
const permSign=p=>((p[0]>p[1])+(p[0]>p[2])+(p[1]>p[2]))%2?-1:1;
let checks=0;const coverage=[];
for(const {p,s} of groups){
 const vmap=x=>p.reduce((a,j,i)=>a|((((x>>i)&1)^(s[i]<0?1:0))<<j),0);
 const isEdge=(u,v)=>[1,2,4].includes(u^v);
 let chiEdge=0,chiAnt=0;
 for(let x=0;x<8;x++){
   if(x<4){const y=vmap(x);if(y===x||y===(7^x))chiAnt++;}
   for(let y=x+1;y<8;y++)if(isEdge(x,y)){
    const a=vmap(x),b=vmap(y);if((a===x&&b===y)||(a===y&&b===x))chiEdge++;
   }
 }
 const fixed=p.filter((a,i)=>a===i).length,polar=p.reduce((z,a,i)=>z+(a===i?s[i]:0),0);
 const rect=fixed*(fixed-1);
 assert.equal(chiEdge-chiAnt,(fixed-1)+polar+permSign(p)*polar);checks++;
 assert.equal(rect,1+permSign(p)+2*(fixed-1));checks++;
 assert.equal(chiEdge-chiAnt+rect,1+permSign(p)+3*(fixed-1)+(1+permSign(p))*polar);checks++;
}
for(const L of [8,10,12,16]){
 let yes=0,two=0,three=0;
 for(let a=0;a<L;a++)for(let b=0;b<L;b++)for(let c=0;c<L;c++){
  const k=[a,b,c],fold=k.map(v=>Math.min(v,L-v)),self=fold.filter(v=>v===0||v===L/2).length;
  const unique=new Set(fold).size;
  const remaining=fold.filter(v=>v!==0&&v!==L/2);
  const allow=self>=2||(self===1&&remaining[0]===remaining[1])||(self===0&&unique===1);
  const H=groups.filter(({p,s})=>p.every((j,i)=>(s[i]*k[i]-k[j]+L)%L===0));
  const ch=H.map(({p,s})=>axes.reduce((z,[i,j],k)=>z+(idx(p[i],p[j])===k?s[i]*s[j]:0),0));
  const dim=ch.reduce((z,x)=>z+x*x,0)/H.length;
  if(allow){assert(dim>=1&&dim<=3);yes++;}
  else if(self===1||unique===2){assert.equal(dim,5);two++;}
  else{assert.equal(dim,9);three++;}
  checks++;
 }
 coverage.push([L,yes,two,three]);
}
console.log(JSON.stringify({checks,coverage,scope:"exact periodic little-group characters and zero-slope Gamma representation"}));
