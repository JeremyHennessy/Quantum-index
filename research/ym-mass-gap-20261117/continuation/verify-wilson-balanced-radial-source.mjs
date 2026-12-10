let seed=2915206287;
function uniform(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return ((seed>>>0)+.5)/4294967296;}
function normal(){return Math.sqrt(-2*Math.log(uniform()))*Math.cos(2*Math.PI*uniform());}
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0), norm=a=>Math.sqrt(dot(a,a));
const sub=(a,b)=>a.map((x,i)=>x-b[i]), scale=(a,k)=>a.map(x=>x*k), sum=(a,b)=>a.map((x,i)=>x+b[i]);
function bath(beta){
 for(;;){
   const z=[normal(),normal(),normal()],q=dot(z,z),t=1-q/(2*beta);
   if(t<=-1||uniform()>Math.sqrt((1+t)/2))continue;
   return [t,...z.map(x=>x*Math.sqrt((1-t*t)/q))];
 }
}
function mul(a,b){
 const [r,x,y,z]=a, [R,X,Y,Z]=b;
 return [r*R-x*X-y*Y-z*Z,r*X+x*R+y*Z-z*Y,r*Y-x*Z+y*R+z*X,r*Z+x*Y-y*X+z*R];
}
const ok=(b,msg)=>{if(!b)throw new Error(msg);};
const N=90000,rows=[];
for(const beta of [80,320,1280]){
 let sumF=0,sumD=0,sumY=0,F2=0,D2=0,FD=0,FY=0,window=0,slope=0;
 for(let k=0;k<N;k++){
   const v=bath(beta),a=bath(beta),b=bath(beta),c=bath(beta),d=bath(beta);
   const A=sum(a,b), C=mul(v,sum(c,d)),r=norm(A),t=norm(C),s=scale(A,1/r),w=scale(C,1/t),aux=sub(s,w);
   const Y=.5*beta*dot(aux,aux), D=beta*(r-t), F=beta*(a[0]+b[0]-c[0]-d[0]);
   sumF+=F;sumD+=D;sumY+=Y;F2+=F*F;D2+=D*D;FD+=F*D;FY+=F*Y;
   if (r>=1&&t>=1&&Y<10) {
     const p=dot(s,w),gA=scale(sub(w,scale(s,p)),-beta/r),gC=scale(sub(s,scale(w,p)),-beta/t);
     const GA=sum(scale(gA,.2),scale(s,beta)),GC=sum(scale(gC,.2),scale(w,-beta));
     const cost=dot(GA,GA)+dot(GC,GC)+(beta-1)*(dot(GA,s)**2+dot(GC,s)**2);
     ok(cost<3*beta**3,"dual derivative upper scale");
     ++slope;
   }
   if(Y<12&&beta*(2-r)<9&&beta*(2-t)<9)window+=F*D;
 }
 const vf=F2/N-(sumF/N)**2, vd=D2/N-(sumD/N)**2, cfd=FD/N-sumF*sumD/N**2,
       cfy=FY/N-sumF*sumY/N**2;
 ok(Math.abs(vf-6)<.16&&Math.abs(vd-3)<.13&&Math.abs(cfd-3)<.13,
   "half-variance limit at declared beta "+beta);
 ok(Math.abs(cfy)<.07&&window/N>2.0,"angle zero/radial nonzero corroboration");
 rows.push({beta,vf,vd,cfd,cfy,windowOverlap:window/N,slopeChecks:slope});
}
let fiberChecks=0;
for(let i=0;i<4096;i++){
 const u=[normal(),normal(),normal()],e=scale(u,1/norm(u)),a=[normal(),normal(),normal()],v=dot(a,e),p=sub(a,scale(e,v));
 // For a linear harmonic: tr_{T_e S^2} Hessian(a.e)=-2(a.e).
 const f1=scale(p,.5);
 ok(Math.abs(dot(f1,e))<1e-12,"tangent fiber");
 const b=[normal(),normal(),normal()],n=sub(b,scale(e,dot(b,e))),q=scale(n,1/norm(n)),r=[e[1]*q[2]-e[2]*q[1],e[2]*q[0]-e[0]*q[2],e[0]*q[1]-e[1]*q[0]];
 const derivative=(t)=>scale(sum(scale(t,-v),scale(e,-dot(p,t))),.5);
 const divergence=dot(q,derivative(q))+dot(r,derivative(r));
 ok(Math.abs(divergence+v)<1e-12,"spherical negative divergence");
 ++fiberChecks;
}

function integrals(J){
 const L=Math.sqrt(50),n=400,dy=L/n;let a=0,b=0;
 for(let i=0;i<=n;i++){const y=i*dy,w=(i===0||i===n?1:i%2?4:2)*2*y*y*Math.exp(-y*y)*Math.sqrt(1-y*y/(2*J));a+=w;b+=w*y*y;}
 return [a*dy/3,b*dy/3];
}
function logP(beta,x){
 const r=2-x/beta,J=beta*r,[a]=integrals(J);
 return 2*Math.log(r)+.5*Math.log(x*(r+2)/beta)+J-1.5*Math.log(J)+Math.log(a);
}
let radialChecks=0;
for(const beta of [320,1280,5120])for(const x of [.02,.2,.8,1.5,3,7,12]){
 const r=2-x/beta,J=beta*r,[a,b]=integrals(J),ell=1-b/(J*a);
 const drift=1-x*ell-2*x/(beta*r)+r/(r+2);
 const h=1e-5;
 const independent=1+x*(logP(beta,x+h)-logP(beta,x-h))/(2*h);
 ok(Math.abs(drift-independent)<2e-6,"exact radial drift signs and coefficients");
 ok(Math.abs(drift-(1.5-x))<25/beta,"radial drift uniform on bounded scale");
 radialChecks++;
}
console.log(JSON.stringify({N,rows,fiberChecks,radialChecks},null,2));
