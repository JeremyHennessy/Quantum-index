import assert from "node:assert/strict";
const mp=(A,B)=>A.map((r,i)=>r.map((_,j)=>r.reduce((v,x,k)=>v+x*B[k][j],0n)));
const a=(A,B)=>A.map((r,i)=>r.map((x,j)=>x+B[i][j]));
const s=(A,c)=>A.map(r=>r.map(x=>x*c));const tr=A=>A.map((r,i)=>r.map((_,j)=>A[j][i]));
const I=[[1n,0n],[0n,1n]],z=s(I,0n);
const v=[[1n,0n],[0n,1n],[1n,1n],[1n,2n],[3n,-1n],[3n,4n],[-2n,5n]];
let count=0;const ck=x=>{assert.ok(x);count++};
function psd(A){return A[0][0]>=0n&&A[1][1]>=0n&&A[0][0]*A[1][1]>=A[0][1]*A[1][0]}
const proj=v.map(([x,y])=>[[[x*x,x*y],[x*y,y*y]],x*x+y*y]);
for(const [p,P] of proj)for(const [q,Q] of proj)for(const [r,R] of proj)for(const [u,U] of proj){
 const fs=mp(u,mp(r,mp(q,p))), den=P*Q*R*U,FstarF=mp(tr(fs),fs),G=a(s(I,den),s(fs,-1n));
 let J=z;for(const [A,d] of [[p,P],[q,Q],[r,R],[u,U]])J=a(J,s(a(s(I,d),s(A,-1n)),den/d));
 ck(psd(a(s(J,4n*den),a(FstarF,s(I,-den*den)))));
 ck(psd(a(s(J,den),s(mp(tr(G),G),-1n))));
 ck(psd(a(s(I,den*den),s(FstarF,-1n))));
}
for(let n=2n;n<=64n;n++)for(let j=1n;j<=16n;j++){
 const den=n*n+1n,p=n*n;
 // P1 line e1, P2 line(n,1). F=P2P1. F^j norm^2 on e1 is p^(2j-1)/den^(2j-1).
 const k=2n*j-1n,A=p**k,B=den**k;
 ck(B-A>0n&&(B-A)*den<=k*B);
}
console.log({count});
