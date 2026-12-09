import assert from "node:assert/strict";
const range=[0,1,2,3], H=[[1,1,1,1],[1,1,-1,-1],[1,-1,1,-1],[1,-1,-1,1]];
const E=[0,1,2,3], unit=Math.log(2);
const K=(k)=>range.map(x=>range.map(y=>range.reduce((t,j)=>t+H[x][j]*H[y][j]*2**(-E[j]*k)/4,0)));
const near=(a,b)=>assert(Math.abs(a-b)<3e-9*(1+Math.abs(a)+Math.abs(b)),[a,b]);
const pis=[[1/4,1/4,1/4,1/4],[1/16,3/16,5/16,7/16],[7/16,5/16,3/16,1/16]];
let mixed=0,squaredDetuning=0,thermalResidual=0,besselCases=0,spinCertificate=0;
for(let l=2;l<=12;l+=2)for(let N=2*l;N<=2*l+5;N++){
 const A=K(l), C=K(N-l), Z=E.reduce((s,e)=>s+2**(-N*e),0);
 const nu=range.map(x=>range.map(y=>A[x][y]*C[x][y]/Z));
 assert(nu.flat().every(q=>q>0));near(nu.flat().reduce((a,b)=>a+b),1);
 for(const p of pis)for(let trial=1;trial<=15;trial++){
  const m=range.map(x=>range.map(y=>(x+y+(trial+2)*x*y+3*(x*x+y*y))%19-9));
  const a=m.map(row=>row.reduce((s,x,z)=>s+p[z]*x,0)), mu=a.reduce((s,v,z)=>s+p[z]*v,0);
  const f=a.map(x=>x-mu/2);let tnorm=0,rnorm=0;
  for(const x of range)for(const y of range){
   let c=0,t=0;
   for(const i of range)for(const j of range){
    const g=m[x][y]-m[x][j]-m[i][y]+m[i][j];
    c+=p[i]*p[j]*g;t+=p[i]*p[j]*g*g;mixed++;
   }
   const r=m[x][y]-f[x]-f[y];near(r,c);tnorm+=nu[x][y]*t;rnorm+=nu[x][y]*r*r;
  }
  assert(rnorm<=tnorm+1e-10);thermalResidual++;
  const mid=K(l/2),B=range.map(x=>range.map(y=>A[x][y]*(f[x]+f[y])-2*range.reduce((t,j)=>t+mid[x][j]*f[j]*mid[j][y],0)));
  for(const n of range)for(const j of range){
   const bj=range.reduce((s,x)=>s+range.reduce((t,y)=>t+H[x][n]*B[x][y]*H[y][j]/4,0),0)
             /2**(-l*(E[n]+E[j])/2);
   const fj=range.reduce((t,x)=>t+H[x][n]*f[x]*H[x][j]/4,0);
   const w=unit*(E[n]-E[j]), L=l;
   near(bj,2*(Math.cosh(w*L/2)-1)*fj);squaredDetuning++;
  }
 }
}
function I(n,x){
 let t=1;for(let j=1;j<=n;j++)t*=x/(2*j);
 let sum=t;for(let j=1;j<=50;j++){t*=x*x/(4*j*(n+j));sum+=t;}
 return sum;
}
for(let i=1;i<=96;i++){
 const beta=i/96,k1=I(2,beta)/I(1,beta),k2=I(3,beta)/I(1,beta),k3=I(4,beta)/I(1,beta);
 assert(k1<1&&k2/k1**2<1&&k2/k1**2<=(2/3)*Math.exp(5*beta*beta/16)+1e-13);besselCases++;
 const l1=k1**4,l2=k2**4,l3=k3**4;
 for(let r=1;r<=8;r++){
  const c01=2*Math.cosh(r*Math.log(1/l1)),c12=2*Math.cosh(r*Math.log(l1/l2)),c03=2*Math.cosh(r*Math.log(1/l3));
  const u=c12/c01,v=c12/c03;
  assert(u>1);
  for(const [x,y] of [[0,0],[1/c01,0],[0,0.5/c03],[0.5/c01,-1/c03],[1/c12,0]]){
   const a=1-c01*x,b=-c03*y,c=1-c12*(x+y);
   near(c-u*a-v*b,1-u);
   assert(Math.max(Math.abs(a),Math.abs(b),Math.abs(c))+1e-10>=(u-1)/(1+u+v));spinCertificate++;
  }
 }
}
console.log(JSON.stringify({mixed,squaredDetuning,thermalResidual,besselCases,spinCertificate},null,2));
