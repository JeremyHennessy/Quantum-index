import assert from 'node:assert/strict';

// Exact check of the factorial moment majorant and binomial fourth moment.
// Let Y be Binomial(m,2/(m+2)). Then
// Σ C(m,k)(2/m)^k k^4 = (1+2/m)^m E Y^4.
let checks=0;
for(let m=1n;m<=256n;m++){
  let c=1n, Z=0n, S=0n;
  for(let k=0n;k<=m;k++){
    const w=c*2n**k*m**(m-k);
    Z+=w; S+=w*k**4n;
    if(k<m) c=c*(m-k)/(k+1n);
  }
  const q=m+2n;
  let moment=0n,fall=1n;
  for(const [r,coeff] of [[1n,1n],[2n,7n],[3n,6n],[4n,1n]]){
    fall*=m-r+1n;
    moment+=coeff*fall*2n**r*q**(4n-r);
  }
  assert.equal(Z,q**m);
  assert.equal(S*q**4n,Z*moment);
  assert.ok(S<=94n*Z);
  checks+=3;
}
console.log(checks+' exact binomial fourth-moment checks passed');
