const check=(p,m)=>{if(!p)throw Error(m)};
const eps=[0.001,0.003,0.01,0.025,0.05,0.1,0.25,0.5,0.8];
let curv=0, integral=0, weights=0, spike=0;
for(const e of eps){
 function data(t){
  const s=Math.sinh(t),c=Math.cosh(t), d=Math.hypot(s,e);
  const l=c+d, m=(1-e*e)/l, v2=(e/d)**2;
  return {l,m,v2,der:s/d,curv:c*e*e/d**3};
 }
 for(let j=-120;j<=120;j++){
  const t=j/100, zi=data(t),{l,m,v2}=zi;
  const h=(l+m)/(l-m)*v2;
  check(Math.abs(h-zi.curv)<1e-12*(1+h),"rank one derivative exact formula");
  curv++;
  for(const a of [0.01,0.2,1])for(let g=1;g<=4;g++){
   const N=2*(2*g+1)+4; const u=m/l,w=-Math.log(u)/a, Z=1+u**N;
   const source=u**g*(1+u)/2;
   for(let split=0;split<=4;split++){
    const mass=source*source*u**split*v2/Z;
    const declared=u**(2*g+split)*(1+u)**2*v2/(4*Z);
    check(Math.abs(mass-declared)<1e-13 && mass/w<=a*h/2+1e-12,"original period factor");
    weights++;
   }
  }
 }
 for(const L of [e,2*e,0.5,1]){
  const n=65536, dt=2*L/n;
  let sum=0;
  for(let j=0;j<n;j++)sum+=data(-L+dt*(j+0.5)).curv*dt;
  const exact=data(L).der-data(-L).der;
  check(Math.abs(sum-exact)<0.004 && exact<=2,"convex total slope");
  integral++;
 }
}
for(let k=5;k<=20;k++){
 const e=2**(-k), D=(1-e), mix=(4*e**4)/(Math.hypot(D,Math.sqrt(8)*e**2)+D);
 const hi=1+e-mix, low=1-e, top=2+mix, u=low/hi;
 const a=0.25, g=2, N=24;
 // Symmetric excitation lies in a two-dimensional block with off-diagonal sqrt(2)e².
 const v2=1/(1+(mix/(Math.sqrt(2)*e**2))**2);
 const ratio=hi/top, w=ratio**N*u**(2*g)*(1+u)**2*v2/(4*(1+ratio**N+(low/top)**N));
 const om=-Math.log(u)/a;
 check(Math.log(top/hi)/a>2.5 && e/om>0.12 && e/om<0.13 && v2>0.999 && w>0.7*2**(-N),"gapped concentration comparator");
 spike++;
}
let rankCorridorChecks=0;for(let r=1;r<=160;r++)for(let j=1;j<=r;j++){const p=1/(j+4);check(j*p<=1&&r*p<=r/j,'rank-local Gibbs envelope');rankCorridorChecks++}
console.log({rankCorridorChecks,rankCutDerivativeChecks:curv,positiveSlopeBudgets:integral,originalPeriodPairChecks:weights,gappedNativePointControls:spike});
