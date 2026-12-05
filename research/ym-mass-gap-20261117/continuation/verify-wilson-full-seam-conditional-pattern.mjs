// Numerical diagnostics for scalar densities and the conditional-color Chernoff cost.
const yes=(v,m)=>{if(!v)throw Error(m);};
let fibers=0,largeBath=0,binomial=0;
const bvals=[0,.1,1,2,4,8,16,32,64,128,256,512,1024,4096];
const sinchLog=u=>u<1e-4?Math.log1p(u*u/6):u<20?Math.log(Math.sinh(u)/u):u-Math.log(2*u)+Math.log1p(-Math.exp(-2*u));
let maxDensity=0;
for(const b of bvals){
 const N=8192;let z=0;
 for(let i=0;i<=N;i++){
  const th=Math.PI*i/N;
  z+=(i===0||i===N?1:i%2?4:2)*(2/Math.PI)*Math.sin(th)**2*Math.exp(b*(Math.cos(th)-1));
 }
 z*=Math.PI/(3*N);
 const beta=Math.max(1,b/6);
 for(let i=0;i<=80;i++)for(let j=1;j<81;j++){
  const a=Math.cos(Math.PI*i/80),s=Math.cos(Math.PI*j/81);
  const q=Math.sqrt(Math.max(0,1-a*a)),r=Math.sqrt(Math.max(0,1-s*s));
  const density=(2/Math.PI)*r*Math.exp(b*(a*s-1)+sinchLog(b*q*r))/(beta*z);
  yes(Number.isFinite(density)&&density>=0&&density<20,"global thermal density diagnostic");
  yes(1-a*s-q*r>=((a-s)**2+(q-r)**2)/2-5e-15,"unit chord");
  maxDensity=Math.max(maxDensity,density);fibers++;
  if(b>=1){
    if(q<r/2)yes(1-a*s-q*r>=r*r/8-5e-15,"axial miss");
    else yes(1+b*q*r>=.5*(1+b*r*r),"equatorial fiber");
    largeBath++;
  }
 }
}
for(const d of [1,2,3,7,19])for(const p of [.05,.1,.25,.4,.6])for(let n=1;n<=10;n++){
 const k=d*n;
 for(let l=Math.floor(n*p)+1;l<=n;l++){
  const a=l/n,u=Math.min(a,1-1e-10);
  const H=u*Math.log(u/p)+(1-u)*Math.log((1-u)/(1-p));
  let tail=0,c=1;
  for(let j=0;j<=n;j++){if(j>=l)tail+=c*p**j*(1-p)**(n-j);c=c*(n-j)/(j+1);}
  // Each of d matching color blocks can repeat the same n Bernoulli bits.
  yes(tail<=Math.exp(-k/d*H)+1e-12,"arbitrarily shared color layers");
  binomial++;
 }
}
console.log(JSON.stringify({fibers,largeBath,binomial,maxDensity}));