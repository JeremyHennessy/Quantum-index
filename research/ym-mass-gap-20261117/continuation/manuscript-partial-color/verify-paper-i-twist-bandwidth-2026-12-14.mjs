const assert=(v,m)=>{if(!v)throw Error(m)};
function bessel(k,b){k=Math.abs(k);let x=1;for(let j=1;j<=k;j++)x*=b/(2*j);let s=x;for(let j=1;j<=512;j++){x*=b*b/(4*j*(j+k));s+=x;if(x<=Math.max(1e-300,Math.abs(s)*1e-16))break;}return s}
let lifted=0, exact=0, shared=0;
const observations=[];
for(const b of [0,.5,2,7,15]){
 const c=Array.from({length:280},(_,k)=>bessel(k,b)/bessel(0,b));
 const w0=Math.exp(b)/bessel(0,b);
 const series=(l,u)=>{let a=0;for(let k=Math.max(l,-279);k<=Math.min(u,279);k++)a+=c[Math.abs(k)];return a};
 assert(Math.abs(series(-279,279)-w0)<1e-10,"Fourier total");
 const arr=[];
 for(const r of [4,8,16,32,64,128,256,512,1024]){
  let L=0,H=0;
  for(let j=1;j<=r;j++){H+=1/j;L+=(series(j-2*r,j)-series(-2*r-j,-j))/(2*j);}
  if(b===0){assert(Math.abs(L-H/2)<1e-12,"exact harmonic growth on Haar");exact++}
  assert(Math.abs(L-w0*H/2)<3*w0,"bounded analytic circle remainder");
  arr.push(L);lifted++;
 }
 assert(arr.at(-1)>arr[4],"smooth lifted marks grow at fixed coupling");
 observations.push([b,arr[0],arr.at(-1)]);
}
// Actual shared interaction exp[b cos(x-y)] has no marginal modes but has
// exactly the band displacement when multiplied by exp(iL(x-y)).
for(const b of [.5,2,7])for(const L of [0,1,6,24])for(const k of [0,1,5,11,35]){
 let re=0,im=0,Z=0;
 const d=1024;
 for(let j=0;j<d;j++){const x=2*Math.PI*j/d,w=Math.exp(b*Math.cos(x));Z+=w;re+=w*Math.cos((L-k)*x);im+=w*Math.sin((L-k)*x);}
 assert(Math.abs(re/Z-bessel(k-L,b)/bessel(0,b))<1e-12&&Math.abs(im/Z)<1e-12,"shared interaction and shifted univariate difference");shared++;
}
console.log(JSON.stringify({lifted,exact,shared,observations}));
