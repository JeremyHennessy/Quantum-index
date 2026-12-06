// Independent checks: spectral images versus spatial resolvent, and original twist posterior.
const pi=Math.PI,rho=.8,tau=1.5,cosh=Math.cosh,sinh=Math.sinh;
let checks=0; const ck=(c,m)=>{checks++;if(!c)throw Error(m);};
function discreteR(r,i,j,nu){
 const g=2*Math.asinh(Math.abs(nu)/2); if(g===0)return Math.min(i,j)*(r+1-Math.max(i,j))/(r+1);
 const [u,v]=i<=j?[i,j]:[j,i];
 const sc=x=>-Math.expm1(-2*x);
 return Math.exp(-(v-u)*g)*sc(u*g)*sc((r+1-v)*g)/(2*sinh(g)*sc((r+1)*g));
}
function modeSum(r,i,j,theta,t){
 let re=0,im=0;
 for(let k=1;k<=r;k++){
  const x=pi*k/(r+1),w=2*Math.sin(x/2),q=Math.exp(-tau*w),z=Math.exp(-w*t),v=Math.exp(-w*(tau-t));
  const a=z-q*v,b=v-q*z,den=(1-q)**2+4*q*Math.sin(theta/2)**2;
  const c=w*Math.sin(i*x)*Math.sin(j*x)/((r+1)*den);
  re+=c*(a+b*Math.cos(theta));im+=c*b*Math.sin(theta);
 }
 return [re,im];
}
function msum(r,i,j,theta,t){
 let re=0,im=0;
 for(let n=-256;n<=256;n++){
  const nu=(2*pi*n+theta)/tau;
  const x=-nu*nu*discreteR(r,i,j,nu)/tau;
  re+=x*Math.cos(nu*t);im+=x*Math.sin(nu*t);
 }
 return [re,im];
}
for(const r of [8,31,95])for(const theta of [0,.125,1.8,3.1])
 for(const t of [0,.35,tau/2,tau]){
  const i=Math.ceil(r*.25),j=Math.ceil(r*.72),a=modeSum(r,i,j,theta,t),b=msum(r,i,j,theta,t);
  ck(Math.hypot(a[0]-b[0],a[1]-b[1])<1e-10,"image versus Matsubara");
 }
function G(a,b,y){
 const [x,z]=a<=b?[a,b]:[b,a]; const u=pi*y;
 return !y?0:u/2*sinh(x*u)*sinh((1-z)*u)/sinh(u);
}
function run(r){
 const i=Math.round((r+1)/3),j=Math.round(2*(r+1)/3);
 const vs=[],ls=[],wi=[],wj=[];let Ai=1,Aj=1;
 for(let k=1;k<=r;k++){
  const x=pi*k/(r+1),w=2*Math.sin(x/2),sh=sinh(tau*w/2),v=w*cosh(tau*w/2)/(2*sh);
  vs.push(v);ls.push(1/(sh*sh));
  const a=2*Math.sin(i*x)**2/(r+1),b=2*Math.sin(j*x)**2/(r+1);
  wi.push(a);wj.push(b);Ai+=2*rho*a*v;Aj+=2*rho*b*v;
 }
 let W=0,Y=0,Y2=0,ci=0,cj=0,cij=0,C=0;
 const size=4200,dy=21/size;
 for(let it=1;it<=size;it++){
  const y=(it-.5)*dy, theta=pi*tau*y/r; if(theta>=pi)break;
  const s2=Math.sin(theta/2)**2;let p=0,deltaI=0,deltaJ=0;
  for(let k=0;k<r;k++){
   const l=ls[k]*s2,c=l/(1+l)*vs[k];
   p+=Math.log1p(l);deltaI-=wi[k]*c;deltaJ-=wj[k]*c;
  }
  const w=(r*r*s2)*Math.exp(-p);
  const mu=theta/tau, cross=-mu*mu*discreteR(r,i,j,mu)/tau;
  const Ti=Ai+2*rho*deltaI,Tj=Aj+2*rho*deltaJ;
  const fi=1/(Math.sqrt(Ai)*Ti),fj=1/(Math.sqrt(Aj)*Tj);
  const di=r*(-2*rho*deltaI)/(Math.sqrt(Ai)*Ti*Ai),dj=r*(-2*rho*deltaJ)/(Math.sqrt(Aj)*Tj*Aj);
  const q=(2*rho*cross)**2/(Ti*Tj);
  W+=w; Y+=w*y;Y2+=w*y*y;
  ci+=w*di;cj+=w*dj;cij+=w*di*dj;C+=w*r*r*fi*fj*q/(1-q);
 }
 return {r,yMean:Y/W,ySecond:Y2/W,means:cij/W-ci*cj/(W*W),cross:C/W};
}
let W=0,Y=0,Y2=0,I=0,J=0,IJ=0,C=0,v=0;
for(let i=0;i<20000;i++){
 const x=(i+.5)*pi/20000,w=2*Math.sin(x/2);v+=w*cosh(tau*w/2)/(2*sinh(tau*w/2))/20000;
 const y=(i+.5)*21/20000,wY=y**3/sinh(pi*y),a=G(1/3,1/3,y),b=G(2/3,2/3,y),c=G(1/3,2/3,y);
 W+=wY;Y+=wY*y;Y2+=wY*y*y;I+=wY*a;J+=wY*b;IJ+=wY*a*b;C+=wY*c*c;
}
const scale=16*rho*rho/(tau*tau*(1+2*rho*v)**5);
const lim={yMean:Y/W,ySecond:Y2/W,means:scale*(IJ/W-I*J/(W*W)),cross:scale*C/W};
const rows=[64,256,1024,4096].map(run);
for(const [k,v] of Object.entries(lim))
 ck(Math.abs(rows.at(-1)[k]/v-1)<.025,k+" limit");
console.log({checks,lim,rows});
