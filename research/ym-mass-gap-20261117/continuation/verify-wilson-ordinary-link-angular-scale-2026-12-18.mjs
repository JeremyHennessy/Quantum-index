// Quadrature, synchronized gauge-twist loop enumeration, analytic inequalities.
let n=0;const ck=(v,m)=>{if(!v)throw Error(m);n++};
for(let i=0;i<201;i++){
 const t=10**(-3+7*i/200), ymax=Math.min(2,40/(1+t)),dt=ymax/15000;let I=0,I1=0;
 for(let j=0;j<15000;j++){const y=(j+.5)*dt,b=Math.sqrt(y*(2-y))*Math.exp(-t*y);I+=b;I1+=y*b}
 I*=dt;I1*=dt;
 ck(I*(1+t)**1.5<10&&I*(1+t)**1.5>.1,"Haar Laplace scale");
 ck(I1/I*(1+t)<4,"tilted first moment");
}
const flip=x=>x^1, X=[0,1,2,3], U=[0,1], key=(x,u)=>2*x+u;
const K=(u,v)=>u===v?.8:.2;
const H=(x,y)=>x===y?.55:(x>>1)===(y>>1)?.15:.1;
const D=(x,u,s)=>(x>>1===0?.3:1.1)*(1+(u^(x%2))*(s%7+1)/7);
for(let seed=1;seed<=100;seed++){
 let left=0,right=0;const nt=3;let p0=0,p1=0;
 for(let g of [0,1])for(let x0 of X)for(let x1 of X)for(let x2 of X)for(let u0 of U)for(let u1 of U)for(let u2 of U){
  const x=[x0,x1,x2,g?flip(x0):x0],u=[u0,u1,u2,g?flip(u0):u0];
  let w=1,A=0,J=0;
  for(let t=0;t<nt;t++){w*=K(u[t],u[t+1])*H(x[t],x[t+1]);const d=D(x[t],u[t],seed);A+=d;J+=Math.exp(-nt*d);}
  left+=w*Math.exp(-A);right+=w*J/nt;
  p0+=w*Math.exp(-nt*D(x0,u0,seed));p1+=w*Math.exp(-nt*D(x1,u1,seed));
 }
 ck(left<=right+1e-13,"Jensen conditional comparison for shared gauge twist");
 ck(Math.abs(right-p0)<1e-12&&Math.abs(right-p1)<1e-12,"cyclic gauge-invariant cut insertion");
}
for(let j=1;j<=100;j++){
 const r=j/25, z=r*Math.cos(j/20),d=r-z;
 ck(Math.abs(2*d/r-2*(1-Math.cos(j/20)))<1e-14,"angular defect normalization");
 ck(r*r-z*z<=8*d+1e-12,"force square bound");
}
console.log(n);
