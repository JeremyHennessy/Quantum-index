// Deterministic fixture for the actual SU(2) conditional formulas.
const near=(a,b,t,l)=>{if(!Number.isFinite(a)||Math.abs(a-b)>t)throw Error(l+" "+a+" "+b)};
const dot=(x,y)=>x.reduce((s,a,j)=>s+a*y[j],0),norm=x=>Math.sqrt(dot(x,x));
const add=(x,y)=>x.map((a,i)=>a+y[i]), scale=(x,w)=>x.map(a=>w*a);
function moments(k){
 // z=2 sin²(theta/2), with Haar marginal sin²(theta) dtheta.
 const n=16384, end=Math.min(Math.PI,16/Math.sqrt(Math.max(1,k))), h=end/n;
 let D=0,N=0,N2=0;
 for(let i=0;i<=n;i++){
  const t=i*h,z=2*Math.sin(t/2)**2, p=Math.sin(t)**2*Math.exp(-k*z)*(i===0||i===n?1:i%2?4:2);
  D+=p;N+=p*z;N2+=p*z*z;
 }
 const v=N2/D-(N/D)**2;
 return {m:1-N/D,v,L:k*N/D,dL:N/D-k*v};
}
let tests=0;let last=-1;
for(let k of [0,.01,.1,.5,1,2,4,8,16,32,64,128,256,512,1024,4096]){
 const x=moments(k);
 if(x.L<last-1e-11||x.L>1.5+1e-9||x.dL< -1e-11||(1+k)**2*x.dL>2.9)throw Error("thermal remainder");
 last=x.L;
 const d=1e-3*Math.max(1,k);
 if(k>d){near((moments(k+d).L-moments(k-d).L)/(2*d),x.dL,2e-7,"L derivative");tests++;}
 if(k>=64){near(k*(1.5-x.L),.375,1/k,"asymptote");tests++;}
 tests+=4;
}
for(const W of [1,4,16,64,256,1024])for(let j=0;j<=32;j++){
 const theta=.95*Math.PI*j/32, a=[Math.cos(theta),Math.sin(theta),0,0], b=[a[0],-a[1],0,0], p=[1,0,0,0];
 let ss=[a,b,p,p,p,p]; const weights=seqWeights(W), contrast=[W/6,0,-W/6,0,0,0];
 const calc=(list,bc)=>{
  const c=list.reduce((r,x,i)=>add(r,scale(x,weights[i])),[0,0,0,0]);
  const v=list.reduce((r,x,i)=>add(r,scale(x,bc[i])),[0,0,0,0]), k=norm(c),delta=W-k;
  const ob=bc.reduce((r,x)=>r+x,0), exterior=ob-dot(v,c)/k, mean=ob-moments(k).m*dot(v,c)/k;
  let g=0;for(let i=0;i<6;i++)for(let z=i+1;z<6;z++)g+=weights[i]*weights[z]*(2-2*dot(list[i],list[z]));
  near(delta,g/(W+k),2e-12*W,"pair deficit");
  if(Math.abs(exterior)>delta+1e-10*W)throw Error("signed residual cap");
  if(k>=W/2&&Math.abs(mean-exterior-ob*(1-moments(W).m))>12*delta/(1+W)+1e-11*W)throw Error("good bound");
  tests+=3;
  return {k,delta,exterior,mean};
 };
 const orig=calc(ss,contrast), alt=calc([p,b,a,p,p,p],contrast), inc=calc(ss,weights);
 near(orig.k,alt.k,1e-12*W,"same lengths");
 near(orig.mean,-alt.mean,1e-12*W,"signed means disagree");
 near(inc.mean,inc.delta+moments(inc.k).L,1e-12*W,"unmoved total");
 near(orig.mean,moments(orig.k).m*orig.exterior,1e-12*W,"balanced exact");
 tests+=4;
}
function seqWeights(W){return Array(6).fill(W/6);}
console.log(JSON.stringify({tests,scope:"quadrature and algebra; no full lattice simulation"}));
