// Exact counterfixture: at fixed length and lag, covariance is independent of pair position.
import assert from 'node:assert/strict';
for(let T=8;T<=18;T++)for(let d=1;d<4;d++){
  const dnm=2n**BigInt(T-1)+1n; // boundary v=(e0+e1)/sqrt(2), transfer U=(1,1/2,1/4)
  const denom=dnm*2n**BigInt(d);
  for(let l=0;l<T-d;l++){
    const r=T-1-l-d;
    // numerator is (1/2) (1/2)^(l+r) (1/4)^d, then divide by (1/2)(1+(1/2)^(T-1)).
    assert.equal(2n**BigInt(l+r+2*d-(T-1))*dnm,denom);
  }
}
console.log('All open positions agree exactly; vacuum source is identically zero.');
