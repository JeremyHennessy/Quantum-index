import assert from 'node:assert/strict';
const logadd=(a,b)=>Math.max(a,b)+Math.log1p(Math.exp(-Math.abs(a-b)));
function logI(n,x){
 let fac=0;for(let j=1;j<=n;j++)fac+=Math.log(j);
 let a=n*Math.log(x/2)-fac,b=a;
 for(let k=1;k<10000;k++){
  a+=2*Math.log(x/2)-Math.log(k)-Math.log(k+n); b=logadd(a,b);
  if(k>x/2&&a<b-44)return b;
 }
 throw Error('unconverged');
}
const V=x=>.25+.75*Math.exp(-4*x)-Math.exp(-3*x);
const F=u=>Math.exp(-1.5*u)*[-Math.expm1(-3*u)/12-3*Math.expm1(-7*u)/28+Math.expm1(-6*u)/6]+Math.exp(-4.5*u)*V(u)/6;
let variance=0,calibration=0;
for(const β of [4,8,16,32,64,128,256,512,1024]){
 const lr=logI(2,β)-logI(1,β),lq=logI(3,β)-logI(1,β),rho=Math.exp(4*lr),c=(1+rho)/(2*(1-rho));
 for(const u of [.1,.2,.3,.5,1,1.5,2,3,4]){
  const k=Math.ceil(β*u),p=j=>Math.exp(3*j*lr)*(.25+.75*Math.exp(lq*j)-Math.exp(2*lr*j));
  let delta=c*p(k),norm=0,ωsum=0;
  for(let j=0;j<=k;j++){
   const w=j===0||j===k?.5:1;
   if(j>0)assert(p(j)>0);
   delta+=w*Math.exp(lr*(k-j))*p(j);ωsum+=w*rho**j;
   norm+=w*Math.exp(lr*(k-j))*Math.exp(3*lr*j);
   variance++;
  }
  assert(delta>0&&delta<=norm+c*Math.exp(3*k*lr));
  assert(Math.abs(ωsum-c*(1-rho**k))<1e-10*(1+c));
  if(β>=512)assert(Math.abs(delta/β-F(k/β))<.02*F(k/β)+5e-6);
  calibration++;
 }
}
console.log({varianceAndHaarChecks:variance,scaleChecks:calibration});
