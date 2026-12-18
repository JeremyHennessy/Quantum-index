import assert from "node:assert/strict";
function gcd(a,b){a=a<0n?-a:a;return b?gcd(b,a%b):a;}
const F=(n,d=1)=>{n=BigInt(n);d=BigInt(d);assert(d);if(d<0n){n=-n;d=-d;}let g=gcd(n,d);return [n/g,d/g];};
const add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),neg=a=>F(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]);
const one=F(1),nil=F(0),d=F(-1,42),alpha=F(193,1344),beta=F(-31,1344),k=F(959,143592);
function det(m){if(m.length===1)return m[0][0];return m[0].reduce((a,b,j)=>add(a,mul(j%2?neg(b):b,det(m.slice(1).map(r=>r.filter((_,l)=>l!==j))))),nil);}
let checks=0;
for(let p=-24;p<=24;p++)for(let q=1;q<=27;q++){
 const t=F(p,q), t2=mul(t,t),x=div(sub(one,t2),add(one,t2)),y=div(mul(F(2),t),add(one,t2)), h=sub(add(F(7,192),mul(x,F(1,48))),d);
 const b=div(add(one,x),F(96)),y96=div(y,F(96)),y192=div(y,F(192)),y32=div(y,F(32));
 const M=[[nil,b,y96,y32],[mul(F(2),b),h,y96,y32],[y96,y192,alpha,nil],[y96,y192,nil,beta]];
 const schur=mul(mul(F(1,4608*5983),add(one,x)),sub(mul(F(14522),sub(one,x)),mul(F(5983),add(one,x))));
 assert.deepEqual(det(M),mul(mul(alpha,beta),schur));checks++;
 assert.deepEqual(mul(F(1,18432),add(div(one,alpha),div(F(3),beta))),neg(k));checks++;
}
const x0=F(8539,20505);
assert.deepEqual(mul(F(14522),sub(one,x0)),mul(F(5983),add(one,x0)));checks++;
assert(x0[1]!==1n&&x0[1]!==2n);checks++;
console.log(JSON.stringify({checks,cosine:"8539/20505",sample:"rational half-angle determinant identity"}));
