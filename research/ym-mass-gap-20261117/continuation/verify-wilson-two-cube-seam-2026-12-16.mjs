// Independently assemble the edge curl and invert the tree-gauge Hessian.
const plus=(p,i)=>p.map((x,j)=>x+(i===j)), E=(p,i)=>p.join("")+i;
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
const eq=(a,b)=>{if(Math.abs(a-b)>1e-9)throw Error([a,b])};
let checks=0;
for(let axis=0;axis<3;axis++)for(let trial=0;trial<64;trial++){
 const d=[1,1,1];d[axis]=2;const V=[],edges=[],F=[];
 for(let a=0;a<=d[0];a++)for(let b=0;b<=d[1];b++)for(let c=0;c<=d[2];c++)V.push([a,b,c]);
 let seed=1711*(trial+1);const rank=()=>seed=(Math.imul(seed,1664525)+1013904223)>>>0;
 for(const p of V)for(let i=0;i<3;i++)if(p[i]<d[i])edges.push([p,i,rank()]);
 for(const p of V)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)if(p[i]<d[i]&&p[j]<d[j]){
  const side=3-i-j!==axis,k=p[axis];
  F.push({c:{[E(p,i)]:1,[E(plus(p,i),j)]:1,[E(plus(p,j),i)]:-1,[E(p,j)]:-1},
   seam:!side&&k===1,L:side?k===0:k<2,R:side?k===1:k>0,m:side?1:k===1?-0.5:-1});
 }
 const root=new Map(V.map(p=>[p.join(""),p.join("")])), find=x=>root.get(x)===x?x:find(root.get(x));
 const N=[];for(const [p,i] of edges.sort((a,b)=>a[2]-b[2])){
  const a=find(p.join("")),b=find(plus(p,i).join(""));
  if(a===b)N.push(E(p,i));else root.set(a,b);
 }
 const n=N.length;if(n!==9||F.length!==11)throw Error("wrong cubical complex");
 const B=F.map(f=>N.map(k=>f.c[k]??0));
 const A=N.map((_,i)=>N.map((_,j)=>B.reduce((s,r)=>s+r[i]*r[j],0)).concat(N.map((_,j)=>+(i===j))));
 for(let i=0;i<n;i++){
  const z=A[i][i];if(z<1e-10)throw Error("singular Hessian");
  A[i]=A[i].map(x=>x/z);
  for(let j=0;j<n;j++)if(j!==i){const z=A[j][i];A[j]=A[j].map((x,k)=>x-z*A[i][k]);}
 }
 const C=B.map(x=>B.map(y=>dot(x,A.map(z=>dot(z.slice(n),y)))));
 const k=F.findIndex(x=>x.seam),s=C[k][k];eq(s,5/7);
 let both=0,disjoint=0;
 for(let i=0;i<F.length;i++)for(let j=0;j<F.length;j++)if(F[i].L&&F[j].R){
  eq(C[i][j],C[i][k]*C[k][j]/s);
  const x=1.5*C[i][j]**2*F[i].m*F[j].m;both+=x;
  if(i!==k&&j!==k)disjoint+=x;
 }
 eq(both,1083/9800);eq(disjoint,27/2450);checks++;
}
console.log(checks+" edge-assembly checks passed");
