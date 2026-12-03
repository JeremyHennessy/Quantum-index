import assert from 'node:assert/strict';
const add=([a,b],[c,d])=>[a*d+c*b,b*d];
const mul=([a,b],[c,d])=>[a*c,b*d];
const times=(j,[a,b])=>[j*a,b];
const le=([a,b],[c,d])=>a*d<=c*b;
const a=(j,l)=>j<0n?[0n,1n]:[(j+1n)*(j+2n*l),4n*(j+l)*(j+l+1n)];
let checks=0;
for(let n=0n;n<=120n;n++)for(let l=0n;l<=n;l++){
  const j=n-l,L=l+1n,p=a(j,L),m=a(j-1n,L);
  const s=add(p,m);
  const fourth=add(add(mul(p,a(j+1n,L)),mul(m,a(j-2n,L))),mul(s,s));
  assert.ok(le([1n,2n*(n+2n)],s));
  assert.ok(le(a(j+1n,L),times(3n,p)));
  assert.ok(le(a(j-2n,L),m));
  assert.ok(le(fourth,times(4n,mul(s,s))));
  checks+=4;
}
console.log(checks+' exact angular recurrence and fourth-moment checks passed');
