import assert from 'node:assert/strict';
let count=0;
const check=(b,...m)=>{assert.ok(b,m);++count};
const close=(a,b,e=1e-9)=>check(Math.abs(a-b)<=e,a,b);
const m=(a,b)=>[a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]];
const rot=(z,t)=>{const r=Math.hypot(...z),s=r?Math.sin(t*r)/r:t;return [Math.cos(t*r),z[0]*s,z[1]*s,0]};
const neg=z=>z.map(x=>-x);
const ax=t=>[Math.cos(t),0,0,Math.sin(t)];
const polar=(r,t)=>[r*Math.cos(t),r*Math.sin(t)];
const add=(u,v)=>u.map((x,i)=>x+v[i]);
const norm=a=>a.reduce((s,x)=>s+x*x,0);
const area=(u,v)=>u[1]*v[0]-u[0]*v[1],dot=(u,v)=>u[0]*v[0]+u[1]*v[1];
for(let d=4;d<=52;d++){
 const phi=1/(d*d), R=1/Math.sqrt(phi), C=Math.cos(phi), S=Math.sin(phi), 
 f=y=>Math.max(1-phi*(y+.5)**2,0),g=y=>y===-1?1:(f(y)-f(y+1))/(2*Math.sin(phi*(y+1)));
 const qs=new Map();let total=0, weight=0;
 for(let y=-d-2;y<=d+2;y++){
  const U=polar(f(y),-2*phi*y), U1=polar(f(y+1),-2*phi*(y+1)),V=polar(g(y),-Math.PI/2-phi*(y+1));
  const Z=[U,polar(g(y),-Math.PI/2-phi*(3*y+1)),neg(polar(f(y+1),-2*phi*y)),neg(polar(g(y),-Math.PI/2+phi*(1-y)))];
  const zz=[], combine=(x,x1)=>Z.map((v,i)=>v.map(w=>w*(i===1?x1:x)));
  const Q=z=>{let X=C*norm(z.reduce(add,[0,0]))/2;
   for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)X-=S*area(z[i],z[j]);return X;};
  close(norm(Z.reduce(add,[0,0])),0);const q=Q(Z);
  close(q,-S*Math.cos(phi*(y+1))*g(y)*(f(y)+f(y+1)));
  const evalP=(t,x,x1)=>[rot(U,t*x),ax(-phi*y),rot(V,t*x1),ax(phi*(y+1)),rot(neg(U1),t*x),rot(neg(V),t*x)].reduce(m)[0];
  const cross=Q(combine(1,1))-Q(combine(1,0))-Q(combine(0,1));
  for(const [x,x1] of [[1,1],[.3,.7],[0,1],[1,0]])close((C-evalP(.001,x,x1))/1e-6,Q(combine(x,x1)),5e-6);
  total+=q;weight+=f(y)**2+g(y)**2;qs.set(y,{q,cross,combine,Q,evalP});
 }
 check(total<=-.08*phi*R);check(weight<=20*R);
 const s=Math.ceil(80*R), chi=Array.from({length:s+2},(_,x)=>Math.sin(Math.PI*x/(s+1)));
 const sum=chi.reduce((S,x)=>S+x*x,0), dif=chi.slice(1).reduce((S,x,i)=>S+(x-chi[i])**2,0);
 let envelope=0;
 for(const {q,cross,combine,Q} of qs.values()){
  const exact=chi.slice(1).reduce((S,x,i)=>S+Q(combine(chi[i],x)),0);
  close(exact,sum*q-.5*dif*cross,2e-9);
  envelope+=exact;
 }
 check(envelope<0);
 // One literal finite-amplitude local plaquette remainder check with a smaller positive t.
 const A=qs.get(0),t=Math.sqrt(phi)/8,x=.5,x1=.75;
 close((C-A.evalP(t,x,x1))-t*t*A.Q(A.combine(x,x1)),0,10*t**4);
}
console.log(count+' exact-identity, independent quaternion finite-difference, envelope and negativity checks');
