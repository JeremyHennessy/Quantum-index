import assert from "node:assert/strict";
let checks=0;const ok=(v)=>{assert(v);checks++};
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
const q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}const d=gcd(a,b);return[a/d,b/d]};
const add=([a,b],[c,d])=>q(a*d+b*c,b*d),neg=([a,b])=>[-a,b],sub=(a,b)=>add(a,neg(b)),mul=([a,b],[c,d])=>q(a*c,b*d),div=([a,b],[c,d])=>q(a*d,b*c);
const pow=([a,b],k)=>q(a**BigInt(k),b**BigInt(k)),eq=([a,b],[c,d])=>a===c&&b===d, gt=(a,b)=>sub(a,b)[0]>0n;
const e0=[1,1,1,1],e1=[1,1,-1,-1],e2=[1,-1,0,0],e3=[0,0,1,-1];
for(let j=4;j<=150;j++){
 const h=q(1,2n**BigInt(j)), h2=pow(h,2),z=pow(h,4),l=sub(q(1),h),r=q(1,4),lo=div(h2,q(4)),hi=mul(h2,q(2));
 const a=(i,k)=>add(add(q(e0[i]*e0[k],4),mul(l,q(e1[i]*e1[k],4))),add(mul(r,q(e2[i]*e2[k],2)),mul(z,q(e3[i]*e3[k],2))));
 for(let i=0;i<4;i++){let sum=q(0);for(let k=0;k<4;k++){const x=a(i,k);ok(gt(x,q(0)));ok(eq(x,a(k,i)));sum=add(sum,x)}ok(eq(sum,q(1)))}
 const f=t=>{const w=sub(l,t);return sub(sub(div(h2,t),div(h2,sub(w,r))),div(q(1),sub(w,z)))};
 ok(gt(f(lo),q(0)));ok(gt(q(0),f(hi)));
 ok(gt(sub(sub(l,hi),r),q(1,2)));
 ok(gt(sub(sub(l,hi),z),q(1,2)));
 ok(gt(mul(q(3),h),mul(q(2),add(h,hi))));
 // μ-r≤1 and |v1|≥1/2 give |⟨v, Fe0⟩|²≥h^4/128.
 // Compare soft inverse fifth >= 2^j/(128*3^5) exactly.
 ok(eq(div(div(pow(h,4),q(128)),pow(mul(q(3),h),5)),q(2n**BigInt(j),128n*3n**5n)));
 for(const b of [q(1,8),q(1,4),q(1,2)])ok(gt(sub(l,hi),b));
}
console.log("Exact positive-transfer and secular checks: "+checks);
