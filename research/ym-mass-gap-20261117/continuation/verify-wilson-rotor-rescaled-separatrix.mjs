import assert from 'node:assert/strict';
const PI=Math.PI;
function Ksmall(kp) {
  let a=1,b=kp;
  for(let i=0;i<45;i++){
    if(Math.abs(a-b)<2e-15*a)return PI/(2*a);
    [a,b]=[(a+b)/2,Math.sqrt(a*b)];
  }
  throw Error('AGM did not converge');
}
function setup(g,e,rotation){
  const C=2*g+(rotation?e:0), kp2=e/C;
  return {P:2*Ksmall(Math.sqrt(kp2))/Math.sqrt(C),kp2,C};
}
function pulse(g,e,rotation,m,dx=0.0078125){
  const {P,kp2,C}=setup(g,e,rotation);
  const top=Math.ceil(Math.max(24,-Math.log(Math.sqrt(kp2))+20)/dx);
  const wt=u=>1/Math.sqrt(C*(1+kp2*Math.sinh(u)**2));
  function row(u,t){
    const v=1/Math.cosh(u)**2;
    return 2*(v+(rotation?0:kp2*(1-v)))*wt(u)*Math.cos(2*PI*m*t/P);
  }
  let t=0,F=0;
  for(let i=0;i<top;i++){
    const u=i*dx, d0=wt(u), d1=wt(u+dx/2), d2=wt(u+dx);
    const tm=t+dx*(5*d0+8*d1-d2)/24;
    const tn=t+dx*(d0+4*d1+d2)/6;
    F += dx*(row(u,t)+4*row(u+dx/2,tm)+row(u+dx,tn))/6;
    t=tn;
  }
  return {quadP:2*t, pulse:2*F};
}
let tests=0;
for(const g of [0.2,0.5,1,2.5,7]){
  const c=Math.sqrt(2*g), I=4/c;
  for(const rotation of [false,true]){
    for(const A of [20,35,70,105]){
      const e=32*g*Math.exp(-A);
      const {P}=setup(g,e,rotation);
      const refined=pulse(g,e,rotation,1);
      const coarse=pulse(g,e,rotation,1,0.015625);
      assert(Math.abs(c*P-A)<1e-6);tests++;
      assert(Math.abs(refined.quadP/P-1)<1e-8);tests++;
      assert(Math.abs(refined.pulse-coarse.pulse)<1e-6*I);tests++;
      assert(Math.abs(refined.pulse/I-1)<3/A);tests++;
    }
  }
}
function ratio(g,B,aScaled){
  const c=Math.sqrt(2*g), delta=2*PI*c/aScaled;
  let out=0;
  for(const rotation of [false,true]){
    let lo=-0.001,hi=0.001;
    for(let k=0;k<45;k++){
      const mid=(lo+hi)/2;
      const e=32*g*Math.exp(-aScaled+mid);
      if(setup(g,e,rotation).P>2*PI/delta)lo=mid;
      else hi=mid;
    }
    const Eedge=32*g*Math.exp(-aScaled+(hi+lo)/2);
    const h=0.2;
    for(let i=0;i<=100;i++){
      const y=i*h,e=Eedge*Math.exp(-y), E=g+(rotation?e:-e);
      const P=setup(g,e,rotation).P, I=pulse(g,e,rotation,1).pulse;
      out+=(i===0||i===100?1:i%2?4:2)*(h/3)*2*I*I/P*Math.exp(-B*(E-g)-y)*Math.exp((lo+hi)/2);
    }
  }
  return out/(16*delta/(PI*g)); // divide by 2 branches * 2 I^2 * delta/(2 pi)
}
for(const g of [0.5,1,2.5]){
  for(const B of [0.7,2]){
    const rs=[25,50,100].map(A=>ratio(g,B,A));
    assert(rs.every((r,i)=>r>0.90 && r<1 && (i===0||r>rs[i-1])));tests++;
    assert(rs[2]>0.98);tests++;
  }
}
console.log(JSON.stringify({checks:tests, fixture:'separate AGM period, physical-time quadrature, pulse Fourier normalization and two-branch leading tail', note:'Numerics check asymptotic factors; no finite-mesh quantum or 4D continuum assertion.'}));
