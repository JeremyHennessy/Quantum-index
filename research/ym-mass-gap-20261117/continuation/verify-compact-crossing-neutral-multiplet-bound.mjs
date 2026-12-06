import assert from 'node:assert/strict';
const a=Math.sqrt(11)/2,b=Math.sqrt(19)/2;
let check=0, min=Infinity;
for(let i=0;i<=30;i++)for(let j=0;j<=30;j++){
  let m=0;for(let u=0;2*u<=i;u++){const v=i-2*u;if(j>=v&&(j-v)%2===0)m++}
  assert.equal(m,(i-j)%2===0 ? 1+Math.floor(Math.min(i,j)/2):0);
  if(m>1)min=Math.min(min,i*a+j*b);
  check++;
}
assert.equal(min,2*a+2*b);
for(let m=-80;m<=80;m++)for(let n=-80;n<=80;n++){
  if(!m&&!n)continue;
  const d=11n*BigInt(m)**2n-19n*BigInt(n)**2n;
  assert.notEqual(d,0n);
  assert(Math.abs(m*a+n*b)>=.99/(4*b*(Math.abs(m)+Math.abs(n))));
  check++;
}
function jac(z,s){return s*z/( (4+s*z+Math.hypot(4-s*z,2*Math.sqrt(z)))/2 )*4-z/((4+s*z+Math.hypot(4-s*z,2*Math.sqrt(z)))/2)}
for (const x of [1e-2,1e-4,1e-6,1e-8]){
  const e=(x,d)=>2*Math.asinh(Math.sqrt(jac(x,d))/2)/Math.sqrt(x);
  assert(Math.abs(e(x,3)-a)<2*x);assert(Math.abs(e(x,5)-b)<3*x);check+=2;
}
// Countermodel: rank-two Gaussian scalar plateau, tiny split with small rotated mark.
// Positive contribution tends to zero, inverse fifth diverges.
for(const d of [1/16,1/32,1/64,1/128]){
  const gap=d*d, off=d;
  assert(off*off<d);
  assert.equal(off*off/gap**5,d**-8);
  check+=2;
}
console.log({checks:check,firstRepeatedScaledEnergy:min});
