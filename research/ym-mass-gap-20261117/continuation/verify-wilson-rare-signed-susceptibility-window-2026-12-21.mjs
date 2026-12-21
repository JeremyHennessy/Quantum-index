
let checks=0;const ck=(x,msg)=>{if(!x)throw Error(msg);checks++};
const abs=x=>x<0n?-x:x;
// Exact finite spectral Hessian and energy curvature of H= (scaled) 2x2.
// Pick a Pythagorean triple so that sqrt(z^2+b^2) is exact.
for(let u=2n;u<42n;u++)for(let v=1n;v<u;v++){
 const z=u*u-v*v,b=2n*u*v,d=u*u+v*v;ck(z*z+b*b===d*d,'norm');
 for(const [a,c] of [[1n,1n],[2n,-3n],[-5n,7n],[0n,1n]]){
  // Hessian numerator from differentiating square root (z_s=a,z_t=c).
  const d2=a*c*(d*d-z*z), off=a*c*b*b;
  ck(d2===off,'spectral cross numerator');ck(off*off<=(a*a*b*b)*(c*c*b*b),'spectral Cauchy');
 }
}
// On the tilted two-level example choose lambda=2^-L and epsilon=2^-k.
// At t=0 the derivative lies in [0,eps] and ratio of curvature to eps is eps/(2 lambda).
for(let k=1n;k<=48n;k++)for(let L=3n*k;L<=3n*k+29n;L++){
 const epsDen=2n**k,lambdaDen=2n**L,num=lambdaDen,den=2n*epsDen*epsDen;
 ck(num>0n&&den>0n,'spike positive');
 ck(num*epsDen>=den*2n**(2n*k-1n),'thin spike despite slope budget');
}
// Upper Lipschitz/excess comparison on exact finite fibres.
for(let n=1n;n<=32n;n++)for(let i=0n;i<n;i++){
 const W=Array.from({length:17},(_,j)=>BigInt((j*43+j*j*17+Number(i)*23)%101));
 const Q=Array.from({length:17},(_,j)=>BigInt((j*11+Number(n))%21));
 const t=i%2n?i:-i,emin=X=>X.reduce((a,b)=>a<b?a:b), O=(n+1n)*emin(W);
 const H=W.map((w,j)=>(n+1n)*w+t*Q[j]),h=emin(H),osc=Q.reduce((a,b)=>a>b?a:b)-emin(Q);
 for(let j=0;j<17;j++)ck(H[j]-h>=((n+1n)*W[j]-O)-abs(t)*osc,'true min comparison');
}
console.log(checks+' exact cross, spike, and fibre checks passed');
