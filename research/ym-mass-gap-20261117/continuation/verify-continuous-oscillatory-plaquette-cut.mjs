import assert from 'node:assert/strict';
const lsin=x=>x>15?x-Math.log(2)+Math.log1p(-Math.exp(-2*x)):Math.log(Math.sinh(x));
let marginals=0,dispersions=0;
for(const b of [0,.1,1,3,10,30,100])for(const z of [-1,-.95,-.5,0,.5,.95,1]){
 const v=b*Math.sqrt(1-z*z),N=16000;
 const x=Array.from({length:N},(_,i)=>-1+(2*i+1)/N);
 const a=x.map(t=>b*z*t+(v?lsin(v*Math.sqrt(1-t*t))-Math.log(v):.5*Math.log1p(-t*t)));
 const hi=Math.max(...a),w=a.map(t=>Math.exp(t-hi)),s=w.reduce((a,b)=>a+b,0),M=hi===Infinity?0:N/2/s;
 assert(M>0&&M<10*(1+b));
 for(let i=1;i+1<N;i++)assert(a[i-1]+a[i+1]-2*a[i]<1e-12);
 marginals++;
 for(const τ of [0,1,3,9,25,80,200]){
  let re=0,im=0;
  for(let i=0;i<N;i++){re+=w[i]*Math.cos(τ*x[i])/s;im+=w[i]*Math.sin(τ*x[i])/s;}
  assert(Math.hypot(re,im)<=1+1e-12);
  if(τ>=4*M)assert(Math.hypot(re,im)<=2*M/τ+1e-4);dispersions++;
 }
}
console.log({logConcaveMarginals:marginals,finiteFourierChecks:dispersions});
