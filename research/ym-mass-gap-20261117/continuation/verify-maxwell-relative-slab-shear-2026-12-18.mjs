import assert from "node:assert/strict";
let checks=0;
function tridiag(L,d,w){
 const p=new Float64Array(L-1),q=new Float64Array(L-1),x=new Float64Array(L-1);
 p[0]=d;q[0]=w[0];for(let j=1;j<L-1;j++){p[j]=d-1/p[j-1];q[j]=w[j]+q[j-1]/p[j-1];}
 x[L-2]=q[L-2]/p[L-2];for(let j=L-3;j>=0;j--)x[j]=(q[j]+x[j+1])/p[j];return x;
}
const sq=x=>x*x;
for(let L=2;L<=65;L++)for(let k=0;k<=30;k++){
 const tau=k===0?0:8*(k/30)**4;
 for(let h=0;h<=20;h++){
  const pn=(h/20)**3*Math.PI,nu=4*sq(Math.sin(pn/2)),lam=tau+nu;
  if(lam===0)continue;
  const r=Array.from({length:L-1},(_,j)=>Math.cos(pn*(j+1))),im=r.map((_,j)=>Math.sin(pn*(j+1))),x=tridiag(L,2+tau,r),y=tridiag(L,2+tau,im);
  let z=0;for(let j=0;j<L-1;j++){
    z+=r[j]*x[j]+im[j]*y[j];
    assert(Math.abs((2+tau)*x[j]-(x[j-1]||0)-(x[j+1]||0)-r[j])<1e-11);
    assert(Math.abs((2+tau)*y[j]-(y[j-1]||0)-(y[j+1]||0)-im[j])<1e-11);checks+=2;
  }
  const cap=lam*z/(L+1), actual=lam*lam*z/(L*nu+(L+1)*tau);
  assert(cap>=-1e-11&&cap<=actual+1e-10&&actual<=1+1e-10);checks++;
  assert(cap<=lam*L*L/4+1e-11);checks++;
  if(h===0){
    const alpha=2*Math.asinh(Math.sqrt(tau)/2),closed=1-(1+Math.tanh(L*alpha/2)/Math.tanh(alpha/2))/(L+1);
    assert(Math.abs(cap-closed)<1e-11);checks++;
  }
 }
 const small=1e-4/(L*L), w=new Array(L-1).fill(1);
 const z=tridiag(L,2+small,w).reduce((u,v)=>u+v,0);
 assert(Math.abs(12*z/((L+1)*L*(L-1))-1)<1e-4);checks++;
}
console.log(JSON.stringify({checks,scope:"complex Dirichlet resolvents, exact slab shear formula, and small-momentum coefficient"}));
