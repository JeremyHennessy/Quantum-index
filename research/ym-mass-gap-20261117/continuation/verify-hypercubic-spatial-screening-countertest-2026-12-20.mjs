// Exact rational Gaussian product-precision comparison. No Wilson spectrum simulated.
let checks=0;const ok=b=>{if(!b)throw Error("check "+checks);checks++};
const mod=(i,L)=>(i+L)%L;
const cn=(u,v,L,r)=>u**BigInt(r)*v**BigInt(L-r)+u**BigInt(L-r)*v**BigInt(r);
for(let L=3;L<=120;L++)for(const [u,v] of [[1n,2n],[2n,3n],[3n,5n],[17n,18n]]){
 const c=Array.from({length:L},(_,r)=>cn(u,v,L,r));
 for(let r=0;r<L;r++){
  const Q=(v*v+u*u)*c[r]-u*v*(c[mod(r-1,L)]+c[(r+1)%L]);
  ok(Q===(r===0?(v*v-u*u)*(v**BigInt(L)-u**BigInt(L)):0n));
  ok(c[r]===c[mod(-r,L)]&&c[r]>0n);
 }
}
for(let n=1;n<=68;n++)for(const [u,v] of [[1n,2n],[2n,3n],[17n,18n],[89n,90n]]){
 const N=7*n,Z=v**BigInt(n),q=u**BigInt(n);
 const S=j=>Array.from({length:j-1},(_,i)=>i+1).reduce((s,r)=>s+BigInt(j-r)*cn(u,v,N,r),0n);
 const B=3n*S(n)-6n*S(2*n)+S(3*n)+3n*S(4*n)-S(6*n);
 ok(B*(v-u)**2n===2n*u*v*Z*q*(Z+q)*(Z-q)**4n);
 ok(B>0n);
 const L=9*n, c=cn(u,v,L,n), c0=cn(u,v,L,0);
 ok(2n*c*v**BigInt(n)>=c0*u**BigInt(n));
 // Direct two-axis difference equation of the tensor covariance at three separation points.
 for(const x of [0,n,L-n])for(const t of [0,n,N-n]){
  let z=0n;
  for(const a of [-1,0,1])for(const b of [-1,0,1]){
   const w=a===0?v*v+u*u:-u*v, q=b===0?v*v+u*u:-u*v;
   z+=w*q*cn(u,v,L,mod(x+a,L))*cn(u,v,N,mod(t+b,N));
  }
  const d=(v*v-u*u)**2n*(v**BigInt(L)-u**BigInt(L))*(v**BigInt(N)-u**BigInt(N));
  ok(z===(x===0&&t===0?d:0n));
 }
}
console.log(JSON.stringify({checks}));
