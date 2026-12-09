import assert from "node:assert/strict";
const H=[[1,1,1,1],[1,1,-1,-1],[1,-1,1,-1],[1,-1,-1,1]], range=[0,1,2,3];
const E=[0,1,3,4], pi=[1/8,1/8,2/8,4/8];
const w=(n,m)=>2**(-E[m]*n), Z=n=>range.reduce((t,i)=>t+w(n,i),0);
const make=f=>range.map(x=>range.map(y=>f(x,y)));
const multiply=(a,b)=>make((x,y)=>range.reduce((t,i)=>t+a[x][i]*b[i][y],0));
const kernel=n=>make((x,y)=>range.reduce((t,i)=>t+H[x][i]*H[y][i]*w(n,i)/4,0));
const eig=(A,n,m)=>range.reduce((t,x)=>t+range.reduce((v,y)=>v+H[x][n]*A[x][y]*H[y][m]/4,0),0);
const check=(a,b)=>assert(Math.abs(a-b)<=1e-11*(1+Math.abs(a)+Math.abs(b)),[a,b]);
let triangle=0,detuning=0,evenWitness=0,nearPairs=0,overlaps=0,exactNullExamples=0;
for(let width=2;width<=7;width++)for(let N=2*width;N<=2*width+6;N++){
 const A=kernel(width), C=kernel(N-width), nu=make((x,y)=>A[x][y]*C[x][y]/Z(N));
 for(const row of A)for(const entry of row)assert(entry>0);
 check(nu.flat().reduce((a,b)=>a+b,0),1);
 for(let caseNo=0;caseNo<29;caseNo++){
  const m=make((x,y)=>((x+1)*(y+2)*(caseNo+3)+3*x*x+y)%13-5);
  const odd=make((x,y)=>(m[x][y]-m[y][x])/2), even=make((x,y)=>(m[x][y]+m[y][x])/2);
  const f=range.map(x=>range.reduce((t,z)=>t+pi[z]*odd[x][z],0));
  const R=make((x,y)=>odd[x][y]-f[x]+f[y]);
  let rn=0,tn=0,orth=0;
  for(const x of range)for(const y of range){
   const c=range.map(z=>odd[x][y]+odd[y][z]+odd[z][x]);
   check(c.reduce((a,b,z)=>a+pi[z]*b,0),R[x][y]);triangle++;
   rn+=R[x][y]**2*nu[x][y];
   tn+=c.reduce((a,b,z)=>a+pi[z]*b*b,0)*nu[x][y];
   orth+=R[x][y]*even[x][y]*nu[x][y];
  }
  assert(rn<=tn+1e-10);check(orth,0);overlaps++;
  const G=make((x,y)=>A[x][y]*(f[y]-f[x]));
  for(const n of range)for(const m of range){
   const bm=eig(G,n,m)/(2**(-width*(E[n]+E[m])/2));
   const delta=E[n]-E[m];
   const mf=range.reduce((v,x)=>v+f[x]*H[x][n]*H[x][m]/4,0);
   check(bm,-2*Math.sinh(width*Math.LN2*delta/2)*mf);detuning++;
   if(delta>0&&delta<=2){assert(bm*bm<=4*Math.sinh(width*Math.LN2)**2*mf*mf+1e-10);nearPairs++;}
  }
 }
 const g=[0,0,1,1], mid=kernel(1), diag=make((x,y)=>x===y?g[x]:0), B=multiply(multiply(mid,diag),mid);
 assert(range.some(n=>range.some(m=>n>m&&Math.abs(eig(B,n,m))>1e-6)));
 for(const x of range)for(const y of range){check(B[x][y],B[y][x]);evenWitness++;}
 for(const x of range)for(const y of range){
  const xy=mid[x][y], marginal=range.reduce((sum,z)=>sum+mid[x][z]*mid[z][y],0);
  const bridgeMean=range.reduce((sum,z)=>sum+mid[x][z]*mid[z][y]*g[z],0)/marginal;
  const centered=range.reduce((sum,z)=>sum+mid[x][z]*mid[z][y]*(g[z]-bridgeMean),0);
  check(centered,0);exactNullExamples++;
 }
}
console.log(JSON.stringify({triangle,detuning,evenWitness,nearPairs,overlaps,exactNullExamples},null,2));
