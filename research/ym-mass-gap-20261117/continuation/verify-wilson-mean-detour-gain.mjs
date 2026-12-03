// Independent numerical checks of the SU(2) single-link radial limit.
// This fixed quadrature is not interval arithmetic or full Wilson simulation.
function axial(b,N=4096){
 if(!(b>=5))throw Error("b");
 const h=Math.sqrt(Math.min(55,2*b))/N;
 let z=0,n=0;
 for(let i=0;i<=N;i++){
  const x=i*h, u=x*x;
  const w=(i===0||i===N?1:i%2?4:2)*2*u*Math.exp(-u)*Math.sqrt(Math.max(0,2-u/b));
  z+=w;n+=w*u;
 }
 return n/z;
}
let radial=0,gain=0,linear=0;
for(const beta of [8,16,32,64,128,256,512,1024,4096]){
 for(let i=0;i<=20;i++){
  const X=i/2, R=X/beta;
  if(R>1)continue;
  const s=6-R,b=beta*s;
  const m=axial(b), mm=axial(b,8192);
  if(Math.abs(m-mm)>2e-9||!(m<=1.5&&b*(1.5-m)<1))throw Error("radial rate");
  radial++;
  const x=X/s-6*m/(s*s);
  const xc=(X-1.5)/6;
  if(Math.abs(x-xc)>2*(1+X*X)/beta)throw Error("gain remainder");
  const direct=beta*(6*(1-m/b)/s-1);
  if(Math.abs(direct-x)>2e-12)throw Error("rearrangement");
  gain++;
 }
 const X=3,b=6*beta-X, s=b/beta;
 const scaled=X/s-6*axial(b)/(s*s);
 if(Math.abs(scaled-0.25)>2/beta)throw Error("thermal mean point");
 linear++;
}
console.log(JSON.stringify({radial,gain,linear}));
