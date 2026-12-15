import assert from 'node:assert/strict';
const vals=[-1,0,1], target=[1,1,-1,-1].join(',');
const exactZeros=[];
for(const a of vals)for(const b of vals)for(const c of vals)for(const d of vals) {
  // Dot product with (1,4,sqrt(2),5-sqrt(2)), coefficients of 1 and sqrt(2).
  const A=a+4*b+5*d, B=c-d;
  if(A===0&&B===0)exactZeros.push([a,b,c,d].join(','));
}
assert.deepEqual(exactZeros,["-1,-1,1,1","0,0,0,0",target]);
const N=64, refs=[];
for(const eps of [1/16,1/32,1/64,1/128,1/256,1/512]){
 let mean=0,square=0;
 for(let j=0;j<N;j++){
   const lambda=eps*(3+(j+0.5)/N), torque=4/lambda**2;
   mean+=torque*eps/N;square+=torque**2*eps/N;
 }
 refs.push([eps*mean,eps**3*square]);
}
for(const [m,s] of refs){assert.equal(m,refs[0][0]);assert.equal(s,refs[0][1]);assert(Math.abs(m-1/3)<.00001);assert(Math.abs(s-16*(1/27-1/64)/3)<.00001);}
console.log(JSON.stringify({doubled_mask_integer_combinations:81,nonzero_resonant_directions:2,band_scaling_fixture_intervals:6}));
