import assert from 'node:assert/strict';
function eig(w,h){
 let out=[];
 for(let i=1;i<=w;i++)for(let j=1;j<=h;j++){
   const a=Math.PI*i/(w+1),b=Math.PI*j/(h+1);
   function sw(n,z){let v=0;for(let k=1;k<=n;k++)v+=Math.sin(z*k);return v*v*2/(n+1);}
   out.push([4-2*Math.cos(a)-2*Math.cos(b),sw(w,a)*sw(h,b)/(2*(w+h))]);
 }
 return out;
}
function parse(d,t,M){
 let log=0,u=0,Y=0,Yd=0;
 const k=1-d, a=(1+d)/k, ad=2/(k*k);
 for(const [l,w] of M){
   const x=a*l, xd=ad*l, p=x*(x+4), pd=xd*(2*x+4), D=p+2*t;
   const V=(2*l/k)*(x+t)/D, V0=(2*l/k)/(x+4);
   const Vd=V/k+(2*l/k)*(xd*D-(x+t)*pd)/(D*D);
   const V0d=V0/k-V0*xd/(x+4);
   log-=Math.log1p(2*t/p);
   u+=pd*(2*t)/(p*D);
   Y+=w*(V0+2*V);
   Yd+=w*(V0d+2*Vd);
 }
 return [log,u,Y,Yd];
}
function integrate(d,M){
 let Z=0,Y=0,Yd=0,u=0,uY=0;
 const n=1536;
 for(let i=0;i<n;i++){
   const z=Math.PI*(i+.5)/n, t=1-Math.cos(2*z);
   const [a,b,c,f]=parse(d,t,M),w=Math.sin(z)**2*Math.exp(a);
   Z+=w;Y+=w*c;Yd+=w*f;u+=w*b;uY+=w*b*c;
 }
 return [Y/Z,Yd/Z+uY/Z-(u/Z)*(Y/Z),(uY/Z)-(u/Z)*(Y/Z)];
}
let tests=0, coupled=0;
for(const w of [1,2,5,8])for(const h of [1,3,6])for(const d of [-.23,0,.19]){
  const M=eig(w,h),e=1e-5;
  const [,a,b]=integrate(d,M);
  const fd=(integrate(d+e,M)[0]-integrate(d-e,M)[0])/(2*e);
  assert(Math.abs(fd-a)<1e-7);
  if(Math.abs(b)>1e-6)coupled++;
  tests++;
}
const central=parse(0,0,eig(192,170))[3];
assert(Math.abs(central-3*(1-1/Math.sqrt(2)))<.01);
assert(coupled>0);
console.log({tests,coupled,central});

