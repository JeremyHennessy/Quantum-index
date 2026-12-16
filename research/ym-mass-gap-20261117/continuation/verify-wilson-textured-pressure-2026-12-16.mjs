import assert from 'node:assert/strict';
let checks=0,max=0;
for(const b of [1,4,8,32,128,512])for(const t of [0.5,1,2,4,10,50]){
 let z=0;for(let j=0;j<2000;j++)z+=(j+1)**2*Math.exp(-t*j*(j+2)/(2*b));
 assert.ok(z<=6*(1+(b/t)**1.5));checks++;
}
for(const B of [.4,1,4,32])for(const d of [.01,.06,.18,.25]){
 const f=u=>{const ex=Math.exp(u),em=1/ex,h=Math.hypot(d*ex,em-ex);
  return 2*(ex+em) -(Math.log(2*Math.cosh(B*h)))/B;};
 for(const u of [0,.03,.14,.27]){
  const ex=Math.exp(u),em=1/ex,x=d*ex,z=em-ex,z1=-em-ex,h=Math.hypot(x,z),h1=(x*x+z*z1)/h;
  const off=((x*z1-z*x)/h)**2;
  const exact=2*(ex+em)-h*Math.tanh(B*h)-off*Math.tanh(B*h)/h-B*(h1/Math.cosh(B*h))**2;
  const v=1e-5, fd=(f(u+v)-2*f(u)+f(u-v))/v**2;
  const rel=Math.abs(exact-fd)/(1+Math.abs(exact));max=Math.max(max,rel);
  assert.ok(rel<.0001);assert.equal(f(u)+f(-u),f(-u)+f(u));checks+=2;
 }
}
for(const d of [.001,.004,.02,.1]){
 const B=1/d,gap=2*d;
 const pp=1/(1+Math.exp(-B*gap));
 assert.ok(Math.abs(4*(2*pp-1)-4*Math.tanh(1))<1e-14);checks++;
}
console.log({checks,max});
