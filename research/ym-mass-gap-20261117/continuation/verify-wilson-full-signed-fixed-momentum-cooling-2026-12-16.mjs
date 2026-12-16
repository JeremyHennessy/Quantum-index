import assert from 'node:assert/strict';
let checks=0; function check(x){assert.ok(x);checks++}
const rn=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
// Test all frequency signs with an exact rational Gibbs surrogate p_i proportional to 2^{-i}.
// Odd test h(w)=w is enough for the sign identity; complex phases use exact Gaussian integers.
const mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c],co=([a,b])=>[a,-b];
for(const n of rn(2,20))for(const seed of rn(0,12)){
 const A=rn(0,n-1).map(i=>rn(0,n-1).map(j=>[BigInt((i*3+j*7+seed)%9-4),BigInt((i*i+j*5+seed)%7-3)]));
 let signed=0n,pos=0n,neg=0n;
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){
  const p=(1n<<BigInt(n-i))-(1n<<BigInt(n-j)), w=BigInt(j-i);
  const a=mul(A[j][i],co(A[j][i]))[0];
  signed+=p*w*a;
  if(j>i)pos+=p*w*a;
  if(i>j)neg+=p*w*a;
 }
 check(signed===pos+neg&&pos>=0n&&neg>=0n);
}
// Numerical envelope checks, in log/relative form to avoid underflow.
for(const B of rn(1,35))for(const dt of rn(0,12)){
 const N=64*(1+B), cone=1+B*B+dt*10;
 check((N+1)/(1+B)<=65);
 let s=0;for(const j of rn(N,N+160))s+=(j/N)**2*((1+j+dt*10)/(1+N+dt*10))**1.5*Math.exp(-(j-N)/4);
 check(s<6);
 check(-N/2+6*B<0);
 check((1+N+dt*10)/cone<=130);
}
for(const b of rn(1,22))for(const time of rn(0,10)){
 const rho=Math.exp(-b),R=16*(1+b)**2;
 let sum=0;
 for(let d=0;d<2*R;d++)sum+=(d+1)**2*Math.min(rho,Math.exp(-Math.sqrt(Math.max(0,d-time))));
 check(sum<=rho*(1+time+R)**3);
}
// Average divided by volume does not bound a distinguished Fourier atom.
for(const V of rn(2,192)){const weights=[V,...Array(V-1).fill(0)];check(weights.reduce((a,b)=>a+b,0)/V===1&&Math.max(...weights)===V)}
console.log(JSON.stringify({checks}));