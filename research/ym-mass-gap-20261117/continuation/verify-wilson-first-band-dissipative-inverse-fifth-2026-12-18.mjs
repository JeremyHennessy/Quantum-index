import assert from "node:assert/strict";
let checked=0;
for(let q=1;q<=2400;q++){
 const u=BigInt(q%19+1),V=BigInt(q%23+1);
 for(let j=0;j<9;j++){
  const a=BigInt((q*17+j*13)%53-26),b=BigInt((q*31+j*7)%61-30),c=BigInt((q*23+j*5)%43-21);
  const A=u*u*a+u**4n*b+u**6n*c;
  const R=u*(2n*u*a+4n*u**3n*b+6n*u**5n*c)-2n*A;
  assert.equal(R,2n*u**4n*b+4n*u**6n*c);checked++;
  assert.equal((R*R)*(V**8n),(2n*b+4n*u*u*c)**2n*u**8n*V**8n);checked++;
 }}
for(const d of [1,3,9,81,243,2187,19683,100000000]){
 for(let i=0;i<1100;i++){
  const B=10**(-5+10*i/1099),m=Math.min(1,d*Math.exp(-3*B));
  assert(B*m<=(1+Math.log(d))/3+1e-13);checked++;
  for(const u of [1e-1,1e-3,1e-5,1e-7,1e-9]){
   const w=u*u/(1050*81),R=u**4;
   assert(R*R/w**4<=(1050*81)**4*(1+1e-12));checked++;
   assert(-Math.expm1(-B*w)<=B*w*(1+1e-12));checked++;
  }
 }}
console.log(JSON.stringify({checks:checked,scope:"even analytic generator subtraction, exact residual scaling and original-period KMS upper bounds"}));
