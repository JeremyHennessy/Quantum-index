// Rational interval checks for the open-cube positive anchor at beta=1/5.
const R=(n,d=1n)=>[BigInt(n),BigInt(d)];
const add=(a,b)=>[a[0]*b[1]+b[0]*a[1],a[1]*b[1]];
const mul=(a,b)=>[a[0]*b[0],a[1]*b[1]];
const inv=a=>[a[1],a[0]];
const sub=(a,b)=>add(a,[-b[0],b[1]]);
const gt=(a,b)=>a[0]*b[1]>b[0]*a[1];
const pow=(a,n)=>[a[0]**BigInt(n),a[1]**BigInt(n)];
function expBound(x) {
 let u=R(1),p=R(1);
 for(let k=1;k<=12;k++){p=mul(mul(p,x),R(1,k));u=add(u,p);}
 const q=mul(mul(p,x),R(1,13));
 return [u,add(u,mul(q,inv(sub(R(1),mul(x,R(1,14))))))];
}
function require(v){if(!v)throw Error("Rational bound failed");}
require(gt(R(3321,1000),expBound(R(6,5))[1]));
require(gt(inv(expBound(R(6,5))[1]),R(301,1000)));
require(gt(inv(expBound(R(9,5))[1]),R(1652,10000)));
require(gt(R(1823,1000),expBound(R(3,5))[1]));
require(gt(mul(R(1,20),inv(expBound(R(1,200))[1])),R(4975,100000)));
const eta=R(208,10000000),s2=R(1415,1000);
require(gt(pow(s2,2),R(2)));
require(gt(eta,mul(R(3321,1000),pow(R(1,20),4))));
const V=sub(R(1652,10000),mul(mul(mul(R(16),R(1823,1000)),s2),eta));
const C1=mul(mul(mul(R(301,1000),pow(R(4975,100000),4)),pow(V,2)),R(1,5));
require(gt(V,R(164,1000)));
require(gt(C1,R(98,10000000000n)));
require(gt(mul(pow(C1,2),R(1,4)),R(24,1000000000000000000n)));
// epsilon <= eta^4/(1-eta^2), a valid weaker upper than the square-root form.
const e=mul(pow(eta,4),inv(sub(R(1),pow(eta,2)))),D=sub(R(1),pow(e,2));
const etaB=mul(mul(R(2),s2),e),delta=mul(R(2),pow(e,2));
const error=mul(R(16),add(mul(add(etaB,delta),inv(D)),pow(mul(etaB,inv(D)),2)));
require(gt(R(87,10000000000000000000n),error));
console.log('Exact rational budget: C(2)>2.4e-17 and b=3 boundary error<8.7e-18.');
