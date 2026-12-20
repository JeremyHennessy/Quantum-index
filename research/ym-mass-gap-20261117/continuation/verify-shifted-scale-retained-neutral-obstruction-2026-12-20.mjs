// Exact integer/rational checks of the general projection bound and Gaussian second-chaos formula.
import assert from "node:assert/strict";
const abs=x=>x<0n?-x:x;
const g=(x,y)=>y?g(y,x%y):abs(x);
function q(n,d=1n){n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}const t=g(n,d);return [n/t,d/t]}
const add=(a,b)=>q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
const neg=a=>q(-a[0],a[1]);
const sub=(a,b)=>add(a,neg(b));
const mul=(a,b)=>q(a[0]*b[0],a[1]*b[1]);
const dot=(a,b)=>a.map((x,i)=>mul(x,b[i])).reduce(add,q(0));
const le=(a,b)=>sub(b,a)[0]>=0n;
const ratabs=a=>q(abs(a[0]),a[1]);
const proj=(e,x)=>{
  const [n,d]=dot(e,e), t=mul(dot(e,x),q(d,n));
  return e.map(z=>mul(t,z));
};
let checks=0;
const ok=x=>{assert.ok(x);checks++};
const eq=(a,b)=>{assert.deepEqual(a,b);checks++};
const vec=(...a)=>a.map(x=>q(x));
const E=[vec(1,0,0),vec(0,1,0),vec(1,2,1),vec(2,-1,2),vec(1,1,-3)];
const V=[vec(1,1,2),vec(0,1,3),vec(-2,3,-1),vec(3,-1,1)];
for(const f of V)for(const h of V)for(const a of E)for(const b of E)for(const c of E){
 let u=f,loss=q(0),sf=q(0),sh=q(0),cross=q(0);
 for(const e of [a,b,c]){
  const p=proj(e,u),v=u.map((x,i)=>sub(x,p[i]));
  const j=proj(e,h),w=h.map((x,i)=>sub(x,j[i]));
  loss=add(loss,dot(v,v));cross=add(cross,dot(w,v));u=p;
  sf=add(sf,sub(dot(f,f),dot(f,proj(e,f))));
  sh=add(sh,sub(dot(h,h),dot(h,j)));
 }
 eq(loss,sub(dot(f,f),dot(u,u)));
 eq(cross,sub(dot(h,f),dot(h,u)));
 ok(le(mul(cross,cross),mul(loss,sh)));
 ok(le(loss,mul(q(4),sf)));
 ok(le(mul(cross,cross),mul(q(4),mul(sf,sh))));
}
for(let a=0;a<=12;a++)for(let b=0;b<=12;b++)for(let c=-6;c<=6;c++){
 if(a*b<c*c||(12-a)*(12-b)<c*c)continue;
 // Direct bivariate Wick, R=I-D, against tr(D)-tr(D^2)/2.
 const d0=q(a,12),d1=q(b,12),d2=q(c,12),r0=sub(q(1),d0),r1=sub(q(1),d1);
 const keep=mul(q(1,2),add(add(mul(r0,r0),mul(r1,r1)),mul(q(2),mul(d2,d2))));
 const innovation=sub(q(1),keep),trace=add(d0,d1);
 eq(innovation,sub(trace,mul(q(1,2),add(add(mul(d0,d0),mul(d1,d1)),mul(q(2),mul(d2,d2))))));
 ok(le(q(0),innovation)&&le(innovation,trace));
}
for(let H=1;H<=64;H++){
 // Exact flat-entry Green operator check: L_D^{-1}1(i)=i(H+1-i)/2.
 const w=i=>q(i*(H+1-i),2);
 for(let i=1;i<=H;i++){
  eq(sub(mul(q(2),w(i)),add(w(i-1),w(i+1))),q(1));
  ok(le(w(i),q((H+1)**2,8)));
 }
}
console.log(checks+" exact projection, Wick and Dirichlet assertions");
