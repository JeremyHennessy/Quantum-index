// Compact shared-branch algebra (integer checks) and independent oscillator integrals.
const ck=(t,msg)=>{checks++;if(!t)throw Error(msg);};
let checks=0;
const mul=(a,b)=>[
 a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],
 a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],
 a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],
 a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]
];
const inv=a=>[a[0],-a[1],-a[2],-a[3]], trace=a=>2*a[0];
const Q=[...Array(4)].flatMap((_,i)=>[-1,1].map(s=>Array.from({length:4},(_,j)=>i===j?s:0)));
const invariant=(u,v)=>trace(mul(u,inv(v)));
const prod=(u,v)=>trace(u)*trace(v);
for(const u of Q)for(const v of Q){
 let z=0;
 for(const h of Q){
  const x=mul(h,u),y=mul(h,v);
  ck(invariant(x,y)===invariant(u,v),"common branch invariance");
  z+=prod(x,y);
 }
 ck(z===Q.length*invariant(u,v)/2,"Haar degree-two scalar projection");
}
let aa=0,bb=0,ab=0;
for(const u of Q)for(const v of Q){
 const a=invariant(u,v),b=prod(u,v)-a/2;
 aa+=a*a;bb+=b*b;ab+=a*b;
}
ck(aa===64&&bb===48&&ab===0,"shared singlet versus adjoint multiplicities");
const wm=1,wp=Math.sqrt(3),vm=wm/2,vp=wp/2;
function gaussian(rho,step){
  const m=Math.ceil(8/step), dz=1/m, len=16*m+1;
  // Standard normal quadrature, then scale each coordinate. Both signs
  // use the entire signed face contrast in one color factor.
  const xs=new Float64Array(len),ys=new Float64Array(len),g=new Float64Array(len);
  for(let i=0;i<len;i++){
    const z=(i-8*m)*dz;
    xs[i]=Math.sqrt(vm)*z;ys[i]=Math.sqrt(vp)*z;
    g[i]=Math.exp(-z*z/2)*dz/Math.sqrt(2*Math.PI)*(i===0||i===len-1?.5:1);
  }
  let z=0,c=0;
  for(let i=0;i<len;i++)for(let j=0;j<len;j++){
    const x=xs[i],y=ys[j],w=g[i]*g[j]*Math.exp(-rho*(x+y)**2/2);
    z+=w;c+=w*x*y;
  }
  return 2*Math.sqrt(3)*c*z*z/Math.sqrt(vm*vp);
}
let maxErr=0;
for(const rho of [.125,.5,1,2,4]){
 const exact=-2*Math.sqrt(3)*rho*Math.sqrt(vm*vp)/(1+rho*(vm+vp))**2.5;
 for(const step of [.35,.20]){
   // Condense the quadrature node count to ~ (16/step)^2.
   const got=gaussian(rho,8*step);
   const delta=Math.abs(got-exact);
   maxErr=Math.max(maxErr,delta);
   ck(delta<4e-9,"independent Gaussian integral");
 }
}
console.log({checks,maxErr,oddGap:wm+wp,mixedAtRho1:-2*Math.sqrt(3)*Math.sqrt(vm*vp)/(1+vm+vp)**2.5});
