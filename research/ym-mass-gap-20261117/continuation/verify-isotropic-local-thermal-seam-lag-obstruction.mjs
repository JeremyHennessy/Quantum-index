const assert=(x,m)=>{if(!x)throw Error(m);};
function verify(h,N,g,i){
 let modes=[];for(let j=1;j<h;j++){
  const e=2*Math.asinh(Math.sqrt(g)*Math.sin(Math.PI*j/(2*h))), w=(2/h)*Math.sin(Math.PI*j*i/h)**2*Math.tanh(e/2);
  modes.push([e,w,Math.exp(-N*e)]);
 }
 const reps=512, res=[0,0], mean=[0,0]; let Z=0, cov2=0, cov1=0;
 for(let u=0;u<reps;u++){
  const theta=(u+.5)*Math.PI/reps, co=Math.cos(theta), si=Math.sin(theta);
  let density=(1-co)/2, VTrace=0, H=[0,0], re=[0,0], im=[0,0],T0=0;
  for(const [e,w,b] of modes){
   const den=1-2*b*co+b*b;
   density*=((1-b)**2/den);
   const R=(1-b*co)/den,I=b*si/den;
   VTrace+=w*((1+b)/(1-b)+2*(2*R-1));
   T0+=w*(b/(1-b)+2*(R-1));
   for(let t=1;t<=2;t++){
    const l=Math.exp(-t*e), h=Math.exp(-(N-t)*e), k=t-1;
    H[k]+=w*(l+h)/(1-b);re[k]+=w*(l*R+h*(co*R-si*I));im[k]+=w*(l*I+h*(-co*I-si*R));
   }
  }
  Z+=density;
  cov1+=density*(H[0]**2/2+re[0]**2+im[0]**2);
  cov2+=density*(H[1]**2/2+re[1]**2+im[1]**2);
  mean[0]+=density*VTrace/2;mean[1]+=density*T0;
 }
 const G=t=>modes.reduce((s,[e,w])=>s+w*Math.exp(-t*e),0);
 const L=modes.reduce((s,[e,w,b])=>s+w*b*b/(1-b),0);
 assert(mean[1]/Z+1e-13>=L,"Haar monotonicity bound");
 return h*h*((cov1-cov2)/Z-1.5*(G(1)**2-G(2)**2));
}
let count=0;
for(const g of [2,4,8])for(const frac of [.26,.51,.74])for(const T of [.3,.65,1.2]){
 let points=[];
 for(const h of [24,48,96,192]){
  const r=verify(h,Math.round(h*T),g,Math.round(h*frac));
  assert(r>0,"positive lag deficit");points.push(r);count++;
 }
 assert(Math.abs(points[3]/points[2]-1)<.15,"stabilization");count++;
}
console.log(count+" checks passed.");
