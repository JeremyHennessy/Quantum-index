import assert from 'node:assert/strict';
const x=[1,0,0],y=[0,1,0], d=[Math.SQRT1_2,Math.SQRT1_2,0];
const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);
const rot=(t,a)=>[Math.cos(2*t)*a[0]-Math.sin(2*t)*a[1],Math.sin(2*t)*a[0]+Math.cos(2*t)*a[1],a[2]];
const m=(t,v,w,c)=>(1+dot(v,rot(t,w))*dot(v,c)*dot(w,c))/4;
const eps=1e-5;
const avg=f=>Array.from({length:64},(_,i)=>f(2*Math.PI*i/64)).reduce((a,b)=>a+b,0)/64;
const dm=(t,v,w,c)=>(m(t+eps,v,w,c)-m(t-eps,v,w,c))/(2*eps);
const ab=avg(t=>dm(t,x,x,x)*m(t,x,y,d))/2;
const ba=avg(t=>dm(t,x,y,d)*m(t,x,x,x))/2;
assert.ok(Math.abs(ab-1/64)<1e-10);
assert.ok(Math.abs(ab+ba)<1e-10);
assert.ok(Math.abs(avg(t=>dm(t,x,x,x)*m(t,x,x,x)))<1e-10);
// Direct quaternion product integration over the three other edge angles.
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const prod=([s,u],[t,v])=>[s*t-dot(u,v),cross(u,v).map((k,i)=>k+s*v[i]+t*u[i])];
const q=(t,v)=>[Math.cos(t),v.map(w=>w*Math.sin(t))];
for(const [v,w,c] of [[x,x,x],[x,y,d]]) for(let j=0;j<16;j++){
 const t=2*Math.PI*j/16;let sum=0;
 for(let a=0;a<8;a++)for(let b=0;b<8;b++)for(let g=0;g<8;g++){
  const Q=[q(t,[0,0,1]),q(a*Math.PI/4,w),q(-b*Math.PI/4,c),q(-g*Math.PI/4,v)].reduce(prod);
  sum+=Q[0]**2/512;
 }
 assert.ok(Math.abs(sum-m(t,v,w,c))<1e-13);
}
console.log('32 direct compact quaternion averages; directed coefficient 1/64 and antisymmetry verified');