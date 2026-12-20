// Exact rational fixture for compression; no Wilson transfer eigensolve.
let n=0;
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
const q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}if(!b)throw Error("denominator");const g=gcd(a,b);return[a/g,b/g]};
const add=(a,b)=>q(a[0]*b[1]+a[1]*b[0],a[1]*b[1]),neg=a=>q(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>q(a[0]*b[1],a[1]*b[0]),pow=(a,k)=>q(a[0]**BigInt(k),a[1]**BigInt(k)),lt=(a,b)=>a[0]*b[1]<b[0]*a[1],eq=(a,b)=>a[0]===b[0]&&a[1]===b[1],le=(a,b)=>!lt(b,a),z=q(0),one=q(1);
const T=(x,m)=>{if(!x)throw Error(m);n++};
for(let i=2;i<=25;i++)for(let j=2;j<=25;j++){
 const cc=q(1,i*17),delta=q(1,j),B=add(delta,q(j,7)),f=q(i,i+j);
 const S=x=>mul(sub(one,cc),add(div(f,sub(delta,x)),div(sub(one,f),sub(B,x))));
 const F=x=>sub(S(x),div(cc,x));
 const mid=div(delta,q(2));
 if(!lt(z,F(mid)))continue;
 const l=div(mul(cc,mid),sub(one,cc)),u=div(mul(cc,B),sub(one,cc));
 T(le(F(l),z),"Stieltjes lower bound");
 if(lt(u,mid))T(le(z,F(u)),"Stieltjes upper bound");
 let lo=l,hi=mid;
 for(let k=0;k<12;k++){const x=div(add(lo,hi),q(2));T(lt(F(lo),F(x))&&lt(F(x),F(hi)),"strict monotonicity");if(lt(F(x),z))lo=x;else hi=x;}
 T(le(F(lo),z)&&le(z,F(hi)),"root bracket");
}
for(let j=2;j<=28;j++){
 const t=q(1,j),C=div(sub(one,pow(t,2)),add(one,pow(t,2))),b=div(mul(q(2),t),add(one,pow(t,2)));
 T(eq(add(pow(C,2),pow(b,2)),one),"unit directions");
 for(let N=1;N<=32;N++){
  const CN=pow(C,N),d2=mul(q(N),mul(pow(C,2*N-2),pow(b,2))),delta=q(4,7),mu=mul(delta,pow(CN,2));
  const projWeight=div(d2,sub(one,pow(CN,2)));
  const cost=div(projWeight,pow(mu,5));
  T(eq(mul(cost,mul(pow(delta,5),mul(pow(C,8*N+2),sub(one,pow(CN,2))))),mul(q(N),pow(b,2))),"flat rest exact inverse-five scaling");
  T(eq(mul(projWeight,sub(one,pow(CN,2))),d2),"true tensor source overlap formula");
 }
}
console.log(JSON.stringify({checks:n,stieltjesCases:576,tensorScaleCases:864}));
