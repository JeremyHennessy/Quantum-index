import assert from "node:assert/strict";
let checks=0;const ok=x=>{assert.ok(x);checks++};
const mat=(c)=>c.map((x,i)=>c.map((y,j)=>i===j?c.reduce((s,t)=>s+t*t,0)-4-x*x:x*y));
const act=(M,v)=>M.map(row=>row.reduce((s,x,i)=>s+x*v[i],0));
const eq=(a,b)=>a.every((x,i)=>x===b[i]),times=(v,a)=>v.map(x=>x*a);
const rankOne=(c,i,j)=>c[i]*c[j]+Number(i===j)*(c.reduce((s,t)=>s+t*t,0)-4-2*c[i]*c[i]);
const perm=(x,p)=>p.map(i=>x[i]),perms=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
for(let x=0;x<=12;x++)for(let y=0;y<=12;y++)for(let z=0;z<=12;z++){
 const c=[x,y,z],M=mat(c),S=x*x+y*y+z*z,D0=S-4;
 for(let i=0;i<3;i++)for(let j=0;j<3;j++)ok(M[i][j]===rankOne(c,i,j));
 for(const p of perms){const r=mat(perm(c,p));ok(r.every((row,i)=>eq(row,perm(M[p[i]],p))))}
 if(z===0&&x*y>0){
  ok(eq(act(M,[y,x,0]),times([y,x,0],D0)));
  ok(eq(act(M,[x,-y,0]),times([x,-y,0],-4)));
  ok(eq(act(M,[0,0,1]),[0,0,D0]));
 }
 if(c.filter(t=>t===0).length>=2){
  const zero=c.flatMap((v,i)=>v===0?[i]:[]);
  const labels=c.map((_,i)=>zero.map(j=>i===j?1:-1).join(","));
  ok(new Set(labels).size===3);
  ok(M.every((row,i)=>row.every((v,j)=>i===j||v===0)));
 }
 if(x>0&&x===y&&y===z){
  ok(eq(act(M,[1,1,1]),times([1,1,1],4*x*x-4)));
  ok(eq(act(M,[1,-1,0]),times([1,-1,0],x*x-4)));
  ok(eq(act(M,[0,1,-1]),times([0,1,-1],x*x-4)));
 }
 if(x>0&&x===y&&z>0&&z!==x){
  const p=S-4-2*x*x,q=S-4-2*z*z;
  ok(eq(act(M,[1,-1,0]),times([1,-1,0],p)));
  // Secular numerator on the two grouped diagonal poles,
  // after eliminating the unchanged line, in unnormalized blocks.
  const polynomial=t=>(p-t)*(q-t)+2*x*x*(q-t)+z*z*(p-t);
  ok(polynomial(p)!==0&&polynomial(q)!==0);
 }
}
console.log(checks+" exact adjacency and little-group checks");
