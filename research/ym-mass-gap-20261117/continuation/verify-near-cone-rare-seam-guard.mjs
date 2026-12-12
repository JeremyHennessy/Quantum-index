import assert from 'node:assert/strict';
const eye=[[1,0],[0,1]], diag=(a,b)=>[[a,0],[0,b]];
const mul=(A,B)=>A.map(r=>B[0].map((_,j)=>r.reduce((s,x,k)=>s+x*B[k][j],0)));
const tr=A=>A[0].map((_,i)=>A.map(r=>r[i]));
const sc=(c,A)=>A.map(r=>r.map(x=>c*x));
const kron=(A,B)=>Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>A[i>>1][j>>1]*B[i&1][j&1]));
const trace=A=>A.reduce((s,r,i)=>s+r[i],0);
const inner=(U,i,M,j)=>U.reduce((s,r,k)=>s+r[i]*M[k].reduce((t,x,l)=>t+x*U[l][j],0),0);
function eig2(T,det){
 const [a,b,d]=[T[0][0],T[0][1],T[1][1]];
 const l=(a+d+Math.hypot(a-d,2*b))/2;
 const angle=Math.atan2(2*b,a-d)/2, c=Math.cos(angle),s=Math.sin(angle);
 return [[l,det/l],[[c,-s],[s,c]]];
}
const h=(r,q,t)=>mul(mul(r,diag(1,Math.exp(-t*q))),tr(r));
function frob(A){return Math.hypot(...A.flat());}
function one(tau,theta,R=0.35,kappa=0.5,qy=1,rho=.2){
 const B=4*tau,p=3,qx=p-qy+kappa/tau,L=tau-R,ell=Math.exp(-tau*qx),al=Math.sqrt(ell),c=Math.sqrt(1-ell);
 // In the original kinetic eigenbasis, the seam position projector has P00=ell.
 const X=[[c,-al],[al,c]],Y=[[Math.SQRT1_2,-Math.SQRT1_2],[Math.SQRT1_2,Math.SQRT1_2]];
 const W=mul(mul(tr(X),diag(1,Math.exp(theta))),X);
 const F=diag(-al/c,c/al);
 const Fx=mul(mul(tr(X),F),X); // source P minus original ground mean, fully signed
 const Dx=mul(mul(diag(1,Math.exp(-(tau/2-rho)*qx)),Fx),diag(1,Math.exp(-rho*qx)));
 const Fy=mul(mul(tr(Y),diag(1,-1)),Y);
 const Dy=mul(mul(diag(1,Math.exp(-(tau/2-rho)*qy)),Fy),diag(1,Math.exp(-rho*qy)));
 const Cx=diag(1,al),Cy=diag(1,Math.exp(-tau*qy/2));
 assert(h(X,qx,tau/2)[0][1]>0&&h(Y,qy,tau/2)[0][1]>0);
 const Tx=mul(mul(Cx,W),Cx),[l,U]=eig2(Tx,Math.exp(theta)*ell);
 const ly=Math.exp(-tau*qy),Z=(l[0]**4+l[1]**4)*(1+ly**4),lx=-Math.log(l[1]/l[0])/tau;
 const M=kron(mul(mul(Cx,W),Dx),mul(Cy,Dy));
 const phys=kron(U,eye),E=[-Math.log(l[0])/tau,-Math.log(l[0])/tau+qy,-Math.log(l[1])/tau,-Math.log(l[1])/tau+qy];
 const S=kron(mul(funcSqrt(W),Dx),Dy);
 const P=mul(mul(tr(X),diag(0,1)),X);
 const V=mul(mul(Cx,P),Cx);
 const site=Math.exp(theta)*(inner(U,0,V,0)*l[0]**3+inner(U,1,V,1)*l[1]**3)/(l[0]**4+l[1]**4);
 const A=inner(phys,0,M,3)*Math.exp(-L*E[0]-R*E[3])/Math.sqrt(Z);
 const freq=[];
 let filtered=0;
 for(let i=0;i<4;i++)for(let j=0;j<4;j++){
   if((i&1)===(j&1))continue;
   const det=tau*(E[j]-E[i]-p);
   if(Math.abs(det-kappa)<0.22){
     const a=inner(phys,i,M,j)*Math.exp(-L*E[i]-R*E[j])/Math.sqrt(Z);
     filtered+=a*a;
     freq.push([i,j,det,a]);
   }
 }
 
 const Mx=mul(mul(Cx,W),Dx),Mr=mul(mul(tr(U),Mx),U);
 const zX=Mr.map((row,i)=>row.map((x,j)=>x*l[i]**(L/tau)*l[j]**(R/tau)));
 const Xrho=mul(tr(zX),zX);
 const Pmap=mul(mul(funcSqrt(W),Cx),mul(U,diag(l[0]**(-.5),l[1]**(-.5))));
 const Pr=mul(mul(tr(Pmap),P),Pmap);
 const rightMoment=u=>(Pr[0][0]*Xrho[0][0]+Pr[1][1]*Xrho[1][1]+2*Pr[0][1]*Xrho[0][1]*Math.cos(u*lx))/trace(Xrho);
 return {A,filtered,freq,S:frob(S)/Z**(1/8),site,coeff:site/ell,lx,qx,rightMoment};

}
function funcSqrt(W){
 const [l,U]=eig2(W,W[0][0]*W[1][1]-W[0][1]**2);
 return mul(mul(U,diag(Math.sqrt(l[0]),Math.sqrt(l[1]))),tr(U));
}
let kernel=0, moments=0, lobe=0, bare=0, retimed=0,sourceEndpoint=0;
for(const t of [4,6,8,12,16,20,25,32]){
 for(const theta of [0,.2,.5,.8,1]){
   const a=one(t,theta);
   assert(Math.abs((a.lx-a.qx)*t+theta)<.002);kernel++;
   assert(a.coeff>.9&&a.coeff<3.1);moments++;
   assert(a.S<3&&a.S>.2);bare++;
   for(const u of [-10*t,.37*t,20*t]){assert(a.rightMoment(u)>.995);sourceEndpoint++;}
 }
 const b=one(t,0),a=one(t,1);
 assert(b.freq.length===1&&b.freq[0][0]===0&&b.freq[0][1]===3);
 assert(Math.abs(Math.sqrt(b.filtered)-Math.abs(b.A))<1e-12);
 assert(a.filtered===0);
 assert(Math.abs(b.A)>0.15);lobe++;
 const longer=one(t,0,t/3);
 const E=3+0.5/t, gain=Math.exp((t/3-.35)*E);
 assert(Math.abs(Math.abs(b.A)-gain*Math.abs(longer.A))<2e-12);retimed++;
}
console.log(JSON.stringify({positiveKernelGapComparisons:kernel,rareSeamMomentComparisons:moments,boundedSignedCoreComparisons:bare,rotatedSourceEndpointChecks:sourceEndpoint,exactSelectedLineLosses:lobe,longGuardAmplificationChecks:retimed}));
