// Exact rational replay of the marked shared-edge three-frequency sector.
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
const Q=(n,d=1)=>{n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}const g=gcd(n,d);return [n/g,d/g]};
const add=(x,y)=>Q(x[0]*y[1]+x[1]*y[0],x[1]*y[1]), neg=x=>[-x[0],x[1]], mul=(x,y)=>Q(x[0]*y[0],x[1]*y[1]), inv=x=>Q(x[1],x[0]);
const sum=xs=>xs.reduce(add,Q(0)), vadd=(x,y)=>x.map((u,i)=>add(u,y[i]));
let checks=0;const eq=(x,y)=>{if(x[0]!==y[0]||x[1]!==y[1])throw Error(x+" != "+y);checks++};
const N=[Q(1,64),Q(3,64)], K=[0,12,12,18,26], w=[Q(1),Q(1,4),Q(1,4),...N], u=[Q(0),Q(1),Q(0),Q(0),Q(0)], v=[Q(0),Q(0),Q(1),Q(0),Q(0)];
const W=x=>[mul(Q(1,4),add(x[1],x[2])),add(x[0],sum(N.map((n,i)=>mul(mul(Q(4),n),x[3+i])))),add(x[0],sum(N.map((n,i)=>mul(mul(Q(4),n),x[3+i])))),add(x[1],x[2]),add(x[1],x[2])];
const inner=(x,y)=>sum(x.map((a,i)=>mul(w[i],mul(a,y[i]))));
const h=[Q(-1,48),Q(0),Q(0),Q(1,12),Q(1,12)];
const j=add(sum(N.map((n,i)=>mul(Q(1,6*K[3+i]),n))),Q(-1,1152)); // <w_f,P_g>
const delta=z=>Q(3n,4n*BigInt(z+18)*BigInt(z+24)*BigInt(z+26));
for(let z=1;z<=4096;z++){
  const R=x=>x.map((u,i)=>mul(Q(1,z+K[i]),u));
  const y0=R(v), y1=R(vadd(h,W(y0))), y2=R(W(y1));
  const direct=sum([inner(u,y2),inner(h,y1),mul(Q(2,z+12),j)]);
  const r=Q(1,z+12), s=add(r,Q(1,12));
  eq(direct,add(mul(Q(1,3),mul(r,delta(0))),mul(mul(s,s),delta(z))));
  eq(delta(z),sum([Q(1,64*(z+18)),Q(3,64*(z+26)),Q(-1,16*(z+24))]));
  if(direct[0]<=0n)throw Error("positive resolvent coefficient lost");checks++;
}
// Replay the first real-time moment coefficients via (K-tW)^k.
let y0=v,y1=h,y2=[Q(0),mul(Q(4),j),Q(0),Q(0),Q(0)];
const scaleK=x=>x.map((u,i)=>mul(Q(K[i]),u));
const covariance=()=>sum([inner(u,y2),inner(h,y1),mul(y0[2],j)]);
eq(covariance(),Q(1,44928));
for(let k=1;k<=2;k++){
  [y0,y1,y2]=[scaleK(y0),vadd(scaleK(y1),W(y0).map(neg)),vadd(scaleK(y2),W(y1).map(neg))];
  if(k===1)eq(covariance(),Q(1,3744));
  else eq(covariance(),add(mul(Q(144),Q(1,44928)),Q(1,192)));
}
// All signs of the Taylor coefficients of the factored Laplace transform.
const series=(a,n)=>Array.from({length:n+1},(_,k)=>Q(1,BigInt(a)**BigInt(k+1)));
const conv=(x,y)=>x.map((_,k)=>sum(x.slice(0,k+1).map((a,i)=>mul(a,y[k-i]))));
const n=64,r=series(12,n),s=series(18,n),u26=series(26,n);
const tail=conv(conv(r,r),u26), extra=conv(tail,s);
const coeff=r.map((x,i)=>sum([mul(Q(1,44928),x),mul(Q(1,192),tail[i]),mul(Q(1,32),extra[i])]));
// First factor actually equals (Δ(0)/3)/(z+12) = (1/44928)/(z+12).
const correct=coeff;
for(const x of correct){if(x[0]<=0n)throw Error("inverse moment sign");checks++}
console.log(JSON.stringify({checks,inverseFifthCoefficient:correct[4].map(String)}));
