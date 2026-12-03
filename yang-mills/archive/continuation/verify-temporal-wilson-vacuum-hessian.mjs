import assert from 'node:assert/strict';

// The lowest-character block of a single Wilson-square source is the path
// 0--1--2--..., by SU(2) fundamental fusion. Here use rational spectra to
// verify the geometric endpoint split and remainder exactly. Not a
// substitute for the Bessel spectral/support proof in the note.
let checks=0;
for(const b of [3n,5n,9n])
for(let J=2;J<=9;J++)
for(let N=1;N<=12;N++){
  const B=BigInt(J);
  const lambda=Array.from({length:J+1},(_,j)=>b**(B-BigInt(j)));
  const common=b**(B*BigInt(N));
  const Z=lambda.reduce((z,u)=>z+u**BigInt(N),0n);
  let H=0n,rest=0n,full=0n;
  for(let k=0;k<N;k++){
    const a=BigInt(k),c=BigInt(N-k);
    let subtotal=0n;
    for(let j=0;j<J;j++){
      const u=lambda[j],v=lambda[j+1],w=u**a*v**c+v**a*u**c;
      subtotal+=w;
      if(j===0)H+=w;else rest+=w;
    }
    full+=subtotal;
  }
  const nb=BigInt(N);
  assert.equal(H*(b-1n)*b**nb,common*(b+1n)*(b**nb-1n));
  assert.equal(full,H+rest);
  assert.ok(rest<=4n*nb*(Z-common));
  checks+=3;
}
console.log(checks+' exact fusion-path allocation checks passed');
