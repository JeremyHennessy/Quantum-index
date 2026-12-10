// Exact conditional variance identity and numerical entropy/compact-cap cross-checks.
const assert=(v,tag)=>{if(!v)throw Error(JSON.stringify(tag))};
let varianceChecks=0,entropyChecks=0,compactChecks=0,maxGaugeCurvatureRatio=0;
const frac=(u,v)=>Number(u)/Number(v);
for(let u=-8;u<=8;u++)for(let t=-8;t<=8;t++)for(let a=1;a<=7;a++){
 const X=[BigInt(u),BigInt(2*t),BigInt(t-u)],Y=[BigInt(t),BigInt(u+t),BigInt(2*u-t)],wx=[1n,BigInt(a),3n],wy=[2n,1n,BigInt(a+1)];
 const XN=wx.reduce((p,q)=>p+q),YN=wy.reduce((p,q)=>p+q);
 let ex=0n,ey=0n,ex2=0n,ey2=0n,ez=0n,ez2=0n;
 for(let i=0;i<3;i++){ ex+=wx[i]*X[i];ex2+=wx[i]*X[i]**2n;ey+=wy[i]*Y[i];ey2+=wy[i]*Y[i]**2n;
  for(let j=0;j<3;j++){const w=wx[i]*wy[j], z=X[i]+Y[j]+13n;ez+=w*z;ez2+=w*z*z} }
 assert(ez2*XN*YN-ez*ez===(ex2*XN-ex*ex)*YN**2n+(ey2*YN-ey*ey)*XN**2n,{u,t,a});varianceChecks++;
}
const norm=v=>{const z=v.reduce((p,q)=>p+q,0);return v.map(x=>x/z)};
const KL=(p,q)=>p.reduce((s,v,i)=>s+(v===0?0:v*Math.log(v/q[i])),0);
for(let k=1;k<=60;k++){
 const cut=[norm([1,k,3]),norm([k+1,1,5])],post=[norm([k,2,4]),norm([1,4,k])], prior=[norm([2,1,k]),norm([k,6,1])], tilt=norm([k*k,1]),orig=norm([1,k*k]);
 for(let f=1;f<=20;f++){
  const selector=Array.from({length:2},(_,i)=>Array.from({length:3},(_,j)=>norm([1+f*i+j,k+f*j,3+k*i+f])));
  const joint=[],ref=[],sameMarginal=[];let intra=0,variation=0,mean=0;
  for(let i=0;i<2;i++){
   const c=Array.from({length:3},(_,j)=>Array.from({length:3},(_,v)=>Math.abs(Math.sin(k+f+2*i+3*j+5*v))*0.32));
   let z=0;
   for(let j=0;j<3;j++){
    variation+=tilt[i]*post[i][j]*KL(selector[i][j],prior[i]);
    for(let v=0;v<3;v++){
     z+=cut[i][j]*prior[i][v]*Math.exp(c[j][v]);const p=tilt[i]*post[i][j]*selector[i][j][v];
     mean+=p*c[j][v];joint.push(p);sameMarginal.push(tilt[i]*cut[i][j]*prior[i][v]);ref.push(orig[i]*cut[i][j]*prior[i][v])
    }
   }
   assert(z<=Math.SQRT2,{k,f,i,z});intra+=tilt[i]*KL(post[i],cut[i]);entropyChecks++;
  }
  assert(Math.abs(KL(joint,sameMarginal)-intra-variation)<1e-12,{k,f});
  assert(Math.abs(KL(joint,ref)-KL(tilt,orig)-intra-variation)<1e-12,{k,f,stage:"frozen marginal"});
  assert(mean<=0.5*Math.log(2)+intra+variation+1e-12,{k,f});entropyChecks+=3;
 }
}
function sim(f,a,b,n=4096){
 let z=0;for(let i=0;i<=n;i++)z+=(i===0||i===n?1:i%2?4:2)*f(a+(b-a)*i/n);
 return (b-a)*z/(3*n);
}
const shift=B=>2/Math.PI*sim(t=>Math.sin(t)**2*Math.exp(-2*B*Math.sin(t/2)**2),0,Math.PI);
function sphere(x){let s=1,t=1;for(let m=1;m<=25;m++){t*=x*x/(4*m*(m+1));s+=t}return s}
for(const x of [0,0.25,0.75,1,1.5,2]){
 assert(Math.abs(sphere(x)-Math.exp(x)*shift(x))<5e-13,{x,stage:"series vs Haar"});compactChecks++;
}
const compact=[];
for(const K of [0.25,1,2]){
 const limit=sim(x=>x*x*sphere(x),0,K,512);
 for(const beta of [4,8,16,32,64,128,256,512]){
  const denom=shift(beta)**2;
  const local=sim(x=>x*x*sphere(x)*Math.sqrt(1-(x/(2*beta))**2),0,K,512);
  const mass=2/Math.PI*local/(denom*beta**3);
  const naive=sim(t=>Math.sin(t)**2*sphere(2*beta*Math.sin(t/2)),0,2*Math.asin(K/(2*beta)),512)*2/Math.PI/denom;
  assert(Math.abs(naive/mass-1)<7e-11,{K,beta,naive,mass});compactChecks++;
  if(beta>=32) {
   assert(Math.abs(mass/limit-1)<1.2/beta,{K,beta,mass,limit});compactChecks++;
  }
  if(beta===512)compact.push({K,scaledProbability:mass,analyticLimit:limit,relative:mass/limit});
 }
}
const summary={varianceChecks,entropyChecks,compactChecks,compact};
if(typeof console!=="undefined")console.log(JSON.stringify(summary));
