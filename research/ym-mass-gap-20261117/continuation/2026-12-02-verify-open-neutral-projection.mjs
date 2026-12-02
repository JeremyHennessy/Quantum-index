import assert from 'node:assert/strict';
let checks=0;const ck=x=>{assert.ok(x);checks++;};
const axes=[0,1,2,3];
function comb(items,k){if(!k)return [[]];return items.flatMap((a,i)=>comb(items.slice(i+1),k-1).map(q=>[a,...q]));}
function cells(n,k){
 const res=[];
 for(const A of comb(axes,k))for(let x=0;x<n;x++)for(let y=0;y<n;y++)
 for(let z=0;z<n;z++)for(let t=0;t<n;t++){
  const p=[x,y,z,t];if(A.every(a=>p[a]+1<n))res.push([p,A]);
 }
 return res;
}
const id=([p,A])=>p.join(",")+";"+A.join(",");
function bd([p,A]){
 return A.flatMap((a,i)=>{
  const pp=p.slice();pp[a]++;
  const B=A.filter(x=>x!==a),s=i%2?-1:1;
  return [[id([pp,B]),s],[id([p,B]),-s]];
 });
}
for(const n of [2,3,4]){
 const es=cells(n,1),fs=cells(n,2),cs=cells(n,3),fm=new Map(fs.map(f=>[id(f),f]));
 const bigE=new Set(cells(n+1,1).map(id));
 for(const c of cs){
  const edges=new Map();
  for(const [f,s] of bd(c)){ck(fm.has(f));
    for(const [e,t] of bd(fm.get(f))){ck(bigE.has(e));edges.set(e,(edges.get(e)||0)+s*t);}
  }
  ck([...edges.values()].every(v=>v===0));
 }
 for(const f of fs)for(const [e] of bd(f))ck(bigE.has(e));
 const et=new Map(es.map((x,i)=>[id(x),i])), unused=[];
 for(const [i,[x,A]] of es.entries()){
   const a=A[0];if(x.some((v,b)=>b>a&&v!==0))unused.push(i);
 }
 const idx=new Map(unused.map((x,i)=>[x,i])),m=unused.length;
 const M=Array.from({length:m},()=>new Float64Array(m));
 const sparse=f=>bd(f).filter(([e])=>idx.has(et.get(e))).map(([e,s])=>[idx.get(et.get(e)),s]);
 for(const f of fs){const v=sparse(f);for(const [i,s] of v)for(const [j,t] of v)M[i][j]+=s*t;}
 for(let i=0;i<m;i++)for(let j=0;j<=i;j++){
  let z=M[i][j];for(let k=0;k<j;k++)z-=M[i][k]*M[j][k];
  M[i][j]=i===j?Math.sqrt(z):z/M[j][j];if(i===j)ck(z>0);
 }
 const fn=[[[0,0,0,0],[0,1]],[[0,0,0,0],[0,2]],[[1,0,0,0],[0,1]]]
   .filter(([p,A])=>A.every(a=>p[a]+1<n));
 const cols=fn.map(f=>{
  const v=new Float64Array(m);for(const [i,s] of sparse(f))v[i]+=s;
  for(let i=0;i<m;i++){for(let j=0;j<i;j++)v[i]-=M[i][j]*v[j];v[i]/=M[i][i];}
  return v;
 });
 const P=cols.map(v=>cols.map(w=>v.reduce((s,a,k)=>s+a*w[k],0)));
 for(let i=0;i<P.length;i++)ck(P[i][i]>=0&&P[i][i]<=1+1e-12);
 if(n>2){
   const D=old.map((row,i)=>row.map((a,j)=>a-P[i][j]));
   for(let i=0;i<D.length;i++)ck(D[i][i]>=-1e-12);
   for(const [i,row] of D.entries())for(const [j,v] of row.entries())ck(v*v<=Math.max(0,D[i][i]*D[j][j])+1e-12);
 }
 var old=P;
}
console.log(checks+" open projection checks passed");
