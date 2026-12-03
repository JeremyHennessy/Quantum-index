import assert from 'node:assert/strict';
let n=0;
for(let j=1;j<=192;j++){
 const w=[.21,.34,.45],F=[j*.013-2,.64,-.3],G=[.12,j*.005-1,2.1],A=[.2,.33,.9];
 let same=0,cross=0,mix=0,m=-1,unmasked=0;
 for(let a=0;a<3;a++)for(let b=0;b<3;b++){
  const W=(A[a]+A[b])/2,c=w[a]*w[b];
  same+=c*F[a]*G[a]*W;cross+=c*F[a]*G[b]*W;mix+=c*(F[a]-F[b])*(G[a]-G[b])*W/2;
  unmasked+=c*(F[a]-F[b])*(G[a]-G[b])/2;m=Math.max(W,m);
 }
 assert.ok(Math.abs(mix-(same-cross))<1e-13);n++;
 assert.ok(Math.abs(unmasked-(w.reduce((s,v,i)=>s+v*F[i]*G[i],0)-w.reduce((s,v,i)=>s+v*F[i],0)*w.reduce((s,v,i)=>s+v*G[i],0)))<1e-13);n++;
 assert.ok(Math.abs(cross)<=m*Math.sqrt(w.reduce((s,v,i)=>s+v*F[i]**2,0)*w.reduce((s,v,i)=>s+v*G[i]**2,0))+1e-12);n++;
}
console.log(n+" same-arm, crossed, and normalized replica-covariance checks passed");
