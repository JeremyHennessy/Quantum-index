let n=0;const ok=(x,m)=>{if(!x)throw Error(m);n++};
const M=280,R=9,step=R/M;
const x=Array.from({length:M+1},(_,i)=>i*step);
const w=i=>(i===0||i===M?1:i%2?4:2)*step/3;
function one(v,a){
 let z=0,Y=0,Y2=0;
 for(let i=0;i<=M;i++){const r=x[i],F=v*r*r/2,d=w(i)*r*r*Math.exp(-r*r/2-a*F*F);
  z+=d;Y+=d*F;Y2+=d*F*F;}
 return [Y/z,Y2/z-(Y/z)**2];
}
function test(v,u,a,b,rho){
 let Z=0,X=0,Y=0,XY=0;const d=1-rho*rho;
 const left=x.map((s,i)=>{const f=v*s*s/2;return [f,w(i)*s*s*Math.exp(-s*s/(2*d)-a*f*f)]});
 const right=x.map((s,i)=>{const f=u*s*s/2;return [f,w(i)*s*s*Math.exp(-s*s/(2*d)-b*f*f)]});
 for(let i=1;i<=M;i++)for(let j=1;j<=M;j++){
  const t=rho*x[i]*x[j]/d, H=t===0?1:Math.sinh(t)/t;
  const [f,p]=left[i],[g,q]=right[j],m=p*q*H;Z+=m;X+=m*f;Y+=m*g;XY+=m*f*g;
 }
 const Va=one(v,a)[1],Vb=one(u,b)[1],C=XY/Z-X*Y/(Z*Z);
 const leading=2*Va*Vb*rho*rho/(3*u*v);
 ok(C>0,"positive nonlinear covariance");
 ok(Math.abs(C/leading-1)<3*rho*rho+6e-8,"angular quadrature confirms weighted coefficient");
 return [C,leading];
}
const sample=[];
for(const v of [.25,.5,.9])for(const u of [.3,.7])for(const a of [0,.2,2,6])for(const b of [0,.3,3])for(const r of [.005,.02,.06]){
 const c=test(v,u,a,b,r);
 if(a===6&&b===3&&r===.005)sample.push([v,u,...c]);
}
console.log({checks:n,sample});
for(const v of [.25,.4,.7,1,1.3,1.8]){
 const k=1.5,r1=1/(1+v),r2=1/(1+2*v),L=r1**k,B=L*(1-r1);
 const a=-B/(r2**k*(1-r2));
 const predict=B*(r1-r2)*k*(k+1)*v**3*((k+2)*(1+r1+r2)-k);
 function cf(eta){
  let z=0,sf=0,sx=0,m=0;
  for(let i=0;i<=M;i++){const r=x[i],F=v*r*r/2,mark=Math.exp(-F)+a*Math.exp(-2*F),d=w(i)*r*r*Math.exp(-r*r/2-eta*F*F);
   z+=d;sf+=d*mark;sx+=d*F;m+=d*mark*F;}
  return m/z-sf*sx/z**2;
 }
 ok(Math.abs(cf(0))<1e-10,"untuned interaction preserves calibrated zero");
 ok(Math.abs((cf(1e-5)-cf(0))/1e-5/predict-1)<.0009,"nonlinear tilt restores quadratic overlap");
}
console.log({totalChecks:n});
