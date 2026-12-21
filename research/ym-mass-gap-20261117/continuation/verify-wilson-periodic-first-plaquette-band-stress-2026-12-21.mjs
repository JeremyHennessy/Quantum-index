import assert from 'node:assert/strict';
let ct=0;const check=x=>{assert.ok(x);ct++};
const add=([a,b],[c,d])=>[a*d+c*b,b*d], F=(a,b)=>[BigInt(a),BigInt(b)], eq=(x,y)=>check(x[0]*y[1]===x[1]*y[0]);
const h=add(F(-1,24),F(-3,56));
eq(h,F(-2,21));eq(add(F(1,12),h),F(-1,84));
eq(add(add(F(1,30),F(-8,7)),F(13,12)),F(-11,420));
for(const L of [5,6,7]){
 const N=L**3,id=(x,y,z)=>((x+L)%L)+L*((y+L)%L)+L*L*((z+L)%L),vec=x=>[x%L,Math.floor(x/L)%L,Math.floor(x/(L*L))];
 const faces=[];for(let v=0;v<N;v++)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
  const x=vec(v),y=x.slice(),z=x.slice();y[i]++;z[j]++;
  faces.push([3*v+i,3*v+j,3*id(...y)+j,3*id(...z)+i]);
 }
 const pair=new Set(),adj=new Array(faces.length).fill(0);
 for(let i=0;i<faces.length;i++)for(let j=i+1;j<faces.length;j++){
  const k=[...faces[i].filter(e=>!faces[j].includes(e)),...faces[j].filter(e=>!faces[i].includes(e))].sort((a,b)=>a-b).join(",");
  check(k!==""&&!pair.has(k));pair.add(k);
  const q=faces[i].filter(e=>faces[j].includes(e)).length;check(q<=1);if(q)adj[i]++,adj[j]++;
 }
 for(const a of adj)check(a===12);
 if(L%2===0){
  const sign=(i,x)=>x.slice(0,i).reduce((s,v)=>s+v,0)%2;
  for(const f of faces)check(f.reduce((s,e)=>s^sign(e%3,vec(Math.floor(e/3))),0)===1);
 }
}
const B=[[0,2,2],[2,0,2],[2,2,0]];
const adj=B.map((r,i)=>B.map((s,j)=>r.reduce((u,x,k)=>u+x*s[k],0)-(i===j?4:0)));
for(const v of [[1,1,1],[1,-1,0],[0,1,-1]])for(let i=0;i<3;i++)check(adj[i].reduce((s,x,k)=>s+x*v[k],0)===(v[0]+v[1]+v[2]===0?0:12*v[i]));
console.log(ct+' exact face-pair, parity, Fourier and rational coefficient checks');
