import assert from "node:assert/strict";

export function check(assert) {
 const cache=new Map();
 function ratios(x){
  if(cache.has(x))return cache.get(x);
  const mmax=Math.ceil(8*x)+400,a=new Float64Array(mmax+2);
  for(let m=mmax;m>=0;m--)a[m]=x/(2*(m+1)+x*a[m+1]);
  cache.set(x,a);return a;
 }
 const r=(x,m)=>ratios(x)[m];
 const v=(x,m)=>1/r(x,m)-r(x,m)-(2*m+1)/x;
 function positiveSeries(x,m){
  let base=m*Math.log(x/2);
  for(let i=1;i<=m;i++)base-=Math.log(i);
  let term=0,max=0,sum=1;
  for(let k=1;k<=Math.ceil(2*x)+400;k++){
   term+=2*Math.log(x/2)-Math.log(k)-Math.log(m+k);
   if(term>max){sum=sum*Math.exp(max-term)+1;max=term;}
   else sum+=Math.exp(term-max);
   if(term-max< -50&&k>x)break;
  }
  return base+max+Math.log(sum);
 }
 let ratioChecks=0, derivativeChecks=0, haarChecks=0;
 for(const x of [1,1.5,2,3,7,17,53,128,512,1024,2048])for(let m=0;m<=80;m++){
  const independent=Math.exp(positiveSeries(x,m+1)-positiveSeries(x,m));
  assert(Math.abs(r(x,m)/independent-1)<2e-11);ratioChecks++;
  const z=v(x,m)*x*x;
  assert(r(x,m)<Math.exp(-Math.asinh((m+.5)/x)));
  assert(z>0&&z<=Math.min(x,4*m+3));
  assert(Math.abs(z-m-.5)*x/(m+1)**2<20);
  derivativeChecks+=3;
 }
 function haar(x,n){
  let s=0,N=4096;for(let k=0;k<N;k++){
   const t=Math.PI*(k+.5)/N;
   s+=2*Math.exp(-2*x*Math.sin(t/2)**2)*Math.sin(t)*Math.sin((n+1)*t)/(n+1)/N;
  }
  return s;
 }
 const g=(x,n)=>{let s=0;for(let m=1;m<=n;m++)s+=x*x*v(x,m);return s;};
 for(const x of [1,2,3,5,10,20,40,80,160,320,640,1280])for(let n=0;n<=12;n++){
  let p=1;for(let m=1;m<=n;m++)p*=r(x,m);
  assert(Math.abs(p-haar(x,n)/haar(x,0))<8e-13);haarChecks++;
 }
 function prob(groups){
  let w=1;const weights=[1];
  for(let n=1;n<=150;n++){
   w*=Math.exp(groups.reduce((s,[x,m])=>s+m*Math.log(r(x,n)),0));
   weights.push((n+1)**2*w);
  }
  const sum=weights.reduce((s,x)=>s+x,0);
  return weights.map(x=>x/sum);
 }
 function cov(p,f,h){
  const a=p.map((_,i)=>f(i)),b=p.map((_,i)=>h(i));
  const mean=p.reduce((s,x,i)=>s+x*a[i],0),meanh=p.reduce((s,x,i)=>s+x*b[i],0);
  const d=p.reduce((s,x,i)=>s+x*(a[i]-mean)*(b[i]-meanh),0);
  let pairs=0;for(let j=1;j<p.length;j++)for(let i=0;i<j;i++)pairs+=p[i]*p[j]*(a[j]-a[i])*(b[j]-b[i]);
  assert(Math.abs(d-pairs)<2e-12*Math.max(1,Math.abs(d)));return d;
 }
 const tau=.75,cas=n=>n*(n+2)/2;
 let hot=Array.from({length:151},(_,n)=>(n+1)**2*Math.exp(-tau*cas(n)));
 const hotZ=hot.reduce((s,x)=>s+x,0);hot=hot.map(x=>x/hotZ);
 const limit=cov(hot,cas,cas);
 const scaling=[];
 for(const f of [22,102,402,1602]) {
  const p=prob([[f,f/2],[2*f,f/2]]);
  const a=n=>g(f,n),b=n=>g(2*f,n),diff=n=>a(n)-b(n);
  const normal=cov(p,a,b),one=cov(p,diff,b),both=cov(p,diff,diff);
  assert(normal>0&&both>0&&cov(p,n=>a(n)-a(n),b)===0);
  scaling.push({faces:f,normal,one,both});
 }
 assert(Math.abs(scaling.at(-1).normal-limit)<.004);
 assert(Math.abs(scaling.at(-1).one)<Math.abs(scaling[0].one)/30);
 assert(scaling.at(-1).both<scaling[0].both/1000);
 let tailChecks=0;
 for(const x of [1,2,12,64])for(const f of [6,10,30,70,150]){
  if(f/x<1)continue;
  const W1=r(x,1)**f,p=prob([[x,f]]),cc=cov(p,n=>g(x,n),n=>g(x,n));
  assert(cc/W1>.01&&cc/W1<1000);tailChecks++;
 }
 return {ratioChecks,derivativeChecks,haarChecks,tailChecks,heatTraceVariance:limit,scaling};
}
console.log(JSON.stringify(check(assert),null,2));
