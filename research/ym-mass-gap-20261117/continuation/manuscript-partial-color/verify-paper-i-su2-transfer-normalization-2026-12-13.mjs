// Dependency-free numerical controls for the proved fundamental SU(2) comparison.
const ck=(b,m)=>{if(!b)throw Error(m)}, logF=[0];
for(let n=1;n<=256;n++)logF[n]=logF[n-1]+Math.log(n);
function logI(n,x){
 let a=1,z=1;for(let j=1;j<=2048;j++){a*=x*x/(4*j*(n+j));z+=a;if(a<Number.EPSILON*z&&j>x/2)break;}
 return n*Math.log(x/2)-logF[n]+Math.log(z);
}
const lk=(n,x)=>Math.log(2)-x-Math.log(x)+logI(n+1,x);
const lkU=(n,x)=>-x+logI(n,x);
function integ(f,a,b,j=4096){let s=f(a)+f(b);const h=(b-a)/j;for(let k=1;k<j;k++)s+=(k%2?4:2)*f(a+k*h);return s*h/3}
let eigen=0,derivative=0,haar=0;
for(const x of [.125,.25,.5,1,2.4,5,10,20,50,100,128]){
 for(const frac of [.125,.25,.5,.7,.95,.999]){
  const b=x*frac,r0=lk(0,b)-lk(0,x);
  ck(r0<=1.5*Math.log(x/b)+2e-12,"sharp vacuum ratio");
  for(let n=0;n<=128;n++){
   ck(lk(n,b)-lk(n,x)<=r0+3e-12,"full convolution order");
   ck(logI(n+1,b)-logI(n,b)<=logI(n+1,x)-logI(n,x)+3e-12,"Bessel ratio monotonicity");
   eigen++;
  }
 }
 const g=t=>Math.exp(-x*(1-Math.cos(t)))*Math.sin(t)**2;
 const z=integ(g,0,Math.PI);
 ck(x*integ(t=>(1-Math.cos(t))*g(t),0,Math.PI)/z<=1.5+1e-11,"direct Haar energy");
 derivative++;
 for(let n=0;n<=9;n++){
  const f=integ(t=>Math.exp(-x*(1-Math.cos(t)))*Math.sin(t)*Math.sin((n+1)*t),0,Math.PI)*2/(Math.PI*(n+1));
  ck(Math.abs(f-Math.exp(lk(n,x)))<=3e-13,"direct Haar coefficients");haar++;
 }
}
function logZ(ps){const ls=Array.from({length:161},(_,n)=>ps.reduce((s,b)=>s+lk(n,b),0));const m=Math.max(...ls);return m+Math.log(ls.reduce((s,x)=>s+Math.exp(x-m),0))}
let torus=0, local=0;
for(const b of [1,3,8,30,64])for(const nFaces of [4,6,9,12,16]){
 const base=Array.from({length:nFaces},(_,i)=>b*(1+0.05*(i%4)));
 const z=logZ(base);
 for(const delta of [.1,.2,.45,.65]){
  const mask=base.map((_,i)=>i%3!==0?delta*(1-0.15*(i%4)):0);
  const weak=base.map((x,i)=>x*(1-mask[i])),z0=base.reduce((s,b,i)=>s+lk(0,weak[i])-lk(0,b),0);
  ck(logZ(weak)-z<=z0+3e-12 && z0<=-1.5*mask.reduce((s,x)=>s+Math.log(1-x),0)+3e-12,"periodic torus actual full sum");
  torus++;
 }
 const f=0.0001,weak=base.map((x,i)=>i===1?x*(1-f):x);
 ck((logZ(weak)-z)/(-Math.log(1-f))<=1.5+3e-10,"single tilted face");local++;
}
const circle=Math.exp(lkU(0,5)-lkU(0,10));
ck(circle>Math.SQRT2,"the constant-one exact exponent is not generic");
console.log({eigen,derivative,haar,torus,local,circle});
