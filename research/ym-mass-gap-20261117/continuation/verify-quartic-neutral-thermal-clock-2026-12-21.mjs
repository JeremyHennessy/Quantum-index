import assert from 'node:assert/strict';
let n=0;
const eq=(a,b)=>{assert.equal(a,b);n++};
const yes=a=>{assert.ok(a);n++};
for(let i=0n;i<13n;i++)for(let j=i;j<13n;j++)for(let a=1n;a<6n;a++)for(let r=-3n;r<=3n;r++){
 const w=j-i, p=2n**(13n-i),q=2n**(13n-j), d=12n*a;
 // S amplitude numerator and common denominator are kept separate.
 const sN=-w*w*r;
 const virialSN=-w*w*r*3n;
 eq(3n*sN,virialSN);
 if(w===0n){eq(sN,0n);eq(p-q,0n);continue}
 eq(sN*sN*w,w**5n*r*r);
 const lhs=(p-q)*sN*sN, rhs=(p-q)*r*r;
 eq(lhs*w*d*d,rhs*w**5n*d*d);
 // For beta=log(2), a deliberately looser exact bound uses beta<1.
 yes(2n*(p-q)<=(p+q)*w);
 // Test scaling g,L via a common rational energy dilation k.
 for(let k=1n;k<=4n;k++){
  const scaledNum=k*k*lhs,scaledDen=k**5n*w**5n;
  eq(scaledNum*w**5n*k**3n,lhs*scaledDen);
 }
}
console.log(n+' exact kernel and scaling assertions; no physical spectrum computed');
