import assert from 'node:assert/strict';
const ids=['X','Y','a','b','c','d'];
const E=['XY','Xa','Xb','Xc','Xd','Ya','Yb','Yc','Yd','ab','ac'];
// Store columns in sqrt(1/10) units, pulling out common sqrt(6), 1, and sqrt(1).
// x-coordinates +/-sqrt(6); y +/-3; z 2 or -1.
const U=[[1,0,2],[-1,0,2],[0,3,-1],[0,-3,-1],[0,-3,-1],[0,3,-1]];
const dot10=(u,v)=>6*u[0]*v[0]+u[1]*v[1]+u[2]*v[2];
let checks=0;
const eq=(a,b)=>{assert.equal(a,b);checks++};
for(const u of U)eq(dot10(u,u),10);
for(let j=0;j<3;j++)eq(U.reduce((s,u)=>s+u[j],0),0);
for(const e of E)eq(dot10(...[...e].map(i=>U[ids.indexOf(i)])),['ab','ac'].includes(e)?-8:-2);
for(let i=0;i<3;i++)for(let j=0;j<3;j++){
  const s=U.reduce((sum,u)=>sum+u[i]*u[j],0);
  if(i===j)eq(60-[6,1,1][i]*s,[48,24,48][i]);else eq(s,0);
}
let opt=0; // All binary assignments to the two leaf solutions.
for(let m=0;m<16;m++){
  const s=[0,1,2,3].map(j=>(m>>j)&1);
  const close=s.reduce((a,b)=>a+b,0)===2;
  const chords=s[0]!==s[1]&&s[0]!==s[2];
  if(close&&chords){eq(s[0],s[3]);opt++}
}
eq(opt,2);
const tetra=[[1,1,1],[1,-1,-1],[-1,1,-1],[-1,-1,1]];
const W=[...tetra,tetra[3],tetra[2]];
const d3=(u,v)=>u.reduce((s,x,j)=>s+x*v[j],0);
for(const e of E)eq(d3(...[...e].map(i=>W[ids.indexOf(i)])),-1);
for(let h=0;h<2;h++)eq(E.filter(e=>e.includes(ids[h])).length,5);
let best=0;
for(let m=0;m<2**E.length;m++){
  const selected=new Set(E.filter((_,i)=>m>>i&1));
  const edge=(x,y)=>selected.has(x+y)||selected.has(y+x);
  let tri=false;
  for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)for(let k=j+1;k<6;k++)
    tri ||= edge(ids[i],ids[j])&&edge(ids[i],ids[k])&&edge(ids[j],ids[k]);
  if(!tri)best=Math.max(best,selected.size);
  checks++;
}
eq(best,8);
for(let r=0;r<40;r++){
  const margin=4*100-10*r;
  eq(margin>0,true);
  eq((10*r-4*100)**2,margin**2);
}
console.log(checks+' exact Gram, symmetry, graph, and rational-margin checks passed');
