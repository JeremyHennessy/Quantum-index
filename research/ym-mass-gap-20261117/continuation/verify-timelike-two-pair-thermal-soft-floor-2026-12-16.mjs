// Independent kinematics and numerical asymptotic fixtures, not a Wilson simulation.
import assert from 'node:assert/strict';
let count=0;
const a=(v,msg)=>{if(!v)throw Error(msg); count++};
const T=(m,q)=>Math.hypot(2*m,q);
const f=(m,q,u)=>{const t=T(m,q), d=u*(2*t+u);return Math.sqrt(d/(4*m*m+d));};
for(const m of [.125,1,8])for(const q of [0,.1,1,8,32])for(const k of [-.008,.008,0])for(const w of [.01,.03,.1])for(const u of [.0001,.01,1]){
 const v=u+w+T(m,q)-T(m,q+k);
 a(v>=u+w-Math.abs(k)-1e-13&&v<=u+w+Math.abs(k)+1e-13,'timelike clearance');
 const t=T(m,q),s=(t+u)**2-q*q;
 a(Math.abs(f(m,q,u)-Math.sqrt(1-4*m*m/s))<3e-10,'invariant phase factor');
}
function integral(B,d){
 const ds=.02;let s=0;
 for(let y=ds/2;y<7;y+=ds)for(let x=ds/2;x<36;x+=ds){
  const q=2*y/Math.sqrt(B),t=T(1,q);
  s+=y*y*Math.exp(-x-4*y*y/(t+2))*B*f(1,q,x/B)*f(1,q,(x+d)/B)*ds*ds;
 }return s;
}
function limiting(d){
 const h=.001;let s=0;
 for(let x=h/2;x<36;x+=h)s+=Math.exp(-x)*Math.sqrt(x*(x+d))*h;
 return Math.sqrt(Math.PI)*s/4;
}
let e=[];
for(const d of [0,.25,.75,1]){
 const v=[64,256,1024].map(B=>integral(B,d)),l=limiting(d);
 for(const [i,tol] of [.10,.03,.01].entries())a(Math.abs(v[i]-l)/l<tol,'large-B coefficient');
 e.push({d,v,l});
}
assert.equal(count,822);
console.log(JSON.stringify({count,e}));
