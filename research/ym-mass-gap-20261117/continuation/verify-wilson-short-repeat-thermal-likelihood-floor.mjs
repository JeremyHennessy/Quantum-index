import assert from 'node:assert/strict';
let shells=0;const data=[];
for(const beta of [16,64,256,1024]){
 const N=8192,M=Math.ceil(12*Math.sqrt(beta));const k=Array(M+1).fill(0);
 for(let i=1;i<N;i++){
  const t=Math.PI*i/N,S=Math.sin(t),C=Math.cos(t),w=(i%2?4:2)*Math.exp(beta*(C-1))*S;
  for(let n=0;n<=M;n++)k[n]+=w*Math.sin((n+1)*t);
 }
 const m=k[0];for(let n=0;n<=M;n++)k[n]=(n+1)*(k[n]/(m*(n+1)))**3;
 const Z=k.reduce((s,c,n)=>s+c*(n+1),0);
 let maxerr=0;const B=x=>x===0?1:k.reduce((s,c,n)=>s+c*Math.sin((n+1)*x/Math.sqrt(beta))/Math.sin(x/Math.sqrt(beta)),0)/Z;
 for(let i=0;i<=120;i++){
  const x=i/40,y=B(x);
  assert(Number.isFinite(y)&&y>=0&&y<=1+1e-8);
  maxerr=Math.max(maxerr,Math.abs(y-Math.exp(-x*x/6)));
  if(beta>=256 && i<=40)assert(y>0.82);
  if(beta>=256 && i>=80)assert(y<0.55);
  shells++;
 }
 data.push({beta,maxerr});
}
console.log(JSON.stringify({shells,data}));
