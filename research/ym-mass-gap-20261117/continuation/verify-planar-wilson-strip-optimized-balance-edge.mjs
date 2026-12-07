let checks=0;const ok=(x,s)=>{if(!x)throw Error(s);checks++};
const close=(x,y,t=2e-12)=>Math.abs(x-y)<t;
for(let r=2;r<=70;r++){
 for(let k=1;k<=r;k++){
  const th=k*Math.PI/(r+1),z=4-2*Math.cos(th);
  for(let i=1;i<=r;i++){
   const f=j=>j===0||j===r+1?0:Math.sin(j*th);
   ok(close(4*f(i)-f(i-1)-f(i+1),z*f(i)),"independent tridiagonal stencil");
  }
 }
}
const rho=z=>2/(2+z+Math.sqrt(z*(z+4)));
const q0=rho(2),kappa=1/Math.sqrt(3),N=8192;
function calc(L){
 let den=0,m1=0,m2=0;
 // Compute optimized variance as a centered expression, not subtraction of nearly equal integrals.
 const items=[];
 for(let i=0;i<=N;i++){
  const t=10*i/N,th=t/Math.sqrt(L),z=2+4*Math.sin(th/2)**2,q=rho(z),v=z*q/(1-q*q);
  const W=(i===0||i===N?1:i%2?4:2)*10/(3*N)/Math.PI*(Math.sqrt(6)*v*(1+q*q)/4)**2*Math.exp(2*L*Math.log(q/q0));
  const delta=(z-2)/(z+2),r=2/(z+2);
  den+=W*r*r;m1+=W*r*delta;m2+=W*delta*delta;items.push([W,r,delta]);
 }
 const d=m1/den,opt=items.reduce((s,[W,r,delta])=>s+W*(delta-d*r)**2,0);
 return [L*d,L*L*m2,L*L*opt,opt/m2];
}
const q=rho(2),v=2*q/(1-q*q),w=(Math.sqrt(6)*v*(1+q*q)/4)**2;
const base=w/(2*Math.sqrt(Math.PI*kappa));
const last=calc(4096);
ok(close(last[0],1/(4*kappa),.001),"optimal coefficient");
ok(close(last[1],base*3/(64*kappa*kappa),.001),"untuned edge balance");
ok(close(last[2],base/(32*kappa*kappa),.001),"sharp uniform lower cost");
ok(close(last[3],2/3,.001),"ratio");
for(const L of [256,1024,4096]){
 const h=64*Math.ceil(Math.sqrt(L)), chunks=[];
 let a=0,b=0;
 for(let j=1;j<h;j++){
  const th=Math.PI*j/h,z=2+4*Math.sin(th/2)**2,q=rho(z),v=z*q/(1-q*q);
  const W=(Math.sqrt(6)*v*(1+q*q)/4)**2*Math.exp(2*L*Math.log(q/q0));
  const r=2/(z+2),D=(z-2)/(z+2);chunks.push([W,r,D]);a+=W*r*r;b+=W*r*D;
 }
 const best=chunks.reduce((s,[W,r,D])=>s+W*(D-r*b/a)**2,0)/h*Math.sqrt(L)*L*L;
 ok(close(best,base/(32*kappa*kappa),.00009),"wide strip di/dt scale");
}
console.log({checks,scaled:last,expected:[1/(4*kappa),base*3/(64*kappa*kappa),base/(32*kappa*kappa),2/3]});
