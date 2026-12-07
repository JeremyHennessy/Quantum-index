let checks=0;const ok=(x,m)=>{if(!x)throw Error(m);checks++};
function mat(h,g,ix){
 const d=ix.length,M=Array.from({length:d},()=>Array(d).fill(0));
 for(let k=1;k<h;k++){
  const t=Math.PI*k/h,z=Math.sqrt(g)*Math.sin(t/2),v=2*z/(h*Math.hypot(1,z));
  const b=ix.map(i=>Math.sin(i*t));
  for(let i=0;i<d;i++)for(let j=0;j<=i;j++)M[i][j]+=v*b[i]*b[j];
 }
 for(let i=0;i<d;i++)for(let j=0;j<i;j++)M[j][i]=M[i][j];
 return M;
}
const cut=(M,i,j,d,e)=>M.slice(i,i+d).map(r=>r.slice(j,j+e));
function chol(M){const L=M.map(r=>r.map(()=>0));for(let i=0;i<L.length;i++)for(let j=0;j<=i;j++){
 let r=M[i][j];for(let k=0;k<j;k++)r-=L[i][k]*L[j][k];
 L[i][j]=i===j?Math.sqrt(r):r/L[j][j];
}return L}
const tr=M=>M[0].map((_,i)=>M.map(r=>r[i]));
function solv(L,M){const B=M.map(r=>r.slice());for(let i=0;i<B.length;i++)for(let j=0;j<B[i].length;j++){
 for(let k=0;k<i;k++)B[i][j]-=L[i][k]*B[k][j];
 B[i][j]/=L[i][i];
}return B}
function pair(x,M,y){let r=0;for(let i=0;i<x.length;i++)for(let j=0;j<y.length;j++)r+=x[i]*M[i][j]*y[j];return r}
const results=[];
for(const h of [128,256,512,1024])for(const g of [2,3,5])for(const [L,W] of [[4,5],[12,16],[21,24],[32,28]]){
 const A=Array.from({length:L},(_,i)=>Math.floor(h*.18)+i),B=Array.from({length:W},(_,i)=>Math.floor(h*.6)+i);
 const M=mat(h,g,[...A,...B]),U=cut(M,0,0,L,L),V=cut(M,L,L,W,W),Q=cut(M,0,L,L,W);
 const R=solv(chol(V),tr(solv(chol(U),Q))),norm=Math.sqrt(R.flat().reduce((z,x)=>z+x*x,0));
 const f=A.map((_,k)=>Math.sin(Math.PI*(k+1)/(L+1))),j=B.map((_,k)=>Math.sin(Math.PI*(k+1)/(W+1)));
 const ρ=-pair(f,Q,j)/Math.sqrt(pair(f,U,f)*pair(j,V,j)),scale=L*W/h**2;
 ok(ρ>0&&ρ<=norm*(1+1e-12),"bump lower versus exact whitened matrix");
 ok(ρ/scale>.1&&norm/scale<12,"both scales");
 ok(Q.flat().every(x=>x<0),"uniform negative link sign");
 results.push([h,g,L,W,ρ/scale,norm/scale]);
}
console.log({checks,sample:results.slice(-4)});
