let checks=0;
const ck=(p)=>{if(!p)throw Error('check '+checks);checks++};
const pi=Math.PI;
function sineSum(N,x) {let s=0;for(let k=1;k<=N;k++)s+=k*Math.sin(k*x);return s;}
function closed(N,x){return ((N+1)*Math.sin(N*x)-N*Math.sin((N+1)*x))/(4*Math.sin(x/2)**2);}
for(let N=1;N<=64;N++)for(let i=1;i<72;i++){
 const x=pi*i/72;ck(Math.abs(sineSum(N,x)-closed(N,x))<2e-9);
}
for(let N=1;N<=32;N++){
 const M=80;
 for(let n=0;n<=40;n++){
  let s=0;for(let i=1;i<M;i++){const x=pi*i/M;s+=closed(N,x)*Math.sin((n+1)*x);}
  ck(Math.abs(2*s/(M*(n+1))-(n<N?1:0))<2e-12);
 }
}
const norms=[];
for(const N of [1,2,4,8,16,32,64,128,256,512,1024]){
 const M=256*N+32;let sum=0;
 for(let i=0;i<M;i++){const x=pi*(i+.5)/M;sum+=Math.abs(closed(N,x)*Math.sin(x));}
 const norm=2*sum/M;
 ck(norm>=1-1e-12);if(N===1)ck(Math.abs(norm-1)<1e-12);
 if(N>=128)ck(Math.abs(norm/N-8/pi**2)<.015);
 norms.push([N,norm,norm/N]);
}
console.log(JSON.stringify({checks,norms}));
