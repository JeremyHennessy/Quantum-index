// Numerical checks of genuine Bessel transfer entries, simple nodes and
// local annulus exponents. The proof of rare weight and divergence is analytic.
function verify(){
 const need=(b,m)=>{if(!b)throw Error(m)};
 const y=Math.PI/6,x0=Math.PI/2;
 const out=[];
 for(const beta of [128,256,1024,4096]){
  const kmax=Math.ceil(1.25*beta+150), jmax=Math.ceil(15*Math.sqrt(beta)+12);
  const lf=[0];for(let k=1;k<=kmax+jmax+10;k++)lf[k]=lf[k-1]+Math.log(k);
  function bessel(n){
   let sum=0;const th=Math.log(beta/2);
   for(let k=0;k<=kmax;k++)sum+=Math.exp((n+2*k)*th-lf[k]-lf[k+n]-beta);
   return sum
  }
  const norm=bessel(1),lam=Array.from({length:jmax+1},(_,j)=>(bessel(j+1)/norm)**4);
  const chi=(j,x)=>Math.sin((j+1)*x)/Math.sin(x);
  const cut=(x,remove)=>lam.reduce((z,l,j)=>z+(remove&&j===1?0:l*l*chi(j,x)*chi(j,y)),0);
  const mark=x=>{
   let z=0;for(let j=0;j<jmax;j++)if(j!==0&&j!==1){
    z+=.5*lam[j]*lam[j+1]*(chi(j,x)*chi(j+1,y)+chi(j+1,x)*chi(j,y))
   }return z
  };
  let a=x0-.05,b=x0+.05;need(cut(a,true)<0&&cut(b,true)>0,"signed cut root");
  for(let j=0;j<46;j++){let c=(a+b)/2;if(cut(c,true)>0)b=c;else a=c}
  const x=(a+b)/2, M=mark(x), dc=(cut(x+1e-6,true)-cut(x-1e-6,true))/(2e-6);
  need(Math.abs(cut(x,true))<1e-12&&Math.abs(dc)>1,"regular root");
  need(Math.abs(M)>1e-4,"nonzero actual compressed mark");
  const p=lam[1]**4/lam.reduce((z,l)=>z+l**4,0);
  const annulus=(s,q)=>{
   let total=0;
   for(let k=0;k<128;k++){
    const u=x+s*(1+(k+.5)/128), c=Math.abs(cut(u,true)), m=Math.abs(mark(u));
    total+=m**q*c**(2-q)*Math.sin(u)**2
   }
   return total*s/128
  };
  const ratios=[2.5,3,4].map(q=>annulus(2e-7,q)/annulus(4e-7,q));
  for(let j=0;j<3;j++)need(Math.abs(ratios[j]-2**([2.5,3,4][j]-3))<.015,"annulus scaling");
  out.push({beta,originalAtNode:cut(x0,false),rootOffset:x-x0,thermalRarity:p,marker:M,slope:dc,ratios})
 }
 need(out.at(-1).thermalRarity<out[0].thermalRarity/2,"rarity trend");
 return out
}
const result=verify();if(typeof console==="object")console.log(JSON.stringify(result));
