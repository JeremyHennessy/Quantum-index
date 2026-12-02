import assert from 'node:assert/strict';
let k=0;const ok=x=>{assert.ok(x);k++};
let z=1345;const rnd=()=>{z=(Math.imul(z,1664525)+1013904223)>>>0;return z/2**32-.5;};
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0), norm=a=>{const h=Math.hypot(...a);return a.map(x=>x/h);};
for(let i=0;i<2600;i++){
 const x=norm(Array.from({length:4},rnd)),y=norm(Array.from({length:4},rnd));
 const dx=x.slice(),dy=y.slice();dx[0]--;dy[0]--;
 const a=dot(dx,dx),b=dot(dy,dy),d=dot(dx,dy);
 ok(1.5*(a+b)-d>=a+b-1e-14);
 const l=rnd()*16,q=rnd()*16;ok(l*l<=2*Math.abs(l*q)+(l-q)**2+1e-14);
}
for(const u of [.0001,.01,.1,1])for(let m=1;m<=10;m++)ok(1-Math.exp(-m*u)<=m*u);
console.log(k+' conditional curvature and endpoint-energy checks passed');
