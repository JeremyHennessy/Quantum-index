// Compact one-face corrected flow: exact beta mass and independent quadratures.
const ok=(v,m)=>{if(!v)throw Error(m)};
const fac=n=>{let x=1n;for(let i=2;i<=n;i++)x*=BigInt(i);return x};
function betaUnits(r,s){
 const a=512n*fac(2*r)*fac(2*s),b=2n**BigInt(2*(r+s)+1)*fac(r)*fac(s)*fac(r+s);
 ok(a%b===0n,"beta denominator");return a/b;
}
const B=[betaUnits(1,4),betaUnits(2,3),betaUnits(3,2)];
ok(String(B)==="7,3,3"&&9n*B[0]-6n*B[1]+B[2]===48n,"beta integral constant");
ok(8n*fac(4)===6n*2n**5n,"total mass of the spectral limit");
const quad=(f,x,z,n)=>{const h=(z-x)/n;let s=0;for(let i=0;i<n;i++)s+=f(x+(i+.5)*h);return s*h};
const gamma=.7;
function scaledNorm(q){
 return quad(t=>{
  const y=Math.tan(t),z=q*y,d=1+z*z, f=y*y/(1+y*y)**2,df=2*y*(1-y*y)/(1+y*y)**3;
  const fp=-4*q*y/d, fpd=-4*q*(1-z*z)/(d*d),psi=2*(z*z-1)/d;
  const ev=d**3/(q*y*y)*(df*fp+f*fpd)-q*q*gamma*2*psi/(1+y*y);
  return 16/Math.PI*y*y/d**3*ev**2*(1+y*y);
 },0,Math.PI/2,32768);
}
const norms=[.125,.0625,.015625,.00390625,.0009765625].map(q=>[q,scaledNorm(q)]);
ok(Math.abs(norms.at(-1)[1]-24)<.0003,"scaled norm of smooth character");
const fourier=[];
for(const x of [.25,.5,1,2,4,8]){
 const raw=quad(y=>y*(3-y*y)/(1+y*y)**3*Math.sin(x*y),0,100,65536),closed=Math.PI/4*x*x*Math.exp(-x);
 ok(Math.abs(raw-closed)<.000008,"sine transform");fourier.push([x,raw,closed]);
}
const pair=[];
for(const q of [1/64,1/256,1/1024,1/4096,1/16384]){
 const actual=quad(t=>{
  const S=Math.sin(t),C=Math.cos(t),u=2*C,v=4*C*C-1,c=Math.cos(t/2)**2,s=Math.sin(t/2)**2,d=c+q*q*s;
  return (2/Math.PI)*S*S*(32*C*S*S/d**2-gamma*(2*s/d)*u*v);
 },0,Math.PI,131072);
 const limit=quad(t=>{
  const S=Math.sin(t),C=Math.cos(t),u=2*C,v=4*C*C-1,c=Math.cos(t/2)**2;
  return (2/Math.PI)*(32*C*S**4/c**2-gamma*8*Math.sin(t/2)**4*u*v);
 },0,Math.PI,131072);
 pair.push([q,actual,limit]);
}
const error=r=>Math.abs(r[1]-r[2]);
ok(pair.slice(1).every((r,j)=>error(r)<error(pair[j])/2)&&error(pair.at(-1))<.2,"fixed transition form convergence");
console.log(JSON.stringify({betaUnits:B.map(String),norms,fourier,pair}));
