import assert from 'node:assert/strict';
let n=0;
function ok(b){assert.ok(b);n++;}
const w=(x,d,e)=>e*e/(e*e+Math.sinh(d*x)**2);
for(const a of [1/16,1/128,1/1024,1/8192]) {
 const d=Math.sqrt(a);
 for(const E of [.125,.25,.5,1]) {
  const eps=a*E/2;
  const g=x=>Math.sqrt(Math.sinh(d*x)**2+eps**2);
  const q=x=>(Math.cosh(d*x)-g(x))/(Math.cosh(d*x)+g(x));
  const pd=x=>-d+d*Math.sinh(d*x)/g(x);
  const sum=x=>d*d*w(x,d,eps)*(1+q(x))/(1-q(x));
  let integ=0;
  for(let i=0;i<4096;i++)integ+=w((i+.5)/4096,d,eps)/4096;
  ok(integ <= Math.PI*eps/(2*d));
  for(const x of [0,.03125,.5,1]){
   ok(q(x)>0&&q(x)<1);
   ok(Math.abs(sum(x)/(d*d*eps**2*Math.cosh(d*x)/g(x)**3)-1)<3e-9);
   ok(pd(x)<=0&&pd(x)>=-2*d);
  }
  for(const r of [1,2,4]){
   ok(Math.abs(q(0)**(r/a)-Math.exp(-r*E))<a);
  }
 }
}
for(const logE of [1,4,16,64]){
 const y=1+logE;
 ok(Math.abs((Math.log(1+2*logE)-Math.log(y))-Math.log((2*y-1)/y))<1e-14);
}
console.log(n+' multiplier and hidden-band checks passed');
