// Rational Mehler/thermal oscillator bridge checks; not a Wilson integral.
let checks=0;
const ck=x=>{if(!x)throw Error("assertion "+checks);checks++};
const Q=(n,d=1n)=>[BigInt(n),BigInt(d)];
const add=([a,b],[c,d])=>[a*d+b*c,b*d],neg=([a,b])=>[-a,b];
const sub=(x,y)=>add(x,neg(y)),mul=([a,b],[c,d])=>[a*c,b*d], div=([a,b],[c,d])=>[a*d,b*c];
const two=Q(2),one=Q(1),zero=Q(0),sq=x=>mul(x,x),eq=([a,b],[c,d])=>a*d===b*c;
for(let d=2;d<=29;d++)for(let n=1;n<d;n++){
 const r=Q(n,d),ri=div(one,r),co=div(add(ri,r),two),sn=div(sub(ri,r),two),co2=sq(co),sn2=sq(sn);
 const b=div(one,co2),c=div(one,sn2);
 const cot=div(co,sn),cs=div(one,sn),varr=div(div(sn,co),two),K=div(one,mul(two,mul(sn,co)));
 ck(eq(sub(sq(cot),sq(cs)),one));
 ck(eq(sub(cot,mul(add(sq(cot),one),varr)),K));
 ck(eq(sq(cs),c));
 ck(eq(add(sub(div(add(sq(cot),one),co2),div(mul(two,mul(cot,cs)),co)),sq(cs)),b));
 const w=add(sq(r),sq(ri));
 ck(eq(div(mul(b,add(w,two)),Q(4)),one));ck(eq(div(mul(c,sub(w,two)),Q(4)),one));
 const dU=k=>neg(div(mul(b,add(Q(2*k+1),add(mul(Q(k),sq(ri)),mul(Q(k+1),sq(r))))),Q(4)));
 const dD=k=>neg(div(mul(c,sub(Q(2*k+1),add(mul(Q(k),sq(ri)),mul(Q(k+1),sq(r))))),Q(4)));
 for(let k=0;k<=32;k++){
  ck(eq(add(dU(k),dD(k)),neg(K)));
  ck(eq(sub(dU(k+1),dU(k)),Q(-1)));
  ck(eq(sub(dD(k+1),dD(k)),one));
 }
}
for(let d=2;d<=27;d++)for(let n=1;n<d;n++)for(let k=0;k<=d;k++){
 const x=Q(n,d),y=Q(k,d),p=add(x,y),m=sub(x,y);
 const sum=add(sq(x),sq(y)),mixed=sub(sq(m),sum),same=sub(sq(p),sum);
 ck(eq(add(same,mixed),zero));ck(eq(same,mul(two,mul(x,y))));
 ck(eq(add(sq(p),sq(m)),mul(two,sum)));
}
console.log(checks+" exact rational assertions");

