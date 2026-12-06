import assert from 'node:assert/strict';
let checks=0,maxTaylorRatio=0;
const add=(a,b)=>a.map((v,i)=>v+b[i]), mul=(a,s)=>a.map(v=>s*v);
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);
const norm=a=>Math.sqrt(dot(a,a));
function ex(v,t){const q=norm(v);return [Math.cos(t*q),mul(v,q?Math.sin(t*q)/q:t)]}
function prod([a,u],[b,v]){return [a*b-dot(u,v),add(add(mul(v,a),mul(u,b)),cross(u,v))]}
function log(q,t){const [a,v]=q;const r=norm(v);return mul(v,r?Math.atan2(r,a)/(t*r):0)}
for(let seed=1;seed<=192;seed++){
 const ws=Array.from({length:4},(_,i)=>Array.from({length:3},(_,j)=>Math.sin(seed*17+i*41+j*29)));
 const ell=ws.reduce(add,[0,0,0]);let q=[0,0,0];
 for(let i=0;i<ws.length;i++)for(let j=i+1;j<ws.length;j++)q=add(q,cross(ws[i],ws[j]));
 for(const t of [.01,.005,.0025,.00125]){
   const L=(t)=>log(ws.map(v=>ex(v,t)).reduce(prod),t);
   const plus=L(t),minus=L(-t);
   const err=norm(add(mul(add(plus,minus),.5),mul(ell,-1)));
   maxTaylorRatio=Math.max(maxTaylorRatio,err/t**2);
   assert(err<=32*t*t);
   assert(norm(add(mul(add(plus,mul(minus,-1)),1/(2*t)),mul(q,-1)))<=64*t*t);
   checks+=2;
 }
}
// A compact-model algebra control: B diagonal, parity-odd offblock
// coupling to a spectator with absolute gap gamma, two tied even states.
for(const gamma of [.1,.2,.4,.8])for(let k=4;k<=20;k++){
 const t=2**(-k), pos=2*t*t/(gamma+Math.hypot(gamma,2*t));
 const oddOverEven=pos/t;
 assert(pos>0&&pos<=t*t/gamma);
 assert(Math.abs(pos*(gamma+pos)-t*t)<1e-10*t*t);
 // Fourth-power suppression in ordinary weight alone does not pay inverse fifth.
 const w=t**4;
 assert(w/pos**5>=.999999*gamma**5/t**6);
 checks+=3;
}
console.log({checks,maxTaylorRatio});
