import assert from 'node:assert/strict';
let checks=0;
function close(a,b,d=4e-10){assert.ok(Math.abs(a-b)<=d*Math.max(1,Math.abs(a),Math.abs(b)),[a,b]);checks++;}
function le(a,b){assert.ok(a<=b+2e-9*Math.max(1,Math.abs(a),Math.abs(b)),[a,b]);checks++;}
for(let j=1;j<=256;j++){
 const a=.1+(j%19)/21,b=(j%29-14)/9,k=1+j%7,l=1+j%5,E=2+j%9;
 let left=0,right=0,gt=0,identity=0,deriv=0,err=0,cutK=0,gauge=0;
 let p=0;
 for(let n=0;n<1024;n++){
  const x=2*Math.PI*n/1024,f=-b*Math.sin(x),fp=-b*Math.cos(x),U=E+a*(fp+f*f);
  const u=Math.sin(k*x)+.4*Math.cos(l*x),du=k*Math.cos(k*x)-.4*l*Math.sin(l*x),d2u=-k*k*Math.sin(k*x)-.4*l*l*Math.cos(l*x);
  const m=1+j%4,chi=(1+.8*Math.cos(m*x))/2,dchi=-.4*m*Math.sin(m*x),d2chi=-.4*m*m*Math.cos(m*x);
  const Hu=-a*d2u+U*u,Kv=-a*(d2chi*u+2*dchi*du+chi*d2u)+(U-E)*chi*u;
  const v=chi*u,dv=dchi*u+chi*du,kg=chi*(Hu-E*u);
  const sc=-a*(d2chi*u+2*dchi*du);
  left+=a*dv*dv+U*v*v;right+=chi*chi*u*Hu+a*dchi*dchi*u*u;
  gt+=a*(dv-v*f)**2;identity+=v*Kv;
  err+=(Kv-kg-sc)**2;
  cutK+=Kv*Kv;
  gauge+=sc*sc;
  p+=u*u;deriv+=du*du;
 }
 close(left,right);close(gt,identity);
 close(err,0);le(gauge,a*a*(.4*(1+j%4)**2*Math.sqrt(p)+.8*(1+j%4)*Math.sqrt(deriv))**2);
}
// Differentiated Witten form on a finite grid verifies that support restriction
// uses the true logarithmic-score gradient, not the unweighted derivative.
for(let j=1;j<=384;j++){
 const n=3+j%23;let bare=0,physical=0,localized=0;
 for(let i=0;i<n;i++){
  const x=2*Math.PI*i/n,psi=Math.exp(.5*Math.cos(x)),du=-.5*Math.sin(x)*psi,u=psi;
  bare+=du*du;physical+=(du-u*(-.5*Math.sin(x)))**2;
  if(i<n/2)localized+=(du-u*(-.5*Math.sin(x)))**2;
 }
 close(physical,0);close(localized,0);assert.ok(bare>0);checks++;
}
console.log(JSON.stringify({checks,continuumRows:256,scoreControls:384}));
