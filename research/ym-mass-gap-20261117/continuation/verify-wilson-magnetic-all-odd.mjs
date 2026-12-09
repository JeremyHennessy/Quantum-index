// Run with node. Diagnostics of the proof, not a lattice or continuum computation.
const check=(a,b,tag)=>{if(!(a<=b+2e-9*(1+Math.abs(b))))throw Error(tag+": "+a+" > "+b);++checks};
let checks=0;
const matrix=(n,f)=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>f(i,j)));
const norm=(m)=>Math.max(...m.map(row=>row.reduce((s,v)=>s+Math.abs(v),0)));
const forward=(A,E,rho,O)=>Math.sqrt(A.flatMap((row,j)=>row.map((v,i)=>(E[j]>E[i]&&E[j]-E[i]<=O)?rho[i]*v*v:0)).reduce((a,b)=>a+b,0));
const Wnorm=(A,rho)=>Math.sqrt(A.flatMap(row=>row.map((v,i)=>rho[i]*v*v)).reduce((a,b)=>a+b,0));
const sub=(a,b)=>matrix(a.length,(i,j)=>a[i][j]-b[i][j]);
const multiply=(a,b)=>matrix(a.length,(i,j)=>a[i].reduce((s,x,k)=>s+x*b[k][j],0));
const comp=n=>n===0?[[]]:Array.from({length:n},(_,i)=>i+1).flatMap(m=>comp(n-m).map(t=>[m,...t]));
const fact=[1,1,2,6,24,120,720,5040];
const near=(E,K,V)=>matrix(E.length,(j,i)=>Math.max(0,1-Math.abs(E[i]-E[j])/K)*V[j][i]);
function coefficient(E,a,V,n,r=1){
 const d=E.length,C=comp(n), powers=[matrix(d,(i,j)=>+(i===j)),V];for(let m=2;m<=n;m++)powers.push(multiply(powers[m-1],V));
 const out=matrix(d,()=>0),N=768;
 for(let i=0;i<d;i++)for(let t=0;t<=N;t++){
  const z=t/N, scale=t===0||t===N?1:t%2===0?2:4;
  const q=E.map(e=>Math.exp(-a*r*(e-E[i])));
  const J=q.map(x=>x*z/(1-z+x*z));
  for(const m of C) {
   let v=Array.from({length:d},(_,j)=>+(i===j));
   const c=m.reduce((v,k)=>v/fact[k],m.length%2?1:-1);
   for(let l=m.length-1;l>=0;l--){
    v=powers[m[l]].map(row=>row.reduce((s,x,j)=>s+x*v[j],0));
    if(l>0)v=v.map((x,j)=>x*J[j]);
   }
   for(let j=0;j<d;j++)out[j][i]+=c*v[j]*Math.sqrt(q[j])/(1-z+q[j]*z)*scale/(3*N);
  }
 }
 return out;
}
let seed=8728135;const rng=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
for(let s=0;s<12;s++){
 const E=[0,0.05+0.25*rng(),1+0.3*rng(),1.4+0.3*rng(),2+2*rng()], d=E.length;
 const a=0.02+0.18*rng(), N=4+s%5,L=N*a,K=0.4+0.8*rng(), O=0.48;
 const V=matrix(d,(i,j)=>i>=j?rng()-0.5:0);for(let j=0;j<d;j++)for(let i=j+1;i<d;i++)V[j][i]=V[i][j];
 const R=norm(V), M=3*Math.exp((L+a)*K)*R; const W=near(E,K,V),D=sub(V,W), w=E.map(e=>Math.exp(-L*e)),Z=w.reduce((j,k)=>j+k,0),rho=w.map(x=>x/Z);
 let inc=0;
 for(let j=0;j<d;j++)for(let i=0;i<j;i++){let t=E[j]-E[i];inc+=rho[i]*(-Math.expm1(-a*t))*(-Math.expm1(-(N-1)*a*t))*V[j][i]**2;}
 const budget=Math.sqrt(2*inc/((-Math.expm1(-a*K))*(-Math.expm1(-(N-1)*a*K))));
 check(Wnorm(D,rho),budget,"triangular-filter cost");
 for(let n of s%4===0?[3,5,7]:[3,5]){
  const A=coefficient(E,a,V,n),B=coefficient(E,a,W,n),g=a*O;
  const R0=coefficient(E,a,W,n,0),Bn=coefficient(E,a,W,n,-1);
  check(Wnorm(R0,rho),0,"zero-energy nonlinear cancellation");
  check(Wnorm(sub(B,Bn),rho),0,"reciprocal evenness of odd coefficients");
  check(forward(B,E,rho,O),2**(n-1)*Math.exp(g/2)*R**n*(g+n*n*a*K)**2/4,"all-order soft bound");
  check(Wnorm(sub(A,B),rho),n*(2*M)**(n-1)*Wnorm(D,rho),"full original thermal defect");
 }
}
for(let i=0;i<=500;i++){
 const x=i/1000; const exact=x*x*(3-2*x)/(1-x)**2;
 check(exact,8*x*x,"sum of hard-series tail");
}
console.log(checks+" diagnostics passed: filter debit, all-odd reciprocal symmetry and coefficient bounds");
