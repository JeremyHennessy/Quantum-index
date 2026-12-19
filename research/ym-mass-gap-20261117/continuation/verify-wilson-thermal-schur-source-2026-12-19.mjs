import assert from 'node:assert/strict';
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a;}
function q(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b;}const d=gcd(a,b);return [a/d,b/d];}
const plus=(a,b)=>q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),minus=(a,b)=>plus(a,q(-b[0],b[1])),mul=(a,b)=>q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>mul(a,q(b[1],b[0]));const le=(a,b)=>a[0]*b[1]<=b[0]*a[1];
const pw=(a,n)=>{let r=q(1);for(let i=0;i<n;i++)r=mul(r,a);return r;};
let tests=0;const eq=(a,b)=>{assert.deepEqual(a,b);tests++;};const ok=a=>{assert(a);tests++;};
for(let d=2;d<=20;d++)for(let k=2;k<=100;k++){
 const D=q(d),w=q(1,k),a=q(3);
 for(const m of [2,3]){
  let lower=q(0);for(let j=0;j<m;j++)lower=plus(lower,div(pw(w,j),pw(D,j+1)));
  const r=minus(div(q(1),minus(D,w)),lower);
  eq(r,div(pw(w,m),mul(pw(D,m),minus(D,w))));
  const spectral=div(pw(mul(a,r),2),pw(w,5));
  if(m===2){ 
   // x/(1+x) bounds 1-e^-x from below, x from above (proved analytically).
   const beta=q(7,2),x=mul(beta,w);
   const high=mul(x,spectral),low=mul(div(x,plus(q(1),x)),spectral);
   const max=mul(beta,pw(div(a,mul(pw(D,2),minus(D,q(1)))),2));
   ok(le(low,high));ok(le(high,max));
  }else ok(le(spectral,pw(div(a,mul(pw(D,3),minus(D,q(1)))),2)));
 }
 const x=w;
 const g=minus(minus(q(-1),div(q(4),minus(q(2),x))),div(q(-9),minus(q(3),x)));
 eq(g,div(q(-x[0]*x[0],x[1]*x[1]),mul(minus(q(2),x),minus(q(3),x))));
 const norm_sq_inv=plus(q(1),plus(div(q(1),pw(minus(q(2),x),2)),div(q(1),pw(minus(q(3),x),2))));
 const target_weight=div(pw(g,2),norm_sq_inv);
 ok(le(div(pw(x,4),q(72)),target_weight));
 ok(le(target_weight,div(pw(x,4),q(10))));
}
console.log(tests+' exact checks passed');
