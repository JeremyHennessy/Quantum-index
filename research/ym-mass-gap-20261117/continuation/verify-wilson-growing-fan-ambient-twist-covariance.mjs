// Independent numerical quadrature of the exact rotation-twisted thermal law.
let checks=0;
const ck=(c,m)=>{checks++;if(!c)throw Error(m);};
function model(r,tau,rho,t){
  const om=Math.sqrt(r+1),q=Math.exp(-tau),Q=Math.exp(-tau*om);
  const d=q/(1-q)**2,D=Q/(1-Q)**2;
  const va=.5*(1+q)/(1-q),VA=.5*om*(1+Q)/(1-Q);
  const S=(1-1/r)*va+VA/r,Az=1+2*rho*S,mu0=Az**(-1.5);
  const clip=Math.min(Math.PI*Math.sqrt(r),Math.max(40,20/Math.sqrt(d)));
  const samples=12000,dy=clip/samples;
  function cross(w,theta){
    // Independent image sum. Its omitted terms use |k|>max(2,80/(wτ)).
    let re=0,im=0,z=0,a=Math.max(2,Math.ceil(80/(w*tau)));
    for(let k=-a;k<=a;k++){
      const x=w/2*Math.exp(-w*Math.abs(t+k*tau));
      re+=x*Math.cos(k*theta);im+=x*Math.sin(k*theta);z+=x;
    }
    return {re,im,z};
  }
  let W=0,F=0,F2=0,C=0;
  for(let i=0;i<=samples;i++){
    const y=i*dy,theta=y/Math.sqrt(r),s2=Math.sin(theta/2)**2;
    const weight=s2*Math.exp(-(r-1)*Math.log1p(4*d*s2)-Math.log1p(4*D*s2))*(i===0||i===samples?.5:1);
    const At=1+2*rho*((1-1/r)*va/(1+4*d*s2)+VA/r/(1+4*D*s2));
    const u=cross(1,theta),v=cross(om,theta);
    const z=(2*rho*(v.z-u.z)/(r*Az))**2;
    const xy=(2*rho*Math.hypot(v.re-u.re,v.im-u.im)/(r*At))**2;
    const mean=1/(Math.sqrt(Az)*At);
    const cov=mean*mean*Math.expm1(-.5*Math.log1p(-z)-Math.log1p(-xy));
    W+=weight;F+=weight*(mean-mu0);F2+=weight*(mean-mu0)**2;C+=weight*cov;
  }
  return {conditional:C/W,exterior:F2/W-(F/W)**2};
}
const tau=1.5,rho=.8,time=.38,q=Math.exp(-tau),v=.5*(1+q)/(1-q),
  ct=.5*(Math.exp(-time)+Math.exp(-(tau-time)))/(1-q),
  cm=Math.exp(-tau/2)/(1-q),A=1+2*rho*v;
const eC=6*rho*rho*ct*ct/A**5,eE=6*rho*rho*v*v/A**5,eS=1.5*rho*rho/A**5;
const error=(a,b)=>Math.abs(a/b-1);
const tested=[];
for(const r of [32,128,512,2048,8192,32768]){
  const a=model(r,tau,rho,time),b=model(r,tau,rho,tau/2),c=model(r,tau,rho,0),d=model(r,tau,rho,1/Math.sqrt(r+1));
  ck(Math.abs(a.exterior/b.exterior-1)<1e-11,"lag-free twist term");
  ck(Number.isFinite(a.conditional-b.conditional),"finite unequal split");
  ck(c.conditional>0&&a.exterior>0,"positive contributions");
  const an={r,boundary:r*(d.conditional+d.exterior),conditional:r*r*a.conditional,exterior:r*r*a.exterior,equalTime:r*(c.conditional+c.exterior),lagDiff:r*r*(a.conditional-b.conditional)};
  tested.push(an);
}
ck(tested[0].lagDiff<0&&tested.at(-1).lagDiff>0,"finite-r sign is not universal");
const z=tested.at(-1),diff=6*rho*rho*(ct*ct-cm*cm)/A**5;
for(const [key,exact] of Object.entries({conditional:eC,exterior:eE,equalTime:eS,boundary:eS*Math.exp(-2),lagDiff:diff}))
  ck(error(z[key],exact)<(key==="boundary"?.09:.03),"asymptotic "+key);
console.log({checks,lim:{conditional:eC,exterior:eE,equalTime:eS,boundary:eS*Math.exp(-2),lagDiff:diff},tested});
