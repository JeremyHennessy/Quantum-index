import assert from 'node:assert/strict';
const F=[1n];for(let n=1;n<=70;n++)F.push(F[n-1]*BigInt(n));
const C=(n,k)=>k<0||k>n?0n:F[n]/(F[k]*F[n-k]);
let checks=0;const ok=x=>{assert.ok(x);checks++;};
for(let n=1;n<=16;n++)for(let k=0;k<=n;k++){
 const dim=n-k+1;
 const apply=u=>{
  const out=Array(dim).fill(0n);
  for(let i=0;i<dim;i++){
   const j=k+i;
   out[i]+=BigInt(k*(k+1)+i*(n-i+1)+(n-j)*(j+1))*u[i];
   if(i>0)out[i-1]+=BigInt(i*j)*u[i];
   if(i+1<dim)out[i+1]+=BigInt((n-j)*(n-i))*u[i];
  }
  return out;
 };
 for(let J=k;J<=n;J++){
  let u=Array(dim).fill(0n),d=1n;u[0]=1n;
  for(let L=k;L<=n;L++)if(L!==J){const v=apply(u);u=v.map((x,i)=>x-BigInt(L*(L+1))*u[i]);d*=BigInt(J*(J+1)-L*(L+1));}
  const want=BigInt(2*J+1)*F[n]*F[n-k]*F[J+k], denom=F[n+J+1]*F[n-J]*F[k]*F[J-k];
  ok(u[0]*denom===d*want);
 }
}
for(let j=0;j<=25;j++)for(const [u,v] of [[0n,1n],[1n,9n],[3n,11n],[7n,12n],[1n,1n]]){
 const A=v+2n*u;
 let prev=1n,L=A;
 for(let i=1;i<j;i++){const T=BigInt(2*i+1)*A*L-BigInt(i)*v*v*prev;ok(T%BigInt(i+1)===0n);prev=L;L=T/BigInt(i+1);}
 const series=Array.from({length:j+1},(_,k)=>C(j,k)*C(j+k,k)*u**BigInt(k)*v**BigInt(j-k)).reduce((a,b)=>a+b,0n);
 ok((j===0?1n:L)===series);
}
function laplace(j,a){
 const v=Math.log1p(a)-Math.log1p(-a),t=(1-Math.exp(-2*v))/2;let e=0;const N=2048;
 for(let i=0;i<N;i++){const th=(i+.5)*Math.PI/N;e+=Math.exp(j*Math.log1p(-t*(1-Math.cos(th))));}
 return e/N;
}
for(const j of [0,1,2,5,20,100,1000])for(const a of [0,.0001,.002,.02,.08,.1]){
 const r=laplace(j,a)*Math.sqrt(1+j*a);ok(r>.2&&r<2);
}
for(const t of [.01,.1,.5,1,2,4]){
 const n=8000,j=Math.floor(n/8)+1,a=t/n,x=2*t/8;
 const scaled=laplace(j,a)*Math.exp(n*Math.log1p(-a*a)+j*(Math.log1p(a)-Math.log1p(-a)));
 let ref=0;for(let k=0;k<2048;k++)ref+=Math.exp(x*Math.cos((k+.5)*Math.PI/2048));ref/=2048;
 ok(Math.abs(scaled/ref-1)<.002);
}
console.log(JSON.stringify({checks}));