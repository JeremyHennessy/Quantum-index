import assert from "node:assert/strict";
const tr=A=>A[0].map((_,j)=>A.map(row=>row[j]));
const mat=(A,B)=>A.map(row=>tr(B).map(col=>row.reduce((x,v,j)=>x+v*col[j],0)));
const eye=n=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>+(i===j)));
const pow=(K,k)=>{let A=eye(K.length);while(k--)A=mat(A,K);return A};
const sum=(A,fn)=>A.reduce((r,row,i)=>r+row.reduce((s,v,j)=>s+fn(v,i,j),0),0);
const tensor=(A,B)=>A.flatMap(a=>B.map(b=>a.flatMap(v=>b.map(x=>v*x))));
const mark=(A)=>A.reduce((s,r,i)=>s+r[i],0);
const two=x=>[[(1+x)/2,(1-x)/2],[(1-x)/2,(1+x)/2]];
const u=2**(-.5), H=[[u,u],[u,-u]];
function exact(K,N,H,x,ell){
  const Z=mark(pow(K,2*ell)), L=pow(K,ell-2), R=pow(K,ell+2), J=mat(mat(K,N),K);
  const W=mat(mat(tr(H),N),H);
  const B0=sum(N,z=>z*z)/Z, Q=sum(J,(z,i,j)=>z*z*L[i][j]/R[i][j])/Z, D=B0-Q;
  const d=(i,j)=>Math.abs(Math.log(x[i])-Math.log(x[j]));
  const dd=sum(W,(w,i,j)=>w*w*(1-Math.exp(-2*d(i,j))))/Z;
  const ct=sum(W,(w,i,j)=>w*w*Math.exp(-2*d(i,j))*(1-Math.min(1,Math.max(x[i],x[j])**4)))/Z;
  const rr=sum(J,(z,i,j)=>z*z*(1-L[i][j]/R[i][j]))/Z;
  return {Z,B0,Q,D,dd,ct,rr,R,L,J};
}
let q=177, count=0;
const rnd=()=>((q=(Math.imul(q,1664525)+1013904223)>>>0)/4294967296);
const eq=(x,y)=>{assert.ok(Math.abs(x-y)<=1e-10*(1+Math.abs(x)+Math.abs(y)));count++};
for(let k=0;k<96;k++){
 const a=.1+.8*rnd(), b=.05+.9*rnd(), ell=5+k%6;const K=two(a), S=two(b), Nminus=two(.3).map(row=>row.map(x=>x+rnd()-.6)), N=mat(mat(K,Nminus),K);
 const v=exact(K,N,H,[1,a],ell), w=exact(tensor(K,S),tensor(N,pow(S,ell)),tensor(H,H),[1,b,a,a*b],ell);
 assert.ok(v.D>=-1e-12);count++;
 eq(v.D,v.dd+v.ct+v.rr);eq(w.D,w.dd+w.ct+w.rr);
 for(const name of ['B0','Q','D','dd'])eq(v[name],w[name]);
 eq(v.ct+v.rr,w.ct+w.rr);
 const normMinus=sum(Nminus,(z,i,j)=>z*z*v.R[i][j]/v.L[i][j])/v.Z;
 const rem=sum(Nminus,(z,i,j)=>(z/v.L[i][j]-v.J[i][j]/v.R[i][j])**2 * v.L[i][j]*v.R[i][j])/v.Z;
 eq(normMinus-v.B0,v.D+rem);
}
console.log(count+" finite transfer identities passed");
