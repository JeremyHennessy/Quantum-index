const near=(a,b,t=1e-10)=>{if(Math.abs(a-b)>t)throw Error([a,b])};
const Q=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e];
const inv=([a,b,c,d])=>[a,-b,-c,-d], I=[1,0,0,0];
let seed=6619;const x=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32)*2-1;
const U=()=>{const a=[x(),x(),x(),x()],s=Math.hypot(...a);return a.map(t=>t/s)};
const faces=[[0,1,2,3],[0,4,5,6]];
for(let j=0;j<1024;j++){
 const old=Array.from({length:7},U), nxt=Array.from({length:7},U), h=nxt.map((q,i)=>Q(q,inv(old[i])));
 for(const face of faces){
  let W=I,A=I;
  for(const i of face){const k=Q(Q(W,h[i]),inv(W));near(k[0],h[i][0]);A=Q(A,k);W=Q(W,old[i]);}
  Q(A,W).forEach((v,i)=>near(v,face.map(k=>nxt[k]).reduce(Q,I)[i]));
 }
}
const gram=faces.map(f=>faces.map(g=>f.filter(e=>g.includes(e)).length));if(String(gram)!=="4,1,1,4")throw Error(gram);
const n=73;let checks=0;
for(const [side,d] of [[1,gram[0][0]+gram[0][1]],[-1,gram[0][0]-gram[0][1]]]){
 const edge=-1/d,diag=Array.from({length:n},(_,i)=>1+(i===0||i===n-1?1:2)/d);
 function solve(i){const b=diag.map((_,j)=>+(i===j)),a=diag.slice();for(let j=1;j<n;j++){const t=edge/a[j-1];a[j]-=t*edge;b[j]-=t*b[j-1]}for(let j=n-1;j>=0;j--)b[j]=(b[j]-(j+1<n?edge*b[j+1]:0))/a[j];return b}
 const R=(d+2-Math.sqrt(d*d+4*d))/2,v=1/Math.sqrt(1+4/d), H=[[1/(2*d)-1/4,-1/(2*d)],[-1/(2*d),1/(2*d)-1/4]];
 const expected=6*v*v*(1-R)**4/16;
 for(let l=1;l<=16;l++){let cov=0;const C=[solve(28+l),solve(29+l)];
  for(let i=0;i<2;i++)for(let j=0;j<2;j++)for(let k=0;k<2;k++)for(let m=0;m<2;m++)cov+=6*H[i][j]*H[k][m]*C[k][28+i]*C[m][28+j];
  near(cov,expected*R**(2*(l-1))); checks++;
 }
}
const old=3-2*Math.sqrt(2), slower=(5-Math.sqrt(21))/2;
if(!(slower**2>old**2))throw Error("two-square uniform strengthening contradicts exact Gaussian limit");
console.log({quaternion_steps:1024,mode_and_lag_wick_checks:checks,one_square_rate:old*old,two_square_rate:slower*slower});
