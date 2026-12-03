// Diagnostic for the homogeneous second-order mode. Arbitrary second-order
// common frame terms are allowed; this does not optimize the pinned frame.
const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);
const mul=(a,b)=>[a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],
a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],
a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],
a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]];
const inv=a=>[a[0],-a[1],-a[2],-a[3]], unit=a=>{let n=Math.sqrt(dot(a,a));return a.map(v=>v/n);};
const exp=x=>{let n=Math.sqrt(dot(x,x)), d=n?Math.sin(n)/n:1;return [Math.cos(n),...x.map(v=>d*v)];};
const log=q=>{let v=q.slice(1),n=Math.sqrt(dot(v,v)),d=n?Math.atan2(n,q[0])/n:1;return v.map(x=>d*x);};
let worst=0, ncase=0;
for(const L of [3,5,9])for(const t of [1e-3,2e-4,1e-4])
for(const shift of [-2,0,3]) {
 const offsets=[[-2,1,.3],[0,-1,.4],[2,0,.3]];
 const frame=(x,y)=>exp([t*x,t*y,t*t*(x-y+shift)]);
 const edge=A=>unit(offsets.reduce((m,[x,y,w])=>{
  const h=frame(x,y), Y=mul(mul(h,exp(A)),inv(h));
  return m.map((v,j)=>v+w*Y[j]);
 },[0,0,0,0]));
 const a=edge([L*t,0,0]),b=edge([0,L*t,0]);
 const v=log(mul(mul(mul(a,b),inv(a)),inv(b))).map(x=>x/(2*t*t*L*L));
 const err=Math.hypot(v[0],v[1],v[2]-1);
 if(err>0.015)throw Error("wrong homogeneous second variation");
 worst=Math.max(worst,err);ncase++;
}
console.log({ncase,worst});
