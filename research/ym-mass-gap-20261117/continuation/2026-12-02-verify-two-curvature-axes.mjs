import assert from 'node:assert/strict';
let n=0;
const ok=x=>{assert.ok(x);n++};
const d=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const mul=(a,b)=>{const v=cross(a.slice(1),b.slice(1));return [a[0]*b[0]-d(a.slice(1),b.slice(1)),...v.map((x,i)=>x+a[0]*b[i+1]+b[0]*a[i+1])];};
const inv=q=>[q[0],...q.slice(1).map(x=>-x)];
const I=[1,0,0,0], diff=(x,y)=>Math.hypot(...x.map((t,i)=>t-y[i]));
let seed=4313;
const val=()=>{seed=(1664525*seed+1013904223)>>>0;return seed/4294967296-.5;};
const norm=a=>{const r=Math.hypot(...a); return a.map(x=>x/r);};
const q=()=>norm([val(),val(),val(),val()]);
for(let j=0;j<4000;j++){
 const V=[q(),q(),q(),q()],Sp=[q(),q(),q(),q()],Sm=[q(),q(),q(),q()];
 const M=Sp.map((e,i)=>{
  const m=mul(mul(V[i],e),inv(V[(i+1)%4]));
  const mixed=mul(m,inv(Sm[i]));
  return mul(mixed,Sm[i]);
 });
 const a=Sp.reduce(mul,I),b=M.reduce(mul,I);
 ok(diff(b,mul(mul(V[0],a),inv(V[0])))<2e-14);
 const a1=q().slice(1),a2=q().slice(1),axis=norm([val(),val(),val()]);
 const area=Math.hypot(...cross(a1,a2)), l1=Math.hypot(...a1), l2=Math.hypot(...a2), t=area/Math.max(l1,l2);
 const x=cross(axis,a1),y=cross(axis,a2);
 ok(d(x,x)+d(y,y)+1e-14>=area*area/(l1*l1+l2*l2));
 ok(area*area/(l1*l1+l2*l2)+1e-14>=t*t/2);
}
console.log(n+' normal-transport and two-axis checks passed');
