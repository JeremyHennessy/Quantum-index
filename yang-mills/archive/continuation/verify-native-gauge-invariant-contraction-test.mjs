import assert from 'node:assert/strict';
const p=([a,x,y,z],[b,X,Y,Z])=>[a*b-x*X-y*Y-z*Z,a*X+b*x+y*Z-z*Y,a*Y+b*y+z*X-x*Z,a*Z+b*z+x*Y-y*X],adj=([a,...u])=>[a,...u.map(t=>-t)],I=[1,0,0,0],d=(A,B)=>Math.hypot(...A.map((x,i)=>x-B[i]));
const q=(a,k)=>[Math.cos(a),...[0,1,2].map(i=>i===k%3?Math.sin(a)*(k>=3?-1:1):0)];
let n=0;
for(let j=1;j<=1024;j++){
 const f=.05/(j%23+6)**2,H=q(f,0),t=d(H,I)/2,W=[0,1,2,3].map(k=>q(t*(.1+.03*((j+k)%5)),(j+2*k)%6));
 for(const alt of [false,true]){
  const Q=[alt?H:I,I,I,I],V=W.map((w,k)=>p(w,Q[k]));const X=p(p(p(V[0],V[1]),adj(V[2])),adj(V[3]));
  assert.ok(Math.abs(d(X,I)-(alt?d(H,I):0))<=W.reduce((s,w)=>s+d(w,I),0)+1e-14);n++;
  assert.ok(alt?(d(X,I)>t):(d(X,I)<t));n++;
 }
}
console.log(n+" exact compact plaquette threshold checks passed");
