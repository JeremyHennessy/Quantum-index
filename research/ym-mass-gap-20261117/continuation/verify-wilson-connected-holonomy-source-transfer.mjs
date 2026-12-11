// Exact fusion arithmetic and independent SU(2) angle/axis quadrature.
// Node: node verify-wilson-connected-holonomy-source-transfer.mjs
const pi=Math.PI, cos=Math.cos, sin=Math.sin;
const fail=(x,msg)=>{if(!x)throw Error(msg)};
function close(x,y,rt,msg){
 fail(Number.isFinite(x)&&Number.isFinite(y)&&Math.abs(x-y)<=rt*(1+Math.abs(x)+Math.abs(y)),msg+': '+x+' '+y);
}
function chi(n,x){
 if(n===0)return 1;if(n===1)return 2*x;
 let p=1,q=2*x;for(let k=2;k<=n;k++)[p,q]=[q,2*x*q-p];return q;
}
const nodes=[.1834346424956498,.5255324099163290,.7966664774136267,.9602898564975363];
const mass=[.3626837833783620,.3137066458778873,.2223810344533745,.1012285362903763];
// The axis of a Haar conjugation has uniform cosine. Gauss exactly integrates
// the polynomial in this cosine for all tested highest weights.
function conditional(n,kappa,v,N=512){
 let num=0,den=0;
 for(let j=0;j<N;j++){
  const t=pi*(j+.5)/N,d=cos(t)*v,b=sin(t)*Math.sqrt(Math.max(0,1-v*v));
  let av=0;
  for(let i=0;i<nodes.length;i++)av+=mass[i]*(chi(n,d+b*nodes[i])+chi(n,d-b*nodes[i]))/2;
  const w=sin(t)**2*Math.exp(kappa*(cos(t)-1));
  num+=w*av;den+=w;
 }
 return [num/den,2*den/N];
}
// Independent Fourier/Bessel representation, normalized before summation.
function scaledI(n,b,N=1024){
 let d=0;
 for(let k=0;k<N;k++){
  const t=pi*(k+.5)/N;
  d+=Math.exp(b*(cos(t)-1))*cos(n*t);
 }
 return d/N;
}
const coeff=(n,k)=>(k===0?+(n===0):scaledI(n+1,k)/scaledI(1,k));
const cg=(n,m,l)=>+(Math.abs(n-m)<=l&&l<=n+m&&((n+m-l)&1)===0);
let integrated=0,plaquette=0,fused=0,spectral=0,adjacent=0;
for(const k of [.08,.25,.6,1,2.1,4,7]){
 for(const v of [-.92,-.54,-.16,0,.27,.71,.98]){
  for(let n=0;n<=8;n++){
   const [q,den]=conditional(n,k,v);
   close(q,coeff(n,k)*chi(n,v),2e-12,'direct group-angle integral');
   close(den,2*scaledI(1,k)/k,2e-13,'normalization independent of V');
   integrated++;
  }
  // Vary the local bridge action itself; its sufficient statistic is scalar.
  const b=1e-3,[,p]=conditional(0,k+b,v),[,m]=conditional(0,k-b,v);
  const slope=(Math.log(p)-Math.log(m))/(2*b)+1;
  const exact=(scaledI(0,k)+scaledI(2,k))/(2*scaledI(1,k))-1/k;
  close(slope,exact,4e-8,'centered bridge-plaquette score'); plaquette++;
 }
}
function Haar(f,N=256){
 let b=0;for(let j=0;j<N;j++){let t=pi*(j+.5)/N;b+=sin(t)**2*f(cos(t))}return 2*b/N;
}
for(let n=0;n<=7;n++)for(let j=0;j<=7;j++)for(let m=0;m<=5;m++){
 close(Haar(x=>chi(n,x)*chi(j,x)*chi(m,x)),cg(n,j,m),2e-12,'fusion independent angular integral');fused++;
}
for(const b of [.3,1,3,8,40,128,256,512,1024,2048]){
 const r=Array.from({length:26},(_,n)=>coeff(n,b)),a=coeff(1,1.4);
 fail(r[0]===1&&r[2]>0&&r[2]<1,'true vacuum-separated nonzero level');
 let q=0;
 for(let j=0;j<6;j++){
  const o=Haar(x=>chi(0,x)*chi(1,x)*chi(j,x));
  const p=Haar(x=>chi(j,x)*chi(1,x)*chi(2,x));q+=o*r[j]*p;
 }
 close(q*a*a/4,r[1]*a*a/4,2e-14,'native rail temporal source level 0 to 2'); spectral++;
 if(b>=128){
  close(-b*Math.log(r[2]),4,0.003,'large-b gap coefficient'); adjacent++;
 }
}
let sourceControls=0;
for(const k of [.1,.6,1.7,4.5]){
 for(const x of [-.7,.3,.9])for(const y of [-.8,.12,.63]){
  const Au=conditional(1,k,x)[0],Bu=conditional(1,k,y)[0];
  const predicted=Au*Bu/4;
  const rhs=coeff(1,k)**2*x*y;
  close(predicted,rhs,2e-13,'independent temporal gauge-link central integration'); sourceControls++;
 }
}
console.log(JSON.stringify({integrated,plaquette,fused,spectral,large_b_gap:adjacent,sourceControls}));
