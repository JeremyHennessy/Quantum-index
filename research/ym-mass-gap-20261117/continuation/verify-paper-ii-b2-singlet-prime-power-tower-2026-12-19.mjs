import assert from "node:assert/strict";
let checks=0;
const eq=(a,b)=>{assert.deepEqual(a,b);checks++};
const six=[0,1,2,3,4,5],cuts=[];for(let i=1;i<6;i++)for(let j=i+1;j<6;j++)cuts.push([[0,i,j],six.filter(x=>x!==0&&x!==i&&x!==j)]);
function powers(k){
 const B=2*k+1,p=six.map(i=>B**i);
 const add=(x,i,c)=>{const v=(x.get(i)||0n)+c;if(v)x.set(i,v);else x.delete(i)};
 function tri(u){
  let r=new Map([[0,1n]]);
  for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)for(let n=0;n<k;n++){
   const s=new Map();for(const [a,c] of r){add(s,a+p[u[i]],c);add(s,a+p[u[j]],-c)}r=s;
  }
  return r
 }
 const c=cuts.map(([u,v])=>{const m=new Map();for(const [a,x] of tri(u))for(const [b,y] of tri(v))add(m,a+b,x*y);return m});
 const ids=[...new Set(c.flatMap(a=>[...a.keys()]))].sort((a,b)=>a-b);
 return {B,p,ids,c,m:ids.map(i=>c.map(a=>a.get(i)||0n))}
}
function local(A,p,d){
 let q=p**d,j=0;
 const mod=(x,m)=>((x%m)+m)%m,A0=A.map(row=>row.map(v=>Number((v%BigInt(q)+BigInt(q))%BigInt(q))));
 const stage=[];
 const inv=(a,m)=>{let b=m,t=0,u=1;while(a){const z=Math.floor(b/a);[b,a]=[a,b-z*a];[t,u]=[u,t-z*u]}eq(b,1);return mod(t,m)};
 for(let t=0;t<d;t++,q/=p){
  const start=j;
  for(;j<A0[0].length&&j<A0.length;j++){
   let v;for(let i=j;i<A0.length&&!v;i++)for(let k=j;k<A0[0].length;k++)if(A0[i][k]%p){v=[i,k];break}
   if(!v)break;let [i,k]=v;[A0[j],A0[i]]=[A0[i],A0[j]];for(const r of A0)[r[j],r[k]]=[r[k],r[j]];
   const h=inv(A0[j][j],q);
   for(let i=j+1;i<A0.length;i++)if(A0[i][j]){const f=mod(A0[i][j]*h,q);for(let l=j;l<A0[0].length;l++)A0[i][l]=mod(A0[i][l]-f*A0[j][l],q)}
  }
  stage.push(j-start);
  for(let i=j;i<A0.length;i++)for(let k=j;k<A0[0].length;k++){eq(A0[i][k]%p,0);A0[i][k]/=p}
 }
 return stage
}
const fixtures=[[1,2,[5,0,0]],[2,2,[5,4,1]],[3,3,[5,5,0]],[4,2,[5,4,1]],[5,5,[5,5,0]],[7,7,[5,5,0]]];
for(const [k,p,s] of fixtures){
 const v=powers(k);eq(local(v.m,p,3),s);
 if(k<=4)eq(local(v.c.map(col=>v.ids.map(i=>col.get(i)||0n).reverse()).reverse(),p,3),s);
 console.log(k,v.ids.length,s)
}
const T=powers(1),mat=T.m.map((r,i)=>({r,i}));const piv=[];let k=0;
for(let j=0;j<10&&k<5;j++){
 const x=mat.findIndex((o,i)=>i>=k&&o.r[j]!==0n);
 if(x<0)continue;[mat[k],mat[x]]=[mat[x],mat[k]];const pivot=mat[k].r[j];
 for(let i=k+1;i<mat.length;i++){const f=mat[i].r[j];if(f)mat[i]={i:mat[i].i,r:mat[i].r.map((v,t)=>t<j?v:(pivot*v-f*mat[k].r[t]))}}
 piv.push([mat[k].i,j,String(pivot)]);k++;
}
const ri=piv.map(([i])=>six.map(l=>Math.floor(T.ids[i]/T.p[l])%3).join(""));

eq(ri,["210210","212010","122100","221010","121200"]);
eq(piv.map(([,j])=>j),[0,1,2,4,5]);
eq(piv.map(([,,v])=>v),["1","1","-1","1","1"]);
const rs=piv.map(([i])=>i),cs=piv.map(([,j])=>j),coef=[];
for(let j=0;j<10;j++){
 const [a,b,c,d,e]=rs.map(i=>T.m[i][j]), v=[a+c+e,b,e,d,-c-e];coef.push(v.map(Number));
 for(const row of T.m)eq(row[j],cs.reduce((p,k,i)=>p+row[k]*v[i],0n));
}
eq(coef,[[1,0,0,0,0],[0,1,0,0,0],[0,0,1,0,0],[1,-1,1,0,0],[0,0,0,1,0],[0,0,0,0,1],[-1,0,0,-1,1],[-1,1,-1,-1,1],[-1,0,-1,0,1],[1,-1,0,1,0]]);
console.log(checks+" exact arithmetic checks");
