import assert from "node:assert/strict";
// Derive the Taylor coefficients by dividing two entire Haar-moment series,
// without using Bessel zeros or the Stieltjes representation.
const C=(n,k)=>{if(k>n)return 0;let v=1;for(let i=1;i<=k;i++)v*= (n-i+1)/i;return v;};
function coeff(W,M){
 const D=Array(M+1).fill(0),G=Array(M+1).fill(0);let a=1;
 for(let k=0;k<140;k++){
  if(k)a*=W*W/(4*k*(k+1));
  for(let j=0;j<=M;j++){
   const factor=(-1)**j*C(k,j)*a;
   D[j]+=factor;G[j]+=factor*W/(2*(k+2));
  }
 }
 const out=[];for(let j=0;j<=M;j++){
  let u=G[j];for(let i=1;i<=j;i++)u-=D[i]*out[j-i];
  out.push(u/D[0]);
 }
 return out;
}
function haar(W,z){
 const k=W*Math.sqrt(1-z),N=2048;
 let D=0,H=0;
 for(let j=0;j<=N;j++){
  const th=Math.PI*j/N,q=Math.cos(th);const weight=(j===0||j===N?1:j%2?4:2)*Math.sin(th)**2;
  D+=weight*Math.exp(k*q);
  H+=weight*(k===0?q*q:q*Math.sinh(k*q)/k);
 }
 return W*H/D;
}
let positive=0,pointwise=0,sign=0;
for(const W of [0.5,1,2,4,6,9,13,18,24]){
 const a=coeff(W,10);
 for(let l=0;l<a.length;l++){assert(a[l]>=-1e-11&&a[l]<=a[0]+1e-11);positive++;}
 for(const z of [0,.02,.1,.25,.5,.72,.93,.999,1]){
  const H=haar(W,z);
  for(const n of [1,2,4,6,9,11]){
   let P=0;for(let j=0;j<n;j++)P+=a[j]*z**j;
   assert(P<=H+1e-9&&H-P<=z**n*H+1e-9);pointwise++;
   for(const m of [-1.7,0,1.4]){assert(Math.abs(m*(H-P))<=Math.abs(m)*z**n*H+1e-9);sign++}
  }
 }
}
console.log(JSON.stringify({positive,pointwise,sign}));
