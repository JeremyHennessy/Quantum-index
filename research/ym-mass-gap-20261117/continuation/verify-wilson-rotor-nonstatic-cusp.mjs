// Independent diagnostic for the classical quadratures in the proof.
// Exact beta-arcsine checks accompany, but do not certify, numerical limits.
function diag(n,nu){
 const pi=Math.PI, need=(b,m)=>{if(!b)throw Error(m)};
 const th=Array.from({length:nu},(_,k)=>Math.sin((k+.5)*pi/(2*nu))**2);
 const nodes=[];
 function put(e,w){
  const m=Math.min(e,2),low=e<2;let sum=0,one=0,two=0;
  for(const s of th){const v=m*s,f=1/Math.sqrt(low?2-v:e-v);
   sum+=f;one+=(1-v)*f;two+=(1-v)**2*f;
  }
  const a=one/sum,b=two/sum;
  nodes.push({e,w:w*sum*pi/nu,a,b});
 }
 // Q(e)=density of states in (x,u), per unit e=u²+1-cos(x).
 // Use a squared distance on each side of the integrable separatrix.
 for(let j=0;j<n;j++){
  const x=(j+.5)/n;
  put(2-2*x*x,4*x/n);
  put(2+x*x,2*x/n);
  put(2+1/(x*x),2/(n*x*x*x));
 }
 const I=nodes.reduce((s,z)=>s+z.w*z.a**2,0);
 const aC=I/pi**1.5;
 function micro(theta){
  let z=0,a=0,b=0,c=0,d=0;
  for(const r of nodes){const w=r.w*Math.exp(-theta*r.e);
   z+=w;a+=w*r.a;b+=w*r.b;c+=w*r.a**2;d+=w*(r.b-r.a**2);
  }
  const variance=b/z-(a/z)**2,stat=c/z-(a/z)**2,dynamic=d/z;
  need(Math.abs(variance-stat-dynamic)<1e-11,"total variance split");
  return {theta,variance,plateau:stat,dynamic,cuspRatio:(.5-dynamic)/Math.sqrt(theta),largeTilt:theta**2*dynamic};
 }
 function can(theta){
  let z=0,a=0,b=0;
  for(let i=0;i<nu;i++){
   const c=Math.cos((i+.5)*pi/nu),w=Math.exp(-theta*(1-c));
   z+=w;a+=w*c;b+=w*c*c;
  }return b/z-(a/z)**2;
 }
 const pts=[.0005,.002,.008,.032,.128,.5,2,8,20,50,100];
 const stats=pts.map(micro);
 for(const x of stats)need(Math.abs(x.variance-can(x.theta))<.002,"independent position variance");
 need(stats[0].cuspRatio>aC*.97&&stats[0].cuspRatio<aC*1.03,"small tilt diagnostic");
 need(stats.at(-1).largeTilt>.225&&stats.at(-1).largeTilt<.29,"large tilt diagnostic");
 // Independent beta-binomial arithmetic for arcsine v/e: E[v/e]=1/2,
 // E[(v/e)^2]=3/8; variance=1/8. E[(v+k)^2]=2/B².
 const M=[1];for(let k=1;k<=16;k++)M[k]=M[k-1]*(2*k-1)/(2*k);
 need(M[1]===1/2&&M[2]===3/8&&M[2]-M[1]**2===1/8,"arcsine moments");
 return {n,nu,aC,stats};
}
const result=[diag(1000,700),diag(1800,1024)];
if(typeof console==="object")console.log(JSON.stringify(result));
