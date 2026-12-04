// Exact rational checks of angular/radial polynomial steps; not Wilson sampling.
function verify(){
 const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
 const r=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}const g=gcd(a,b);return [a/g,b/g]};
 const add=(a,b)=>r(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>r(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>r(a[0]*b[0],a[1]*b[1]),pow=(a,n)=>r(a[0]**BigInt(n),a[1]**BigInt(n)),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1],le=(a,b)=>a[0]*b[1]<=b[0]*a[1];
 const sum=xs=>xs.reduce(add,r(0));let checks=0;const check=x=>{if(!x)throw Error("failed "+checks);checks++};
 const moments=n=>n%2?r(0):r(1,n+1);
 for(let i=-15;i<=15;i++)for(let j=-15;j<=15;j++){
  const c=r(i,17),d=r(j,19);
  const cs=[pow(sub(r(1),pow(c,2)),2),mul(r(4),mul(mul(c,d),sub(pow(c,2),r(1)))),mul(pow(d,2),sub(mul(r(6),pow(c,2)),r(2))),mul(r(4),mul(c,pow(d,3))),pow(d,4)];
  const proj=sum(cs.map((v,k)=>mul(v,mul(r(1,8),sum([mul(r(35),moments(k+4)),mul(r(-30),moments(k+2)),mul(r(3),moments(k))])))));
  check(eq(proj,mul(r(8,315),pow(d,4))));
  check(eq(sum(cs.map((v,k)=>mul(v,moments(k)))),sum([pow(sub(r(1),pow(c,2)),2),mul(r(1,3),mul(pow(d,2),sub(mul(r(6),pow(c,2)),r(2)))),mul(r(1,5),pow(d,4))])));
 }
 for(let k=0;k<=256;k++){
  const B=r(k,1024),A=sub(r(1),B),coeff=sum([pow(A,2),mul(r(-2),mul(A,B)),mul(r(1,5),pow(B,2))]);
  check(eq(coeff,sum([r(1),mul(r(-4),B),mul(r(16,5),pow(B,2))])));check(le(r(1,5),coeff));
  for(const L of [2,5,23,100]){
   const C=r(7,11),D=r(-3,7),rad=x=>sum([mul(coeff,pow(sub(r(1),mul(x,r(1,L))),2)),mul(C,sub(r(1),mul(x,r(1,L)))),D]);
   check(eq(sum([rad(r(0)),mul(r(-2),rad(r(1,2))),rad(r(1))]),mul(coeff,r(1,2*L*L))));
  }
 }
 const integ=n=>mul(r(1,n+1),sub(r(1),pow(r(1,4),n+1)));
 const residual=[r(11,32),r(-5,4),r(1)];
 check(eq(sum(residual.map((c,k)=>mul(c,integ(k)))),r(0)));
 check(eq(sum(residual.map((c,k)=>mul(c,integ(k+1)))),r(0)));
 check(eq(sum(residual.flatMap((c,k)=>residual.map((d,j)=>mul(mul(c,d),integ(k+j))))),r(27,20480)));
 return checks;
}
console.log(JSON.stringify({checks:verify()}));
