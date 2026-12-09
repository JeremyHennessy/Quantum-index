// node verify-wilson-endpoint-actual-law-projection.mjs
let checks=0;
const le=(x,y,label)=>{if(!(x<=y+9e-12*(1+Math.abs(y))))throw Error(label+" "+x+" > "+y);++checks;};
const eq=(a,b,s)=>le(Math.abs(a-b),0,s);
const dot=(a,b)=>a.reduce((r,x,i)=>r+x*b[i],0);
const z=(a,b,f)=>a.map((x,i)=>f(x,b[i]));
const mul=(a,b)=>a.map(row=>b[0].map((_,j)=>dot(row,b.map(col=>col[j]))));
const mult=(A,x)=>A.map(r=>dot(r,x));
const pow=(a,n)=>{let b=a; for(let j=1;j<n;j++)b=mul(b,a);return b;};
const solve=(M,h)=>{
 const A=M.map((r,i)=>r.concat(h[i])), N=M.length;
 for(let k=0;k<N;k++){
  let p=k;for(let i=k+1;i<N;i++)if(Math.abs(A[i][k])>Math.abs(A[p][k]))p=i;
  [A[k],A[p]]=[A[p],A[k]];
  const v=A[k][k];A[k]=A[k].map(x=>x/v);
  for(let j=0;j<N;j++)if(j!==k){const s=A[j][k];A[j]=A[j].map((x,i)=>x-s*A[k][i]);}
 }
 return A.map(r=>r[N]);
};
let seed=20429611; const rand=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/2**32);
for(let s=0;s<44;s++){
 const n=3+s%4, X=Array.from({length:n},()=>Array.from({length:n},()=>rand()));
 const A=X.map((r,i)=>X.map((t,j)=>dot(r,t)/n+(i===j?.09:0)));
 const l=1+s%4,t=1+s%5, B=pow(A,l),C=pow(A,t);
 const raw=B.map((row,i)=>row.map((x,j)=>x*C[i][j]));
 const Z=raw.flat().reduce((a,b)=>a+b,0);
 const w=raw.map(r=>r.map(v=>v/Z)),mu=w.map(r=>r.reduce((a,b)=>a+b,0));
 const P=w.map((r,i)=>r.map(v=>v/mu[i]));
 const seedM=Array.from({length:n},()=>Array.from({length:n},()=>2*rand()-1));
 const m=seedM.map((r,i)=>r.map((v,j)=>(v+seedM[j][i])/2));
 const h=P.map((row,j)=>dot(row,m[j]));
 const f=solve(P.map((row,i)=>row.map((v,j)=>v+(i===j?1:0))),h);
 const Q=P.map((row,i)=>row.map((v,j)=>((i===j?1:0)-2*v)/3));
 const path=(g)=>m.flatMap((r,i)=>r.map((v,j)=>w[i][j]*(v-g[i]-g[j])**2)).reduce((a,b)=>a+b,0);
 const opt=path(f), total=dot(w.flat(),m.flat().map(v=>v*v));
 eq(opt,total-2*dot(mu,z(f,h,(v,k)=>v*k)),"minimum exact");
 for(let j=0;j<n;j++)eq(dot(P[j],m[j].map((v,i)=>v-f[i]-f[j])),0,"zero actual row mean");
 let fM=f.map(()=>0),hM=h;
 for(let k=0;k<7;k++){
   const partial=path(fM);
   le(opt,partial,"minimality");
   le(partial-opt,total*3**(-2*k),"squared residual bracket");
   le(dot(mu,mult(Q,hM).map(v=>v*v)),dot(mu,hM.map(v=>v*v))/9,"uniform 1/3");
   fM=z(fM,hM,(v,y)=>v+(2/3)*y);hM=mult(Q,hM);
 }
}
for(const eps of [.25,.1,.01,.001,.0001]){
 const p=eps**2/(1+eps**2);
 const w=[[(1-p)/2,p/2],[p/2,(1-p)/2]];
 const f=p/2;
 const m=(a,b)=>+(a!==b);
 let old=0,now=0;
 for(let a=0;a<2;a++)for(let b=0;b<2;b++){
   now+=w[a][b]*(m(a,b)-2*f)**2;
   for(let x=0;x<2;x++)for(let y=0;y<2;y++)old+=w[a][b]*(m(a,b)-m(a,y)-m(x,b)+m(x,y))**2/4;
 }
 eq(now,p*(1-p),"two-state physical residual");
 eq(old,1,"two-state independent-reference overestimation");
}
console.log(checks+" actual-law projection fixtures passed");

