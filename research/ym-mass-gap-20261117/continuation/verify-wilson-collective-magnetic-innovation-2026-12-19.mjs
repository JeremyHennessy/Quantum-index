import assert from "node:assert/strict";
let boxes=0, spatial=0, temporal=0, axes=0, rare=0;
for(let a=3;a<=8;a++)for(let b=3;b<=8;b++)for(let c=3;c<=8;c++){
 const L=[a,b,c,3], V=a*b*c, links=[];
 const point=(x)=>x.join(",");
 const bump=(x,i)=>x.map((v,j)=>i===j?(v+1)%L[i]:v);
 for(let x=0;x<a;x++)for(let y=0;y<b;y++)for(let z=0;z<c;z++)links.push([x,y,z,0]);
 const S=new Set();
 for(const p of links)if([1,2].every(i=>!S.has(point(bump(p,i)))&&
   !S.has(point(p.map((v,j)=>j===i?(v+L[i]-1)%L[i]:v)))))S.add(point(p));
 assert(5*S.size>=V);boxes++;
 const degree=new Map([...S].map(k=>[k,[0,0]]));
 for(const p0 of links)for(let t=0;t<L[3];t++){
  const p=p0.slice();p[3]=t;
  for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){
   const dirs=[[i,p],[j,bump(p,i)],[i,bump(p,j)],[j,p]];
   const hits=dirs.filter(([d,x])=>d===0&&S.has(point(x)));
   assert(hits.length<=1);
   if(hits.length)degree.get(point(hits[0][1]))[j===3?1:0]++;
   if(j===3)temporal++;else spatial++;
  }
 }
 for(const [d,e] of degree.values())assert(d===4&&e===2);
}
const U=[];for(let i=0;i<4;i++)for(const v of [-2,2])U.push(Array.from({length:4},(_,j)=>i===j?v:0));
for(let k=0;k<16;k++)U.push(Array.from({length:4},(_,j)=>(k>>j)&1?1:-1));
const dot=(a,b)=>a.reduce((t,x,i)=>t+x*b[i],0);
for(const q of U)for(const a of U)for(const b of U){
 const c=a.map((x,i)=>x+b[i]);const qc=dot(q,c),cc=dot(c,c);
 assert(qc*qc<=4*cc);
 if(dot(q,a)>=2&&dot(q,b)>=2)assert(cc>=4);
 const d=4-dot(q,a), e=4-dot(q,b); // deficits scaled by 4
 assert(Math.abs(d*d+e*e)<=128);
 axes++;
}
for(let cap=0;cap<=8;cap++)for(let old=0;old<=8;old++)for(let fresh=0;fresh<=8;fresh++){
 const dq=fresh*fresh-old*old; // sixteen times the squared-deficit difference
 if(old<=cap&&fresh<=cap)assert(Math.abs(dq)<=cap*cap);
 assert(Math.abs(dq)<=64);rare++;
}
console.log(JSON.stringify({boxes,spatial,temporal,axes,rare}));
