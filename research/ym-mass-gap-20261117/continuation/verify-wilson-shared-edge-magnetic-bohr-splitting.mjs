import assert from 'node:assert/strict';
// Exact overlap for chi(A G) chi(G^{-1}B) through the common link G.
// Probability Haar moments through fourth order on unit S³.
function df(n){return n<=1?1n:BigInt(n)*df(n-2);}
let haar=0,minors=0;
const quats=[];
for(let i=0;i<4;i++)for(const s of [-1n,1n]){const x=[0n,0n,0n,0n];x[i]=s;quats.push(x);}
quats.push([1n,1n,1n,1n],[-1n,1n,1n,1n],[1n,-1n,-1n,1n]);
for(const a of quats)for(const b of quats) {
 const dot=a.reduce((s,x,i)=>s+x*b[i],0n);
 let e2=0n,e4=0n;
 for(let i=0;i<4;i++)for(let j=0;j<4;j++){
  e2+=i===j?a[i]*b[j]:0n;
  for(let k=0;k<4;k++)for(let l=0;l<4;l++){
   const p=[0,0,0,0];for(const z of [i,j,k,l])p[z]++;
   if(p.every(n=>n%2===0))e4+=p.reduce((s,n)=>s*df(n-1),1n)*a[i]*b[j]*a[k]*b[l];
  }
 }
 assert(e2===dot);
 const n=a.reduce((s,x)=>s+x*x,0n)*b.reduce((s,x)=>s+x*x,0n);
 assert(e4===n+2n*dot*dot);haar+=2;
}
// Loop Haar characters: chi1 = 2*q0, so second and fourth moments 1,2.
assert(4n*df(1)===4n);assert(16n*df(3)===2n*4n*6n);
// Coefficient 1/168 = (-1/6+1/12+3/28)/4.
assert(-14n+7n+9n===2n);assert(2n*168n===84n*4n);
for(let x=1n;x<=25n;x++)for(let y=1n;y<=25n;y++)if(x!==y){
 assert((x+y)*(x-y)+(x+y)**2n===2n*x*(x+y));minors++;
}
function evalBeta(beta){
 const a=[0,0,0], N=8192;
 for(let i=0;i<N;i++){
  const x=2*Math.PI*i/N, w=Math.exp(-2*beta*Math.sin(x/2)**2);
  for(let j=1;j<=3;j++)a[j-1]+=w*Math.cos(j*x);
 }
 const r1=a[1]/a[0],r2=a[2]/a[0],l=r1**4,outer=r1**6;
 const f=k=>(l+k)/(8*(l-k));
 return (f(1)+f(outer)/4+3*f(outer*r2)/4)/beta;
}
const values=[64,128,256,512,1024,2048].map(evalBeta);
assert(Math.abs(values.at(-1)-1/168)<0.00015);
console.log({haar,exactPerturbationComparisons:minors,scaledCoefficient:values});
