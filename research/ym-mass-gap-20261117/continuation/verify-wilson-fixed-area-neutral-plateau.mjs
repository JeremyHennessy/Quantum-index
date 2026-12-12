import assert from "node:assert/strict";

// Floating-point comparator: positive Bessel series, not a rigorous error bound.
function I(n,b) {
  let t=1;
  for(let k=1;k<=n;k++)t*=b/(2*k);
  let s=t;
  for(let k=1;k<2000;k++){
    t*=b*b/(4*k*(k+n));s+=t;
    if(t<s*1e-16 && k>b/2) return s;
  }
  throw Error("Bessel series did not converge");
}
const J=20, Q=44;
const cs=Array.from({length:J},(_,j)=>j*(j+2));
const haar=Array.from({length:Q},(_,i)=>{
  const x=(i+1)*Math.PI/(Q+1);
  return [2*Math.sin(x)**2/(Q+1),cs.map((_,j)=>Math.sin((j+1)*x)/Math.sin(x))];
});
const pair=(weights,scores)=>{
  const z=weights.reduce((s,x)=>s+x,0);
  const avg=scores.reduce((s,x,j)=>s+x*weights[j],0)/z;
  return [z,avg,scores.reduce((s,x,j)=>s+(x-avg)**2*weights[j],0)/z];
};
function same(a,b,eps=1e-10) {assert.ok(Math.abs(a-b)<=eps*Math.max(1,Math.abs(a),Math.abs(b)),[a,b].join(" vs "));}
let checks=0, bridges=0, tangents=0, continuum=0, asymptotic=0;
for(let j=0;j<J;j++)for(let k=0;k<J;k++){
  same(haar.reduce((s,[w,c])=>s+w*c[j]*c[k],0),Number(j===k)); checks++;
}
function bridge(coeff,scores){
  let z=0,m=0,v=0;
  for(const [wx,cx] of haar)for(const [wy,cy] of haar){
    let k=0,d=0;
    for(let j=0;j<J;j++){const q=cx[j]*cy[j]*coeff[j];k+=q;d+=q*scores[j];}
    // Kernel signs are never changed; polynomial-square integrals avoid division.
    const w=wx*wy;z+=w*k*k;m+=w*k*d;v+=w*d*d;
  }
  return [z,m/z,v/z-(m/z)**2];
}
for(const b of [24,48,96,192,384])for(const tau of [1,2,4,8]){
  const A=Math.round(b*tau/2);
  const d=cs.map((_,j)=>I(j+1,b)/I(1,b));
  const q=cs.map((_,j)=>b*b*((I(j+2,b)/I(j+1,b))+(j+1)/b-(I(2,b)/I(1,b))-1/b));
  const step=0.003;
  for(let j=0;j<8;j++){
    const logK=x=>Math.log(I(j+1,x)/I(1,x));
    same(q[j],b*b*(logK(b+step)-logK(b-step))/(2*step),0.00002);
    tangents++;
  }
  const s=d.map(x=>x**A);
  const a=pair(s.map(x=>x*x),q), c=bridge(s,q);
  for(let i=0;i<3;i++){same(a[i],c[i]);bridges++;}
  assert.ok(a[2]>0);
  const h=cs.map(x=>Math.exp(-tau*x/4));
  const ref=pair(h.map(x=>x*x),cs.map(x=>x/2));
  const refBridge=bridge(h,cs.map(x=>x/2));
  for(let i=0;i<3;i++)same(ref[i],refBridge[i]);
  if(b===384) assert.ok(Math.abs(a[2]/ref[2]-1)<0.035);
  for(let j=2;j<J-2;j++){
    const n=j+1;
    assert.ok(I(n+2,b)/I(n,b)<=1/(1+2*(n+1)/b)+1e-13);
    continuum++;
  }
}
for(const tau of [8,10,12,16]){
  const [,,v]=pair(cs.map(x=>Math.exp(-tau*x/2)),cs);
  assert.ok(Math.abs(v/(9*Math.exp(-1.5*tau))-1)<0.00004);
  asymptotic++;
}
console.log(JSON.stringify({orthogonality:checks,bridge_moments:bridges,bessel_derivatives:tangents,bessel_tail_steps:continuum,large_area:asymptotic}));
