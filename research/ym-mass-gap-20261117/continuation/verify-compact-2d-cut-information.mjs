import assert from 'node:assert/strict';
const grid=208;
function kernel(t) {
  const nmax=Math.ceil(Math.sqrt(42/t))+1;
  const a=Array.from({length:nmax},(_,k)=>Math.exp(-t*((k+1)**2-1))*2/Math.PI);
  const s=Array.from({length:grid},(_,i)=>a.map((_,k)=>Math.sin((i+.5)*Math.PI/grid*(k+1))));
  return s.map(x=>s.map(y=>Math.max(0,a.reduce((v,w,j)=>v+w*x[j]*y[j],0))));
}
function Z(t) {
  let s=0;
  for(let n=1;n*n*t<43+t;n++)s+=Math.exp(-t*(n*n-1));
  return s;
}
function info(t,s) {
  const A=kernel(t),B=t===s?A:kernel(s);
  const J=A.map((r,i)=>r.map((x,j)=>x*B[i][j])),q=J.map(r=>r.reduce((a,b)=>a+b,0));
  const d=q.reduce((a,b)=>a+b,0);
  let I=0;
  for(let i=0;i<grid;i++) for(let j=0;j<grid;j++) if(J[i][j]>0)
    I+=J[i][j]/d*Math.log(J[i][j]*d/(q[i]*q[j]));
  return I;
}
let checks=0;
for(const t of [.02,.005,.00125,.23,.8,1.4,2.4]){
  const I=info(t,t),a=Math.log(Z(2*t)),b=2*Math.log(Z(t))-a;
  assert.ok(a<=I+1e-9&&I<=b+1e-9);
  checks+=2;
  console.log('equal '+t+' gap '+(I-a).toPrecision(5)+' ratio '+(I/a).toPrecision(5));
  if(t===.00125){assert.ok(Math.abs(I-a-(Math.log(2)-.5))<.03);checks++;}
  if(t===2.4){assert.ok(Math.abs(I/a-2)<.004);checks++;}
}
const U=info(.2,8);
assert.ok(U>.1);assert.ok(Math.log(Z(8.2))<1e-9);checks+=2;
console.log('asymmetric example I='+U.toPrecision(6));
console.log(checks+' numerical two-dimensional SU(2) cut checks passed');
