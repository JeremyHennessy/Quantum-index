import assert from 'node:assert/strict';
let checks=0; const ck=(a,b)=>{assert.deepEqual(a,b);checks++};
const det=(x,y,z,w)=>x*w-y*z;
for(let n=0;n<16;n++)for(let m=n+1;m<16;m++){
 const xor=n^m;const configs=[n,m];
 for(let f=0;f<4;f++)for(let g=0;g<4;g++)for(const x of [1n,2n,3n])for(const y of [1n,3n,5n,7n]){
  const bi=(z,j)=>BigInt((z>>j)&1);
  const F=configs.map(z=>bi(z,f)),G=configs.map(z=>bi(z,g)),Z=x+y;
  const S=(a,b)=>x*a+y*b;
  const direct=S(F[0]*G[0],F[1]*G[1])*Z-S(...F)*S(...G);
  ck(direct,x*y*(F[0]-F[1])*(G[0]-G[1]));
  if(f===g)ck(direct>=0n,true);
  if(((xor>>f)&1)===0||((xor>>g)&1)===0)ck(direct,0n);
  // Crossing the zero of signed trace flips exactly the local occupation coordinate:
  const flipped=F.map(t=>1n-t);
  ck(S(...F)+S(...flipped),Z);
  // The exact correction's jump is +2β, independent of conditional bias/weights.
  ck(2n*S(...F)-(-2n*S(...flipped)),2n*Z);
 }
}
for(let m=1;m<=200;m++)for(let n=1;n<=200;n++){
 const M=BigInt(m),N=BigInt(n);
 ck(2n*M*N<=M*M+N*N,true);
}
console.log(checks+' exact binary covariance, kink and form checks');
