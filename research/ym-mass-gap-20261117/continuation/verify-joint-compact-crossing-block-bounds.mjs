
import assert from 'node:assert/strict';
const add=(a,b)=>a.map((x,i)=>x+b[i]), sub=(a,b)=>a.map((x,i)=>x-b[i]), norm=a=>Math.hypot(...a);
function mul(a,b){const [w,x,y,z]=a,[v,p,q,r]=b;return [w*v-x*p-y*q-z*r,w*p+x*v+y*r-z*q,w*q-x*r+y*v+z*p,w*r+x*q-y*p+z*v];}
const inv=a=>[a[0],-a[1],-a[2],-a[3]];
function exp(x,s){const n=norm(x)/s,h=n?Math.sin(n)/norm(x):1/s;return [Math.cos(n),...x.map(d=>d*h)];}
function log(x,s){const n=norm(x.slice(1)),h=n?s*Math.atan2(n,x[0])/n:0;return x.slice(1).map(v=>v*h);}
const I=[1,0,0,0],lI=[0,0,0];
let max=0,tests=0, worstRounded=0;
for(const beta of [1e4,1e6,1e8,1e10])
for(const k of [0.01,0.055,0.067,0.15])
for(let j=0;j<72;j++){
 const lam=beta**(-k),root=Math.sqrt(beta), scale=0.05*Math.sqrt(Math.log(beta)/lam);
 const vec=i=>[0,1,2].map(c=>scale*Math.sin((i+1)*(j+2)*(c+3)*0.271+i*c));
 const g=[],gl=[];let prior=I,p=lI;
 for(let i=0;i<=4;i++){
  g.push(mul(prior,exp(vec(10+i),root)));gl.push(add(p,vec(10+i)));
  if(i<4){prior=mul(prior,exp(vec(20+i),root));p=add(p,vec(20+i));}
 }
 for(let i=0;i<4;i++){
  const x=vec(i),y=vec(5+i),xi=exp(x,root),yi=exp(y,root);
  const q=mul(mul(mul(inv(xi),inv(g[i])),yi),g[i+1]);
  const v=add(sub(y,x),sub(gl[i+1],gl[i])),u=log(q,root);
  const round=mul(mul(mul(g[i],xi),q),inv(g[i+1]));
  worstRounded=Math.max(worstRounded,norm(sub(round,yi)));
  assert.ok(norm(sub(round,yi))<3e-14);
  const ratio=norm(sub(u,v))*root/(scale*scale);
  assert.ok(ratio<100);
  max=Math.max(max,ratio);tests++;
 }
}
// Separate arithmetic: two weak 3-color coordinates; square integration in x
// loses three lambda-powers, square root loses 3/2. N = O(lambda^(-1/2)).
const local=1,hs=local+3/2,oneTrace=hs+3/2,longTrace=local+3+1/2;
assert.ok(hs===2.5&&oneTrace===4&&longTrace===4.5);
const ck=1/(2*(longTrace+3));assert.ok(ck===1/15);
console.log(JSON.stringify({tests,maxScaledBchError:max,maxReconstructionError:worstRounded,hsLambdaPower:hs,periodLambdaPower:longTrace,covarianceExponent:ck}));
