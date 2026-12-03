import assert from 'node:assert/strict';
let skor=0,bridges=0;
for(const p of [.025,.06,.11,.21,.34,.48])for(const q of [.031,.07,.15,.28,.42]){
 const P=[[1-p,p],[q,1-q]],mu=[q/(p+q),p/(p+q)],lam=1-p-q;
 const M=mu[0]*(-.43)+mu[1]*.72,W=[-.43-M,.72-M];
 const phi=W.map(x=>.5*(1+lam)/(1-lam)*x);
 const S=P.map((row,i)=>row.map((_,j)=>(W[i]+W[j])/2+phi[j]-phi[i]));
 const chi=(1+lam)/(1-lam)*mu.reduce((s,m,i)=>s+m*W[i]**2,0);
 const test=[-.65,.8],w=[[.2,-.9],[-.9,.4]];
 for(let i=0;i<2;i++)assert(Math.abs(P[i][0]*S[i][0]+P[i][1]*S[i][1])<1e-13);
 for(let k=1;k<=10;k++){
  let V=0,V2=0,L2=0,X=0,Y=0;
  function pass(i,j,l,weight,score,interior){
   if(!l){
    V+=weight*score;V2+=weight*score*score;L2+=weight*interior*interior;
    X+=weight*test[i]*w[i][j]*(phi[j]-phi[i]);
    Y+=.5*weight*(test[i]-test[j])*w[i][j]*(phi[j]-phi[i]);return;
   }
   for(let n=0;n<2;n++)pass(i,n,l-1,weight*P[j][n],score+S[j][n],interior+.5*(W[j]+W[n]));
  }
  for(let i=0;i<2;i++)pass(i,i,k,mu[i],0,0);
  assert(Math.abs(V)<1e-11&&Math.abs(V2-k*chi)<1e-10&&L2<=k*chi+1e-10);
  assert(Math.abs(X-Y)<1e-10);
  skor++;bridges++;
 }
}
console.log({pathScoreVarianceChecks:skor,reversibleEndpointChecks:bridges});
