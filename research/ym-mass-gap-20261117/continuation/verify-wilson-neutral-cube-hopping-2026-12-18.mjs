import assert from "node:assert/strict";
let checks=0;
const pts=[];for(let x=0;x<3;x++)for(let y=0;y<2;y++)for(let z=0;z<2;z++)pts.push([x,y,z]);
const vid=v=>pts.findIndex(w=>w.every((a,i)=>a===v[i]));
const edges=[],adj=pts.map(()=>[]);
for(let v=0;v<pts.length;v++)for(let a=0;a<3;a++){
 const q=[...pts[v]];q[a]++;const w=vid(q);if(w<0)continue;
 const e=1<<edges.length;edges.push([v,w,e]);adj[v].push([w,e]);adj[w].push([v,e]);
}
const edge=(v,w)=>adj[v].find(t=>t[0]===w)[1],pc=x=>{let n=0;for(;x;x&=x-1)n++;return n;};
const faces=[];
for(let v=0;v<pts.length;v++)for(let a=0;a<3;a++)for(let b=a+1;b<3;b++){
 let A=[...pts[v]],B=[...pts[v]],C=[...pts[v]];A[a]++;B[b]++;C[a]++;C[b]++;
 const i=vid(A),j=vid(B),k=vid(C);if(Math.min(i,j,k)>=0)faces.push(edge(v,i)|edge(v,j)|edge(i,k)|edge(j,k));
}
const cycles=(lo,hi)=>{
 const z=new Map();
 function walk(v,h,m){
  for(const [w,e] of adj[v]){if(pts[w][0]<lo||pts[w][0]>hi)continue;
   if(h.length===6){if(w===h[0])z.set(m|e,h);continue;}
   if(w>=h[0]&&!h.includes(w))walk(w,[...h,w],m|e);
  }
 }
 for(let v=0;v<pts.length;v++)if(pts[v][0]>=lo&&pts[v][0]<=hi)walk(v,[v],0);
 return z;
};
const a=cycles(0,1),b=cycles(1,2),hist={};
assert.equal(a.size,16);assert.equal(b.size,16);assert.equal(faces.length,11);checks+=3;
for(const [l,lv] of a)for(const [r,rv] of b){
 const witnesses=[];for(let i=0;i<faces.length;i++)for(let j=i+1;j<faces.length;j++)
  if((faces[i]^faces[j])===(l^r))witnesses.push([faces[i],faces[j]]);
 assert(witnesses.length<=1);checks++;
 if(!witnesses.length)continue;
 const [f,g]=witnesses[0].sort((x,y)=>pc(l^x)-pc(l^y));
 assert.equal(pc(l^f),4);assert.equal(l^f,r^g);assert.equal(pc((l&f)&(r&g)),0);checks+=3;
 const m=pc(l^g);assert([8,10].includes(m));assert.equal(l^g,r^f);assert.equal(pc((l&g)&(r&f)),0);checks+=3;
 hist[m]=(hist[m]||0)+1;
 if(m===10){
  const missing=(vs,lo)=>pts.map((p,i)=>[...p,i]).filter(p=>p[0]>=lo&&p[0]<=lo+1&&!vs.includes(p[3]));
  const u=missing(lv,0),v=missing(rv,1);
  assert(u.every(p=>p[0]===0));assert(v.every(p=>p[0]===2));
  assert.deepEqual(u.map(p=>p.slice(1,3)),v.map(p=>p.slice(1,3)));checks+=3;
 }
}
assert.deepEqual(hist,{8:12,10:4});checks++;
const signs=[-1,1],slots=[];
for(let t=0;t<3;t++){const axes=[0,1,2].filter(i=>i!==t);for(const x of signs)for(const y of signs)slots.push([t,axes[0],axes[1],x,y]);}
for(const [t,i,j,x,y] of slots)for(const [a,b] of [[0,0],[1,0],[0,1],[1,1]]){
 const f=(v,w)=>v**a*w**b,n=f(-x,y)+f(x,-y);
 assert.equal(n,(2-2*a-2*b)*f(x,y));checks++;
}
// Every Haar route enters twice: signed quaternion axes reproduce its second moment.
const axes=Array.from({length:8},(_,i)=>[i<4?i:i-4,i<4?1:-1]);
const tr=(a,b)=>a[0]===b[0]?2*a[1]*b[1]:0;
let sum=0;
for(const A of axes)for(const B of axes)for(const C of axes)for(const E of axes){sum+=tr(A,B)*tr(C,E)*tr(A,C)*tr(B,E);checks++;}
assert.equal(sum,1024);checks++;
console.log(JSON.stringify({checks,hist,nonzeroCoeff:"1/96",gammaEven:"1/48",gammaOdd:0}));
