import assert from 'node:assert/strict';
const rank=j=>BigInt(j+1)*BigInt(j+2)*BigInt(2*j+3)/6n;
let coeffChecks=0;
for(let j=0;j<=55;j++){
 const d=rank(j),c=Array(2*j+1).fill(0n);
 for(let a=0;a<=j;a++)for(let b=0;b<=j;b++)for(let n=Math.abs(a-b);n<=a+b;n+=2)c[n]+=BigInt((a+1)*(b+1));
 assert.equal(c[0],d);
 for(let n=0;n<c.length;n++){assert(c[n]>=0n&&c[n]<=d*BigInt(n+1));coeffChecks++}
}
const I=(j,b)=>{
 const N=4096,h=Math.PI/N,d=Number(rank(j));let a=0;
 for(let k=1;k<N;k++){
  const x=k*h;let Dsin=0;
  for(let n=1;n<=j+1;n++)Dsin+=n*Math.sin(n*x);
  a+=(k%2?4:2)*Dsin*Dsin/d*Math.exp(-b*(1-Math.cos(x)));
 }
 return 2*h*a/(3*Math.PI);
};
let kernelChecks=0, minRatio=Infinity;
for(const b of [1,5,40,200,1000,10000])for(const J of [0,1,2,4,9,16,30,63,101,120]){
 const j=Math.floor(J/2),x=I(j,6*b),r=Math.min(1,Number(rank(J))/b**1.5);
 assert(x>=r/1000&&x<=1+1e-10);
 minRatio=Math.min(minRatio,x/r);kernelChecks++;
}
const mm=(a,b)=>[[a[0][0]*b[0][0]+a[0][1]*b[1][0],a[0][0]*b[0][1]+a[0][1]*b[1][1]],[a[1][0]*b[0][0]+a[1][1]*b[1][0],a[1][0]*b[0][1]+a[1][1]*b[1][1]]];
let compressChecks=0;
for(let a=-3n;a<=3n;a++)for(let b=-3n;b<=3n;b++)for(let c=0n;c<=3n;c++)for(let d=0n;d<=3n;d++){
 const A=mm([[a,c],[b,d]],[[a,b],[c,d]]);
 let p=[[1n,0n],[0n,1n]];
 for(let n=1n;n<=7n;n++){
  p=mm(p,A);const lost=p[0][0]+p[1][1]-A[1][1]**n;
  assert(p[0][0]<=lost&&lost<=n*p[0][0]);compressChecks++;
 }
}
console.log({coeffChecks,kernelChecks,minRatio,compressChecks});
