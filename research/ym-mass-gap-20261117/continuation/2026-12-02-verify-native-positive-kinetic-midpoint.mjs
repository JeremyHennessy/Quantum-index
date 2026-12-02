import assert from "node:assert/strict";
let checked=0; const ok=x=>{assert.ok(x);checked++;};
function logI(n,b) {
  let f=0;for(let k=1;k<=n;k++)f+=Math.log(k);
  let a=n*Math.log(b/2)-f, total=a;
  for(let k=1;k<2000;k++){
    a+=2*Math.log(b/2)-Math.log(k)-Math.log(k+n);
    const m=Math.max(a,total); total=m+Math.log1p(Math.exp(-Math.abs(a-total)));
    if(a<total-42 && k>b+10)break;
  }
  return total;
}
for(const b of [.2,1,3,11,50,120,350]){
 for(const d of [.01,.07,.21,.5]){
  const b2=b*(1+d);
  for(const n of [1,2,3,6,12,24,55,110]){
   const v=(logI(n+1,b2)-logI(1,b2))-(logI(n+1,b)-logI(1,b));
   ok(v+1e-10>=.17*d*n*(n+2)/(b+n+1));
  }
 }
}
function mul(A,B) {return A.map((r,i)=>r.map((_,j)=>r.reduce((s,v,k)=>s+v*B[k][j],0)));}
function tr(A) {return A.reduce((s,r,i)=>s+r[i],0);}
const transpose=A=>A.map((r,i)=>r.map((v,j)=>A[j][i]));
function pow(T,n){let X=T.map((r,i)=>r.map((v,j)=>i===j?1:0));for(let i=0;i<n;i++)X=mul(X,T);return X;}
for(let i=1;i<52;i++){
 const t=i/60, R=[[.8,t],[t,.95]], K=mul(transpose(R),R);
 const P=[[1,0],[0,0]], E=mul(mul(transpose(R),P),R);
 const N0=pow(K,3).map((row,j)=>row.map((v,k)=>(j===k?-1:1)*Math.sin(i+j+k)*v));
 const N=mul(mul(R,N0),transpose(R)), PN=mul(P,N);
 const measured=tr(mul(PN,transpose(PN)));
 const form=tr(mul(mul(mul(N0,K),transpose(N0)),E));
 ok(Math.abs(measured-form)<1e-8*Math.max(measured,form,1));
 const area=tr(mul(mul(mul(N0,K),transpose(N0)),K));
 ok(measured<=area+1e-9);
 ok(area<=tr(pow(K,8))+1e-9);
}
console.log(checked+" Bessel-ratio and balanced midpoint checks");
