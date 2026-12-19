import assert from "node:assert/strict";
let checks=0;const ok=(c,m)=>{assert.ok(c,m);checks++};
const R=n=>Array.from({length:n},(_,i)=>i),N=4,I=R(N);
const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0), norm=a=>Math.sqrt(dot(a,a));
const tr=A=>A[0].map((_,i)=>A.map(row=>row[i]));
const mul=(A,B)=>A.map(row=>tr(B).map(col=>dot(row,col)));
const mv=(A,v)=>A.map(row=>dot(row,v));
const kron=(A,B)=>A.flatMap(row=>B.map(s=>row.flatMap(x=>s.map(y=>x*y))));
const diag=v=>v.map((d,i)=>v.map((_,j)=>i===j?d:0));
const mark=r=>[[(1+r)/2,(1-r)/2],[(1-r)/2,(1+r)/2]];
function eig(A){
 let D=A.map(r=>r.slice()),V=diag(I.map(()=>1));
 for(let k=0;k<100;k++){
  let i=0,j=1;for(const l of I)for(const m of I)if(m>l&&Math.abs(D[l][m])>Math.abs(D[i][j]))[i,j]=[l,m];
  if(Math.abs(D[i][j])<1e-14)break;
  const a=Math.atan2(2*D[i][j],D[j][j]-D[i][i])/2,C=Math.cos(a),S=Math.sin(a),U=diag(I.map(()=>1));
  U[i][i]=U[j][j]=C;U[j][i]=-S;U[i][j]=S;
  D=mul(tr(U),mul(D,U));V=mul(V,U);
 }
 return tr(V).map((v,i)=>[D[i][i],v]).sort((a,b)=>b[0]-a[0]);
}
for(let i=0;i<41;i++)for(let j=1;j<=21;j++){
 const h=2**(-i/4),u=h*(0.1+(i+j)%9/7),z=1/h,C=2+j;
 const K=mark(Math.exp(-h*(0.4+j/13))),H=mark(Math.exp(-h*(0.7+i/19))),mu=Math.exp(-C);
 const M=diag([0,u/4,u,2*u/3].map(x=>Math.exp(-x/2)));
 const A=kron(K,H),T=mul(M,mul(A,M)),pairs=eig(T), top=pairs[0][0],vac=pairs[0][1];
 const DK=K.map((r,i)=>r.map((x,j)=>(i===j?1:0)-x)),D=kron(DK,diag([1,1]));
 const DK2=mul(DK,DK),Bd=DK.map((r,i)=>r.map((x,j)=>3*DK2[i][j]+46*x/z));
 const E=mul(M,mul(kron(Bd,H),M));
 ok(top>=Math.exp(-u)-1e-12&&top<=1+1e-12,"patch trial comparison");
 ok(norm(mv(D,mv(M,vac)))<=Math.exp(u/2)*(-Math.expm1(-u))+1e-12,"vacuum local defect");
 for(const [l,v] of pairs){
  ok(norm(mv(T,v).map((a,i)=>a-l*v[i]))<1e-11,"independent eigensolver residual");
  const L=-Math.log(l/top),alpha0=Math.exp(u/2)*(-Math.expm1(-u)),alpha=Math.exp(u/2)*(-Math.expm1(-u)-Math.expm1(-L));
  ok(norm(mv(D,mv(M,v)))<=alpha+1e-12,"actual low-state local defect");
  const bound=(a)=>3*a*a+46*a/z, ampl=Math.exp(u)*Math.sqrt(bound(alpha0)*bound(alpha));
  ok(Math.abs(dot(v,mv(E,vac)))/top<=ampl+1e-12,"vacuum-to-band source bound");
  ok(Math.abs(mu*dot(v,mv(E,vac)))/(mu*top)<=ampl+1e-12,"exterior scale cancellation");
 }
}
console.log(JSON.stringify({checks,cases:41*21}));
