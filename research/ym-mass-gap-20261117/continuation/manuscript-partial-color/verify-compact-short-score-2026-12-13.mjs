// Standalone check: dimensionless unit quaternion heat, with positive
// rescaling of the antipodal image pair before quadrature.
const ck=(x,m)=>{if(!x)throw Error(m)},pi=Math.PI,C=Math.sqrt(pi)/4;
function imageLog(s,t){
 if(t<=0){
  let v=1;for(let j=1;j<=7;j++){const d=2*pi*j;v+=2*(1-d*d/(2*s))*Math.exp(-d*d/(4*s));}
  return s+Math.log(C)-1.5*Math.log(s)+Math.log(v);
 }
 if(t>=pi){
  let v=0;for(let j=0;j<=7;j++){const d=(2*j+1)*pi;v+=2*(d*d/(2*s)-1)*Math.exp(-(d*d-pi*pi)/(4*s));}
  return s+Math.log(C)-1.5*Math.log(s)-pi*pi/(4*s)+Math.log(v);
 }
 const u=pi-t;let z=0;
 for(let j=0;j<=7;j++){
  const L=(2*j+1)*pi,d=L-u;
  const R=Math.log1p(2*u/d)-L*u/s;
  z+=d*Math.exp(-(d*d-t*t)/(4*s))*(-Math.expm1(R));
 }
 ck(z>0,"positive image pair");
 return s+Math.log(C)-1.5*Math.log(s)-t*t/(4*s)+Math.log(z)-Math.log(t>pi/2?Math.sin(u):Math.sin(t));
}
function direct(s,t){
 let z=0;
 for(let j=1;j<=140;j++){
  const v=t===0?j:t===pi?(j%2?j:-j):Math.sin(j*t)/Math.sin(t);
  z+=j*Math.exp(-s*(j*j-1))*v;
 }
 return z;
}
let dual=0;
for(const s of [.18,.25,.4,.6])for(let n=0;n<=20;n++){
 const t=pi*n/20,v=direct(s,t),w=Math.exp(imageLog(s,t));
 ck(Math.abs(v-w)<=2e-9*Math.max(1e-9,w),"character, theta heat agreement");dual++;
}
function quad(f,b,n){
 const h=b/n;let a=f(0)+f(b);
 for(let i=1;i<n;i++)a+=(i%2?4:2)*f(i*h);
 return a*h/3;
}
function stableLogProfile(z){
 if(z===0)return 2*Math.log(pi);
 const t=pi*z/2;
 return Math.log(2*pi/z)+t+Math.log(-Math.expm1(-2*t))-Math.log(2);
}
const ref=r=>2*C/pi*quad(z=>z===0?0:z*z*Math.exp((1-r)*stableLogProfile(z)),100,8000);
const sigma2=1/(2*pi**1.5);
ck(Math.abs(ref(2)-sigma2)<2e-12,"closed r=2 constant");
const out=[];
for(const r of [1.5,2,3]){
 const expected=ref(r),rows=[];
 for(const s of [.04,.02,.01,.005,.0025]){
  const b=Math.min(100,pi/s);
  const moment=(upper)=>quad(z=>{
   if(z===0||s*z>=pi)return 0;
   const t=s*z;
   const w=Math.log(2/pi)+2*Math.log(Math.sin(t))+Math.log(s)+r*imageLog(s,upper?0:t)+(1-r)*imageLog(s,pi-t)
      -(r+.5)*Math.log(s)-(r-1)*pi*pi/(4*s);
   return Math.exp(w);
  },b,8000);
  const w=moment(false),u=moment(true);
  ck(w<=u*(1+1e-11)&&w>0,"witness versus uniform upper");
  rows.push([s,w,u]);
 }
 ck(Math.abs(rows.at(-1)[1]/expected-1)<.035&&Math.abs(rows.at(-1)[2]/expected-1)<.035,"sharp dimensionless moment asymptote");
 out.push({r,expected,rows});
}
for(const s of [.04,.02,.01,.005]){
 const scaled=Math.exp(imageLog(s,0)-imageLog(s,pi)-pi*pi/(4*s))*pi*pi/s;
 ck(Math.abs(scaled-1)<.01,"sharp pointwise profile and polynomial prefactor");
}
console.log(JSON.stringify({dual,sigma2,out}));
