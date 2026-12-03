import assert from 'node:assert/strict';
const m=([a,b,c,d],[x,y,z,w])=>[a*x-b*y-c*z-d*w,a*y+b*x+c*w-d*z,a*z-b*w+c*x+d*y,a*w+b*z-c*y+d*x];
const c=([a,b,c,d])=>[a,-b,-c,-d],dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
const norm=x=>Math.hypot(...x),sub=(a,b)=>a.map((v,i)=>v-b[i]),cross=([a,b,c],[x,y,z])=>[b*z-c*y,c*x-a*z,a*y-b*x];
let seed=11177,hess=0,loops=0;
const rand=()=>(((seed=(Math.imul(seed,1664525)+1013904223)>>>0)%631)-315)/315;
function q(){const x=Array.from({length:4},rand),n=norm(x);return x.map(f=>f/n);}
function ex(x,t){const n=norm(x);return [Math.cos(t*n),...x.map(a=>n?Math.sin(t*n)*a/n:0)];}
for(let k=0;k<8000;k++){
 const p=q(),Y=[rand(),rand(),rand()],X=[rand(),rand(),rand()],t=.00012;
 const scalar=a=>1-m(m(ex(Y,a),p),ex(X,-a))[0];
 const expected=p[0]*norm(sub(Y,X))**2-2*dot(p.slice(1),cross(X,Y));
 assert(Math.abs((scalar(t)-2*scalar(0)+scalar(-t))/t**2-expected)<1e-6);
 assert(Math.abs((scalar(t)-scalar(-t))/(2*t)-dot(p.slice(1),sub(Y,X)))<1e-6);
 hess++;
 const g=[q(),q(),q(),q()],axis=[0,1,0,0];
 const B=(u,v,side)=>side?m(axis,m(c(u),v))[0]:m(axis,m(v,c(u)))[0];
 const grad=g.reduce((s,x,i)=>s+norm(sub(x,g[(i+1)%4]))**2,0);
 for(const side of [false,true]){
  const raw=g.reduce((s,x,i)=>s+B(x,g[(i+1)%4],side),0);
  const rooted=g.reduce((s,x,i)=>s+B(sub(x,g[0]),sub(g[(i+1)%4],x),side),0);
  assert(Math.abs(raw-rooted)<1e-14&&Math.abs(raw)<=4*grad+1e-14);
  loops++;
 }
}
console.log({compactHessianChecks:hess,skewCirculationChecks:loops});
