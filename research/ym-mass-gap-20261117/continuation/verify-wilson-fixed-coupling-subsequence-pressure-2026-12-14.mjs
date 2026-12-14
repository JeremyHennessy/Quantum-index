// Finite checks for the pressure bottleneck. Angular checks use the exact SU(2)
// axial cosine law, not samples of the interacting unpinned torus.
const ck=(a,m)=>{if(!a)throw Error(m);};
const near=(a,b,t,m)=>ck(Math.abs(a-b)<=t,m+': '+a+' vs '+b);
let parity=0, angular=0, variance=0, partition=0, shells=0;
for(const L of [4,8,12]){
 const id=(x,y,z)=>x+L*y+L*L*z;
 const step=(p,d)=>p.map((v,i)=>i===d?(v+1)%L:v);
 const s=(p,d)=>p.slice(0,d).reduce((a,x)=>a+x,0)%2?-1:1;
 const incidence=(x,y,z,i,j)=>{
   const p=[x,y,z],u=step(p,i),v=step(p,j);
   return [3*id(...p)+i,3*id(...u)+j,3*id(...v)+i,3*id(...p)+j].sort((a,b)=>a-b);
 };
 const faces=new Set();
 for(let x=0;x<L;x++)for(let y=0;y<L;y++)for(let z=0;z<L;z++)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
   const p=[x,y,z],u=step(p,i),v=step(p,j);
   ck(s(p,i)*s(u,j)*s(v,i)*s(p,j)===-1,"all-plaquette center flip");
   const key=incidence(x,y,z,i,j).join(':');ck(!faces.has(key),"distinct edge supports");faces.add(key);
   parity++;
 }
}
const langevin=(x)=>1/Math.tanh(x)-1/x;
for(const k of [.25,.5,.75,1,1.5,2,3,6,12]){
 const N=4096,h=2/N;let a=0,b=0;
 for(let i=0;i<=N;i++){const v=-1+i*h,w=i===0||i===N?1:i%2?4:2; a+=w*Math.exp(k*(v-1));b+=w*v*Math.exp(k*(v-1));}
 near(b/a,langevin(k),4e-11,"axial tilted cosine");angular++;
}
const R=x=>langevin(x*x/2)**4;
ck(R(2)>R(1),"two actual radii have distinct exact second cumulants");
// A separate normalized two-sector pressure fixture with smooth bounded local
// variables of the same zero-coupling variances. It does not replace the compact proof.
const b0=Math.sqrt((1+R(1))/4),b1=Math.sqrt((1+R(2))/4);
const zstar=.06,Lcosh=x=>Math.abs(x)+Math.log1p(Math.exp(-2*Math.abs(x)))-Math.log(2);
const lm=(z,b)=>-z+Lcosh(b*z),mean=(z,b)=>1-b*Math.tanh(b*z),within=(z,b)=>b*b/Math.cosh(b*z)**2;
const sig=x=>x>=0?1/(1+Math.exp(-x)):Math.exp(x)/(1+Math.exp(x));
const logadd=(a,b)=>Math.max(a,b)+Math.log1p(Math.exp(-Math.abs(a-b)));
for(const N of [8,64,128,512,4096,16384]){
 const prior=N*(lm(zstar,b0)-lm(zstar,b1));
 const M=(z)=>{const p=sig(prior+N*(lm(z,b1)-lm(z,b0))),m0=mean(z,b0),m1=mean(z,b1);
  return {p,mu:(1-p)*m0+p*m1,local:(1-p)*within(z,b0)+p*within(z,b1),between:N*p*(1-p)*(m1-m0)**2};};
 const z0=M(zstar);near(z0.p,0.5,1e-15,"balanced target");
 ck(z0.between/N>0,"order-volume exterior spike");variance++;
 for(const u of [-2,-1,0,1,2]){
  const z=zstar+u/N,v=M(z),delta=.0001/N;
  near((M(z-delta).mu-M(z+delta).mu)/(2*delta),v.local+v.between,3e-6*Math.max(1,v.local+v.between),"separate within and between curvatures");shells++;
 }
 for(const t of [.01,.08,.2]){
  const a=[-t,-t/2,t/3,t],sum=a.reduce((s,x)=>s+x,0)/4;
  const joint=logadd(N*lm(zstar+sum,b0),prior+N*lm(zstar+sum,b1));
  const local=a.reduce((s,x)=>s+logadd(N*lm(zstar+x,b0),prior+N*lm(zstar+x,b1)),0)/4;
  ck(joint<=local+1e-10,"copied pressure for two-sector control");partition++;
 }
}
console.log(JSON.stringify({parity,angular,variance,partition,shells},null,2));
